// app/page.tsx
// This is a SERVER COMPONENT — runs on the server, fetches data from Supabase

// app/page.tsx
import { supabase } from '@/lib/supabase';
import { Course } from '@/types';
import { Sidebar } from '@/components/Sidebar';
import { BentoGrid } from '@/components/BentoGrid';

async function getCourses(): Promise<{ data: Course[] | null; error: string | null }> {
  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });
    if (error) return { data: null, error: error.message };
    return { data, error: null };
  } catch (err) {
    return { data: null, error: 'Failed to connect to database' };
  }
}

export default async function DashboardPage() {
  const { data: courses, error } = await getCourses();
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: '#050508' }}>
      <Sidebar />
      <main style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
        {error && (
          <div style={{ marginBottom: '24px', padding: '16px', borderRadius: '12px', backgroundColor: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5', fontSize: '14px' }}>
            ⚠ Database error: {error}. Showing fallback data.
          </div>
        )}
        <BentoGrid courses={courses} />
      </main>
    </div>
  );
}