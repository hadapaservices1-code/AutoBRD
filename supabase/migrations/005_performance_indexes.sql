-- Additional performance indexes for optimized queries
-- NOTE: Run migration 004_add_enterprise_fields.sql first to add the required columns
-- This migration should be run AFTER 004_add_enterprise_fields.sql

-- Composite index for session lookups with status
CREATE INDEX IF NOT EXISTS idx_brd_sessions_user_status ON brd_sessions(user_id, status);

-- Index for customer expectations lookups
CREATE INDEX IF NOT EXISTS idx_customer_expectations_session_id ON customer_expectations(session_id);

-- Index for generated documents lookups by type
CREATE INDEX IF NOT EXISTS idx_generated_documents_session_type ON generated_documents(session_id, document_type);

-- Index for client responses composite lookup
CREATE INDEX IF NOT EXISTS idx_client_responses_session_question ON client_responses(session_id, question_id);

-- Index for updated_at for sorting
CREATE INDEX IF NOT EXISTS idx_brd_sessions_updated_at ON brd_sessions(updated_at DESC);

-- GIN indexes for JSONB columns to speed up JSON queries
-- Only create indexes for columns that exist (requirements always exists, others added in migration 004)
CREATE INDEX IF NOT EXISTS idx_brd_analyses_requirements_gin ON brd_analyses USING GIN (requirements);

-- These indexes will only be created if the columns exist (added in migration 004)
DO $$
BEGIN
  -- Check if stakeholders column exists before creating index
  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'brd_analyses' AND column_name = 'stakeholders'
  ) THEN
    CREATE INDEX IF NOT EXISTS idx_brd_analyses_stakeholders_gin ON brd_analyses USING GIN (stakeholders);
  END IF;

  -- Check if risks column exists before creating index
  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'brd_analyses' AND column_name = 'risks'
  ) THEN
    CREATE INDEX IF NOT EXISTS idx_brd_analyses_risks_gin ON brd_analyses USING GIN (risks);
  END IF;
END $$;

