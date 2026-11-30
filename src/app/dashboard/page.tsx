'use client';

import React, { useState } from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { EmergencyAlertBanner } from '@/components/EmergencyAlertBanner';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';
import { 
  Heart, 
  Activity, 
  Waves, 
  Thermometer, 
  Clock, 
  LifeBuoy, 
  ShieldAlert, 
  QrCode, 
  Flame, 
  Play, 
  Square, 
  CheckCircle2, 
  AlertTriangle,
  BatteryMedium,
  Radio,
  ExternalLink
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';

export default function DashboardPage() {
  const { 
    user, 
    connectedDevice, 
    activeSession, 
    currentTelemetry, 
    telemetryHistory, 
    contacts, 
    isDemoMode,
    startSession,
    endSession,
    triggerFlotation,
    resetFlotation,
    triggerManualEmergency,
  } = useApp();

  const [activeMetricTab, setActiveMetricTab] = useState<'hr' | 'spo2' | 'depth'>('hr');

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      <DashboardSidebar />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top bar header */}
        <header className="h-20 bg-white border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-ocean-900 tracking-tight">
              Swimmer Live Dashboard
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Welcome back, <span className="text-aquatic font-semibold">{user?.full_name || 'Alex Rivera'}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Manual SOS Panic Button */}
            <button
              onClick={() => triggerManualEmergency('Manual SOS Alert Dispatched from Swimmer Dashboard')}
              className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs shadow-lg shadow-rose-600/30 transition-all flex items-center gap-1.5 animate-pulse"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>SOS EMERGENCY</span>
            </button>

            {/* Quick Session Toggle */}
            {activeSession ? (
              <button
                onClick={endSession}
                className="px-3.5 py-2 rounded-xl bg-ocean-900 hover:bg-ocean-800 text-white font-bold text-xs transition-colors flex items-center gap-1.5"
              >
                <Square className="w-3.5 h-3.5 text-rose-400" />
                <span>End Active Swim</span>
              </button>
            ) : (
              <button
                onClick={() => startSession('Training Session')}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Start Swim Session</span>
              </button>
            )}
          </div>
        </header>

        {/* Dashboard Body Container */}
        <div className="p-6 sm:p-8 space-y-6 max-w-7xl">
          
          {/* Active Emergency Alert Ribbon (if triggered) */}
          <EmergencyAlertBanner />

          {/* Device & Session Status Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Device Connection Status */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  connectedDevice ? 'bg-cyan-50 text-cyan-600' : 'bg-slate-100 text-slate-400'
                }`}>
                  <Radio className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-ocean-900">
                      {connectedDevice ? connectedDevice.device_name : 'No Band Paired'}
                    </span>
                    <span className={`w-2 h-2 rounded-full ${connectedDevice ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {connectedDevice ? `Battery: ${connectedDevice.battery_percentage}% • ${connectedDevice.firmware_version}` : 'Pair with QR code'}
                  </p>
                </div>
              </div>
              
              <Link 
                href="/connect-device"
                className="text-xs font-bold text-aquatic hover:underline shrink-0"
              >
                {connectedDevice ? 'Manage' : 'Pair'}
              </Link>
            </div>

            {/* Current Swim Session Indicator */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Waves className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-ocean-900">
                    {activeSession ? activeSession.session_title : 'Standby / Rest'}
                  </span>
                  <p className="text-[11px] text-slate-500">
                    {activeSession ? 'Active telemetry recording' : 'No active swimming session'}
                  </p>
                </div>
              </div>

              <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                activeSession ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
              }`}>
                {activeSession ? 'RECORDING' : 'IDLE'}
              </span>
            </div>

            {/* Emergency Flotation Status */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  connectedDevice?.flotation_pack_deployed ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-600'
                }`}>
                  <LifeBuoy className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-ocean-900">Emergency Flotation</span>
                  <p className="text-[11px] text-slate-500">
                    {connectedDevice?.flotation_pack_deployed 
                      ? 'DEPLOYED (Airbag Inflated)' 
                      : 'Armed & Ready (CO2 Sealed)'}
                  </p>
                </div>
              </div>

              {connectedDevice?.flotation_pack_deployed ? (
                <button
                  onClick={() => resetFlotation(connectedDevice.id)}
                  className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[10px] font-bold text-slate-700"
                >
                  Reset Pack
                </button>
              ) : (
                <button
                  onClick={() => connectedDevice && triggerFlotation(connectedDevice.id)}
                  className="px-2.5 py-1 rounded bg-rose-50 hover:bg-rose-100 text-[10px] font-bold text-rose-700 border border-rose-200"
                >
                  Deploy
                </button>
              )}
            </div>

          </div>

          {/* Primary Biometrics Telemetry Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Heart Rate Card */}
            <div 
              onClick={() => setActiveMetricTab('hr')}
              className={`p-5 rounded-2xl bg-white border cursor-pointer transition-all ${
                activeMetricTab === 'hr' ? 'border-rose-400 ring-2 ring-rose-100 shadow-md' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Heart Rate</span>
                <Heart className="w-4 h-4 text-rose-500 animate-pulse" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-black text-ocean-900">
                  {currentTelemetry?.heart_rate || 82}
                </span>
                <span className="text-xs font-bold text-slate-400">BPM</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-emerald-600 font-semibold">Aerobic Cadence</span>
                <span className="text-slate-400 font-mono">Max 180</span>
              </div>
            </div>

            {/* Blood Oxygen SpO2 Card */}
            <div 
              onClick={() => setActiveMetricTab('spo2')}
              className={`p-5 rounded-2xl bg-white border cursor-pointer transition-all ${
                activeMetricTab === 'spo2' ? 'border-cyan-400 ring-2 ring-cyan-100 shadow-md' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">SpO2 Oxygen</span>
                <Activity className="w-4 h-4 text-cyan-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-black text-ocean-900">
                  {currentTelemetry?.spo2 || 98.4}
                </span>
                <span className="text-xs font-bold text-slate-400">%</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-emerald-600 font-semibold">Optimal &gt; 95%</span>
                <span className="text-slate-400 font-mono">Warn &lt; 92</span>
              </div>
            </div>

            {/* Current Water Depth Card */}
            <div 
              onClick={() => setActiveMetricTab('depth')}
              className={`p-5 rounded-2xl bg-white border cursor-pointer transition-all ${
                activeMetricTab === 'depth' ? 'border-blue-400 ring-2 ring-blue-100 shadow-md' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Water Depth</span>
                <Waves className="w-4 h-4 text-blue-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-black text-ocean-900">
                  {currentTelemetry?.water_depth || 2.4}
                </span>
                <span className="text-xs font-bold text-slate-400">meters</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-cyan-600 font-semibold">Hydrostatic OK</span>
                <span className="text-slate-400 font-mono">Ceiling 3.5m</span>
              </div>
            </div>

            {/* Body Temperature / Inactivity Card */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Core Temp</span>
                <Thermometer className="w-4 h-4 text-amber-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-black text-ocean-900">
                  {currentTelemetry?.body_temperature || 36.5}
                </span>
                <span className="text-xs font-bold text-slate-400">°C</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-slate-600 font-medium">Activity: Active Swim</span>
                <span className="text-emerald-600 font-bold">Stable</span>
              </div>
            </div>

          </div>

          {/* Interactive Live Telemetry Chart */}
          <div id="telemetry" className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-black text-ocean-900">Real-Time Underwater Telemetry Graph</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-100 text-cyan-800 uppercase font-mono">
                    {isDemoMode ? 'LIVE DEMO STREAM' : 'BLE SYNCHRONIZED'}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Updates every 3 seconds via continuous bio-sensor loop
                </p>
              </div>

              {/* Chart Series Selector */}
              <div className="flex items-center rounded-xl bg-slate-100 p-1 text-xs font-bold">
                <button
                  onClick={() => setActiveMetricTab('hr')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeMetricTab === 'hr' ? 'bg-white shadow text-rose-600' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Heart Rate (BPM)
                </button>
                <button
                  onClick={() => setActiveMetricTab('spo2')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeMetricTab === 'spo2' ? 'bg-white shadow text-cyan-600' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  SpO2 (%)
                </button>
                <button
                  onClick={() => setActiveMetricTab('depth')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeMetricTab === 'depth' ? 'bg-white shadow text-blue-600' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Depth (m)
                </button>
              </div>
            </div>

            {/* Recharts Container */}
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={telemetryHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E5484D" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#E5484D" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorSpo2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0877C9" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#0877C9" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorDepth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#20C5E8" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#20C5E8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} domain={['auto', 'auto']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#071B33', borderColor: '#0877C9', borderRadius: '12px', color: '#fff' }}
                  />
                  {activeMetricTab === 'hr' && (
                    <Area type="monotone" dataKey="heartRate" name="Heart Rate (BPM)" stroke="#E5484D" strokeWidth={3} fillOpacity={1} fill="url(#colorHr)" />
                  )}
                  {activeMetricTab === 'spo2' && (
                    <Area type="monotone" dataKey="spo2" name="SpO2 (%)" stroke="#0877C9" strokeWidth={3} fillOpacity={1} fill="url(#colorSpo2)" />
                  )}
                  {activeMetricTab === 'depth' && (
                    <Area type="monotone" dataKey="depth" name="Depth (m)" stroke="#20C5E8" strokeWidth={3} fillOpacity={1} fill="url(#colorDepth)" />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Secondary Information Grid: Contacts & Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Registered Emergency Contacts */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-base font-bold text-ocean-900">Emergency Contacts Ready</h4>
                  <p className="text-xs text-slate-500">Notified immediately upon Level 2 or 3 events</p>
                </div>
                <Link
                  href="/contacts"
                  className="text-xs font-bold text-aquatic hover:underline"
                >
                  Manage
                </Link>
              </div>

              <div className="space-y-3">
                {contacts.map((contact) => (
                  <div key={contact.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-ocean-900">{contact.contact_name}</p>
                      <p className="text-[11px] text-slate-500">{contact.relationship} • {contact.phone_number}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3" />
                      Priority {contact.priority_order}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Testing & Simulator Controls */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div>
                <h4 className="text-base font-bold text-ocean-900">Safety Diagnostic Testing</h4>
                <p className="text-xs text-slate-500">Trigger test alerts to verify notification channels without creating false alarm logs</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => triggerManualEmergency('Safety Drill: High Tachycardia Simulation')}
                  className="p-3 rounded-2xl border border-rose-200 bg-rose-50/70 hover:bg-rose-100/70 text-left transition-all"
                >
                  <p className="text-xs font-bold text-rose-900">Simulate Warning Alert</p>
                  <p className="text-[10px] text-rose-700 mt-0.5">High BPM threshold test</p>
                </button>

                <button
                  onClick={() => triggerManualEmergency('Critical Drill: Rapid Depth & Inactivity')}
                  className="p-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left transition-all"
                >
                  <p className="text-xs font-bold text-slate-900">Simulate Deep Distress</p>
                  <p className="text-[10px] text-slate-600 mt-0.5">Critical Level 3 protocol</p>
                </button>
              </div>

              <div className="p-3 rounded-xl bg-cyan-50 border border-cyan-100 text-xs text-cyan-800 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-cyan-600" />
                <span>Simulation mode ensures zero real SMS charges or emergency dispatch interference.</span>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
