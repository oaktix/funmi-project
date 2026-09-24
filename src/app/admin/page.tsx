import React from 'react';
import { verifyAdminSession } from '@/lib/auth';
import { AdminShell } from '@/components/admin/AdminShell';
import { DashboardOverview } from '@/components/admin/DashboardOverview';
import { GuestTable } from '@/components/admin/GuestTable';
import { getDashboardStatsAction, getGuestsAction } from '@/actions/admin';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  await verifyAdminSession();

  const stats = await getDashboardStatsAction();
  const recentGuests = await getGuestsAction();

  return (
    <AdminShell>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 600, display: 'block' }}>
            Event Overview
          </span>
          <h1 style={{ fontSize: '28px', color: 'var(--color-emerald)', marginTop: '4px' }}>
            Executive Dashboard
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <Link href="/admin/pending" className="btn-secondary" style={{ fontSize: '11px', padding: '10px 18px' }}>
            View Pending RSVPs ({stats.pendingCount})
          </Link>
          <Link href="/admin/add-guest" className="btn-primary" style={{ fontSize: '11px', padding: '10px 18px' }}>
            + Add Guest Manually
          </Link>
        </div>
      </div>

      {/* Live Statistics */}
      <DashboardOverview stats={stats} />

      {/* Recent Guest Activity */}
      <div style={{ marginTop: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '20px', color: 'var(--color-emerald)' }}>Recent Guest Records</h2>
          <Link href="/admin/guests" style={{ fontSize: '13px', color: 'var(--color-emerald)', fontWeight: 600 }}>
            View All Guests →
          </Link>
        </div>

        <GuestTable guests={recentGuests.slice(0, 10)} />
      </div>
    </AdminShell>
  );
}
