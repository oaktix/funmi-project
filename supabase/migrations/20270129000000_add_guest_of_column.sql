-- ==============================================================================
-- FABULOUS FUNMI @ 60: ADD GUEST_OF COLUMN MIGRATION
-- Adds optional 'guest_of' column to record relationships/inviting hosts
-- ==============================================================================

ALTER TABLE guests 
ADD COLUMN IF NOT EXISTS guest_of TEXT;

-- Create index on guest_of for filtering and searching
CREATE INDEX IF NOT EXISTS idx_guests_guest_of ON guests (guest_of);
