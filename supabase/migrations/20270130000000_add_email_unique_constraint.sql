-- ==============================================================================
-- FABULOUS FUNMI @ 60: ADD UNIQUE CONSTRAINT ON EMAIL
-- Prevents duplicate RSVPs and fixes "multiple rows returned" error in maybeSingle()
-- ==============================================================================

-- First, check for and handle any existing duplicate emails
-- Keep the earliest record (by created_at) for each email, remove duplicates
WITH duplicates AS (
    SELECT id,
           ROW_NUMBER() OVER (PARTITION BY LOWER(email) ORDER BY created_at ASC) as rn
    FROM guests
)
DELETE FROM guests
WHERE id IN (
    SELECT id FROM duplicates WHERE rn > 1
);

-- Add unique constraint on email (case-insensitive)
CREATE UNIQUE INDEX IF NOT EXISTS idx_guests_email_unique ON guests (LOWER(email));