import React from 'react';
import { getGuestByIdAction } from '@/actions/admin';
import { generateQRCodeDataUrl } from '@/lib/qrcode';
import { EVENT_CONFIG } from '@/config/event';
import Link from 'next/link';

export default async function GuestTicketPage({
  params,
}: {
  params: Promise<{ guestId: string }>;
}) {
  const { guestId } = await params;
  const guest = await getGuestByIdAction(guestId);

  // 1. Invalid or Not Found State
  if (!guest) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-ivory)', padding: '24px' }}>
        <div style={{ maxWidth: '480px', width: '100%', backgroundColor: '#FFFFFF', border: '1px solid var(--color-border-subtle)', padding: '40px 24px', textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--color-emerald)', marginBottom: '12px' }}>
            Invitation Not Found
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
            The requested invitation could not be located. Please verify your invitation link or contact the host.
          </p>
          <Link href="/" className="btn-secondary">Return to Home</Link>
        </div>
      </div>
    );
  }

  // 2. Revoked State
  if (guest.status === 'revoked') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-ivory)', padding: '24px' }}>
        <div style={{ maxWidth: '480px', width: '100%', backgroundColor: '#FFFFFF', border: '1px solid #E4BABA', padding: '40px 24px', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-status-rejected)', fontWeight: 600, marginBottom: '10px' }}>
            Notice
          </p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--color-status-rejected)', marginBottom: '12px' }}>
            This invitation is no longer valid.
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
            This reservation has been cancelled or revoked. For inquiries, please reach out to the event organizers.
          </p>
          <Link href="/" className="btn-secondary">Return to Home</Link>
        </div>
      </div>
    );
  }

  // 3. Pending or Rejected State
  if (guest.status !== 'approved') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-ivory)', padding: '24px' }}>
        <div style={{ maxWidth: '480px', width: '100%', backgroundColor: '#FFFFFF', border: '1px solid var(--color-border-subtle)', padding: '40px 24px', textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--color-emerald)', marginBottom: '12px' }}>
            Invitation Awaiting Approval
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
            Your RSVP has been recorded and is currently in the review queue. Once approved, your admission ticket and QR code will be generated here and sent to your email.
          </p>
          <Link href="/" className="btn-secondary">Return to Home</Link>
        </div>
      </div>
    );
  }

  // 4. Approved State: Full Digital Invitation Ticket
  const qrDataUrl = await generateQRCodeDataUrl(
    guest.qr_payload || `${EVENT_CONFIG.headline}\nGuest ID: ${guest.guest_id}\nGuest: ${guest.full_name}`
  );

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-ivory)', padding: '48px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ maxWidth: '520px', width: '100%' }}>
        {/* Top Back Link */}
        <div style={{ marginBottom: '20px', textAlign: 'left' }}>
          <Link href="/" style={{ fontSize: '12px', color: 'var(--color-text-muted)', textDecoration: 'none' }}>
            ← {EVENT_CONFIG.headline} Home
          </Link>
        </div>

        {/* Editorial Ticket Card */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '2px solid var(--color-emerald)',
            padding: '36px 28px',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          {/* Subtle Inner Gold Hairline */}
          <div
            style={{
              position: 'absolute',
              top: '5px',
              left: '5px',
              right: '5px',
              bottom: '5px',
              border: '1px solid var(--color-gold)',
              pointerEvents: 'none',
            }}
          />

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              fontWeight: 600,
              marginBottom: '8px',
            }}
          >
            Official Digital Invitation
          </p>

          <h1
            style={{
              fontSize: '26px',
              color: 'var(--color-emerald)',
              marginBottom: '4px',
            }}
          >
            {EVENT_CONFIG.headline}
          </h1>

          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '24px' }}>
            {EVENT_CONFIG.eventName}
          </p>

          {/* Guest Name & ID Banner */}
          <div
            style={{
              backgroundColor: 'var(--color-ivory-light)',
              border: '1px solid var(--color-border-subtle)',
              padding: '16px',
              marginBottom: '24px',
            }}
          >
            <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
              Honoured Guest
            </span>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 700, color: 'var(--color-emerald)', marginBottom: '4px' }}>
              {guest.full_name}
            </p>
            <span style={{ fontFamily: 'monospace', fontSize: '13px', fontWeight: 600, color: 'var(--color-text-dark)' }}>
              GUEST ID: {guest.guest_id}
            </span>
          </div>

          {/* Centered QR Code */}
          <div style={{ display: 'inline-block', padding: '12px', border: '1px solid var(--color-emerald)', backgroundColor: '#FFFFFF', marginBottom: '12px' }}>
            <img src={qrDataUrl} alt={`QR Code for ${guest.guest_id}`} width="170" height="170" style={{ display: 'block' }} />
          </div>

          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-emerald)', marginBottom: '28px' }}>
            Admit One Person Only
          </p>

          {/* Event Details Grid */}
          <div style={{ textAlign: 'left', borderTop: '1px solid var(--color-border-subtle)', paddingTop: '20px', marginBottom: '28px' }}>
            <div style={{ marginBottom: '14px' }}>
              <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-muted)', display: 'block' }}>
                Date & Time
              </span>
              <strong style={{ fontSize: '14px', color: 'var(--color-text-dark)' }}>
                {EVENT_CONFIG.date} at {EVENT_CONFIG.time}
              </strong>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-muted)', display: 'block' }}>
                Venue
              </span>
              <strong style={{ fontSize: '14px', color: 'var(--color-text-dark)' }}>
                {EVENT_CONFIG.venueName}
              </strong>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                {EVENT_CONFIG.venueAddress}
              </div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-muted)', display: 'block' }}>
                Color of the Day
              </span>
              <strong style={{ fontSize: '14px', color: 'var(--color-emerald)' }}>
                {EVENT_CONFIG.colorOfTheDay}
              </strong>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <a
              href={`/api/ticket/${guest.guest_id}`}
              download
              className="btn-primary"
              id="download-pdf-ticket-btn"
            >
              DOWNLOAD OFFICIAL PDF TICKET
            </a>

            <a
              href={EVENT_CONFIG.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              GET DIRECTIONS (OPENSTREETMAP)
            </a>
          </div>

          <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '24px', lineHeight: 1.5 }}>
            Please present this screen or your printed PDF ticket at the reception entrance upon arrival.
          </p>
        </div>
      </div>
    </div>
  );
}
