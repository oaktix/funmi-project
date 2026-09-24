import React from 'react';
import { EVENT_CONFIG } from '@/config/event';

export const EventIntro: React.FC = () => {
  return (
    <section
      style={{
        padding: '80px 24px',
        maxWidth: '800px',
        margin: '0 auto',
        textAlign: 'center',
      }}
    >
      <div className="editorial-frame">
        <div className="editorial-frame-inner">
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              fontWeight: 600,
              marginBottom: '16px',
            }}
          >
            A Celebration of Grace
          </p>

          <h2
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              marginBottom: '20px',
              lineHeight: 1.25,
            }}
          >
            Six Decades of Enduring Blessings
          </h2>

          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.85,
              color: 'var(--color-text-dark)',
              marginBottom: '24px',
            }}
          >
            Sixty years marked by faith, quiet resilience, enduring generosity,
            and the warmth of family and lifelong companions. We gather in the
            historic city of Ibadan to celebrate this joyous turning of the season
            with praise, fine fellowship, and heartfelt gratitude.
          </p>

          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '16px',
              color: 'var(--color-emerald)',
            }}
          >
            "With joy in our hearts, we look forward to receiving you."
          </p>
        </div>
      </div>
    </section>
  );
};
