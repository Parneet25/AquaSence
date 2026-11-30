'use client';

import React, { useState } from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { useApp } from '@/context/AppContext';
import { 
  HeartPulse, 
  Activity, 
  Waves, 
  TrendingUp, 
  ShieldCheck, 
  Award,
  AlertTriangle 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line 
} from 'recharts';

export default function AnalyticsPage() {
  const { sessions, telemetryHistory, user } = useApp();

  const weeklyData = [
    { day: 'Mon', distance: 1200, avgHr: 132, duration: 25 },
    { day: 'Tue', distance: 1800, avgHr: 145, duration: 38 },
    { day: 'Wed', distance: 800, avgHr: 120, duration: 18 },
    { day: 'Thu', distance: 2200, avgHr: 148, duration: 45 },
    { day: 'Fri', distance: 1500, avgHr: 138, duration: 32 },
    { day: 'Sat', distance: 2600, avgHr: 152, duration: 55 },
    { day: 'Sun', distance: 1450, avgHr: 136, duration: 28 },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      <DashboardSidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-5xl overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-black text-ocean-900 tracking-tight">
            Swimmer Health & Vitals Analytics
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Aggregated physiological performance, depth trends, and cardiac safety distribution.
          </p>
        </div>

        {/* High-level performance cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Distance Logged</span>
            <p className="text-3xl font-black text-ocean-900 mt-1">11,550 m</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">+14% vs previous week</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Average Swim Heart Rate</span>
            <p className="text-3xl font-black text-ocean-900 mt-1">138 BPM</p>
            <p className="text-xs text-cyan-600 font-semibold mt-1">Aerobic Endurance Zone</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Distress Alerts Prevented</span>
            <p className="text-3xl font-black text-emerald-600 mt-1">100%</p>
            <p className="text-xs text-slate-500 font-semibold mt-1">1 warning resolved quickly</p>
          </div>
        </div>

        {/* Weekly Distance Chart */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm mb-8">
          <h3 className="text-base font-black text-ocean-900 mb-4">
            Weekly Swim Distance (Meters)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#071B33', borderColor: '#0877C9', borderRadius: '12px', color: '#fff' }}
                />
                <Bar dataKey="distance" name="Meters" fill="#0877C9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cardiac Zone Analysis */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <h3 className="text-base font-black text-ocean-900 mb-4">
            Cardiac Safety Threshold Distribution
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Safe Aerobic Zone (110 - 155 BPM)</span>
                <span className="text-emerald-600">78% of swim time</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '78%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>High Exertion Threshold (155 - 180 BPM)</span>
                <span className="text-amber-600">20% of swim time</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: '20%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Safety Limit Warning (&gt; 180 BPM)</span>
                <span className="text-rose-600">2% of swim time</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full" style={{ width: '2%' }} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
