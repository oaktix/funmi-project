-- ==============================================================================
-- FABULOUS FUNMI @ 60: DATABASE SCHEMA & MIGRATION
-- Single Birthday Event Production RSVP & Digital Invitation Platform
-- ==============================================================================

-- 1. Create Enums
DO $$ BEGIN
    CREATE TYPE guest_status AS ENUM ('pending', 'approved', 'rejected', 'revoked');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE guest_source AS ENUM ('rsvp', 'admin');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. Sequence for Human-Readable Guest ID (Format: FF60-0001, FF60-0002, ...)
CREATE SEQUENCE IF NOT EXISTS guest_id_seq START WITH 1 INCREMENT BY 1;

-- 3. Create Guests Table
CREATE TABLE IF NOT EXISTS guests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    guest_id TEXT UNIQUE, -- Assigned upon approval or manual admin addition
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    status guest_status NOT NULL DEFAULT 'pending',
    source guest_source NOT NULL DEFAULT 'rsvp',
    qr_payload TEXT,
    ticket_path TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    approved_at TIMESTAMPTZ,
    rejected_at TIMESTAMPTZ,
    revoked_at TIMESTAMPTZ,
    last_email_sent_at TIMESTAMPTZ,
    email_error TEXT
);

-- 4. Create Event Settings Table (for configurable event details)
CREATE TABLE IF NOT EXISTS event_settings (
    id TEXT PRIMARY KEY DEFAULT 'current_event',
    event_name TEXT NOT NULL DEFAULT 'FUNMILAYO OGUNBANWO''S 60TH BIRTHDAY',
    headline TEXT NOT NULL DEFAULT 'FABULOUS FUNMI @ 60',
    celebrant_name TEXT NOT NULL DEFAULT 'Funmilayo Ogunbanwo',
    event_date TEXT NOT NULL DEFAULT 'January 27, 2027',
    event_time TEXT NOT NULL DEFAULT '12:00 PM WAT',
    event_iso_datetime TIMESTAMPTZ NOT NULL DEFAULT '2027-01-27T11:00:00Z', -- 12:00 PM WAT is UTC+1
    venue_name TEXT NOT NULL DEFAULT 'International Conference Centre Ibadan',
    venue_address TEXT NOT NULL DEFAULT 'Beside University of Ibadan Second Gate, UI, Ibadan',
    latitude DOUBLE PRECISION NOT NULL DEFAULT 7.4475,
    longitude DOUBLE PRECISION NOT NULL DEFAULT 3.8967,
    directions_url TEXT NOT NULL DEFAULT 'https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=%3B7.4475%2C3.8967',
    hero_image_url TEXT NOT NULL DEFAULT '/images/celebrant-portrait.jpg',
    theme_primary TEXT NOT NULL DEFAULT '#145A45',
    theme_background TEXT NOT NULL DEFAULT '#F7F2E8',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed initial event settings if absent
INSERT INTO event_settings (id)
VALUES ('current_event')
ON CONFLICT (id) DO NOTHING;

-- 5. Helper Function to generate next formatted Guest ID
CREATE OR REPLACE FUNCTION generate_next_guest_id()
RETURNS TEXT AS $$
DECLARE
    next_num INTEGER;
    formatted_id TEXT;
BEGIN
    next_num := nextval('guest_id_seq');
    formatted_id := 'FF60-' || LPAD(next_num::TEXT, 4, '0');
    RETURN formatted_id;
END;
$$ LANGUAGE plpgsql;

-- 6. Indexes for Performance and Integrity
CREATE INDEX IF NOT EXISTS idx_guests_email ON guests (LOWER(email));
CREATE INDEX IF NOT EXISTS idx_guests_status ON guests (status);
CREATE INDEX IF NOT EXISTS idx_guests_guest_id ON guests (guest_id);
CREATE INDEX IF NOT EXISTS idx_guests_created_at ON guests (created_at DESC);

-- 7. Enable Row Level Security (RLS)
ALTER TABLE guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_settings ENABLE ROW LEVEL SECURITY;

-- 8. RLS Policies
-- Event Settings: Readable by everyone (public website needs event info)
CREATE POLICY "Public read access to event_settings"
    ON event_settings FOR SELECT
    TO anon, authenticated
    USING (true);

-- Event Settings: Modifiable only by authenticated users (or service role)
CREATE POLICY "Authenticated users can update event_settings"
    ON event_settings FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Guests table: Public cannot select any rows directly.
-- Public guests cannot see other guests' records or query the table.
-- Individual approved ticket lookup is performed through controlled server action / route handler.
-- Service role has full access by default. Authenticated admin access can select and update.
CREATE POLICY "Admins full access to guests"
    ON guests FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 9. Storage Bucket for Private PDF Tickets
-- (Can be created in Supabase Dashboard or via Storage API: 'tickets')
INSERT INTO storage.buckets (id, name, public)
VALUES ('tickets', 'tickets', false)
ON CONFLICT (id) DO NOTHING;
