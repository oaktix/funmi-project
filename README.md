# Fabulous Funmi @ 60: RSVP & Digital Invitation Platform

Production-ready digital invitation, RSVP management, and ticketing platform for **Funmilayo Ogunbanwo's 60th Birthday Celebration**.

## Architecture & Technology Stack

- **Framework**: Next.js 16 (App Router, React 19, TypeScript)
- **Database & Auth**: PostgreSQL via Supabase with Row Level Security (RLS)
- **Transactional Email**: Resend with PDF ticket attachment
- **Map & Geolocation**: OpenStreetMap with custom venue marker and direct navigation
- **Ticketing & QR Codes**: `pdf-lib` (pure server-side vector PDF generation) and `qrcode`
- **Design System**: Emerald (`#145A45`) & Ivory (`#F7F2E8`) editorial stationery styling

---

## 1. Local Setup Instructions

1. **Enter directory & install dependencies**:
   ```bash
   cd funmi-rsvp
   npm install
   ```

2. **Environment Variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Supabase and Resend credentials:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase Anon Public Key
   - `SUPABASE_SERVICE_ROLE_KEY`: Supabase Service Role Key (kept strictly server-side)
   - `RESEND_API_KEY`: Resend API Key for dispatching email invitations
   - `RESEND_FROM_EMAIL`: Verified sender address (e.g. `invitations@yourdomain.com`)
   - `ADMIN_EMAIL`: Designated administrator email for server authorization
   - `NEXT_PUBLIC_APP_URL`: App URL (`http://localhost:3000` or production Vercel URL)

3. **Database Migration**:
   Run the migration script located at:
   `supabase/migrations/20270127000000_init_funmi_rsvp.sql`
   in your Supabase SQL Editor. It creates:
   - `guest_status` and `guest_source` ENUM types
   - `guests` table with indexes and constraints
   - `event_settings` table
   - `guest_id_seq` and `generate_next_guest_id()` function (formats `FF60-0001`, `FF60-0002`, etc.)
   - Strict Row Level Security (RLS) policies

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 2. Key Routes & Features

- `/`: Public invitation webpage with Hero, Countdown, Event Particulars, Gallery, OpenStreetMap Directions, and Public RSVP Form.
- `/ticket/[guestId]`: Secure, individual digital ticket page displaying the guest name, formatted Guest ID, QR code, event specifics, and PDF download button.
- `/api/ticket/[guestId]`: Pure server-side vector PDF generation endpoint (`pdf-lib`).
- `/admin/login`: Admin sign-in interface styled in Emerald & Ivory.
- `/admin`: Overview console featuring real-time statistics directly from Supabase (Total Guests, Pending RSVPs, Approved, Rejected, Revoked).
- `/admin/pending`: Dedicated approval queue for public RSVPs.
- `/admin/guests`: Searchable and filterable guest registry with live CSV export (`DOWNLOAD GUEST LIST`).
- `/admin/add-guest`: Interface to manually add an approved guest, automatically creating their Guest ID, QR payload, PDF ticket, and sending the Resend invitation email.
- `/admin/guests/[id]`: Full guest detail sheet with timestamps and audit trail.

---

## 3. Atomic Approval Flow & Idempotency

When an administrator approves a guest or adds one manually:
1. Verifies the guest is currently in `pending` status.
2. Atomically issues the next sequential Guest ID (`FF60-XXXX`).
3. Generates the QR code payload (`Fabulous Funmi @ 60`, Guest ID, Guest Name).
4. Generates a server-side vector PDF ticket styled in Emerald & Ivory.
5. Saves ticket information and updates guest state to `approved`.
6. Sends the official email invitation via Resend with the PDF ticket attached.
7. Subsequent accidental double-clicks reuse the existing Guest ID and prevent duplicate tickets or emails.
