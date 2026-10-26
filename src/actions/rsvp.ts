'use server';

import { createAdminClient } from '@/lib/supabase';
import { RSVPFormData, ApiResponse } from '@/types/guest';

export async function submitRsvpAction(formData: RSVPFormData): Promise<ApiResponse> {
  const fullName = formData.fullName?.trim();
  const email = formData.email?.trim().toLowerCase();
  const phone = formData.phone?.trim();

  // 1. Strict Server-Side Validation
  if (!fullName || fullName.length < 2) {
    return { success: false, error: 'Please enter your full name.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return { success: false, error: 'Please provide a valid email address.' };
  }

  if (!phone || phone.length < 7) {
    return { success: false, error: 'Please enter a valid phone number.' };
  }

  const attendance = formData.attendance === 'declined' ? 'declined' : 'attending';

  try {
    const supabase = createAdminClient();

    // 2. Duplicate Check by Email
    const { data: existingGuest, error: checkError } = await supabase
      .from('guests')
      .select('id, full_name, status')
      .ilike('email', email)
      .maybeSingle();

    if (checkError) {
      console.error('Database check error:', checkError);
      // Provide more specific error based on error code
      let userMessage = 'Unable to process RSVP at this time. Please try again later.';
      if (checkError.code === '42P01') {
        userMessage = 'Database table not found. Please contact the administrator.';
      } else if (checkError.code === '42703') {
        userMessage = 'Database schema mismatch. Please contact the administrator.';
      } else if (checkError.code === 'PGRST301') {
        userMessage = 'Database connection failed. Please try again shortly.';
      }
      // In development, include error code for debugging
      if (process.env.NODE_ENV === 'development') {
        userMessage += ` (Code: ${checkError.code})`;
      }
      return {
        success: false,
        error: userMessage,
      };
    }

    if (existingGuest) {
      if (existingGuest.status === 'approved') {
        return {
          success: false,
          error:
            'An RSVP for this email address has already been submitted and approved. Please check your inbox for your digital ticket.',
        };
      }
      return {
        success: false,
        error:
          'An RSVP with this email address has already been received.',
      };
    }

    const guestOf = formData.guestOf?.trim() || null;

    // 3. Create Guest Record: status = 'pending' (or 'rejected' if declined)
    const recordPayload: Record<string, unknown> = {
      full_name: fullName,
      email: email,
      phone: phone,
      guest_of: guestOf,
      status: attendance === 'declined' ? 'rejected' : 'pending',
      source: 'rsvp',
      attendance: attendance,
    };

    let { error: insertError } = await supabase.from('guests').insert(recordPayload);

    // If attendance or guest_of column is not yet created in Supabase DB, fallback gracefully
    if (insertError && (insertError.message?.includes('guest_of') || insertError.message?.includes('attendance') || insertError.code === '42703')) {
      if (insertError.message?.includes('guest_of')) {
        delete recordPayload.guest_of;
      }
      if (insertError.message?.includes('attendance')) {
        delete recordPayload.attendance;
      }
      const retry = await supabase.from('guests').insert(recordPayload);
      insertError = retry.error;
    }

    if (insertError) {
      console.error('Insert RSVP error:', insertError);
      let userMessage = 'We were unable to save your RSVP. Please try again shortly.';
      if (insertError.code === '42P01') {
        userMessage = 'Database table not found. Please contact the administrator.';
      } else if (insertError.code === '42703') {
        userMessage = 'Database schema mismatch. Please contact the administrator.';
      } else if (insertError.code === '23505') {
        userMessage = 'A guest with this email already exists.';
      }
      if (process.env.NODE_ENV === 'development') {
        userMessage += ` (Code: ${insertError.code})`;
      }
      return {
        success: false,
        error: userMessage,
      };
    }

    if (attendance === 'declined') {
      return {
        success: true,
        message:
          'Thank you for letting us know. We appreciate your warm wishes and have recorded that you will be unable to make it.',
      };
    }

    return {
      success: true,
      message:
        'Your RSVP has been received and is currently awaiting approval. You will receive your ticket and event details by email once your invitation is approved.',
    };
  } catch (err) {
    console.error('Server exception in submitRsvpAction:', err);
    return {
      success: false,
      error: 'An unexpected system error occurred. Please try again.',
    };
  }
}