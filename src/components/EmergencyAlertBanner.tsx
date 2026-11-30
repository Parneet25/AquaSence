'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { AlertOctagon, BellRing, Check, X, ShieldAlert } from 'lucide-react';

export const EmergencyAlertBanner: React.FC = () => {
  const { 
    activeAlert, 
    countdownTimer, 
    cancelEmergencyCountdown, 
    acknowledgeEmergency, 
    resolveEmergency 
  } = useApp();

  if (!activeAlert) return null;

  const isCritical = activeAlert.severity === 'level_3_critical';

  return (
    <div className={`p-4 sm:p-5 rounded-2xl mb-6 text-white shadow-xl animate-pulse-slow ${
      isCritical 
        ? 'bg-gradient-to-r from-rose-900 via-rose-700 to-red-600 border-2 border-rose-400' 
        : 'bg-gradient-to-r from-amber-900 via-amber-700 to-yellow-600 border-2 border-amber-400'
    }`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-black/30 shrink-0">
            <AlertOctagon className="w-7 h-7 text-white animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-white/20">
                {activeAlert.severity.replace(/_/g, ' ')}
              </span>
              <span className="text-xs opacity-90">
                Triggered at {new Date(activeAlert.triggered_at).toLocaleTimeString()}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-black tracking-tight mt-1">
              {activeAlert.trigger_reason}
            </h4>
            <div className="flex flex-wrap gap-4 text-xs font-semibold mt-1 opacity-95">
              <span>HR: {activeAlert.heart_rate_at_trigger} BPM</span>
              <span>•</span>
              <span>SpO2: {activeAlert.spo2_at_trigger}%</span>
              <span>•</span>
              <span>Depth: {activeAlert.depth_at_trigger}m</span>
              {activeAlert.flotation_deployed && (
                <>
                  <span>•</span>
                  <span className="underline font-bold">Flotation Pack: DEPLOYED</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Action Controls & Cancellation Countdown */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
          {countdownTimer !== null && countdownTimer > 0 && (
            <div className="flex items-center gap-2 mr-2 bg-black/40 px-3 py-1.5 rounded-xl">
              <span className="text-xs font-medium">Dispatching SMS in:</span>
              <span className="text-lg font-black font-mono text-amber-200">{countdownTimer}s</span>
              <button
                onClick={cancelEmergencyCountdown}
                className="ml-2 px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold transition-colors"
              >
                False Alarm (Cancel)
              </button>
            </div>
          )}

          {activeAlert.status === 'triggered' && (
            <button
              onClick={() => acknowledgeEmergency(activeAlert.id)}
              className="px-4 py-2 rounded-xl bg-white text-rose-900 font-bold text-xs shadow-md hover:bg-slate-100 transition-all flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Acknowledge</span>
            </button>
          )}

          <button
            onClick={() => resolveEmergency(activeAlert.id)}
            className="px-4 py-2 rounded-xl bg-black/30 hover:bg-black/50 text-white font-bold text-xs transition-all border border-white/20"
          >
            Mark Resolved
          </button>
        </div>

      </div>
    </div>
  );
};
