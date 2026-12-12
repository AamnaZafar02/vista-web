import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://esgeooopidvuwthyhmpf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzZ2Vvb29waWR2dXd0aHlobXBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4NzQyMDUsImV4cCI6MjA5MzQ1MDIwNX0.gclLPJM8X1oDUeQGJ9R9y4dvEK9DGqZnluLxWJbsTcY';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const test = async () => {
  const { data, error } = await supabase.from('projects').select('*');
  console.log('Error:', error);
  console.log('Count:', data?.length);
  if (data && data.length > 0) {
    console.log('First Project:', data[0]);
    console.log('Categories in DB:', [...new Set(data.map(p => p.category))]);
  } else {
    console.log('No projects found in DB.');
  }
};
test();
