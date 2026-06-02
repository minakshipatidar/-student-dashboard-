import { AnimatePresence, motion } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { Trophy, Clock, Bell, Database, BarChart3, Sparkles } from 'lucide-react';

import ActivityTile from './components/ActivityTile';
import CourseGrid from './components/CourseGrid';
import HeroTile from './components/HeroTile';
import Sidebar from './components/Sidebar';
import SupabaseSettings from './components/SupabaseSettings';
import { coursesService } from './lib/supabase';

// Preset random messages that emit when user logs study activity focus loops
const PRESET_MOCK_ACTIONS = [
  { action: 'Completed system vulnerability benchmark audit', category: 'SECURITY' },
  { action: 'Refactored custom hooks with deep React dependencies', category: 'CODES' },
  { action: 'Indexed query performance bottlenecks on relational table schemas', category: 'POSTGRES' },
  { action: 'Verified hardware acceleration metrics inside Canvas layout views', category: 'GRAPHICS' },
  { action: 'Optimized hydration loops using server component structures', category: 'REDUX' },
  { action: 'Completed test cases on OAuth flow configurations', category: 'OAUTH' }
];

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Student core statistic metrics
  const [streak, setStreak] = useState(14);
  const [totalMinutes, setTotalMinutes] = useState(2450);
  const [xp, setXp] = useState(4580);
  const [logs, setLogs] = useState([]);

  // Calculate current computed level info based on XP boundaries (e.g. 1000 XP per level)
  const xpPerLevel = 1000;
  const currentLevel = Math.floor(xp / xpPerLevel);
  const currentLevelProgress = xp % xpPerLevel;
  const currentLevelPercentage = Math.round((currentLevelProgress / xpPerLevel) * 100);

  // Load available live courses on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const fetchedCourses = await coursesService.getCourses();
        setCourses(fetchedCourses);
      } catch (err) {
        console.error('Failed to load courses from connection endpoint:', err);
      } finally {
        setIsLoading(false);
      }
    }

    // Initialize sample logs
    const initialLogs = [
      {
        id: '1',
        time: '32m ago',
        action: 'Polished Framer Motion springs for Bento grid entry transitions',
        category: 'INTERACT'
      },
      {
        id: '2',
        time: '2h ago',
        action: 'Finished Advanced database triggers inside Supabase schema constructor',
        category: 'DATABASE'
      },
      {
        id: '3',
        time: '1d ago',
        action: 'Architected responsive CSS Grid components matching layout grids',
        category: 'STYLING'
      }
    ];
    setLogs(initialLogs);

    loadData();
  }, []);

  // Callback: Insert a new course module
  const handleAddCourse = async (title, progress, icon) => {
    try {
      const added = await coursesService.addCourse({ title, progress, icon_name: icon });
      setCourses(prev => [added, ...prev]);
      
      // Emit corresponding event stream log
      const newLog = {
        id: crypto.randomUUID(),
        time: 'Just now',
        action: `Created learning path: "${title}"`,
        category: 'CREATION'
      };
      setLogs(prev => [newLog, ...prev]);
      setXp(prev => prev + 150); // Give student custom bonus XP
    } catch (err) {
      alert('Error occurred adding path module to memory list.');
    }
  };

  // Callback: Edit completion percentage slider values
  const handleUpdateProgress = async (id, progress) => {
    try {
      const courseObj = courses.find(c => c.id === id);
      const isUpdated = await coursesService.updateCourseProgress(id, progress);
      if (isUpdated) {
        setCourses(prev => prev.map(c => c.id === id ? { ...c, progress } : c));
        
        // Emit log
        if (courseObj) {
          const newLog = {
            id: crypto.randomUUID(),
            time: 'Just now',
            action: `Set progress on "${courseObj.title}" to ${progress}%`,
            category: 'PROGRESS'
          };
          setLogs(prev => [newLog, ...prev]);
        }
        setXp(prev => prev + 50); // Increment XP rewards
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Callback: Purge or delete a course
  const handleDeleteCourse = async (id) => {
    try {
      const isDeleted = await coursesService.deleteCourse(id);
      if (isDeleted) {
        setCourses(prev => prev.filter(c => c.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Callback: Rapid button log to increment study minutes instantly
  const handleLogStudyMinutes = (minutes) => {
    setTotalMinutes(prev => prev + minutes);
    setXp(prev => prev + minutes * 5); // 5 XP given per minute logged
    
    // Pick a randomized high-fidelity learning message from templates list
    const preset = PRESET_MOCK_ACTIONS[Math.floor(Math.random() * PRESET_MOCK_ACTIONS.length)];
    const newLog = {
      id: crypto.randomUUID(),
      time: 'Just now',
      action: preset.action,
      category: preset.category
    };

    setLogs(prev => [newLog, ...prev]);

    // Give a 30% chance to increment daily active streak
    if (Math.random() > 0.7) {
      setStreak(prev => prev + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Absolute top mesh glow highlights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-purple-500/[0.015] rounded-full blur-3xl pointer-events-none" />

      {/* Main outer width boundaries */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 pb-24 md:pb-6 flex flex-col md:flex-row gap-6">
        
        {/* Navigation Sidebar panel */}
        <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {/* Dynamic content rendering frame */}
        <main className="flex-1 flex flex-col gap-6" id="main-content-layout">
          
          {/* Header information utilities bar */}
          <header className="flex items-center justify-between border-b border-gray-900/60 pb-4 h-12">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-gray-500 font-semibold uppercase tracking-wider hidden sm:inline">
                TERM: LUM_ACTIVE_NODE
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4] animate-pulse hidden sm:inline" />
              <div className="font-mono text-xs text-cyan-400 font-semibold bg-cyan-950/20 border border-cyan-900/20 px-2 py-1 rounded-md">
                UTC: 2026-06-02 07:06
              </div>
            </div>

            {/* Account XP Level tracker tags */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 bg-indigo-950/20 border border-indigo-900/30 px-3 py-1 rounded-full text-xs font-mono text-indigo-400 shrink-0">
                <Trophy className="h-3.5 w-3.5" />
                <span>Level {currentLevel}</span>
              </div>

              {/* Simulated active notification alerts bell */}
              <button className="p-2 rounded-xl bg-gray-900/40 hover:bg-slate-900 border border-gray-900 hover:border-gray-800 transition cursor-pointer relative">
                <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-red-500" />
                <Bell className="h-4 w-4 text-gray-400" />
              </button>
            </div>
          </header>

          {/* Render Active selected Tab with buttery transitions */}
          <AnimatePresence mode="wait">
            <motion.section
              key={currentTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              
              {/* TAB 1: BENTO GRID VIEW */}
              {currentTab === 'dashboard' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column (8 of 12 width): welcome banner & courses list */}
                  <div className="lg:col-span-8 flex flex-col gap-6">
                    <HeroTile onLogStudy={handleLogStudyMinutes} streak={streak} />
                    <CourseGrid
                      courses={courses}
                      isLoading={isLoading}
                      onAddCourse={handleAddCourse}
                      onUpdateCourseProgress={handleUpdateProgress}
                      onDeleteCourse={handleDeleteCourse}
                      isDemo={coursesService.isDemoMode}
                    />
                  </div>

                  {/* Right Column (4 of 12 width): quick stats widgets */}
                  <div className="lg:col-span-4 flex flex-col gap-6">
                    
                    {/* Academic level & Focus hours progress tiles */}
                    <div className="grid grid-cols-2 gap-4">
                      
                      {/* XP Tile */}
                      <div className="bg-gray-950/60 border border-gray-900 rounded-xl p-4 flex flex-col justify-between h-28 relative overflow-hidden group">
                        <div className="flex items-center justify-between text-gray-500">
                          <span className="font-mono text-[9px] uppercase tracking-wider font-bold">Academic XP</span>
                          <span className="bg-emerald-950 text-emerald-400 font-mono text-[9px] font-semibold px-1 rounded">LVL UP</span>
                        </div>
                        <div>
                          <div className="font-display font-medium text-xl text-gray-100">{xp - (currentLevel * 1000)} / 1000</div>
                          <p className="font-sans text-[10px] text-gray-500 mt-1 uppercase font-mono">{currentLevelPercentage}% toward boundary</p>
                        </div>
                        <div className="absolute bottom-0 inset-x-0 h-1 bg-slate-900">
                          <div className="h-full bg-emerald-500" style={{ width: `${currentLevelPercentage}%` }} />
                        </div>
                      </div>

                      {/* Hours Tile */}
                      <div className="bg-gray-950/60 border border-gray-900 rounded-xl p-4 flex flex-col justify-between h-28 relative overflow-hidden group">
                        <div className="flex items-center justify-between text-gray-500">
                          <span className="font-mono text-[9px] uppercase tracking-wider font-bold">Focus Hours</span>
                          <Clock className="h-3.5 w-3.5 text-cyan-400" />
                        </div>
                        <div>
                          <div className="font-display font-medium text-xl text-cyan-400">{(totalMinutes / 60).toFixed(1)} <span className="text-xs text-gray-500">hrs</span></div>
                          <p className="font-sans text-[10px] text-gray-500 mt-1 uppercase font-mono">{totalMinutes} verified mins</p>
                        </div>
                      </div>

                    </div>

                    {/* Contribution Calendar Graph heatmap matrix widget */}
                    <ActivityTile logs={logs} />

                    {/* Database status information snippet widget */}
                    <div className="bg-gradient-to-br from-[#020617] to-slate-950/80 border border-slate-900 rounded-2xl p-4.5 space-y-3 relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-gray-500 uppercase font-semibold">System configuration</span>
                        <Database className="h-3.5 w-3.5 text-indigo-400" />
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="font-display font-semibold text-xs text-slate-200">Database Engine: Supabase</h4>
                        <p className="font-sans text-[11px] text-gray-500 leading-snug">
                          Your prototype has automatic local fallbacks. Click the <strong className="text-cyan-400 cursor-pointer hover:underline" onClick={() => setCurrentTab('supabase')}>Supabase SQL</strong> configuration tab to read database installation setup.
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 2: COURSES ADMINISTRATION DB LIST */}
              {currentTab === 'courses' && (
                <div className="bg-gray-950/40 border border-gray-900 rounded-2xl p-6 space-y-6">
                  <div className="border-b border-gray-900 pb-4 space-y-1">
                    <h2 className="font-display font-semibold text-xl text-gray-100">Database Courses Administration</h2>
                    <p className="font-sans text-xs text-gray-500">Direct tabular mapping reflecting state and database tables payload</p>
                  </div>
                  
                  <CourseGrid
                    courses={courses}
                    isLoading={isLoading}
                    onAddCourse={handleAddCourse}
                    onUpdateCourseProgress={handleUpdateProgress}
                    onDeleteCourse={handleDeleteCourse}
                    isDemo={coursesService.isDemoMode}
                  />
                </div>
              )}

              {/* TAB 3: STATS PERFORMANCE ANALYTICS */}
              {currentTab === 'analytics' && (
                <div className="bg-[#020617] border border-slate-900 rounded-2xl p-6 space-y-6">
                  <div className="border-b border-gray-900 pb-4 space-y-1">
                    <h2 className="font-display font-semibold text-xl text-gray-100">Student Study Analytics</h2>
                    <p className="font-sans text-xs text-gray-500 flex items-center gap-1">
                      <BarChart3 className="h-3.5 w-3.5 text-cyan-400" /> Fully responsive reports computed over client focus records
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 space-y-2">
                      <span className="text-gray-500 font-mono text-[9px] uppercase font-bold block">Efficiency Ratio</span>
                      <h4 className="font-display font-bold text-2xl text-emerald-400">92.4%</h4>
                      <p className="text-[11px] text-gray-600">Calculated based on core milestone logs</p>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 space-y-2">
                      <span className="text-gray-500 font-mono text-[9px] uppercase font-bold block">Active Streaks</span>
                      <h4 className="font-display font-bold text-2xl text-cyan-400">{streak} Days</h4>
                      <p className="text-[11px] text-gray-600">Requires minimum 15 minute daily activity logs</p>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 space-y-2">
                      <span className="text-gray-500 font-mono text-[9px] uppercase font-bold block">Level Status</span>
                      <h4 className="font-display font-bold text-2xl text-indigo-400">Rank {currentLevel} (&quot;Scribe&quot;)</h4>
                      <p className="text-[11px] text-gray-600">{xp} overall accumulated database XP</p>
                    </div>
                  </div>

                  {/* Velocity historical charts */}
                  <div className="bg-slate-950 border border-slate-900 p-5 rounded-2xl space-y-4">
                    <h3 className="font-display text-sm font-semibold text-gray-300">Bi-Weekly Velocity Metrics</h3>
                    <div className="h-32 flex items-end gap-2.5 pt-4">
                      {[65, 45, 80, 55, 90, 75, 50, 85, 95, 60].map((h, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-default">
                          <span className="opacity-0 group-hover:opacity-100 text-[9px] font-mono text-cyan-400 transition-opacity duration-200">
                            {h}h
                          </span>
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ duration: 0.5, delay: i * 0.04 }}
                            className={`w-full rounded-t-md transition-colors ${
                              i % 2 === 0 ? 'bg-cyan-500/80 group-hover:bg-cyan-400' : 'bg-indigo-500/70 group-hover:bg-indigo-400'
                            }`}
                          />
                          <span className="text-[9px] font-mono text-gray-600">W{i+1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: SUPABASE SETTINGS MONITORS */}
              {currentTab === 'supabase' && (
                <SupabaseSettings isDemo={coursesService.isDemoMode} />
              )}
            </motion.section>
          </AnimatePresence>

        </main>
      </div>
    </div>
  );
}
