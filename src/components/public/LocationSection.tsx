import React from 'react';
import { EVENT_CONFIG } from '@/config/event';

export const LocationSection: React.FC = () => {
  const { lat, lng } = EVENT_CONFIG.coordinates;
  // OpenStreetMap embed URL with bounding box around ICC Ibadan
  const delta = 0.005;
  const bbox = `${lng - delta}%2C${lat - delta}%2C${lng + delta}%2C${lat + delta}`;
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <section
      id="location"
      style={{
        padding: '70px 24px',
        maxWidth: '880px',
        margin: '0 auto',
        textAlign: 'center',
      }}
    >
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
        Directions & Map
      </p>

      <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', marginBottom: '16px' }}>
        Getting to the Venue
      </h2>

      <p style={{ fontSize: '15px', color: 'var(--color-text-muted)', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px auto' }}>
        The International Conference Centre is conveniently situated beside the University of Ibadan Second Gate, Ibadan, Oyo State.
      </p>

      {/* Map Container */}
      <div
        style={{
          border: '1px solid var(--color-emerald)',
          padding: '6px',
          backgroundColor: '#FFFFFF',
          marginBottom: '28px',
        }}
      >
        <iframe
          title="International Conference Centre Ibadan OpenStreetMap"
          width="100%"
          height="380"
          frameBorder="0"
          scrolling="no"
          marginHeight={0}
          marginWidth={0}
          src={embedUrl}
          style={{ border: 'none', display: 'block' }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <a
          href={EVENT_CONFIG.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          id="get-directions-btn"
        >
          GET DIRECTIONS (OPENSTREETMAP)
        </a>
      </div>
    </section>
  );
};
