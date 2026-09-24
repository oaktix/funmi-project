import React from 'react';
import { verifyAdminSession } from '@/lib/auth';
import { AdminShell } from '@/components/admin/AdminShell';
import { GuestsClientView } from '@/components/admin/GuestsClientView';
import { getGuestsAction } from '@/actions/admin';

export default async function AdminGuestsPage() {
  await verifyAdminSession();
  const initialGuests = await getGuestsAction();

  return (
    <AdminShell>
      <div style={{ marginBottom: '24px' }}>
        <span style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 600, display: 'block' }}>
          Guest Registry
        </span>
        <h1 style={{ fontSize: '26px', color: 'var(--color-emerald)', marginTop: '4px' }}>
          All Guests
        </h1>
      </div>

      <GuestsClientView initialGuests={initialGuests} />
    </AdminShell>
  );
}
