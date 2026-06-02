import { Calendar, GraduationCap, Clock, CheckCircle } from 'lucide-react';
import React, { useMemo } from 'react';

// Displays high-performance activity heatmap coordinates and streaming developer/learning log
export default function ActivityTile({ logs }) {
  
  // Matrix calculation coordinate builder for study grid blocks
  const gridData = useMemo(() => {
    const data = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    // We render 18 columns, 7 rows each (representing 126 days of history layout)
    for (let c = 0; c < 18; c++) {
      const col = [];
      for (let r = 0; r < 7; r++) {
        const val = Math.random();
        let level = 0;
        let mins = 0;
        
        if (val > 0.9) {
          level = 4;
          mins = 120 + Math.floor(Math.random() * 60);
        } else if (val > 0.75) {
          level = 3;
          mins = 60 + Math.floor(Math.random() * 30);
        } else if (val > 0.55) {
          level = 2;
          mins = 30 + Math.floor(Math.random() * 20);
        } else if (val > 0.35) {
          level = 1;
          mins = 15;
        }
        
        col.push({
          level,
          mins,
          id: `${c}-${r}`
        });
      }
      data.push(col);
    }
    return data;
  }, []);

  return (
    <article className="bg-[#020617] border border-slate-900 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col gap-6">
      
      {/* Chart Headers and Legend metrics */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-900/40 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-indigo-950/40 border border-indigo-900/30 text-indigo-400">
              <Calendar className="h-4 w-4" />
            </span>
            <h2 className="font-display font-semibold text-sm text-gray-100">Study Allocation Heatmap</h2>
          </div>
          <p className="font-sans text-xs text-gray-500 font-normal">Hardware-accelerated tracking of terminal minutes</p>
        </div>

        {/* Level Legends */}
        <div className="flex items-center gap-1.5 font-mono text-[9px] text-gray-400 self-end sm:self-auto select-none">
          <span>Less</span>
          <div className="w-2.5 h-2.5 bg-slate-900 rounded-sm border border-slate-950" />
          <div className="w-2.5 h-2.5 bg-cyan-950 rounded-sm border border-cyan-900/20" />
          <div className="w-2.5 h-2.5 bg-cyan-900/50 rounded-sm border border-cyan-800/40" />
          <div className="w-2.5 h-2.5 bg-cyan-500/40 rounded-sm" />
          <div className="w-2.5 h-2.5 bg-cyan-400 rounded-sm shadow-[0_0_4px_#06b6d4]" />
          <span>More</span>
        </div>
      </div>

      {/* Grid Layout Canvas Container */}
      <div className="overflow-x-auto pb-2 scrollbar-none">
        <div className="min-w-[440px] flex gap-2">
          
          {/* Day of week descriptors */}
          <div className="flex flex-col justify-between py-1 font-mono text-[9px] text-gray-600 pr-1 select-none">
            <span>M</span>
            <span>W</span>
            <span>F</span>
            <span>S</span>
          </div>

          {/* Matrix Columns */}
          <div className="flex-1 grid grid-flow-col auto-cols-max gap-1">
            {gridData.map((col, cIdx) => (
              <div key={cIdx} className="grid grid-rows-7 gap-1">
                {col.map((cell) => {
                  let cellBg = 'bg-slate-900/50 border-gray-900/60';
                  if (cell.level === 1) cellBg = 'bg-cyan-950/20 border-cyan-950/30';
                  if (cell.level === 2) cellBg = 'bg-cyan-900/30 border-cyan-900/40';
                  if (cell.level === 3) cellBg = 'bg-cyan-500/30 border-cyan-500/20';
                  if (cell.level === 4) cellBg = 'bg-cyan-400 border-cyan-400/50 shadow-[0_0_6px_rgba(6,182,212,0.2)]';

                  return (
                    <div
                      key={cell.id}
                      className={`w-3.5 h-3.5 rounded-[3px] border transition-all duration-300 hover:scale-125 hover:border-cyan-400 relative group cursor-default ${cellBg}`}
                    >
                      {/* Interactive hover item Tooltip */}
                      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-gray-950 text-white border border-gray-800 px-2 py-1 rounded text-[9px] font-mono shadow-xl hidden group-hover:block whitespace-nowrap z-50 pointer-events-none">
                        {cell.mins > 0 ? `${cell.mins} min of active focus` : 'No study logged'}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Operation Active Timeline Logger Stream */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4.5 w-4.5 text-indigo-400 shrink-0" />
          <h3 className="font-display font-semibold text-xs text-slate-300">Live Operation Log Stream</h3>
        </div>

        <div className="bg-slate-950/90 border border-slate-900/50 rounded-xl p-3 max-h-[140px] overflow-y-auto space-y-2 font-mono scrollbar-thin">
          {logs.length === 0 ? (
            <div className="text-gray-600 text-[10px] text-center py-4">
              NO TIMELINE RECORDS INITIALIZED TODAY.
            </div>
          ) : (
            logs.map((log) => (
              <div 
                key={log.id} 
                className="flex items-start justify-between text-[11px] hover:bg-slate-900/40 p-1.5 rounded transition duration-150 leading-relaxed"
              >
                <div className="flex items-start gap-2.5 text-gray-300">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] bg-indigo-950/60 border border-indigo-900/30 text-indigo-400 font-semibold px-1 py-0.2 rounded mr-1.5">
                      {log.category}
                    </span>
                    <span>{log.action}</span>
                  </div>
                </div>
                <span className="text-[9px] text-gray-500 pr-1 shrink-0 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {log.time}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </article>
  );
}
