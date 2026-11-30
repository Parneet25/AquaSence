'use client';

import React from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';
import { 
  Watch, 
  Battery, 
  Cpu, 
  LifeBuoy, 
  Radio, 
  QrCode, 
  CheckCircle2, 
  AlertTriangle, 
  Trash2, 
  Flame, 
  RefreshCw 
} from 'lucide-react';

export default function DevicesPage() {
  const { devices, user, disconnectDevice, triggerFlotation, resetFlotation } = useApp();

  const userDevices = devices.filter(d => d.current_user_id === user?.id);

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      <DashboardSidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-5xl overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-ocean-900 tracking-tight">
              My AquaSence Wearables
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Manage paired swimming bands, firmware versions, and emergency flotation triggers.
            </p>
          </div>

          <Link
            href="/connect-device"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-aquatic to-cyan-500 hover:from-aquatic-hover hover:to-cyan-400 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 self-start sm:self-auto"
          >
            <QrCode className="w-4 h-4" />
            <span>Pair Another Band</span>
          </Link>
        </div>

        {userDevices.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
            <Watch className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-ocean-900">No Wearables Paired</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-6">
              Connect your AquaSence band via QR code to activate telemetry and emergency flotation monitoring.
            </p>
            <Link
              href="/connect-device"
              className="px-5 py-2.5 rounded-xl bg-aquatic text-white text-xs font-bold"
            >
              Scan Device QR
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {userDevices.map((device) => (
              <div key={device.id} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center border border-cyan-100">
                      <Watch className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-black text-ocean-900">{device.device_name}</h3>
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800">
                          {device.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 font-mono">
                        Serial: {device.serial_number} • MAC: {device.mac_address}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => disconnectDevice(device.id)}
                    className="text-xs font-semibold text-rose-600 hover:text-rose-800 flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-lg hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Disconnect Band</span>
                  </button>
                </div>

                {/* Device Specifications Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                      <Battery className="w-4 h-4 text-emerald-500" />
                      <span>Battery Life</span>
                    </div>
                    <p className="text-xl font-bold text-ocean-900">{device.battery_percentage}%</p>
                    <p className="text-[10px] text-emerald-600 font-medium">Approx. 14h swim time</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                      <Cpu className="w-4 h-4 text-blue-500" />
                      <span>Firmware</span>
                    </div>
                    <p className="text-xl font-bold text-ocean-900">{device.firmware_version}</p>
                    <p className="text-[10px] text-slate-500">Up to date (OTA auto)</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                      <Radio className="w-4 h-4 text-cyan-500" />
                      <span>Radio Stack</span>
                    </div>
                    <p className="text-xl font-bold text-ocean-900">BLE 5.2</p>
                    <p className="text-[10px] text-cyan-700">Sub-surface sync mode</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                      <LifeBuoy className="w-4 h-4 text-rose-500" />
                      <span>Flotation Module</span>
                    </div>
                    <p className="text-xl font-bold text-ocean-900">
                      {device.flotation_pack_deployed ? 'DEPLOYED' : 'ARMED'}
                    </p>
                    <p className={`text-[10px] font-semibold ${
                      device.flotation_pack_deployed ? 'text-rose-600' : 'text-emerald-600'
                    }`}>
                      {device.flotation_pack_deployed ? 'Replacement Required' : 'CO2 Seal Intact'}
                    </p>
                  </div>
                </div>

                {/* Flotation Management Strip */}
                <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wide">
                      Flotation Deployment Diagnostic Control
                    </h4>
                    <p className="text-xs text-rose-700 mt-0.5">
                      Verify that emergency triggers broadcast surface coordinates and mark wearable status.
                    </p>
                  </div>

                  <div className="flex gap-2">
                    {device.flotation_pack_deployed ? (
                      <button
                        onClick={() => resetFlotation(device.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-white text-rose-900 font-bold text-xs border border-rose-300 shadow-sm hover:bg-slate-50"
                      >
                        Reset Pack State
                      </button>
                    ) : (
                      <button
                        onClick={() => triggerFlotation(device.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-1.5"
                      >
                        <Flame className="w-3.5 h-3.5" />
                        <span>Simulate Deployment</span>
                      </button>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
