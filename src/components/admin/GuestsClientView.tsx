'use client';

import React, { useState, useEffect } from 'react';
import { Guest } from '@/types/guest';
import { GuestTable } from '@/components/admin/GuestTable';
import { getGuestsAction, exportGuestsCsvAction } from '@/actions/admin';

export const GuestsClientView: React.FC<{ initialGuests: Guest[] }> = ({ initialGuests }) => {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [statusFilter, setStatusFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [attendanceFilter, setAttendanceFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  const fetchFilteredGuests = async () => {
    const data = await getGuestsAction({
      status: statusFilter,
      source: sourceFilter,
      attendance: attendanceFilter,
      search: searchQuery,
    });
    setGuests(data);
  };

  useEffect(() => {
    fetchFilteredGuests();
  }, [statusFilter, sourceFilter, attendanceFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchFilteredGuests();
  };

  const handleDownloadCsv = async () => {
    setIsExporting(true);
    try {
      const csvString = await exportGuestsCsvAction({
        status: statusFilter,
        source: sourceFilter,
        attendance: attendanceFilter,
        search: searchQuery,
      });

      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Funmi60_Guests_${statusFilter}_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      alert('Error exporting CSV.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div>
      {/* Search and Filters Bar */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--color-border-subtle)',
          padding: '20px',
          marginBottom: '24px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <form
          onSubmit={handleSearchSubmit}
          style={{ display: 'flex', gap: '8px', flex: 1, minWidth: '260px' }}
        >
          <input
            type="text"
            className="form-input"
            placeholder="Search by name, email, phone, or FF60-..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ padding: '9px 14px', fontSize: '13px' }}
          />
          <button type="submit" className="btn-primary" style={{ padding: '9px 18px', fontSize: '11px' }}>
            Search
          </button>
        </form>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <label style={{ fontSize: '11px', textTransform: 'uppercase', marginRight: '6px', color: 'var(--color-text-muted)' }}>
              Response:
            </label>
            <select
              value={attendanceFilter}
              onChange={(e) => setAttendanceFilter(e.target.value)}
              className="form-input"
              style={{ padding: '8px 12px', fontSize: '13px', width: 'auto' }}
            >
              <option value="all">All Responses</option>
              <option value="attending">Attending (Yes)</option>
              <option value="declined">Declined (No)</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '11px', textTransform: 'uppercase', marginRight: '6px', color: 'var(--color-text-muted)' }}>
              Status:
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="form-input"
              style={{ padding: '8px 12px', fontSize: '13px', width: 'auto' }}
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="revoked">Revoked</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '11px', textTransform: 'uppercase', marginRight: '6px', color: 'var(--color-text-muted)' }}>
              Source:
            </label>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="form-input"
              style={{ padding: '8px 12px', fontSize: '13px', width: 'auto' }}
            >
              <option value="all">All Sources</option>
              <option value="rsvp">RSVP (Public)</option>
              <option value="admin">Admin Added</option>
            </select>
          </div>

          <button
            onClick={handleDownloadCsv}
            disabled={isExporting}
            className="btn-secondary"
            style={{ padding: '8px 16px', fontSize: '11px' }}
          >
            {isExporting ? 'Exporting...' : 'DOWNLOAD GUEST LIST (CSV)'}
          </button>
        </div>
      </div>

      {/* Guest Table */}
      <GuestTable guests={guests} onRefresh={fetchFilteredGuests} />
    </div>
  );
};
