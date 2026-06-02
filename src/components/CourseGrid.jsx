import { 
  Plus, Cpu, Sparkles, BarChart3, Database, Code, Shield, 
  Terminal, Globe, Trash2, Edit3, BookOpen, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';

// Maps string name saved in postgreSQL table to specific Lucide representation
const getIconComponent = (name) => {
  switch (name) {
    case 'Cpu': return Cpu;
    case 'Sparkles': return Sparkles;
    case 'BarChart3': return BarChart3;
    case 'Database': return Database;
    case 'Code': return Code;
    case 'Shield': return Shield;
    case 'Terminal': return Terminal;
    case 'Globe': return Globe;
    default: return BookOpen;
  }
};

const IC_OPTIONS = [
  { value: 'Cpu', label: 'Systems Engineering' },
  { value: 'Sparkles', label: 'UX & Animation' },
  { value: 'BarChart3', label: 'Analytics & Maps' },
  { value: 'Database', label: 'Postgres & DB' },
  { value: 'Code', label: 'Applications' },
  { value: 'Shield', label: 'Network Security' },
  { value: 'Globe', label: 'Cloud Architecture' },
  { value: 'Terminal', label: 'Shell & Systems' }
];

export default function CourseGrid({
  courses,
  isLoading,
  onAddCourse,
  onUpdateCourseProgress,
  onDeleteCourse,
  isDemo
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newProgress, setNewProgress] = useState(50);
  const [newIcon, setNewIcon] = useState('Cpu');
  const [editingCourseId, setEditingCourseId] = useState(null);
  const [editProgressValue, setEditProgressValue] = useState(0);

  // Handle addition form submission
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    await onAddCourse(newTitle.trim(), newProgress, newIcon);
    setNewTitle('');
    setNewProgress(50);
    setNewIcon('Cpu');
    setShowAddForm(false);
  };

  const handleOpenEdit = (course) => {
    setEditingCourseId(course.id);
    setEditProgressValue(course.progress);
  };

  const handleSaveProgress = async (id) => {
    await onUpdateCourseProgress(id, editProgressValue);
    setEditingCourseId(null);
  };

  return (
    <section className="space-y-6">
      
      {/* Grid title bar details */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="font-display font-semibold text-lg text-gray-100">Dynamic Learning Paths</h2>
            <span className="font-mono text-[9px] bg-cyan-950 text-cyan-400 font-semibold border border-cyan-900/40 px-1.5 py-0.5 rounded-md uppercase">
              {courses.length} ACTIVE
            </span>
          </div>
          <p className="font-sans text-xs text-gray-500">Live postgres table synced to client memory loops</p>
        </div>

        {/* Action buttons */}
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg border border-cyan-800/20 bg-cyan-950/20 hover:bg-cyan-950/50 text-cyan-400 text-xs font-mono font-medium transition cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>NEW PATHWAY</span>
        </button>
      </div>

      {/* Initialize Form section */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleAddSubmit} className="bg-gray-950/80 border border-cyan-900/20 rounded-2xl p-5 mb-4 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-900 pb-3">
                <span className="font-display text-sm font-semibold text-cyan-400 flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" /> Initialize Advanced Course Module
                </span>
                <span className="font-mono text-[10px] text-gray-500">DATABASE COLUMN ENCODING: UTF8</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Title */}
                <div className="md:col-span-5 flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] text-gray-500 uppercase font-semibold">Course Title</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g., Cryptographic Key Agreements"
                    className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-gray-200 placeholder-gray-600 focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/20"
                    maxLength={100}
                    required
                  />
                </div>

                {/* Progress bar controller */}
                <div className="md:col-span-3 flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] text-gray-500 uppercase font-semibold">Initial Progress ({newProgress}%)</label>
                  <div className="flex items-center gap-3 mt-1.5">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={newProgress}
                      onChange={(e) => setNewProgress(Number(e.target.value))}
                      className="w-full accent-cyan-400 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* Icon Selector list */}
                <div className="md:col-span-4 flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] text-gray-500 uppercase font-semibold">System Icon</label>
                  <select
                    value={newIcon}
                    onChange={(e) => setNewIcon(e.target.value)}
                    className="bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-gray-200 focus:border-cyan-500/50 focus:outline-none"
                  >
                    {IC_OPTIONS.map(opt => (
                      <option key={opt.value} value={opt.value} className="bg-gray-950 text-gray-300">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Form trigger points */}
              <div className="flex justify-end gap-2.5 pt-2 border-t border-gray-900/50">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3.5 py-1.5 rounded-lg border border-gray-900 hover:bg-slate-900 text-xs text-gray-400 font-mono transition cursor-pointer"
                >
                  ABORT
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-mono font-bold transition cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                >
                  COMMIT TO DB
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Course Cards grid matching bento formats */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div 
              key={n}
              className="bg-gray-950/40 border border-gray-900/60 rounded-2xl p-5 h-40 flex flex-col justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-slate-900/80 animate-pulse border border-slate-800/40" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-slate-900/80 rounded animate-pulse w-3/4" />
                  <div className="h-3 bg-slate-900/80 rounded animate-pulse w-1/2" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="h-2 bg-slate-900/80 rounded animate-pulse w-full" />
                <div className="h-2.5 bg-slate-900/80 rounded animate-pulse w-16" />
              </div>
            </div>
          ))}
        </div>
      ) : courses.length === 0 ? (
        <article className="border border-dashed border-gray-800 rounded-2xl p-12 text-center flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-gray-950 border border-gray-900 flex items-center justify-center text-gray-600">
            <AlertCircle className="h-6 w-6" />
          </div>
          <div className="space-y-1 max-w-sm">
            <h3 className="font-display font-semibold text-gray-300 text-sm">No Active Courses Found</h3>
            <p className="font-sans text-xs text-gray-500">
              Your postgres table courses is empty. Click &apos;New Pathway&apos; above or run database script helper to initialize dataset.
            </p>
          </div>
        </article>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {courses.map((course, idx) => {
              const IconComponent = getIconComponent(course.icon_name);
              const isEditing = editingCourseId === course.id;

              return (
                <motion.article
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: idx * 0.05,
                    type: 'spring',
                    stiffness: 280,
                    damping: 22
                  }}
                  whileHover={{ 
                    y: -4,
                    scale: 1.015,
                    transition: { type: 'spring', stiffness: 350, damping: 18 }
                  }}
                  className="group relative bg-gradient-to-br from-gray-950 via-slate-950/90 to-slate-950 border border-slate-900/80 hover:border-cyan-500/30 rounded-2xl p-5 shadow-lg overflow-hidden flex flex-col justify-between gap-5 cursor-default"
                >
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/0 to-transparent group-hover:via-cyan-400/40 transition-all duration-700" />
                  <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-cyan-500/[0.02] group-hover:bg-cyan-500/[0.04] rounded-full blur-2xl transition-all duration-300 pointer-events-none" />

                  {/* Header info */}
                  <div className="flex items-start justify-between gap-4 relative z-10">
                    <div className="flex items-start gap-4 col-span-12">
                      <div className="h-11 w-11 rounded-xl bg-cyan-950/20 border border-cyan-900/30 group-hover:bg-cyan-950/40 group-hover:border-cyan-500/20 text-cyan-400 flex items-center justify-center transition-all duration-300 shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.02)]">
                        <IconComponent className="h-5.5 w-5.5 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      
                      <div className="space-y-1">
                        <h3 className="font-display font-semibold text-gray-200 text-sm md:text-sm group-hover:text-white transition-colors tracking-tight leading-tight line-clamp-2">
                          {course.title}
                        </h3>
                        <p className="font-mono text-[9px] text-gray-500">
                          ID: <span className="text-gray-600 font-normal">{course.id.substring(0, 8)}...</span>
                        </p>
                      </div>
                    </div>

                    {/* Modification Buttons */}
                    <div className="flex items-center gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
                      {isEditing ? (
                        <button
                          onClick={() => handleSaveProgress(course.id)}
                          className="p-1 px-2 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-[10px] font-bold cursor-pointer transition"
                        >
                          SAVE
                        </button>
                      ) : (
                        <button
                          onClick={() => handleOpenEdit(course)}
                          className="p-1.5 rounded-lg hover:bg-slate-900 text-gray-400 hover:text-cyan-400 transition cursor-pointer"
                          title="Edit Progress"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                      )}
                      
                      <button
                        onClick={async () => {
                          if (confirm('Delete this course module from database query limits?')) {
                            await onDeleteCourse(course.id);
                          }
                        }}
                        className="p-1.5 rounded-lg hover:bg-red-950/40 text-gray-500 hover:text-red-400 transition cursor-pointer"
                        title="Delete Course Path"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Progress Indicator component */}
                  <div className="space-y-2 relative z-10">
                    {isEditing ? (
                      <div className="space-y-1.5 bg-gray-900/60 p-2.5 rounded-xl border border-gray-900">
                        <div className="flex justify-between font-mono text-[10px]">
                          <span className="text-gray-500">SET PROGRESS</span>
                          <span className="text-cyan-400 font-bold">{editProgressValue}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={editProgressValue}
                          onChange={(e) => setEditProgressValue(Number(e.target.value))}
                          className="w-full accent-cyan-400 h-1 bg-slate-800 rounded appearance-none cursor-pointer"
                        />
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-end">
                          <span className="font-mono text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
                            Curriculum Complete
                          </span>
                          <span className="font-mono text-xs text-cyan-400 font-bold">
                            {course.progress}%
                          </span>
                        </div>

                        {/* Custom animated progress bar from 0% on initial load */}
                        <div className="h-2 w-full bg-slate-900/80 rounded-full overflow-hidden border border-slate-900/60">
                          <motion.div
                            initial={{ width: '0%' }}
                            animate={{ width: `${course.progress}%` }}
                            transition={{ 
                              type: 'spring', 
                              stiffness: 85, 
                              damping: 14, 
                              delay: idx * 0.1 
                            }}
                            className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full"
                          />
                        </div>
                      </>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
