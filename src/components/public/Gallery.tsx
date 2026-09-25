import React from 'react';

export const Gallery: React.FC = () => {
  const images = [
    {
      src: '/Funmi2.jpg',
      title: 'Grace & Thanksgiving',
      subtitle: 'Joyful in coral lace and royal composure',
    },
    {
      src: '/Funmi3.jpg',
      title: 'Radiance & Warmth',
      subtitle: 'Celebrating with cherished friends and family',
    },
    {
      src: '/Funmi4.jpg',
      title: 'Elegance in White',
      subtitle: 'A journey adorned in dignity and grace',
    },
    {
      src: '/Funmi5.jpg',
      title: 'Cherished Moments',
      subtitle: 'Smiling through decades of enduring blessings',
    },
    {
      src: '/Funmi6.jpg',
      title: 'Proud Family Milestones',
      subtitle: 'Celebrating academic excellence and shared triumphs',
    },
    {
      src: '/Funmi7.jpg',
      title: 'Golden Jubilee Memories',
      subtitle: 'Surrounded by joy, prayer, and loving honor',
    },
    {
      src: '/Funmi8.jpg',
      title: 'Enduring Sisterhood',
      subtitle: 'Sharing laughter, elegance, and timeless memories',
    },
    {
      src: '/Funmi9.jpg',
      title: 'Love & Celebration',
      subtitle: 'Vibrant fellowship with family and loved ones',
    },
    {
      src: '/Funmi10.jpg',
      title: 'Regal In White & Wine',
      subtitle: 'Radiant alongside daughter in graceful gele',
    },
    {
      src: '/Funmi11.jpg',
      title: 'Generations of Joy',
      subtitle: 'Surrounded by children, family, and boundless laughter',
    },
    {
      src: '/Funmi12.jpg',
      title: 'Warmth & Affection',
      subtitle: 'Sharing smiles and heartfelt embraces',
    },
  ];

  return (
    <section
      id="gallery"
      style={{
        padding: '70px 24px',
        maxWidth: '1000px',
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px',
        }}
      >
        {images.map((item, index) => (
          <div
            key={index}
            style={{
              border: '1px solid var(--color-emerald)',
              backgroundColor: '#FFFFFF',
              padding: '8px',
              boxShadow: '0 8px 24px rgba(20, 90, 69, 0.06)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '320px',
                overflow: 'hidden',
                border: '1px solid var(--color-gold)',
                backgroundColor: 'var(--color-ivory-light)',
              }}
            >
              <img
                src={item.src}
                alt={item.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.4s ease',
                }}
              />
            </div>
            <div style={{ padding: '16px 8px 8px 8px', textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: 'var(--color-emerald)',
                  marginBottom: '4px',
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
