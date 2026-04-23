-- ============================================================
-- Education Table Setup
-- Run this in your Supabase SQL Editor
-- ============================================================

CREATE TABLE IF NOT EXISTS education (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  institution TEXT NOT NULL,
  degree TEXT NOT NULL,
  field_of_study TEXT,
  start_year TEXT NOT NULL,
  end_year TEXT,           -- NULL means "Present"
  grade TEXT,              -- e.g. "8.5 CGPA", "First Class"
  board_name TEXT,         -- e.g. "CBSE", "ICSE"
  description TEXT,
  logo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE education ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Allow public read" ON education
  FOR SELECT USING (true);

-- Only authenticated users (admin) can modify
CREATE POLICY "Allow authenticated insert" ON education
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated update" ON education
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated delete" ON education
  FOR DELETE USING (auth.role() = 'authenticated');

