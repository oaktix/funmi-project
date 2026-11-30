'use client';

import React, { useState } from 'react';
import { submitRsvpAction } from '@/actions/rsvp';
import { GUEST_OF_OPTIONS } from '@/config/event';

export const RSVPForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guestOf, setGuestOf] = useState('');
  const [attendance, setAttendance] = useState<'attending' | 'declined'>('attending');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Client-side validation
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage('Please complete all mandatory fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitRsvpAction({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        guestOf: guestOf.trim(),
        attendance,
      });

      if (!res.success) {
        setErrorMessage(res.error || 'Unable to submit RSVP.');
      } else {
        setIsSuccess(true);
        setSuccessMessage(res.message || 'Thank you for your RSVP.');
        setFullName('');
        setEmail('');
        setPhone('');
        setGuestOf('');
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
          Each invitation admits one person only. Kindly provide your response below to register your attendance.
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
              Response Recorded
            </p>
            <p style={{ fontSize: '14px', color: 'var(--color-text-dark)', lineHeight: 1.8, marginBottom: '24px' }}>
              {successMessage}
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="btn-secondary"
              style={{ fontSize: '11px', padding: '10px 20px' }}
            >
              SUBMIT ANOTHER RESPONSE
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

            {/* Attendance Choice */}
            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label className="form-label" style={{ marginBottom: '10px', display: 'block' }}>
                Will you be attending? *
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 16px',
                    border: attendance === 'attending' ? '2px solid var(--color-emerald)' : '1px solid var(--color-border-subtle)',
                    backgroundColor: attendance === 'attending' ? 'var(--color-status-approved-bg)' : '#FFFFFF',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <input
                    type="radio"
                    name="attendanceOption"
                    value="attending"
                    checked={attendance === 'attending'}
                    onChange={() => setAttendance('attending')}
                    disabled={isSubmitting}
                    style={{ accentColor: 'var(--color-emerald)', width: '16px', height: '16px' }}
                  />
                  <div>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-emerald)', display: 'block' }}>
                      Yes, I will be there
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                      Request admission ticket
                    </span>
                  </div>
                </label>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 16px',
                    border: attendance === 'declined' ? '2px solid #60665F' : '1px solid var(--color-border-subtle)',
                    backgroundColor: attendance === 'declined' ? '#F4F2EE' : '#FFFFFF',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <input
                    type="radio"
                    name="attendanceOption"
                    value="declined"
                    checked={attendance === 'declined'}
                    onChange={() => setAttendance('declined')}
                    disabled={isSubmitting}
                    style={{ accentColor: '#60665F', width: '16px', height: '16px' }}
                  />
                  <div>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-dark)', display: 'block' }}>
                      Sorry, I can't make it
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                      Send warm birthday wishes
                    </span>
                  </div>
                </label>
              </div>
            </div>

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

            <div className="form-group">
              <label htmlFor="guestOf" className="form-label">
                Guest Of <span style={{ textTransform: 'none', fontWeight: 400, color: 'var(--color-text-muted)' }}>(Optional / Inviting Host)</span>
              </label>
              <select
                id="guestOf"
                className="form-input"
                value={guestOf}
                onChange={(e) => setGuestOf(e.target.value)}
                disabled={isSubmitting}
              >
                <option value="">Select inviting host (Optional)</option>
                {GUEST_OF_OPTIONS.map((host) => (
                  <option key={host} value={host}>
                    {host}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', marginTop: '12px' }}
              disabled={isSubmitting}
              id="submit-rsvp-btn"
            >
              {isSubmitting
                ? 'Submitting Response...'
                : attendance === 'attending'
                  ? 'CONFIRM RSVP ATTENDANCE'
                  : 'SUBMIT RSVP REGRETS'}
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
    </section >
  );
};
