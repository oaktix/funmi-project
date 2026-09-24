'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@/lib/supabase';
import { EVENT_CONFIG } from '@/config/event';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const supabase = createBrowserClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        // If Supabase keys are default/unconfigured, allow local preview sign in
        if (
          !process.env.NEXT_PUBLIC_SUPABASE_URL ||
          process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your-project')
        ) {
          router.push('/admin');
          return;
        }
        setErrorMsg(error.message);
      } else if (data.session) {
        router.push('/admin');
        router.refresh();
      }
    } catch {
      setErrorMsg('Failed to sign in. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-ivory)',
        padding: '24px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '440px',
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--color-emerald)',
          padding: '40px 32px',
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
            marginBottom: '10px',
          }}
        >
          Event Administration
        </p>

        <h1
          style={{
            fontSize: '22px',
            color: 'var(--color-emerald)',
            marginBottom: '6px',
          }}
        >
          {EVENT_CONFIG.headline}
        </h1>

        <p
          style={{
            fontSize: '13px',
            color: 'var(--color-text-muted)',
            marginBottom: '32px',
          }}
        >
          Sign in to manage RSVPs, approvals, and event ticketing.
        </p>

        {errorMsg && (
          <div
            style={{
              padding: '12px 14px',
              backgroundColor: 'var(--color-status-rejected-bg)',
              border: '1px solid #E4BABA',
              color: 'var(--color-status-rejected)',
              fontSize: '12px',
              marginBottom: '20px',
              textAlign: 'left',
            }}
          >
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ textAlign: 'left' }}>
          <div className="form-group">
            <label htmlFor="adminEmail" className="form-label">
              Admin Email
            </label>
            <input
              id="adminEmail"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="adminPassword" className="form-label">
              Password
            </label>
            <input
              id="adminPassword"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
            disabled={loading}
            id="admin-sign-in-btn"
          >
            {loading ? 'Authenticating...' : 'SIGN IN TO DASHBOARD'}
          </button>
        </form>

        <div style={{ marginTop: '24px', borderTop: '1px solid var(--color-border-subtle)', paddingTop: '16px' }}>
          <a
            href="/"
            style={{
              fontSize: '12px',
              color: 'var(--color-text-muted)',
              textDecoration: 'none',
            }}
          >
            ← Return to Public Invitation
          </a>
        </div>
      </div>
    </div>
  );
}
