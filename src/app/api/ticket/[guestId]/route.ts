import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase';
import { generateTicketPdf } from '@/lib/pdf';
import { createQRPayload } from '@/lib/qrcode';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ guestId: string }> }
) {
  const { guestId } = await params;

  try {
    const supabase = createAdminClient();

    const { data: guest, error } = await supabase
      .from('guests')
      .select('*')
      .eq('guest_id', guestId)
      .single();

    if (error || !guest) {
      return new NextResponse('Ticket not found', { status: 404 });
    }

    if (guest.status === 'revoked') {
      return new NextResponse('This invitation has been revoked', { status: 403 });
    }

    if (guest.status !== 'approved') {
      return new NextResponse('Invitation is not approved yet', { status: 400 });
    }

    const qrPayload = guest.qr_payload || createQRPayload(guest.guest_id, guest.full_name);
    const pdfBytes = await generateTicketPdf({
      guestId: guest.guest_id,
      guestName: guest.full_name,
      qrPayload,
    });

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Fabulous_Funmi_60_${guest.guest_id}.pdf"`,
      },
    });
  } catch (err) {
    console.error('Error generating PDF download:', err);
    return new NextResponse('Internal server error generating ticket', { status: 500 });
  }
}
