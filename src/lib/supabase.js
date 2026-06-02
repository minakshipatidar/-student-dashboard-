import { createClient } from '@supabase/supabase-js';

// 1. READ CONFIGURATION KEYS FROM VITE ENVIRONMENT
// In Vite, client-side configuration variables are prefixed with "VITE_"
const meta = import.meta;
const SUPABASE_URL = (meta.env?.VITE_SUPABASE_URL || '').trim();
const SUPABASE_ANON_KEY = (meta.env?.VITE_SUPABASE_ANON_KEY || '').trim();

// 2. CHECK IF DATABASE KEYS ARE ACTIVE
// If keys are blank or are placeholder values, we will fall back to local browser storage
const isConfigured = 
  SUPABASE_URL && 
  SUPABASE_ANON_KEY && 
  !SUPABASE_URL.includes('your-supabase-url') && 
  !SUPABASE_ANON_KEY.includes('your-supabase-key');

// Initialize the real Supabase client if configured, otherwise null
export const supabase = isConfigured 
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) 
  : null;

// 3. MOCK LEARNING PATHWAYS DATA
// These course paths show up right away to demonstrate the interface immediately.
const MOCK_COURSES = [
  {
    id: 'f87a32b9-ebd2-4309-847e-8c3b708cf69a',
    title: 'Advanced React Design Patterns & Performance',
    progress: 88,
    icon_name: 'Cpu',
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'a12b43c8-f901-4be1-90c2-51a8a25c61ef',
    title: 'Interactive Animation with Framer Motion',
    progress: 65,
    icon_name: 'Sparkles',
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'b56c78d9-0123-4567-89ab-cdef01234567',
    title: 'Data Visualizations with D3.js and Recharts',
    progress: 42,
    icon_name: 'BarChart3',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'c90d12e3-4567-89ab-cdef-0123456789ab',
    title: 'PostgreSQL Advanced Constraints & Security Rules',
    progress: 15,
    icon_name: 'Database',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// 4. DATABASE API SERVICE (EASY FOR BEGINNERS TO EXTEND)
// If supabase exists, we talk to PostgreSQL. Otherwise, we read/write to localStorage.
export const coursesService = {
  isDemoMode: !isConfigured,
  
  // FETCH ALL COURSES
  async getCourses() {
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('courses')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (error) {
          console.warn('Supabase error, using local fallback:', error.message);
          return this.getLocalCourses();
        }
        return data || [];
      } catch (err) {
        console.warn('Failed to reach Supabase server, using local fallback:', err);
        return this.getLocalCourses();
      }
    } else {
      return this.getLocalCourses();
    }
  },

  // INSERT NEW COURSE
  async addCourse(course) {
    const newCourse = {
      ...course,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('courses')
          .insert([newCourse])
          .select();
        
        if (error) {
          console.warn('Supabase save error, writing locally:', error.message);
          return this.saveLocalCourse(newCourse);
        }
        return data?.[0] || newCourse;
      } catch (err) {
        console.warn('Failed to write to Supabase, writing locally:', err);
        return this.saveLocalCourse(newCourse);
      }
    } else {
      return this.saveLocalCourse(newCourse);
    }
  },

  // UPDATE COURSE PROGRESS (e.g. 0 to 100)
  async updateCourseProgress(id, progress) {
    if (supabase) {
      try {
        const { error } = await supabase
          .from('courses')
          .update({ progress })
          .eq('id', id);
        
        if (error) {
          console.warn('Supabase update error, modifying locally:', error.message);
          return this.updateLocalCourseProgress(id, progress);
        }
        return true;
      } catch (err) {
        return this.updateLocalCourseProgress(id, progress);
      }
    } else {
      return this.updateLocalCourseProgress(id, progress);
    }
  },

  // REMOVE COURSE MODULE
  async deleteCourse(id) {
    if (supabase) {
      try {
        const { error } = await supabase
          .from('courses')
          .delete()
          .eq('id', id);
        
        if (error) {
          console.warn('Supabase delete error, purging locally:', error.message);
          return this.deleteLocalCourse(id);
        }
        return true;
      } catch (err) {
        return this.deleteLocalCourse(id);
      }
    } else {
      return this.deleteLocalCourse(id);
    }
  },

  // ==========================================
  // BROWSER LOCAL STORAGE METHODS (FALLBACKS)
  // ==========================================
  getLocalCourses() {
    const list = localStorage.getItem('learning_dashboard_courses');
    if (!list) {
      localStorage.setItem('learning_dashboard_courses', JSON.stringify(MOCK_COURSES));
      return MOCK_COURSES;
    }
    try {
      return JSON.parse(list);
    } catch {
      return MOCK_COURSES;
    }
  },

  saveLocalCourse(course) {
    const list = this.getLocalCourses();
    const updatedList = [course, ...list];
    localStorage.setItem('learning_dashboard_courses', JSON.stringify(updatedList));
    return course;
  },

  updateLocalCourseProgress(id, progress) {
    const list = this.getLocalCourses();
    const updatedList = list.map(c => c.id === id ? { ...c, progress } : c);
    localStorage.setItem('learning_dashboard_courses', JSON.stringify(updatedList));
    return true;
  },

  deleteLocalCourse(id) {
    const list = this.getLocalCourses();
    const updatedList = list.filter(c => c.id !== id);
    localStorage.setItem('learning_dashboard_courses', JSON.stringify(updatedList));
    return true;
  }
};

// SQL setup query for the user to copy/paste in Supabase Editor
export const SQL_SEED_QUERY = `-- 1. Create the courses table
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null default 'Cpu',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Row Level Security (RLS)
alter table public.courses enable row level security;

-- 3. Create a public read/write policy
create policy "Allow public read and write access" 
on public.courses
for all
using (true);

-- 4. Seed initial high-fidelity education rows
insert into public.courses (title, progress, icon_name) values
('Advanced React Design Patterns & Performance', 88, 'Cpu'),
('Interactive Animation with Framer Motion', 65, 'Sparkles'),
('Data Visualizations with D3.js and Recharts', 42, 'BarChart3'),
('PostgreSQL Advanced Constraints & Security Rules', 15, 'Database');
`;
