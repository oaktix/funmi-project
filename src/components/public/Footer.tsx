import React from 'react';
import Link from 'next/link';
import { EVENT_CONFIG } from '@/config/event';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        padding: '60px 24px 40px 24px',
        backgroundColor: 'var(--color-emerald-dark)',
        color: 'var(--color-ivory)',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '22px',
            color: 'var(--color-ivory)',
            fontWeight: 700,
            marginBottom: '8px',
          }}
        >
          {EVENT_CONFIG.headline}
        </p>
        <p
          style={{
            fontSize: '13px',
            color: 'var(--color-ivory-muted)',
            marginBottom: '24px',
          }}
        >
          {EVENT_CONFIG.eventName}
        </p>

        <div
          style={{
            width: '60px',
            height: '1px',
            backgroundColor: 'var(--color-gold)',
            margin: '0 auto 24px auto',
          }}
        />

        <p
          style={{
            fontSize: '13px',
            color: 'var(--color-ivory-muted)',
            lineHeight: 1.8,
            marginBottom: '32px',
          }}
        >
          {EVENT_CONFIG.venueName}<br />
          {EVENT_CONFIG.venueAddress}<br />
          {EVENT_CONFIG.date} at {EVENT_CONFIG.time}
        </p>

        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '11px',
            color: 'var(--color-ivory-muted)',
          }}
        >
          <span>A celebration of life, family and faith.</span>
          <Link
            href="/admin/login"
            style={{
              color: 'var(--color-gold)',
              textDecoration: 'none',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            Admin Access
          </Link>
        </div>
      </div>
    </footer>
  );
};
