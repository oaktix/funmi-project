'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createBrowserClient } from '@/lib/supabase';
import { EVENT_CONFIG } from '@/config/event';

export const AdminShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const supabase = createBrowserClient();
      await supabase.auth.signOut();
    } catch {
      // ignore
    }
    router.push('/admin/login');
  };

  const navLinks = [
    { href: '/admin', label: 'Dashboard' },
    { href: '/admin/guests', label: 'All Guests' },
    { href: '/admin/pending', label: 'Pending RSVPs' },
    { href: '/admin/add-guest', label: 'Add Guest' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-ivory)' }}>
      {/* Admin Top Navigation */}
      <header
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid var(--color-border-subtle)',
          padding: '16px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                display: 'block',
                fontWeight: 600,
              }}
            >
              Event Console
            </span>
            <Link
              href="/admin"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '18px',
                fontWeight: 700,
                color: 'var(--color-emerald)',
                textDecoration: 'none',
              }}
            >
              {EVENT_CONFIG.headline}
            </Link>
          </div>

          <nav style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    fontSize: '13px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? 'var(--color-emerald)' : 'var(--color-text-muted)',
                    borderBottom: isActive ? '2px solid var(--color-emerald)' : '2px solid transparent',
                    paddingBottom: '4px',
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </Link>
              );
            })}

            <button
              onClick={handleLogout}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                color: 'var(--color-status-rejected)',
                fontWeight: 500,
                marginLeft: '8px',
              }}
            >
              Sign Out
            </button>
          </nav>
        </div>
      </header>

      {/* Main Admin Content Container */}
      <main style={{ flex: 1, padding: '36px 24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {children}
      </main>

      <footer
        style={{
          borderTop: '1px solid var(--color-border-subtle)',
          padding: '20px 24px',
          textAlign: 'center',
          fontSize: '12px',
          color: 'var(--color-text-muted)',
          backgroundColor: '#FFFFFF',
        }}
      >
        <span>Fabulous Funmi @ 60 Event Management System</span>
      </footer>
    </div>
  );
};
