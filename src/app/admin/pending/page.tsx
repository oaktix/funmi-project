import React from 'react';
import { verifyAdminSession } from '@/lib/auth';
import { AdminShell } from '@/components/admin/AdminShell';
import { GuestTable } from '@/components/admin/GuestTable';
import { getGuestsAction } from '@/actions/admin';
import Link from 'next/link';

export default async function PendingRSVPsPage() {
  await verifyAdminSession();
  const pendingGuests = await getGuestsAction({ status: 'pending' });

  return (
    <AdminShell>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 600, display: 'block' }}>
            Action Required
          </span>
          <h1 style={{ fontSize: '26px', color: 'var(--color-emerald)', marginTop: '4px' }}>
            Pending RSVPs ({pendingGuests.length})
          </h1>
        </div>

        <Link href="/admin/guests" className="btn-secondary" style={{ fontSize: '11px', padding: '10px 18px' }}>
          ← View All Guests
        </Link>
      </div>

      <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
        Review public RSVP submissions below. Approving a guest automatically generates their unique Guest ID, generates their QR code and PDF ticket, and delivers their invitation via Resend email.
      </p>

      <GuestTable guests={pendingGuests} />
    </AdminShell>
  );
}
