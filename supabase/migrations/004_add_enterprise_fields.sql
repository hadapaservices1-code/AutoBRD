-- Add enterprise-level analysis fields to brd_analyses table
-- These fields store detailed analysis data as JSONB

ALTER TABLE brd_analyses 
ADD COLUMN IF NOT EXISTS stakeholders JSONB,
ADD COLUMN IF NOT EXISTS risks JSONB,
ADD COLUMN IF NOT EXISTS compliance_requirements JSONB,
ADD COLUMN IF NOT EXISTS integration_points JSONB,
ADD COLUMN IF NOT EXISTS performance_metrics JSONB,
ADD COLUMN IF NOT EXISTS assumptions JSONB,
ADD COLUMN IF NOT EXISTS constraints JSONB,
ADD COLUMN IF NOT EXISTS timeline_phases JSONB,
ADD COLUMN IF NOT EXISTS resource_requirements JSONB;

