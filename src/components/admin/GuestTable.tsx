'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Guest } from '@/types/guest';
import {
  approveGuestAction,
  rejectGuestAction,
  revokeGuestAction,
  reactivateGuestAction,
  resendTicketAction,
} from '@/actions/admin';

interface GuestTableProps {
  guests: Guest[];
  onRefresh?: () => void;
}

export const GuestTable: React.FC<GuestTableProps> = ({ guests, onRefresh }) => {
  const router = useRouter();
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const handleReactivate = async (guest: Guest) => {
    try {
      if (typeof window !== 'undefined' && window.confirm) {
        const ok = window.confirm(`Reactivate invitation for ${guest.full_name}?`);
        if (!ok) return;
      }
    } catch {
      // ignore
    }

    setProcessingId(guest.id);
    setActionMessage('Reactivating guest invitation...');

    try {
      const res = await reactivateGuestAction(guest.id);
      if (res.success) {
        setActionMessage(res.message || 'Invitation reactivated successfully.');
        if (onRefresh) onRefresh();
        router.refresh();
      } else {
        const errText = res.error || 'Failed to reactivate invitation.';
        setActionMessage(`Reactivation error: ${errText}`);
        alert(`Reactivation error: ${errText}`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Reactivation request failed.';
      setActionMessage(`Error: ${msg}`);
      alert(`Error: ${msg}`);
    } finally {
      setProcessingId(null);
    }
  };

  const handleApprove = async (guest: Guest) => {
    try {
      if (typeof window !== 'undefined' && window.confirm) {
        const ok = window.confirm(`Approve invitation for ${guest.full_name}?`);
        if (!ok) return;
      }
    } catch {
      // Continue if confirm dialog was dismissed
    }

    setProcessingId(guest.id);
    setActionMessage('Approving guest and generating invitation ticket...');

    try {
      console.log('Calling approveGuestAction for:', guest.id, guest.full_name);
      const res = await approveGuestAction(guest.id);
      console.log('approveGuestAction result:', res);

      if (res.success) {
        setActionMessage(res.message || 'Guest approved successfully.');
        if (onRefresh) onRefresh();
        router.refresh();
      } else {
        const errText = res.error || 'Failed to approve guest.';
        setActionMessage(`Approval error: ${errText}`);
        alert(`Approval error: ${errText}`);
      }
    } catch (err) {
      console.error('Approval client exception:', err);
      const msg = err instanceof Error ? err.message : 'Approval request failed.';
      setActionMessage(`Error: ${msg}`);
      alert(`Error: ${msg}`);
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (guest: Guest) => {
    try {
      if (typeof window !== 'undefined' && window.confirm) {
        const ok = window.confirm(`Reject RSVP from ${guest.full_name}?`);
        if (!ok) return;
      }
    } catch {
      // ignore
    }

    setProcessingId(guest.id);
    setActionMessage(null);

    try {
      const res = await rejectGuestAction(guest.id);
      if (res.success) {
        setActionMessage(res.message || 'RSVP rejected.');
        if (onRefresh) onRefresh();
        router.refresh();
      } else {
        const errText = res.error || 'Failed to reject RSVP.';
        setActionMessage(`Rejection error: ${errText}`);
        alert(`Rejection error: ${errText}`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Rejection request failed.';
      setActionMessage(`Error: ${msg}`);
      alert(`Error: ${msg}`);
    } finally {
      setProcessingId(null);
    }
  };

  const handleRevoke = async (guest: Guest) => {
    try {
      if (typeof window !== 'undefined' && window.confirm) {
        const ok = window.confirm(
          `Revoke invitation for ${guest.full_name}? Their ticket URL and access will be invalidated.`
        );
        if (!ok) return;
      }
    } catch {
      // ignore
    }

    setProcessingId(guest.id);
    setActionMessage(null);

    try {
      const res = await revokeGuestAction(guest.id);
      if (res.success) {
        setActionMessage(res.message || 'Invitation revoked.');
        if (onRefresh) onRefresh();
        router.refresh();
      } else {
        const errText = res.error || 'Failed to revoke invitation.';
        setActionMessage(`Revocation error: ${errText}`);
        alert(`Revocation error: ${errText}`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Revocation request failed.';
      setActionMessage(`Error: ${msg}`);
      alert(`Error: ${msg}`);
    } finally {
      setProcessingId(null);
    }
  };

  const handleResend = async (guest: Guest) => {
    setProcessingId(guest.id);
    setActionMessage('Sending ticket via Resend...');

    try {
      const res = await resendTicketAction(guest.id);
      if (res.success) {
        setActionMessage(res.message || 'Ticket resent successfully.');
        router.refresh();
      } else {
        const errText = res.error || 'Failed to resend ticket.';
        setActionMessage(`Resend error: ${errText}`);
        alert(`Resend error: ${errText}`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Resend request failed.';
      setActionMessage(`Error: ${msg}`);
      alert(`Error: ${msg}`);
    } finally {
      setProcessingId(null);
    }
  };

  if (guests.length === 0) {
    return (
      <div
        style={{
          padding: '48px 24px',
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--color-border-subtle)',
          textAlign: 'center',
          color: 'var(--color-text-muted)',
          fontSize: '14px',
        }}
      >
        No guests match your criteria.
      </div>
    );
  }

  return (
    <div>
      {actionMessage && (
        <div
          style={{
            padding: '12px 18px',
            backgroundColor: actionMessage.toLowerCase().includes('error')
              ? 'var(--color-status-rejected-bg)'
              : 'var(--color-status-approved-bg)',
            border: actionMessage.toLowerCase().includes('error')
              ? '1px solid #E4BABA'
              : '1px solid #B8D6C9',
            color: actionMessage.toLowerCase().includes('error')
              ? 'var(--color-status-rejected)'
              : 'var(--color-emerald)',
            fontSize: '13px',
            marginBottom: '16px',
            fontWeight: 500,
          }}
        >
          {actionMessage}
        </div>
      )}

      {/* Desktop / Tablet Table View */}
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Guest ID</th>
              <th>Name</th>
              <th>Guest Of</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Response</th>
              <th>Status</th>
              <th>Source</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {guests.map((guest) => {
              const isProcessing = processingId === guest.id;
              const isDeclined = guest.attendance === 'declined';

              return (
                <tr key={guest.id}>
                  <td>
                    {guest.guest_id ? (
                      <Link
                        href={`/ticket/${guest.guest_id}`}
                        target="_blank"
                        style={{
                          fontWeight: 600,
                          color: 'var(--color-emerald)',
                          fontFamily: 'monospace',
                        }}
                      >
                        {guest.guest_id}
                      </Link>
                    ) : (
                      <span style={{ color: 'var(--color-text-light)' }}>Pending ID</span>
                    )}
                  </td>
                  <td>
                    <Link
                      href={`/admin/guests/${guest.id}`}
                      style={{ fontWeight: 600, color: 'var(--color-text-dark)' }}
                    >
                      {guest.full_name}
                    </Link>
                  </td>
                  <td>
                    {guest.guest_of ? (
                      <span style={{ fontSize: '12px', color: 'var(--color-emerald-dark)', fontWeight: 500 }}>
                        {guest.guest_of}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--color-text-light)', fontSize: '11px' }}>—</span>
                    )}
                  </td>
                  <td>{guest.email}</td>
                  <td>{guest.phone}</td>
                  <td>
                    {isDeclined ? (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '3px 8px',
                          fontSize: '11px',
                          borderRadius: '2px',
                          backgroundColor: '#F0EFEA',
                          color: '#60665F',
                          border: '1px solid #D6D2C9',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        ✕ Declined
                      </span>
                    ) : (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '3px 8px',
                          fontSize: '11px',
                          borderRadius: '2px',
                          backgroundColor: 'var(--color-status-approved-bg)',
                          color: 'var(--color-status-approved)',
                          border: '1px solid #B8D6C9',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        ✓ Attending
                      </span>
                    )}
                  </td>
                  <td>
                    <span className={`status-badge status-${guest.status}`}>
                      {guest.status}
                    </span>
                  </td>
                  <td>
                    <span style={{ textTransform: 'uppercase', fontSize: '11px', color: 'var(--color-text-muted)' }}>
                      {guest.source}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                      {new Date(guest.created_at).toLocaleDateString()}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {guest.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApprove(guest)}
                            disabled={isProcessing}
                            className="btn-primary"
                            style={{ padding: '6px 12px', fontSize: '11px' }}
                          >
                            {isProcessing ? 'Approving...' : 'Approve'}
                          </button>
                          <button
                            onClick={() => handleReject(guest)}
                            disabled={isProcessing}
                            style={{
                              padding: '6px 12px',
                              fontSize: '11px',
                              backgroundColor: 'var(--color-status-rejected-bg)',
                              color: 'var(--color-status-rejected)',
                              border: '1px solid #E4BABA',
                              cursor: 'pointer',
                            }}
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {guest.status === 'approved' && (
                        <>
                          <button
                            onClick={() => handleResend(guest)}
                            disabled={isProcessing}
                            className="btn-secondary"
                            style={{ padding: '6px 12px', fontSize: '11px' }}
                          >
                            {isProcessing ? 'Sending...' : 'Resend Ticket'}
                          </button>
                          <button
                            onClick={() => handleRevoke(guest)}
                            disabled={isProcessing}
                            style={{
                              padding: '6px 12px',
                              fontSize: '11px',
                              backgroundColor: 'transparent',
                              color: 'var(--color-status-rejected)',
                              border: '1px solid var(--color-border-subtle)',
                              cursor: 'pointer',
                            }}
                          >
                            Revoke
                          </button>
                        </>
                      )}

                      {guest.status === 'revoked' && (
                        <button
                          onClick={() => handleReactivate(guest)}
                          disabled={isProcessing}
                          className="btn-primary"
                          style={{
                            padding: '6px 12px',
                            fontSize: '11px',
                            backgroundColor: 'var(--color-emerald)',
                          }}
                        >
                          {isProcessing ? 'Reactivating...' : 'Reactivate'}
                        </button>
                      )}

                      {guest.status === 'rejected' && (
                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                          Rejected
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
