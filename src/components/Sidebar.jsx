import { LayoutGrid, BookOpen, Database, BarChart3, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

// Sidebar component: Accepts selected tab state and standard callback setter function
export default function Sidebar({ currentTab, setCurrentTab }) {
  const menuItems = [
    { id: 'dashboard', label: 'Bento Grid', icon: LayoutGrid, desc: 'Student home' },
    { id: 'courses', label: 'Courses DB', icon: BookOpen, desc: 'Supabase list' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, desc: 'Study reports' },
    { id: 'supabase', label: 'Supabase SQL', icon: Database, desc: 'Schema tool' }
  ];

  return (
    <>
      {/* Sidebar for Desktop (> 1024px) & Tablet (768px - 1024px) */}
      <aside className="hidden md:flex flex-col h-[calc(100vh-2rem)] sticky top-4 w-20 lg:w-64 bg-gray-950/80 backdrop-blur-md border border-gray-900 rounded-2xl p-4 transition-all duration-300 shadow-2xl justify-between">
        <div className="flex flex-col gap-8">
          
          {/* Logo / Branding */}
          <div className="flex items-center gap-3 px-2 py-1">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)] shrink-0">
              <Sparkles className="h-5 w-5 text-white animate-pulse" />
            </div>
            <div className="hidden lg:flex flex-col">
              <span className="font-display font-bold text-sm tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-300">
                LUMINA
              </span>
              <span className="font-mono text-[9px] text-cyan-400 font-semibold tracking-widest uppercase">
                V3 PROTO
              </span>
            </div>
          </div>

          {/* Navigation Menu Links */}
          <nav className="flex flex-col gap-1.5" aria-label="Main Navigation">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              
              return (
                <button
                  key={item.id}
                  id={`sidebar-item-${item.id}`}
                  onClick={() => setCurrentTab(item.id)}
                  className={`relative flex items-center gap-3.5 px-3.5 py-3 rounded-xl font-sans text-sm font-medium transition-colors duration-200 outline-none w-full text-left group shrink-0 ${
                    isActive ? 'text-cyan-400 font-semibold' : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {/* Framer Motion LayoutId Highlight slider (very beginner-friendly layout animation) */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebarActiveBackground"
                      className="absolute inset-0 bg-cyan-950/40 border border-cyan-800/30 rounded-xl"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}

                  <Icon className={`h-5 w-5 shrink-0 transition-transform duration-300 relative z-10 ${
                    isActive ? 'text-cyan-400' : 'text-gray-400 group-hover:scale-110 group-hover:text-cyan-400'
                  }`} />
                  
                  <div className="hidden lg:flex flex-col relative z-10 leading-tight">
                    <span className="text-sm font-medium">{item.label}</span>
                    <span className="text-[10px] text-gray-500 font-normal">{item.desc}</span>
                  </div>

                  {/* Hover tooltip when sidebar collapses into icon-only mode in Tablet dimensions */}
                  <span className="absolute left-16 hidden group-hover:block lg:group-hover:hidden bg-gray-900 text-white font-mono text-[10px] px-2 py-1 rounded border border-gray-800 pointer-events-none whitespace-nowrap shadow-lg z-50">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Stats/Level Avatar Section */}
        <div className="flex items-center gap-3 p-1.5 bg-gray-900/40 border border-gray-900/60 rounded-xl">
          <div className="relative">
            <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-gray-950 animate-pulse" />
            <div className="h-9 w-9 rounded-lg bg-indigo-950 border border-indigo-800/50 flex items-center justify-center text-indigo-200 font-display font-medium text-sm">
              AI
            </div>
          </div>
          <div className="hidden lg:flex flex-col truncate leading-tight">
            <span className="text-xs font-semibold text-gray-200">Alex Ingram</span>
            <span className="text-[9px] text-cyan-400 font-mono tracking-wider">LEVEL 4 - SEEKER</span>
          </div>
        </div>
      </aside>

      {/* Navigation for Mobile screens moving to bottom bar dynamically */}
      <nav 
        className="md:hidden fixed bottom-4 left-4 right-4 bg-gray-950/80 backdrop-blur-lg border border-gray-900 rounded-2xl px-4 py-2.5 flex justify-between items-center z-50 shadow-2xl"
        aria-label="Mobile Navigation"
      >
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-200 ${
                isActive ? 'text-cyan-400' : 'text-gray-500'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="mobileActiveBackground"
                  className="absolute inset-0 bg-cyan-950/30 border border-cyan-800/20 rounded-xl"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
              <Icon className="h-5 w-5 relative z-10 mb-0.5" />
              <span className="font-sans text-[9px] font-medium relative z-10">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
