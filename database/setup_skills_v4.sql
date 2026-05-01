-- 1. Create Skill Categories table
CREATE TABLE IF NOT EXISTS skill_categories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    position TEXT DEFAULT 'left' CHECK (position IN ('left', 'right', 'center')),
    display_order INTEGER DEFAULT 0,
    icon_name TEXT,          -- e.g. 'brain', 'database', 'cpu' — mapped to react-icons in UI
    description TEXT,        -- Optional rich description shown on the card
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Add new columns to existing table (safe to run multiple times)
ALTER TABLE skill_categories ADD COLUMN IF NOT EXISTS icon_name TEXT;
ALTER TABLE skill_categories ADD COLUMN IF NOT EXISTS description TEXT;

INSERT INTO skill_categories (name, position, display_order, icon_name) VALUES 
('Frontend', 'left', 1, 'monitor'),
('Backend', 'right', 2, 'server'),
('Machine Learning', 'left', 3, 'brain'),
('DevOps & Tools', 'right', 4, 'cpu'),
('General', 'center', 5, 'layers')
ON CONFLICT DO NOTHING;

-- 2. Add Category Reference and Metadata to Skills table
ALTER TABLE skills ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES skill_categories(id) ON DELETE SET NULL;
ALTER TABLE skills ADD COLUMN IF NOT EXISTS level TEXT DEFAULT 'Intermediate'; -- Beginner, Intermediate, Advanced
ALTER TABLE skills ADD COLUMN IF NOT EXISTS priority INTEGER DEFAULT 0;
ALTER TABLE skills ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT false;

-- 3. Enable RLS
ALTER TABLE skill_categories ENABLE ROW LEVEL SECURITY;

-- 4. Policies for Categories
DROP POLICY IF EXISTS "Categories are viewable by everyone" ON skill_categories;
CREATE POLICY "Categories are viewable by everyone" ON skill_categories
    FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins can manage categories" ON skill_categories;
CREATE POLICY "Admins can manage categories" ON skill_categories
    FOR ALL USING (auth.role() = 'authenticated');
