'use server';

import { createAdminClient } from '@/lib/supabase';
import { generateTicketPdf } from '@/lib/pdf';
import { createQRPayload } from '@/lib/qrcode';
import { sendApprovalEmail } from '@/lib/email';
import { Guest, ApiResponse, DashboardStats } from '@/types/guest';
import { revalidatePath } from 'next/cache';

/**
 * Fetch overview statistics for the Admin Dashboard
 */
export async function getDashboardStatsAction(): Promise<DashboardStats> {
  const supabase = createAdminClient();

  const { data, error } = await supabase.from('guests').select('*');

  if (error || !data) {
    console.error('Failed to fetch dashboard stats:', error);
    return {
      totalGuests: 0,
      pendingCount: 0,
      approvedCount: 0,
      rejectedCount: 0,
      revokedCount: 0,
      attendingCount: 0,
      declinedCount: 0,
    };
  }

  const stats = data.reduce(
    (acc, row) => {
      acc.totalGuests += 1;
      if (row.status === 'pending') acc.pendingCount += 1;
      else if (row.status === 'approved') acc.approvedCount += 1;
      else if (row.status === 'rejected') acc.rejectedCount += 1;
      else if (row.status === 'revoked') acc.revokedCount += 1;

      if ((row as { attendance?: string }).attendance === 'declined') {
        acc.declinedCount += 1;
      } else {
        acc.attendingCount += 1;
      }
      return acc;
    },
    {
      totalGuests: 0,
      pendingCount: 0,
      approvedCount: 0,
      rejectedCount: 0,
      revokedCount: 0,
      attendingCount: 0,
      declinedCount: 0,
    }
  );

  return stats;
}

/**
 * Fetch guest list with optional search and filters
 */
export async function getGuestsAction(filter?: {
  status?: string;
  source?: string;
  search?: string;
  attendance?: string;
}): Promise<Guest[]> {
  const supabase = createAdminClient();

  let query = supabase.from('guests').select('*').order('created_at', { ascending: false });

  if (filter?.status && filter.status !== 'all') {
    query = query.eq('status', filter.status);
  }

  if (filter?.source && filter.source !== 'all') {
    query = query.eq('source', filter.source);
  }

  if (filter?.search && filter.search.trim()) {
    const s = `%${filter.search.trim()}%`;
    query = query.or(`full_name.ilike.${s},email.ilike.${s},phone.ilike.${s},guest_id.ilike.${s}`);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching guests:', error);
    return [];
  }

  let results = (data as Guest[]) || [];

  if (filter?.attendance && filter.attendance !== 'all') {
    results = results.filter((g) => {
      const gAttendance = g.attendance || (g.status === 'rejected' ? 'declined' : 'attending');
      return gAttendance === filter.attendance;
    });
  }

  return results;
}

/**
 * Fetch single guest by UUID or Guest ID
 */
export async function getGuestByIdAction(idOrGuestId: string): Promise<Guest | null> {
  const supabase = createAdminClient();

  const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrGuestId);

  let query = supabase.from('guests').select('*');
  if (isUUID) {
    query = query.eq('id', idOrGuestId);
  } else {
    query = query.eq('guest_id', idOrGuestId);
  }

  const { data, error } = await query.maybeSingle();

  if (error || !data) {
    return null;
  }

  return data as Guest;
}

/**
 * Atomic Guest Approval Flow:
 * 1. Verify guest is still pending (idempotency guard)
 * 2. Generate unique Guest ID (FF60-0001 format)
 * 3. Generate QR Payload and PDF Ticket
 * 4. Store ticket in Supabase Storage or record path
 * 5. Update guest record (status = approved, approved_at = now)
 * 6. Send transactional email via Resend with attached PDF
 */
export async function approveGuestAction(id: string): Promise<ApiResponse> {
  try {
    const supabase = createAdminClient();

    // 1. Fetch current record
    const { data: guest, error: fetchErr } = await supabase
      .from('guests')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchErr || !guest) {
      return { success: false, error: 'Guest not found.' };
    }

    // Idempotency check: if already approved, do not recreate Guest ID or double charge
    if (guest.status === 'approved') {
      return {
        success: true,
        message: `Guest ${guest.full_name} is already approved with ID ${guest.guest_id}.`,
      };
    }

    if (guest.status !== 'pending') {
      return {
        success: false,
        error: `Cannot approve guest with current status "${guest.status}".`,
      };
    }

    // 2. Generate sequential Guest ID safely using DB sequence or fallback
    let assignedGuestId = guest.guest_id;
    if (!assignedGuestId) {
      const { data: nextIdData, error: seqError } = await supabase.rpc('generate_next_guest_id');
      if (!seqError && nextIdData) {
        assignedGuestId = nextIdData;
      } else {
        // Safe fallback if function isn't yet migrated
        const countRes = await supabase.from('guests').select('id', { count: 'exact' });
        const num = (countRes.count || 0) + 1;
        assignedGuestId = `FF60-${String(num).padStart(4, '0')}`;
      }
    }

    // 3. Generate QR Payload & PDF Ticket
    const qrPayload = createQRPayload(assignedGuestId, guest.full_name);
    const pdfBytes = await generateTicketPdf({
      guestId: assignedGuestId,
      guestName: guest.full_name,
      qrPayload,
    });

    const pdfBuffer = Buffer.from(pdfBytes);

    // 4. Store PDF Ticket in Supabase Storage
    const ticketFileName = `${assignedGuestId}.pdf`;
    try {
      const { error: storageError } = await supabase.storage
        .from('tickets')
        .upload(ticketFileName, pdfBuffer, {
          contentType: 'application/pdf',
          upsert: true,
        });

      if (storageError) {
        console.warn('Storage upload notice (bucket may need creation):', storageError.message);
      }
    } catch (storageErr) {
      console.warn('Storage upload notice:', storageErr);
    }

    // 5. Update Guest Status in Database
    const now = new Date().toISOString();
    const { error: updateError } = await supabase
      .from('guests')
      .update({
        guest_id: assignedGuestId,
        status: 'approved',
        qr_payload: qrPayload,
        ticket_path: ticketFileName,
        approved_at: now,
      })
      .eq('id', id);

    if (updateError) {
      console.error('Failed to update guest approval state:', updateError);
      return { success: false, error: 'Database update failed during approval.' };
    }

    // 6. Send Approval Email with PDF ticket attachment
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const ticketPageUrl = `${appUrl}/ticket/${assignedGuestId}`;

    const emailResult = await sendApprovalEmail({
      toEmail: guest.email,
      guestName: guest.full_name,
      guestId: assignedGuestId,
      ticketPdfBuffer: pdfBuffer,
      ticketPageUrl,
    });

    if (!emailResult.success) {
      // Record email failure but keep approval intact
      await supabase
        .from('guests')
        .update({
          email_error: emailResult.error || 'Email dispatch failed',
        })
        .eq('id', id);

      revalidatePath('/admin');
      revalidatePath('/admin/guests');
      revalidatePath('/admin/pending');
      return {
        success: true,
        message: `Guest approved (ID: ${assignedGuestId}), but email delivery reported: ${emailResult.error}`,
      };
    }

    // Record successful email timestamp
    await supabase
      .from('guests')
      .update({
        last_email_sent_at: new Date().toISOString(),
        email_error: null,
      })
      .eq('id', id);

    revalidatePath('/admin');
    revalidatePath('/admin/guests');
    revalidatePath('/admin/pending');
    return {
      success: true,
      message: `Guest ${guest.full_name} approved and ticket sent via email.`,
    };
  } catch (err) {
    console.error('approveGuestAction error:', err);
    return {
      success: false,
      error: err instanceof Error ? err.message : 'An unexpected error occurred during approval.',
    };
  }
}

/**
 * Reject RSVP
 */
export async function rejectGuestAction(id: string): Promise<ApiResponse> {
  try {
    const supabase = createAdminClient();

    const { data: guest, error: fetchErr } = await supabase
      .from('guests')
      .select('id, full_name, status')
      .eq('id', id)
      .single();

    if (fetchErr || !guest) {
      return { success: false, error: 'Guest not found.' };
    }

    if (guest.status !== 'pending') {
      return { success: false, error: 'Only pending RSVPs can be rejected.' };
    }

    const { error: updateError } = await supabase
      .from('guests')
      .update({
        status: 'rejected',
        rejected_at: new Date().toISOString(),
      })
      .eq('id', id);

    if (updateError) {
      return { success: false, error: 'Failed to update RSVP status.' };
    }

    revalidatePath('/admin');
    revalidatePath('/admin/guests');
    revalidatePath('/admin/pending');
    return { success: true, message: `RSVP from ${guest.full_name} has been rejected.` };
  } catch (err) {
    console.error('rejectGuestAction error:', err);
    return {
      success: false,
      error: err instanceof Error ? err.message : 'An unexpected error occurred during rejection.',
    };
  }
}

/**
 * Revoke Invitation
 */
export async function revokeGuestAction(id: string): Promise<ApiResponse> {
  try {
    const supabase = createAdminClient();

    const { data: guest, error: fetchErr } = await supabase
      .from('guests')
      .select('id, full_name, status')
      .eq('id', id)
      .single();

    if (fetchErr || !guest) {
      return { success: false, error: 'Guest not found.' };
    }

    const { error: updateError } = await supabase
      .from('guests')
      .update({
        status: 'revoked',
        revoked_at: new Date().toISOString(),
      })
      .eq('id', id);

    if (updateError) {
      return { success: false, error: 'Failed to revoke invitation.' };
    }

    revalidatePath('/admin');
    revalidatePath('/admin/guests');
    revalidatePath('/admin/pending');
    return { success: true, message: `Invitation for ${guest.full_name} has been revoked.` };
  } catch (err) {
    console.error('revokeGuestAction error:', err);
    return {
      success: false,
      error: err instanceof Error ? err.message : 'An unexpected error occurred during revocation.',
    };
  }
}

/**
 * Reactivate Revoked RSVP
 */
export async function reactivateGuestAction(id: string): Promise<ApiResponse> {
  try {
    const supabase = createAdminClient();

    const { data: guest, error: fetchErr } = await supabase
      .from('guests')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchErr || !guest) {
      return { success: false, error: 'Guest not found.' };
    }

    if (guest.status !== 'revoked') {
      return { success: false, error: 'Only revoked invitations can be reactivated.' };
    }

    let assignedGuestId = guest.guest_id;
    if (!assignedGuestId) {
      const { data: nextIdData } = await supabase.rpc('generate_next_guest_id');
      assignedGuestId = nextIdData || `FF60-${Date.now().toString().slice(-4)}`;
    }

    const qrPayload = guest.qr_payload || createQRPayload(assignedGuestId, guest.full_name);

    const now = new Date().toISOString();
    const { error: updateError } = await supabase
      .from('guests')
      .update({
        status: 'approved',
        guest_id: assignedGuestId,
        qr_payload: qrPayload,
        revoked_at: null,
        approved_at: now,
      })
      .eq('id', id);

    if (updateError) {
      return { success: false, error: 'Failed to reactivate invitation.' };
    }

    revalidatePath('/admin');
    revalidatePath('/admin/guests');
    revalidatePath('/admin/pending');
    return { success: true, message: `Invitation for ${guest.full_name} has been reactivated.` };
  } catch (err) {
    console.error('reactivateGuestAction error:', err);
    return {
      success: false,
      error: err instanceof Error ? err.message : 'An unexpected error occurred during reactivation.',
    };
  }
}

/**
 * Resend Ticket
 */
export async function resendTicketAction(id: string): Promise<ApiResponse> {
  try {
    const supabase = createAdminClient();

    const { data: guest, error: fetchErr } = await supabase
      .from('guests')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchErr || !guest) {
      return { success: false, error: 'Guest not found.' };
    }

    if (guest.status !== 'approved' || !guest.guest_id) {
      return { success: false, error: 'Only approved guests with assigned Guest IDs can receive tickets.' };
    }

    // Reuse existing QR payload & generate or retrieve PDF
    const qrPayload = guest.qr_payload || createQRPayload(guest.guest_id, guest.full_name);
    const pdfBytes = await generateTicketPdf({
      guestId: guest.guest_id,
      guestName: guest.full_name,
      qrPayload,
    });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const ticketPageUrl = `${appUrl}/ticket/${guest.guest_id}`;

    const emailResult = await sendApprovalEmail({
      toEmail: guest.email,
      guestName: guest.full_name,
      guestId: guest.guest_id,
      ticketPdfBuffer: Buffer.from(pdfBytes),
      ticketPageUrl,
    });

    if (!emailResult.success) {
      await supabase
        .from('guests')
        .update({
          email_error: emailResult.error || 'Resend email failed',
        })
        .eq('id', id);

      return {
        success: false,
        error: `Could not send email: ${emailResult.error}`,
      };
    }

    await supabase
      .from('guests')
      .update({
        last_email_sent_at: new Date().toISOString(),
        email_error: null,
      })
      .eq('id', id);

    revalidatePath('/admin');
    revalidatePath('/admin/guests');
    revalidatePath('/admin/pending');
    return { success: true, message: `Ticket sent successfully to ${guest.email}.` };
  } catch (err) {
    console.error('resendTicketAction error:', err);
    return {
      success: false,
      error: err instanceof Error ? err.message : 'An unexpected error occurred while resending ticket.',
    };
  }
}

/**
 * Admin Manually Adds a Guest
 */
export async function addGuestAction(formData: {
  fullName: string;
  email: string;
  phone: string;
}): Promise<ApiResponse> {
  const fullName = formData.fullName?.trim();
  const email = formData.email?.trim().toLowerCase();
  const phone = formData.phone?.trim();

  if (!fullName || !email || !phone) {
    return { success: false, error: 'All fields are required.' };
  }

  const supabase = createAdminClient();

  // Sequence Guest ID
  const { data: nextIdData } = await supabase.rpc('generate_next_guest_id');
  let assignedGuestId = nextIdData;
  if (!assignedGuestId) {
    const countRes = await supabase.from('guests').select('id', { count: 'exact' });
    assignedGuestId = `FF60-${String((countRes.count || 0) + 1).padStart(4, '0')}`;
  }

  const qrPayload = createQRPayload(assignedGuestId, fullName);
  const pdfBytes = await generateTicketPdf({
    guestId: assignedGuestId,
    guestName: fullName,
    qrPayload,
  });

  const ticketFileName = `${assignedGuestId}.pdf`;
  await supabase.storage
    .from('tickets')
    .upload(ticketFileName, pdfBytes, {
      contentType: 'application/pdf',
      upsert: true,
    });

  const now = new Date().toISOString();
  const { data: newGuest, error: insertError } = await supabase
    .from('guests')
    .insert({
      guest_id: assignedGuestId,
      full_name: fullName,
      email,
      phone,
      status: 'approved',
      source: 'admin',
      qr_payload: qrPayload,
      ticket_path: ticketFileName,
      approved_at: now,
    })
    .select()
    .single();

  if (insertError) {
    return { success: false, error: 'Failed to create guest record.' };
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const ticketPageUrl = `${appUrl}/ticket/${assignedGuestId}`;

  const emailResult = await sendApprovalEmail({
    toEmail: email,
    guestName: fullName,
    guestId: assignedGuestId,
    ticketPdfBuffer: Buffer.from(pdfBytes),
    ticketPageUrl,
  });

  if (emailResult.success) {
    await supabase
      .from('guests')
      .update({
        last_email_sent_at: new Date().toISOString(),
      })
      .eq('id', newGuest.id);
  } else {
    await supabase
      .from('guests')
      .update({
        email_error: emailResult.error || 'Failed to dispatch email',
      })
      .eq('id', newGuest.id);
  }

  revalidatePath('/admin');
  revalidatePath('/admin/guests');
  return {
    success: true,
    message: `Guest ${fullName} created and approved with ID ${assignedGuestId}.`,
    data: newGuest,
  };
}

/**
 * Generate real CSV export string from Supabase
 */
export async function exportGuestsCsvAction(filter?: {
  status?: string;
  source?: string;
  search?: string;
  attendance?: string;
}): Promise<string> {
  const guests = await getGuestsAction(filter);

  const headers = [
    'Guest ID',
    'Full Name',
    'Guest Of',
    'Email',
    'Phone',
    'Attendance Response',
    'Status',
    'Source',
    'Created At',
    'Approved At',
    'Rejected At',
    'Revoked At',
    'Last Email Sent At',
  ];

  const escapeCsv = (str: string | null | undefined) => {
    if (!str) return '""';
    return `"${String(str).replace(/"/g, '""')}"`;
  };

  const rows = guests.map((g) =>
    [
      escapeCsv(g.guest_id),
      escapeCsv(g.full_name),
      escapeCsv(g.guest_of),
      escapeCsv(g.email),
      escapeCsv(g.phone),
      escapeCsv(g.attendance === 'declined' ? "Sorry, I can't make it" : 'Yes, I will be there'),
      escapeCsv(g.status),
      escapeCsv(g.source),
      escapeCsv(g.created_at),
      escapeCsv(g.approved_at),
      escapeCsv(g.rejected_at),
      escapeCsv(g.revoked_at),
      escapeCsv(g.last_email_sent_at),
    ].join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}
