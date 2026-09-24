import React from 'react';
import { DashboardStats } from '@/types/guest';

export const DashboardOverview: React.FC<{ stats: DashboardStats }> = ({ stats }) => {
  const cards = [
    { label: 'Total Registrations', count: stats.totalGuests, color: 'var(--color-text-dark)' },
    { label: 'Pending RSVPs', count: stats.pendingCount, color: 'var(--color-status-pending)' },
    { label: 'Approved Guests', count: stats.approvedCount, color: 'var(--color-status-approved)' },
    { label: 'Attending (Yes)', count: stats.attendingCount, color: 'var(--color-emerald)' },
    { label: 'Declined (No)', count: stats.declinedCount, color: 'var(--color-text-muted)' },
    { label: 'Revoked Invitations', count: stats.revokedCount, color: 'var(--color-status-revoked)' },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '16px',
        marginBottom: '36px',
      }}
    >
      {cards.map((card, i) => (
        <div
          key={i}
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--color-border-subtle)',
            padding: '20px 18px',
            textAlign: 'left',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              color: 'var(--color-text-muted)',
              display: 'block',
              marginBottom: '8px',
            }}
          >
            {card.label}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '28px',
              fontWeight: 700,
              color: card.color,
              display: 'block',
            }}
          >
            {card.count}
          </span>
        </div>
      ))}
    </div>
  );
};
