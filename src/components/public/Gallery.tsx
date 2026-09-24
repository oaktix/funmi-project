import React from 'react';

export const Gallery: React.FC = () => {
  // Editorial frames ready for actual photos of celebrations and milestones
  const placeholders = [
    { title: 'Grace & Thanksgiving', subtitle: 'Moments of Joy' },
    { title: 'Family & Friendship', subtitle: 'Enduring Bonds' },
    { title: 'Celebration & Elegance', subtitle: 'A Golden Journey' },
  ];

  return (
    <section
      id="gallery"
      style={{
        padding: '70px 24px',
        maxWidth: '960px',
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
        Celebration Gallery
      </p>

      <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', marginBottom: '36px' }}>
        Moments in Time
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px',
        }}
      >
        {placeholders.map((item, index) => (
          <div
            key={index}
            style={{
              border: '1px solid var(--color-border-subtle)',
              backgroundColor: 'var(--color-ivory-light)',
              padding: '16px',
            }}
          >
            <div
              style={{
                height: '220px',
                backgroundColor: '#EBE4D5',
                border: '1px dashed var(--color-border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '20px',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: 'var(--color-emerald)',
                  marginBottom: '6px',
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: 'var(--color-text-muted)',
                }}
              >
                {item.subtitle}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
