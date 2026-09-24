'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Guest } from '@/types/guest';
import {
  approveGuestAction,
  rejectGuestAction,
  revokeGuestAction,
  resendTicketAction,
} from '@/actions/admin';

interface GuestTableProps {
  guests: Guest[];
  onRefresh?: () => void;
}

export const GuestTable: React.FC<GuestTableProps> = ({ guests, onRefresh }) => {
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const handleApprove = async (guest: Guest) => {
    if (!confirm(`Approve invitation for ${guest.full_name}?`)) return;
    setProcessingId(guest.id);
    setActionMessage(null);

    const res = await approveGuestAction(guest.id);
    setProcessingId(null);
    if (res.success) {
      setActionMessage(res.message || 'Guest approved successfully.');
      if (onRefresh) onRefresh();
    } else {
      alert(`Approval error: ${res.error}`);
    }
  };

  const handleReject = async (guest: Guest) => {
    if (!confirm(`Reject RSVP from ${guest.full_name}?`)) return;
    setProcessingId(guest.id);
    setActionMessage(null);

    const res = await rejectGuestAction(guest.id);
    setProcessingId(null);
    if (res.success) {
      setActionMessage(res.message || 'RSVP rejected.');
      if (onRefresh) onRefresh();
    } else {
      alert(`Rejection error: ${res.error}`);
    }
  };

  const handleRevoke = async (guest: Guest) => {
    if (
      !confirm(
        `Revoke invitation for ${guest.full_name}? Their ticket URL and access will be invalidated.`
      )
    )
      return;
    setProcessingId(guest.id);
    setActionMessage(null);

    const res = await revokeGuestAction(guest.id);
    setProcessingId(null);
    if (res.success) {
      setActionMessage(res.message || 'Invitation revoked.');
      if (onRefresh) onRefresh();
    } else {
      alert(`Revocation error: ${res.error}`);
    }
  };

  const handleResend = async (guest: Guest) => {
    setProcessingId(guest.id);
    setActionMessage('Sending ticket via Resend...');

    const res = await resendTicketAction(guest.id);
    setProcessingId(null);
    if (res.success) {
      setActionMessage(res.message || 'Ticket resent successfully.');
    } else {
      alert(`Resend error: ${res.error}`);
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
            backgroundColor: 'var(--color-status-approved-bg)',
            border: '1px solid #B8D6C9',
            color: 'var(--color-emerald)',
            fontSize: '13px',
            marginBottom: '16px',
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
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Source</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {guests.map((guest) => {
              const isProcessing = processingId === guest.id;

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
                  <td>{guest.email}</td>
                  <td>{guest.phone}</td>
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
                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                          Revoked
                        </span>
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
