'use client';

import React, { useState } from 'react';
import { submitRsvpAction } from '@/actions/rsvp';

export const RSVPForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Client-side validation
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage('Please complete all three mandatory fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitRsvpAction({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
      });

      if (!res.success) {
        setErrorMessage(res.error || 'Unable to submit RSVP.');
      } else {
        setIsSuccess(true);
        setFullName('');
        setEmail('');
        setPhone('');
      }
    } catch {
      setErrorMessage('An unexpected connection error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      style={{
        padding: '80px 24px',
        backgroundColor: 'var(--color-ivory-light)',
        borderTop: '1px solid var(--color-border-subtle)',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}
    >
      <div style={{ maxWidth: '580px', margin: '0 auto', textAlign: 'center' }}>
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
          Response Required
        </p>

        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', marginBottom: '14px' }}>
          RSVP for the Celebration
        </h2>

        <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '36px', lineHeight: 1.6 }}>
          Each invitation admits one person only. Kindly provide your information below to register your attendance.
        </p>

        {isSuccess ? (
          <div
            style={{
              padding: '36px 28px',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--color-emerald)',
              textAlign: 'center',
            }}
            id="rsvp-success-card"
          >
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '22px',
                color: 'var(--color-emerald)',
                fontWeight: 600,
                marginBottom: '14px',
              }}
            >
              Thank you for your RSVP.
            </p>
            <p style={{ fontSize: '14px', color: 'var(--color-text-dark)', lineHeight: 1.8, marginBottom: '24px' }}>
              Your RSVP has been received and is currently awaiting approval. You will receive your ticket and event details by email once your invitation is approved.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="btn-secondary"
              style={{ fontSize: '11px', padding: '10px 20px' }}
            >
              SUBMIT ANOTHER RSVP
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--color-border-subtle)',
              padding: '36px 30px',
              textAlign: 'left',
            }}
          >
            {errorMessage && (
              <div
                style={{
                  padding: '12px 16px',
                  backgroundColor: 'var(--color-status-rejected-bg)',
                  border: '1px solid #E4BABA',
                  color: 'var(--color-status-rejected)',
                  fontSize: '13px',
                  marginBottom: '20px',
                }}
              >
                {errorMessage}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="fullName" className="form-label">
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                className="form-input"
                placeholder="e.g. Dr. Jane Adeyemi"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="e.g. jane.adeyemi@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone Number *
              </label>
              <input
                id="phone"
                type="tel"
                className="form-input"
                placeholder="e.g. 08012345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                disabled={isSubmitting}
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', marginTop: '12px' }}
              disabled={isSubmitting}
              id="submit-rsvp-btn"
            >
              {isSubmitting ? 'Submitting RSVP...' : 'CONFIRM RSVP ATTENDANCE'}
            </button>

            <p
              style={{
                fontSize: '11px',
                color: 'var(--color-text-muted)',
                textAlign: 'center',
                marginTop: '16px',
              }}
            >
              Strictly one guest per reservation. Approval is required before tickets are issued.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
