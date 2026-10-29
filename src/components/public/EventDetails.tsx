import React from 'react';
import { EVENT_CONFIG } from '@/config/event';

export const EventDetails: React.FC = () => {
  return (
    <section
      id="details"
      style={{
        padding: '70px 24px',
        backgroundColor: 'var(--color-ivory-light)',
        borderTop: '1px solid var(--color-border-subtle)',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}
    >
      <div style={{ maxWidth: '840px', margin: '0 auto', textAlign: 'center' }}>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '11px',
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
            color: 'var(--color-gold)',
            fontWeight: 600,
            marginBottom: '12px',
          }}
        >
          Event Particulars
        </p>

        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', marginBottom: '40px' }}>
          Date, Time & Venue
        </h2>

        {/* Editorial 2-column or 3-column layout without generic cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '32px',
            textAlign: 'left',
          }}
        >
          <div style={{ borderLeft: '2px solid var(--color-emerald)', paddingLeft: '20px' }}>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Date
            </span>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 600, color: 'var(--color-emerald)', marginBottom: '4px' }}>
              {EVENT_CONFIG.date}
            </p>
            <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
              Wednesday afternoon
            </span>
          </div>

          <div style={{ borderLeft: '2px solid var(--color-emerald)', paddingLeft: '20px' }}>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Time
            </span>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 600, color: 'var(--color-emerald)', marginBottom: '4px' }}>
              {EVENT_CONFIG.time}
            </p>
            <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
              Reception commences promptly
            </span>
          </div>

          <div style={{ borderLeft: '2px solid var(--color-emerald)', paddingLeft: '20px' }}>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Venue & Location
            </span>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 600, color: 'var(--color-emerald)', marginBottom: '4px' }}>
              {EVENT_CONFIG.venueName}
            </p>
            <span style={{ fontSize: '13px', color: 'var(--color-text-muted)', display: 'block', lineHeight: 1.5 }}>
              {EVENT_CONFIG.venueAddress}
            </span>
          </div>
        </div>

        <div
          style={{
            marginTop: '44px',
            padding: '16px 24px',
            backgroundColor: 'var(--color-ivory)',
            border: '1px solid var(--color-border-subtle)',
            fontSize: '13px',
            color: 'var(--color-text-muted)',
            display: 'inline-block',
          }}
        >
          Color of the Day: <strong>{EVENT_CONFIG.colorOfTheDay}</strong> | Admission: <strong>Approved RSVP required</strong> (one person only)
        </div>
      </div>
    </section>
  );
};
