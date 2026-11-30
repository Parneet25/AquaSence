'use client';

import React from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { useApp } from '@/context/AppContext';
import { 
  Bell, 
  AlertOctagon, 
  ShieldCheck, 
  CheckCircle2, 
  Send, 
  Clock, 
  LifeBuoy 
} from 'lucide-react';

export default function AlertsPage() {
  const { emergencyEvents, notifications, user } = useApp();

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      <DashboardSidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-5xl overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-black text-ocean-900 tracking-tight">
            Safety Alerts & Notification Logs
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Complete audit trail of safety rule threshold triggers, emergency events, and SMS delivery receipts.
          </p>
        </div>

        {/* Section 1: Emergency Events Log */}
        <div className="mb-10">
          <h2 className="text-base font-bold text-ocean-900 mb-4 flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-rose-600" />
            <span>Emergency Incidents Record</span>
          </h2>

          <div className="space-y-4">
            {emergencyEvents.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
                No emergency triggers recorded. All vital limits have remained within safe thresholds.
              </div>
            ) : (
              emergencyEvents.map((event) => (
                <div 
                  key={event.id}
                  className={`p-6 rounded-3xl bg-white border shadow-sm ${
                    event.severity === 'level_3_critical' ? 'border-rose-200' : 'border-amber-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        event.severity === 'level_3_critical' 
                          ? 'bg-rose-100 text-rose-800' 
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {event.severity.replace(/_/g, ' ')}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(event.triggered_at).toLocaleString()}
                      </span>
                    </div>

                    <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-lg self-start sm:self-auto">
                      Status: {event.status.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-ocean-900">{event.trigger_reason}</h3>

                  <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-600 mt-2 pt-2 border-t border-slate-100">
                    <span>Peak Heart Rate: {event.heart_rate_at_trigger} BPM</span>
                    <span>•</span>
                    <span>SpO2 Level: {event.spo2_at_trigger}%</span>
                    <span>•</span>
                    <span>Water Depth: {event.depth_at_trigger}m</span>
                    {event.flotation_deployed && (
                      <>
                        <span>•</span>
                        <span className="text-rose-600 font-bold flex items-center gap-1">
                          <LifeBuoy className="w-3.5 h-3.5" /> Flotation Airbag Deployed
                        </span>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Section 2: Outbound Notification Transmissions */}
        <div>
          <h2 className="text-base font-bold text-ocean-900 mb-4 flex items-center gap-2">
            <Send className="w-5 h-5 text-aquatic" />
            <span>Outbound Notification Transmissions</span>
          </h2>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {notifications.map((notif) => (
                <div key={notif.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-ocean-900">{notif.recipient_name}</span>
                      <span className="text-slate-400 font-mono">({notif.recipient_contact})</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-600">
                        {notif.channel}
                      </span>
                    </div>
                    <p className="text-slate-600 italic">
                      &quot;{notif.message_content}&quot;
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
                    <span className="text-[11px] text-slate-400">
                      {new Date(notif.sent_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {notif.delivery_status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
