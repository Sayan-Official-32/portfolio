const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY);

async function checkSchema() {
  console.log('Checking skill_categories table...');
  const { data, error } = await supabase.from('skill_categories').select('*').limit(1);
  if (error) {
    console.error('Error fetching categories:', error);
  } else {
    console.log('Categories data (schema check):', data);
  }

  console.log('Checking skills table columns...');
  const { data: skillsData, error: skillsError } = await supabase.from('skills').select('*').limit(1);
  if (skillsError) {
    console.error('Error fetching skills:', skillsError);
  } else {
    console.log('Skills data (schema check):', skillsData);
  }
}

checkSchema();
