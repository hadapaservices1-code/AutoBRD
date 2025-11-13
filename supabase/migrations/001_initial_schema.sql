-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- BRD Sessions table
CREATE TABLE IF NOT EXISTS brd_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'uploaded' CHECK (status IN ('uploaded', 'analyzing', 'reviewing', 'collecting_expectations', 'collecting_responses', 'generating', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- BRD Documents table
CREATE TABLE IF NOT EXISTS brd_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES brd_sessions(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  storage_path TEXT NOT NULL,
  raw_content TEXT,
  parsed_content JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- BRD Analysis table
CREATE TABLE IF NOT EXISTS brd_analyses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES brd_sessions(id) ON DELETE CASCADE,
  requirements JSONB,
  missing_info_questions JSONB,
  consistency_issues JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Customer Expectations table
CREATE TABLE IF NOT EXISTS customer_expectations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES brd_sessions(id) ON DELETE CASCADE,
  expectations JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Client Responses table
CREATE TABLE IF NOT EXISTS client_responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES brd_sessions(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  response TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(session_id, question_id)
);

-- Generated Documents table
CREATE TABLE IF NOT EXISTS generated_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES brd_sessions(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL CHECK (document_type IN ('brd', 'tdd')),
  content TEXT NOT NULL,
  storage_path TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_brd_sessions_user_id ON brd_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_brd_sessions_status ON brd_sessions(status);
CREATE INDEX IF NOT EXISTS idx_brd_documents_session_id ON brd_documents(session_id);
CREATE INDEX IF NOT EXISTS idx_brd_analyses_session_id ON brd_analyses(session_id);
CREATE INDEX IF NOT EXISTS idx_client_responses_session_id ON client_responses(session_id);

-- RLS Policies
ALTER TABLE brd_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE brd_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE brd_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_expectations ENABLE ROW LEVEL SECURITY;
ALTER TABLE client_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_documents ENABLE ROW LEVEL SECURITY;

-- Policies: Users can only access their own sessions
DROP POLICY IF EXISTS "Users can view own sessions" ON brd_sessions;
CREATE POLICY "Users can view own sessions" ON brd_sessions
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own sessions" ON brd_sessions;
CREATE POLICY "Users can insert own sessions" ON brd_sessions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own sessions" ON brd_sessions;
CREATE POLICY "Users can update own sessions" ON brd_sessions
  FOR UPDATE USING (auth.uid() = user_id);

-- Similar policies for other tables
DROP POLICY IF EXISTS "Users can view own documents" ON brd_documents;
CREATE POLICY "Users can view own documents" ON brd_documents
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM brd_sessions WHERE id = brd_documents.session_id AND user_id = auth.uid())
  );

DROP POLICY IF EXISTS "Users can insert own documents" ON brd_documents;
CREATE POLICY "Users can insert own documents" ON brd_documents
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM brd_sessions WHERE id = brd_documents.session_id AND user_id = auth.uid())
  );

-- Similar policies for analyses, expectations, responses, and generated_documents
DROP POLICY IF EXISTS "Users can manage own analyses" ON brd_analyses;
CREATE POLICY "Users can manage own analyses" ON brd_analyses
  FOR ALL USING (
    EXISTS (SELECT 1 FROM brd_sessions WHERE id = brd_analyses.session_id AND user_id = auth.uid())
  );

DROP POLICY IF EXISTS "Users can manage own expectations" ON customer_expectations;
CREATE POLICY "Users can manage own expectations" ON customer_expectations
  FOR ALL USING (
    EXISTS (SELECT 1 FROM brd_sessions WHERE id = customer_expectations.session_id AND user_id = auth.uid())
  );

DROP POLICY IF EXISTS "Users can manage own responses" ON client_responses;
CREATE POLICY "Users can manage own responses" ON client_responses
  FOR ALL USING (
    EXISTS (SELECT 1 FROM brd_sessions WHERE id = client_responses.session_id AND user_id = auth.uid())
  );

DROP POLICY IF EXISTS "Users can manage own generated documents" ON generated_documents;
CREATE POLICY "Users can manage own generated documents" ON generated_documents
  FOR ALL USING (
    EXISTS (SELECT 1 FROM brd_sessions WHERE id = generated_documents.session_id AND user_id = auth.uid())
  );

-- Storage bucket for BRD documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('brd-documents', 'brd-documents', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies: Authenticated users can manage files in brd-documents bucket
-- Access control is enforced at the application level through session ownership
DROP POLICY IF EXISTS "Authenticated users can upload documents" ON storage.objects;
CREATE POLICY "Authenticated users can upload documents" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'brd-documents' AND
    auth.role() = 'authenticated'
  );

DROP POLICY IF EXISTS "Authenticated users can view documents" ON storage.objects;
CREATE POLICY "Authenticated users can view documents" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'brd-documents' AND
    auth.role() = 'authenticated'
  );

DROP POLICY IF EXISTS "Authenticated users can delete documents" ON storage.objects;
CREATE POLICY "Authenticated users can delete documents" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'brd-documents' AND
    auth.role() = 'authenticated'
  );

