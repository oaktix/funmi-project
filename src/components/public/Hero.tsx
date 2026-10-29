import React from 'react';
import Link from 'next/link';
import { EVENT_CONFIG } from '@/config/event';

export const Hero: React.FC = () => {
  return (
    <section
      style={{
        padding: '90px 24px 70px 24px',
        textAlign: 'center',
        position: 'relative',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}
    >
      <div style={{ maxWidth: '840px', margin: '0 auto' }}>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '11px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: 'var(--color-gold)',
            fontWeight: 600,
            marginBottom: '16px',
          }}
        >
          An Invitation to Celebrate
        </p>

        <h1
          style={{
            fontSize: 'clamp(2.8rem, 6.5vw, 4.8rem)',
            lineHeight: 1.1,
            color: 'var(--color-emerald)',
            marginBottom: '12px',
            fontWeight: 700,
          }}
        >
          {EVENT_CONFIG.headline}
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
            color: 'var(--color-text-dark)',
            marginBottom: '28px',
          }}
        >
          {EVENT_CONFIG.eventName}
        </p>

        {/* Elegant Gold Dividing Rule */}
        <div
          style={{
            width: '80px',
            height: '1px',
            backgroundColor: 'var(--color-gold)',
            margin: '0 auto 28px auto',
          }}
        />

        {/* Hero Portrait - Funmi1 */}
        <div
          style={{
            maxWidth: '380px',
            margin: '0 auto 36px auto',
            position: 'relative',
          }}
        >
          <div
            style={{
              padding: '8px',
              border: '1px solid var(--color-emerald)',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 12px 30px rgba(20, 90, 69, 0.08)',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '3/4',
                overflow: 'hidden',
                border: '1px solid var(--color-gold)',
              }}
            >
              <img
                src={EVENT_CONFIG.heroImage}
                alt={EVENT_CONFIG.celebrantName}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '13px',
              color: 'var(--color-text-muted)',
              marginTop: '10px',
            }}
          >
            {EVENT_CONFIG.celebrantName}
          </p>
        </div>

        <p
          style={{
            fontSize: '15px',
            color: 'var(--color-text-muted)',
            maxWidth: '560px',
            margin: '0 auto 36px auto',
            lineHeight: 1.8,
          }}
        >
          Six decades of grace, love, family, and cherished memories. With hearts
          full of gratitude, we invite you to join us in honoring Funmilayo
          Ogunbanwo as we herald this Diamond milestone.
        </p>

        {/* Key Event Details Summary */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '24px 36px',
            marginBottom: '44px',
            fontFamily: 'var(--font-sans)',
            fontSize: '13px',
            color: 'var(--color-text-dark)',
            letterSpacing: '0.5px',
          }}
        >
          <div>
            <span style={{ color: 'var(--color-text-muted)', textTransform: 'uppercase', fontSize: '11px', display: 'block', letterSpacing: '1.5px', marginBottom: '4px' }}>Date</span>
            <strong>{EVENT_CONFIG.date}</strong>
          </div>
          <div style={{ width: '1px', height: '36px', backgroundColor: 'var(--color-border-subtle)', alignSelf: 'center' }} />
          <div>
            <span style={{ color: 'var(--color-text-muted)', textTransform: 'uppercase', fontSize: '11px', display: 'block', letterSpacing: '1.5px', marginBottom: '4px' }}>Time</span>
            <strong>{EVENT_CONFIG.time}</strong>
          </div>
          <div style={{ width: '1px', height: '36px', backgroundColor: 'var(--color-border-subtle)', alignSelf: 'center' }} />
          <div>
            <span style={{ color: 'var(--color-text-muted)', textTransform: 'uppercase', fontSize: '11px', display: 'block', letterSpacing: '1.5px', marginBottom: '4px' }}>Venue</span>
            <strong>{EVENT_CONFIG.venueName}</strong>
          </div>
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <a href="#rsvp" className="btn-primary" id="hero-rsvp-btn">
            RSVP FOR EVENT
          </a>
          <a href="#details" className="btn-secondary" id="hero-details-btn">
            VIEW DETAILS
          </a>
        </div>
      </div>
    </section>
  );
};
