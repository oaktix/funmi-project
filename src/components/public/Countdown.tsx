'use client';

import React, { useEffect, useState } from 'react';
import { EVENT_CONFIG } from '@/config/event';

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isPast: boolean;
  } | null>(null);

  useEffect(() => {
    const targetDate = new Date(EVENT_CONFIG.isoDateTime).getTime();

    const calculate = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isPast: false });
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!timeLeft) {
    return null;
  }

  if (timeLeft.isPast) {
    return (
      <div style={{ textAlign: 'center', padding: '36px 20px', backgroundColor: 'var(--color-ivory-light)', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--color-emerald)' }}>
          Today, we celebrate Funmi.
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '40px 20px',
        backgroundColor: 'var(--color-ivory-light)',
        borderBottom: '1px solid var(--color-border-subtle)',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '11px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          color: 'var(--color-text-muted)',
          marginBottom: '20px',
        }}
      >
        Countdown to the Celebration
      </p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '24px',
          maxWidth: '500px',
          margin: '0 auto',
        }}
      >
        <div>
          <span style={{ display: 'block', fontSize: '28px', fontWeight: 700, color: 'var(--color-emerald)', fontFamily: 'var(--font-serif)' }}>
            {timeLeft.days}
          </span>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-muted)' }}>
            Days
          </span>
        </div>
        <div style={{ color: 'var(--color-gold)', fontSize: '20px' }}>:</div>
        <div>
          <span style={{ display: 'block', fontSize: '28px', fontWeight: 700, color: 'var(--color-emerald)', fontFamily: 'var(--font-serif)' }}>
            {String(timeLeft.hours).padStart(2, '0')}
          </span>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-muted)' }}>
            Hours
          </span>
        </div>
        <div style={{ color: 'var(--color-gold)', fontSize: '20px' }}>:</div>
        <div>
          <span style={{ display: 'block', fontSize: '28px', fontWeight: 700, color: 'var(--color-emerald)', fontFamily: 'var(--font-serif)' }}>
            {String(timeLeft.minutes).padStart(2, '0')}
          </span>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-muted)' }}>
            Minutes
          </span>
        </div>
        <div style={{ color: 'var(--color-gold)', fontSize: '20px' }}>:</div>
        <div>
          <span style={{ display: 'block', fontSize: '28px', fontWeight: 700, color: 'var(--color-emerald)', fontFamily: 'var(--font-serif)' }}>
            {String(timeLeft.seconds).padStart(2, '0')}
          </span>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-muted)' }}>
            Seconds
          </span>
        </div>
      </div>
    </div>
  );
};
