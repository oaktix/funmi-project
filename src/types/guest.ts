export type GuestStatus = 'pending' | 'approved' | 'rejected' | 'revoked';
export type GuestSource = 'rsvp' | 'admin';
export type AttendanceOption = 'attending' | 'declined';

export interface Guest {
  id: string;
  guest_id: string | null;
  full_name: string;
  email: string;
  phone: string;
  status: GuestStatus;
  source: GuestSource;
  attendance?: AttendanceOption;
  guest_of?: string | null;
  qr_payload: string | null;
  ticket_path: string | null;
  created_at: string;
  approved_at: string | null;
  rejected_at: string | null;
  revoked_at: string | null;
  last_email_sent_at: string | null;
  email_error: string | null;
}

export interface RSVPFormData {
  fullName: string;
  email: string;
  phone: string;
  guestOf?: string;
  attendance?: AttendanceOption;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface DashboardStats {
  totalGuests: number;
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
  revokedCount: number;
  attendingCount: number;
  declinedCount: number;
}
