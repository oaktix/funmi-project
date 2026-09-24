-- ==============================================================================
-- FABULOUS FUNMI @ 60: ADD ATTENDANCE COLUMN MIGRATION
-- Adds attendance response field ('attending' vs 'declined') to guests table
-- ==============================================================================

ALTER TABLE guests 
ADD COLUMN IF NOT EXISTS attendance TEXT NOT NULL DEFAULT 'attending';

-- Create index on attendance for fast filtering
CREATE INDEX IF NOT EXISTS idx_guests_attendance ON guests (attendance);

