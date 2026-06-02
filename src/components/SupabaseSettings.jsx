import { Check, Copy, AlertCircle, Database, Info, Terminal } from 'lucide-react';
import React, { useState } from 'react';
import { SQL_SEED_QUERY } from '../lib/supabase';

// Supabase settings monitor section mapping database variables
export default function SupabaseSettings({ isDemo }) {
  const [copied, setCopied] = useState(false);

  // Copy-paste copy mechanism for student SQL terminals
  const handleCopy = () => {
    navigator.clipboard.writeText(SQL_SEED_QUERY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="bg-[#020617] border border-slate-900 rounded-2xl p-5 shadow-2xl space-y-6 relative overflow-hidden">
      
      {/* Mesh decorative glow circle */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-cyan-500/[0.03] rounded-full blur-2xl" />

      {/* Header sections */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-900/40 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-cyan-950/40 border border-cyan-900/30 text-cyan-400">
              <Database className="h-4 w-4" />
            </span>
            <h2 className="font-display font-semibold text-sm text-gray-200">Supabase Connection Monitor</h2>
          </div>
          <p className="font-sans text-xs text-gray-500 font-normal">Real-time status of your PostgreSQL endpoints</p>
        </div>

        {/* Dynamic status feedback badge */}
        <div>
          {isDemo ? (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-950/60 border border-amber-900/30 font-mono text-[10px] text-amber-400 font-semibold shadow-[0_0_8px_rgba(245,158,11,0.05)]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span>TEST FALLBACK ACTIVE</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-900/30 font-mono text-[10px] text-emerald-400 font-semibold shadow-[0_0_8px_rgba(16,185,129,0.05)] animate-pulse">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>SUPABASE ACTIVE</span>
            </div>
          )}
        </div>
      </div>

      {/* Database keys explanations */}
      <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 space-y-3">
        <div className="flex gap-2.5">
          <Info className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-sans text-xs font-semibold text-gray-200">Where are the Database Keys?</h3>
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              To connect your real live Supabase database, define the secrets below in the secrets area of the application. If not set yet, the app securely stores all your progress locally inside browser memory (`localStorage`), making it immediately interactive and learner-friendly!
            </p>
          </div>
        </div>

        {/* Configurations keys description list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 font-mono text-[11px]">
          <div className="bg-gray-950 p-2 rounded-lg border border-slate-900">
            <span className="text-gray-500 uppercase font-semibold text-[9px] block mb-1">ENV Variable KEY A:</span>
            <code className="text-cyan-400 select-all">VITE_SUPABASE_URL</code>
            <p className="text-[10px] text-gray-600 mt-1">Your Supabase project URL endpoint</p>
          </div>
          <div className="bg-gray-950 p-2 rounded-lg border border-slate-900">
            <span className="text-gray-500 uppercase font-semibold text-[9px] block mb-1">ENV Variable KEY B:</span>
            <code className="text-cyan-400 select-all">VITE_SUPABASE_ANON_KEY</code>
            <p className="text-[10px] text-gray-600 mt-1">Your Supabase API client anon public token</p>
          </div>
        </div>
      </div>

      {/* SQL Script copying panel */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="h-4.5 w-4.5 text-indigo-400 shrink-0" />
            <h3 className="font-display font-semibold text-xs text-slate-300">Schema Generator & Seeds</h3>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 border border-slate-850 hover:bg-slate-850 text-indigo-300 font-mono text-[10px] cursor-pointer transition-all duration-200"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                <span>COPIED TABLE SCHEMA!</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>COPY SQL SCHEMA</span>
              </>
            )}
          </button>
        </div>

        <div className="relative font-mono text-[11px]">
          <pre className="p-4 bg-slate-950 border border-slate-900 rounded-xl overflow-x-auto text-gray-400 leading-loose max-h-[180px] scrollbar-thin">
            <code>{SQL_SEED_QUERY}</code>
          </pre>
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none rounded-b-xl" />
        </div>
        
        <div className="flex items-start gap-2 text-[11px] text-gray-500 leading-relaxed bg-cyan-950/10 p-3 rounded-xl border border-cyan-900/10">
          <AlertCircle className="h-4.5 w-4.5 text-cyan-500 shrink-0 mt-0.5" />
          <span>
            <strong>Setup Guide:</strong> Paste this script in your Supabase project&apos;s <strong>SQL Editor</strong>, click run, and define your keys in the secret area. Your courses will immediately sync over. Row Level Security rules and public reader permissions are pre-configured.
          </span>
        </div>
      </div>
    </article>
  );
}
