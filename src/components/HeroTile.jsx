import { Flame, Sparkles, Trophy, Plus, Clock } from 'lucide-react';
import React, { useState } from 'react';

// Hero component displays welcome notes, study statistics, and rapid triggers
export default function HeroTile({ onLogStudy, streak }) {
  const [loggedToday, setLoggedToday] = useState(false);
  const weekDays = [
    { day: 'Mon', completed: true, xp: 120 },
    { day: 'Tue', completed: true, xp: 200 },
    { day: 'Wed', completed: true, xp: 150 },
    { day: 'Thu', completed: false, xp: 0 },
    { day: 'Fri', completed: false, xp: 0 },
    { day: 'Sat', completed: false, xp: 0 },
    { day: 'Sun', completed: false, xp: 0 }
  ];

  // Callback to increase simulated study focus minutes
  const handleStudyClick = () => {
    onLogStudy(15);
    setLoggedToday(true);
    setTimeout(() => setLoggedToday(false), 2000); // Animation timer reset
  };

  return (
    <article className="relative bg-gradient-to-br from-gray-950 via-slate-950 to-indigo-950/70 border border-slate-900 rounded-2xl p-6 overflow-hidden shadow-2xl flex flex-col md:flex-row justify-between items-stretch gap-6 group">
      
      {/* Decorative ambient glowing background circles */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/15 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/15 transition-colors duration-500" />

      {/* Main Column: Greetings and logs */}
      <div className="flex flex-col justify-between relative z-10 gap-6 md:w-3/5">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4] animate-pulse" />
            <span className="font-mono text-xs text-cyan-400 font-semibold tracking-wider uppercase">
              STUDENT TERMINAL
            </span>
          </div>
          
          <h1 className="font-display font-medium text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-100 to-cyan-200 leading-tight">
            Welcome back, <span className="font-bold text-white">Alex Ingram</span>
          </h1>
          
          <p className="font-sans text-sm text-gray-400 max-w-md leading-relaxed">
            You finished <strong className="text-gray-200">85%</strong> of your core learning milestones this week. Your engineering tracks look highly active. Click below to add direct focus minutes!
          </p>
        </div>

        {/* Action Logger Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleStudyClick}
            className="flex items-center gap-2 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-sans font-semibold text-xs transition duration-200 relative group/btn overflow-hidden cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.2)] focus:ring-2 focus:ring-cyan-500/50 outline-none"
          >
            {loggedToday ? (
              <>
                <Sparkles className="h-4 w-4 text-gray-950 animate-bounce" />
                <span>+15 MIN RECORDED!</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 text-gray-950" />
                <span>LOG 15 MIN STUDYTIME</span>
              </>
            )}
            <div className="absolute inset-0 bg-white/20 translate-y-10 group-hover/btn:translate-y-0 transition-transform duration-300" />
          </button>

          <div className="flex items-center gap-1.5 font-mono text-xs text-gray-400 bg-gray-900/60 leading-none px-3 py-2 rounded-xl border border-gray-900">
            <Clock className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
            <span>Today: +45m</span>
          </div>
        </div>
      </div>

      {/* Right Column: Weekly Streak Visual & Counter */}
      <div className="relative z-10 border border-gray-900 bg-gray-950/60 rounded-xl p-5 md:w-2/5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-orange-950/40 border border-orange-900/30 flex items-center justify-center">
              <Flame className="h-4.5 w-4.5 text-orange-400" />
            </div>
            <div>
              <p className="font-mono text-[10px] text-gray-500 uppercase font-semibold">Streak Tracker</p>
              <h2 className="font-display font-bold text-gray-100 text-sm">Consistent Progress</h2>
            </div>
          </div>
          <span className="font-mono font-bold text-xl text-orange-400 flex items-center gap-1">
            {streak} <span className="text-xs font-medium text-gray-500">days</span>
          </span>
        </div>

        {/* Calendar Grid Representation */}
        <div className="grid grid-cols-7 gap-1 bg-gray-900/40 p-2 rounded-xl border border-slate-900">
          {weekDays.map((d, index) => (
            <div key={d.day} className="flex flex-col items-center gap-1">
              <span className="text-[9px] font-mono font-medium text-gray-500">{d.day[0]}</span>
              <div 
                className={`w-full aspect-square rounded-md border flex items-center justify-center transition-all duration-300 ${
                  d.completed 
                    ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300 shadow-[0_0_8px_rgba(6,182,212,0.15)]' 
                    : index === 3 
                      ? 'bg-cyan-950/50 border-dashed border-cyan-800/40 text-cyan-400/50 animate-pulse'
                      : 'bg-gray-950 border-gray-900 text-gray-700'
                }`}
              >
                {d.completed ? (
                  <Sparkles className="h-2.5 w-2.5" />
                ) : (
                  <span className="text-[8px] font-mono">•</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Trophy indicator banner */}
        <div className="flex items-center gap-2 text-xs bg-cyan-950/30 border border-cyan-900/30 px-3 py-2 rounded-lg leading-snug">
          <Trophy className="h-4 w-4 text-cyan-400 shrink-0" />
          <span className="text-gray-400 font-sans">
            Next milestone: <strong className="text-cyan-400">{streak + (5 - streak % 5)} Days</strong> award (+500 XP)
          </span>
        </div>
      </div>
    </article>
  );
}
