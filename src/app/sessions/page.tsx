'use client';

import React, { useState } from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { useApp } from '@/context/AppContext';
import { 
  Waves, 
  Calendar, 
  Clock, 
  Heart, 
  Activity, 
  Download, 
  Filter, 
  Plus, 
  ArrowUpRight 
} from 'lucide-react';

export default function SessionsPage() {
  const { sessions, startSession, activeSession, endSession } = useApp();
  const [filter, setFilter] = useState<'all' | 'week' | 'month'>('all');

  const exportCSV = () => {
    const headers = "Session ID,Title,Started At,Duration (sec),Avg HR,Max HR,Avg SpO2,Max Depth (m),Distance (m),Alerts\n";
    const rows = sessions.map(s => 
      `"${s.id}","${s.session_title}","${s.started_at}",${s.duration_seconds},${s.avg_heart_rate},${s.max_heart_rate},${s.avg_spo2},${s.max_depth_meters},${s.distance_meters},${s.alerts_count}`
    ).join("\n");
    
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `aquasence_swimming_sessions_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      <DashboardSidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-5xl overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-ocean-900 tracking-tight">
              Swimming Sessions & History
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Historical logs of swimming duration, heart-rate zones, SpO2 saturation, and depth profiles.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              onClick={exportCSV}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-sm transition-all flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-aquatic" />
              <span>Export CSV</span>
            </button>

            {activeSession ? (
              <button
                onClick={endSession}
                className="px-4 py-2 rounded-xl bg-ocean-900 hover:bg-ocean-800 text-white font-bold text-xs shadow-md transition-all"
              >
                End Active Swim
              </button>
            ) : (
              <button
                onClick={() => startSession('Training Session')}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-aquatic to-cyan-500 hover:from-aquatic-hover hover:to-cyan-400 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Swim Session</span>
              </button>
            )}
          </div>
        </div>

        {/* Sessions List */}
        <div className="space-y-4">
          {sessions.map((session) => (
            <div key={session.id} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-black text-ocean-900">{session.session_title}</h3>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                      session.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {session.is_active ? 'LIVE RECORDING' : 'COMPLETED'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {new Date(session.started_at).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} at {new Date(session.started_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                <div className="text-right self-start sm:self-auto">
                  <span className="text-xl font-black text-ocean-900 font-mono">
                    {Math.floor(session.duration_seconds / 60)}m {session.duration_seconds % 60}s
                  </span>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Duration</p>
                </div>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block mb-0.5">Average Heart Rate</span>
                  <span className="text-base font-bold text-ocean-900">{session.avg_heart_rate} BPM</span>
                  <span className="text-[10px] text-rose-500 block">Peak: {session.max_heart_rate} BPM</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block mb-0.5">Blood Oxygen</span>
                  <span className="text-base font-bold text-ocean-900">{session.avg_spo2}% SpO2</span>
                  <span className="text-[10px] text-emerald-600 block">Stable Oxygenation</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block mb-0.5">Maximum Depth</span>
                  <span className="text-base font-bold text-ocean-900">{session.max_depth_meters} m</span>
                  <span className="text-[10px] text-cyan-600 block">Sub-surface OK</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block mb-0.5">Distance Swam</span>
                  <span className="text-base font-bold text-ocean-900">{session.distance_meters} m</span>
                  <span className="text-[10px] text-slate-500 block">Stroke Cadence Ready</span>
                </div>
              </div>

              {session.notes && (
                <p className="text-xs text-slate-500 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  &quot;{session.notes}&quot;
                </p>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
