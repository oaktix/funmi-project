import React from 'react';
import { verifyAdminSession } from '@/lib/auth';
import { AdminShell } from '@/components/admin/AdminShell';
import { getGuestByIdAction } from '@/actions/admin';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateQRCodeDataUrl } from '@/lib/qrcode';
import { EVENT_CONFIG } from '@/config/event';

export default async function GuestDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await verifyAdminSession();
  const { id } = await params;
  const guest = await getGuestByIdAction(id);

  if (!guest) {
    notFound();
  }

  const qrDataUrl = guest.qr_payload ? await generateQRCodeDataUrl(guest.qr_payload) : null;

  return (
    <AdminShell>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 600, display: 'block' }}>
              Guest Record
            </span>
            <h1 style={{ fontSize: '26px', color: 'var(--color-emerald)', marginTop: '4px' }}>
              {guest.full_name}
            </h1>
          </div>

          <Link href="/admin/guests" className="btn-secondary" style={{ fontSize: '11px', padding: '8px 16px' }}>
            ← Back to Guests
          </Link>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--color-border-subtle)',
            padding: '32px',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', marginBottom: '32px' }}>
            <div>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                Status
              </span>
              <span className={`status-badge status-${guest.status}`}>
                {guest.status}
              </span>
            </div>

            <div>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                Guest ID
              </span>
              <strong style={{ fontFamily: 'monospace', fontSize: '15px', color: 'var(--color-emerald)' }}>
                {guest.guest_id || 'Not Assigned'}
              </strong>
            </div>

            <div>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                Attendance Response
              </span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: guest.attendance === 'declined' ? 'var(--color-status-rejected)' : 'var(--color-emerald)' }}>
                {guest.attendance === 'declined' ? "✕ Sorry, I can't make it" : "✓ Yes, I will be there"}
              </span>
            </div>

            <div>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                Source
              </span>
              <span style={{ textTransform: 'uppercase', fontSize: '13px', fontWeight: 600 }}>
                {guest.source}
              </span>
            </div>

            <div>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                Email Address
              </span>
              <span style={{ fontSize: '14px' }}>{guest.email}</span>
            </div>

            <div>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                Phone Number
              </span>
              <span style={{ fontSize: '14px' }}>{guest.phone}</span>
            </div>

            <div>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                Guest Of
              </span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-emerald-dark)' }}>
                {guest.guest_of || 'Not specified'}
              </span>
            </div>

            <div>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                Created At
              </span>
              <span style={{ fontSize: '13px' }}>{new Date(guest.created_at).toLocaleString()}</span>
            </div>

            {guest.approved_at && (
              <div>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                  Approved At
                </span>
                <span style={{ fontSize: '13px' }}>{new Date(guest.approved_at).toLocaleString()}</span>
              </div>
            )}

            {guest.revoked_at && (
              <div>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                  Revoked At
                </span>
                <span style={{ fontSize: '13px' }}>{new Date(guest.revoked_at).toLocaleString()}</span>
              </div>
            )}

            {guest.last_email_sent_at && (
              <div>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                  Last Email Sent
                </span>
                <span style={{ fontSize: '13px' }}>{new Date(guest.last_email_sent_at).toLocaleString()}</span>
              </div>
            )}
          </div>

          {/* QR & Ticket Preview if Approved */}
          {guest.guest_id && qrDataUrl && (
            <div
              style={{
                borderTop: '1px solid var(--color-border-subtle)',
                paddingTop: '28px',
                display: 'flex',
                alignItems: 'center',
                gap: '28px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ border: '1px solid var(--color-emerald)', padding: '10px', backgroundColor: '#FFFFFF' }}>
                <img src={qrDataUrl} alt="QR Code" width="130" height="130" style={{ display: 'block' }} />
              </div>

              <div>
                <h3 style={{ fontSize: '16px', color: 'var(--color-emerald)', marginBottom: '8px' }}>
                  Digital Ticket Details
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '14px', maxWidth: '380px' }}>
                  Payload encodes event headline, guest name, and unique guest ID.
                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <Link
                    href={`/ticket/${guest.guest_id}`}
                    target="_blank"
                    className="btn-primary"
                    style={{ fontSize: '11px', padding: '8px 16px' }}
                  >
                    Open Digital Ticket Page
                  </Link>
                  <a
                    href={`/api/ticket/${guest.guest_id}`}
                    download
                    className="btn-secondary"
                    style={{ fontSize: '11px', padding: '8px 16px' }}
                  >
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
