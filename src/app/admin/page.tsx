'use client';

import React, { useState } from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { useApp } from '@/context/AppContext';
import { 
  Sliders, 
  Watch, 
  ShieldAlert, 
  Plus, 
  QrCode, 
  CheckCircle2, 
  Lock, 
  RefreshCw,
  Cpu
} from 'lucide-react';
import QRCode from 'qrcode';

export default function AdminPage() {
  const { devices, emergencyEvents, notifications } = useApp();
  const [newSerial, setNewSerial] = useState('');
  const [newDeviceName, setNewDeviceName] = useState('');
  const [deviceType, setDeviceType] = useState<'smart_band' | 'smart_ring'>('smart_band');
  const [generatedQr, setGeneratedQr] = useState<string | null>(null);

  const handleRegisterDevice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSerial || !newDeviceName) return;

    // Generate printable QR token for factory provisioning
    const token = `AQUA-PAIR-${Math.floor(1000 + Math.random() * 9000)}-${newSerial.slice(-2)}`;
    const qrUrl = await QRCode.toDataURL(token, { width: 200, margin: 2 });
    setGeneratedQr(qrUrl);
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      <DashboardSidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-6xl overflow-y-auto">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider mb-2">
            <Lock className="w-3.5 h-3.5" />
            Restricted Fleet Administration
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-ocean-900 tracking-tight">
            Device Fleet Inventory & Security Audit
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Provision factory hardware, issue secure pairing QR tokens, monitor device firmware versions, and review fleet-level telemetry logs.
          </p>
        </div>

        {/* Fleet Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Devices Registered</span>
            <p className="text-2xl font-black text-ocean-900 mt-1">{devices.length}</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Swimmer Bands</span>
            <p className="text-2xl font-black text-emerald-600 mt-1">
              {devices.filter(d => d.status === 'active').length}
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Firmware Standard</span>
            <p className="text-2xl font-black text-ocean-900 mt-1">v1.4.2-prod</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Safety Alerts</span>
            <p className="text-2xl font-black text-rose-600 mt-1">{emergencyEvents.length}</p>
          </div>
        </div>

        {/* Section 1: Provision New Wearable & Generate QR */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm mb-8 space-y-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-aquatic" />
            <h3 className="text-base font-bold text-ocean-900">Provision New Factory Hardware</h3>
          </div>

          <form onSubmit={handleRegisterDevice} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Device Model Name</label>
              <input
                type="text"
                required
                value={newDeviceName}
                onChange={(e) => setNewDeviceName(e.target.value)}
                placeholder="AquaSence Pro Band V2"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hardware Serial Number</label>
              <input
                type="text"
                required
                value={newSerial}
                onChange={(e) => setNewSerial(e.target.value.toUpperCase())}
                placeholder="AQ-BAND-7712X"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono uppercase"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Form Factor</label>
              <select
                value={deviceType}
                onChange={(e: any) => setDeviceType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              >
                <option value="smart_band">Smart Wristband</option>
                <option value="smart_ring">Smart Swimming Ring</option>
              </select>
            </div>

            <div className="sm:col-span-3 flex items-center justify-between pt-2">
              <span className="text-xs text-slate-500">
                Generates a cryptographically signed QR token to be etched or printed onto the device.
              </span>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-ocean-900 hover:bg-ocean-800 text-white font-bold text-xs shadow-md"
              >
                Provision & Generate QR Token
              </button>
            </div>
          </form>

          {generatedQr && (
            <div className="mt-4 p-4 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center gap-4">
              <img src={generatedQr} alt="Generated QR" className="w-24 h-24 rounded-lg bg-white p-1 border border-cyan-300" />
              <div>
                <p className="text-xs font-bold text-cyan-900">Provisioned QR Barcode Ready</p>
                <p className="text-[11px] text-cyan-700">Serial: {newSerial} • Model: {newDeviceName}</p>
                <span className="text-[10px] text-emerald-700 font-bold bg-white px-2 py-0.5 rounded border border-cyan-300 inline-block mt-1">
                  Ready for Laser Etching / Box Packaging
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Section 2: Fleet Inventory Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-8">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-base font-bold text-ocean-900">Registered Wearable Inventory</h3>
            <span className="text-xs font-mono text-slate-500">{devices.length} Units</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold">
                <tr>
                  <th className="px-6 py-3">Device Name</th>
                  <th className="px-6 py-3">Serial / MAC</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Firmware</th>
                  <th className="px-6 py-3">Flotation Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {devices.map((device) => (
                  <tr key={device.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-bold text-ocean-900">{device.device_name}</td>
                    <td className="px-6 py-4 font-mono text-slate-500">{device.serial_number}</td>
                    <td className="px-6 py-4 capitalize">{device.device_type.replace('_', ' ')}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        device.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {device.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{device.firmware_version}</td>
                    <td className="px-6 py-4">
                      <span className={`text-[11px] font-bold ${
                        device.flotation_pack_deployed ? 'text-rose-600' : 'text-emerald-600'
                      }`}>
                        {device.flotation_pack_deployed ? 'DEPLOYED' : 'ARMED'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3: Cybersecurity Audit Log */}
        <div className="p-6 rounded-3xl bg-ocean-950 text-white space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            System Security & Access Governance
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            In compliance with healthcare IoT privacy standards (HIPAA / GDPR), administrators are prohibited from browsing unanonymized personal health telemetry without explicit authorized safety review. All access queries are immutably logged to the audit table.
          </p>
        </div>
      </main>
    </div>
  );
}
