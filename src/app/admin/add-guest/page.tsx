'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addGuestAction } from '@/actions/admin';
import { AdminShell } from '@/components/admin/AdminShell';

export default function AddGuestPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('All fields are mandatory.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await addGuestAction({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
      });

      if (!res.success) {
        setErrorMsg(res.error || 'Failed to add guest.');
      } else {
        setSuccessMsg(res.message || 'Guest added and ticket issued.');
        setFullName('');
        setEmail('');
        setPhone('');
      }
    } catch {
      setErrorMsg('An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AdminShell>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ marginBottom: '24px' }}>
          <span style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 600, display: 'block' }}>
            Direct Invitation
          </span>
          <h1 style={{ fontSize: '26px', color: 'var(--color-emerald)', marginTop: '4px' }}>
            Add Guest Manually
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '6px' }}>
            Guests added directly by admin are immediately marked as approved. A unique Guest ID, QR code, and PDF ticket are generated and sent to their email.
          </p>
        </div>

        {errorMsg && (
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
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div
            style={{
              padding: '14px 18px',
              backgroundColor: 'var(--color-status-approved-bg)',
              border: '1px solid #B8D6C9',
              color: 'var(--color-emerald)',
              fontSize: '13px',
              marginBottom: '20px',
            }}
          >
            {successMsg}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--color-border-subtle)',
            padding: '32px 28px',
          }}
        >
          <div className="form-group">
            <label htmlFor="fullName" className="form-label">
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              className="form-input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Chief Olufunmi Johnson"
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. o.johnson@example.com"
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
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 08033221100"
              required
              disabled={isSubmitting}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
            <button
              type="submit"
              className="btn-primary"
              style={{ flex: 1 }}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Issuing Ticket...' : 'CREATE & ISSUE TICKET'}
            </button>
            <button
              type="button"
              onClick={() => router.push('/admin/guests')}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </AdminShell>
  );
}
