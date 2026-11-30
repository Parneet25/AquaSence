'use client';

import React, { useState, useEffect } from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import { 
  QrCode, 
  Camera, 
  Smartphone, 
  CheckCircle2, 
  AlertCircle, 
  Radio, 
  RefreshCw, 
  ShieldCheck, 
  ArrowRight,
  Watch,
  HelpCircle
} from 'lucide-react';
import QRCode from 'qrcode';

export default function ConnectDevicePage() {
  const router = useRouter();
  const { pairDeviceWithToken, connectedDevice, devices } = useApp();

  const [activeTab, setActiveTab] = useState<'scan' | 'manual'>('scan');
  const [pairingInput, setPairingInput] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isPairing, setIsPairing] = useState(false);
  const [sampleQrDataUrl, setSampleQrDataUrl] = useState<string>('');
  const [cameraPermissionGranted, setCameraPermissionGranted] = useState<boolean | null>(null);

  // Generate an authentic sample pairing QR code for immediate on-screen testing
  useEffect(() => {
    QRCode.toDataURL('AQUA-PAIR-9984-XQ', {
      width: 240,
      margin: 2,
      color: {
        dark: '#071B33',
        light: '#FFFFFF'
      }
    }).then(setSampleQrDataUrl).catch(console.error);
  }, []);

  const handlePair = (tokenToPair: string) => {
    setIsPairing(true);
    setStatusMessage(null);

    setTimeout(() => {
      const result = pairDeviceWithToken(tokenToPair);
      setIsPairing(false);

      if (result.success) {
        setStatusMessage({ type: 'success', text: result.message });
        setTimeout(() => {
          router.push('/dashboard');
        }, 1500);
      } else {
        setStatusMessage({ type: 'error', text: result.message });
      }
    }, 600);
  };

  const simulateCameraScan = () => {
    setCameraPermissionGranted(true);
    // Simulate optical camera recognition of the QR code
    setTimeout(() => {
      handlePair('AQUA-PAIR-9984-XQ');
    }, 1200);
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      <DashboardSidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-5xl overflow-y-auto">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-2">
            <QrCode className="w-3.5 h-3.5" />
            Zero-Touch Hardware Pairing
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-ocean-900 tracking-tight">
            Connect Your AquaSence Band
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pair your waterproof smart band or ring using optical QR recognition or manual device authentication.
          </p>
        </div>

        {/* Existing Paired Device Notice */}
        {connectedDevice && (
          <div className="p-4 mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-900">
                  {connectedDevice.device_name} is currently connected
                </p>
                <p className="text-[11px] text-emerald-700">
                  Serial: {connectedDevice.serial_number} • Firmware: {connectedDevice.firmware_version}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-white px-3 py-1 rounded-lg border border-emerald-300">
              Active Sync
            </span>
          </div>
        )}

        {statusMessage && (
          <div className={`p-4 mb-6 rounded-2xl flex items-center gap-3 ${
            statusMessage.type === 'success' 
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' 
              : 'bg-rose-50 border border-rose-200 text-rose-800'
          }`}>
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
            )}
            <span className="text-xs sm:text-sm font-semibold">{statusMessage.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Pairing Interface Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            
            {/* Tab switch: Scan QR vs Manual Entry */}
            <div className="flex rounded-xl bg-slate-100 p-1">
              <button
                onClick={() => setActiveTab('scan')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'scan' ? 'bg-white shadow text-ocean-900' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>Option 1: Optical QR Scan</span>
              </button>
              <button
                onClick={() => setActiveTab('manual')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'manual' ? 'bg-white shadow text-ocean-900' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>Option 2: Enter Device ID</span>
              </button>
            </div>

            {/* TAB 1: Optical QR Viewfinder */}
            {activeTab === 'scan' && (
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden bg-ocean-950 aspect-[4/3] flex flex-col items-center justify-center border-2 border-dashed border-cyan-500/50 p-6 text-center text-white">
                  
                  {/* Camera Reticle / Target Frame */}
                  <div className="w-52 h-52 border-2 border-cyan-400 rounded-2xl relative flex items-center justify-center shadow-[0_0_30px_rgba(32,197,232,0.25)]">
                    {/* Reticle Corner Marks */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-cyan-300" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-cyan-300" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-cyan-300" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-cyan-300" />

                    {/* Animated Optical Laser Sweep */}
                    <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />

                    <div className="text-center p-3">
                      <Camera className="w-8 h-8 text-cyan-300 mx-auto mb-2 opacity-80" />
                      <p className="text-xs font-semibold text-slate-200">
                        {cameraPermissionGranted ? 'Analyzing Token...' : 'Align AquaSence QR Inside Frame'}
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 mt-4 max-w-xs">
                    Hold the backplate of the swimming band or underside of the ring directly facing the lens.
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={simulateCameraScan}
                    disabled={isPairing}
                    className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-aquatic to-cyan-500 hover:from-aquatic-hover hover:to-cyan-400 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{isPairing ? 'Verifying Hardware Token...' : 'Scan Sample QR Code Now'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: Manual Code Input */}
            {activeTab === 'manual' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    AquaSence Hardware Pairing Code or Serial Number
                  </label>
                  <input
                    type="text"
                    value={pairingInput}
                    onChange={(e) => setPairingInput(e.target.value.toUpperCase())}
                    placeholder="e.g. AQUA-PAIR-9984-XQ or AQ-BAND-8821X"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-aquatic font-mono text-sm tracking-wider uppercase text-slate-900"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Found stamped on the device packaging, user manual, or mobile gateway.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPairingInput('AQUA-PAIR-9984-XQ')}
                    className="text-[11px] px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono font-medium"
                  >
                    Use Sample Code: AQUA-PAIR-9984-XQ
                  </button>
                  <button
                    type="button"
                    onClick={() => setPairingInput('AQ-RING-4019K')}
                    className="text-[11px] px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono font-medium"
                  >
                    Use Ring Code: AQ-RING-4019K
                  </button>
                </div>

                <button
                  onClick={() => handlePair(pairingInput)}
                  disabled={isPairing || !pairingInput}
                  className="w-full py-3 px-4 rounded-xl bg-ocean-900 hover:bg-ocean-800 disabled:opacity-50 text-white font-bold text-xs transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>{isPairing ? 'Authenticating...' : 'Validate and Pair Device'}</span>
                </button>
              </div>
            )}

          </div>

          {/* Right Column: Sample QR Card & Security Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Interactive Printable/Scannable Test QR Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-aquatic bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200 inline-block mb-3">
                Live Test Barcode Asset
              </span>
              <h3 className="text-sm font-bold text-ocean-900 mb-1">
                Prototype Device QR Marker
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Scan this interactive QR token with a mobile camera or click the test scan button.
              </p>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 inline-block shadow-inner">
                {sampleQrDataUrl ? (
                  <img 
                    src={sampleQrDataUrl} 
                    alt="AquaSence Pairing QR" 
                    className="w-48 h-48 mx-auto rounded-lg"
                  />
                ) : (
                  <div className="w-48 h-48 bg-slate-200 animate-pulse rounded-lg" />
                )}
              </div>

              <p className="text-xs font-mono font-semibold text-slate-700 mt-3">
                Token: AQUA-PAIR-9984-XQ
              </p>
            </div>

            {/* Security Architecture Explainer */}
            <div className="bg-ocean-900 text-white rounded-3xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-cyan-300">
                <ShieldCheck className="w-5 h-5" />
                <h4 className="text-xs font-bold uppercase tracking-wider">Cryptographic Pairing Protocol</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                AquaSence QR codes embed a single-use 128-bit ephemeral handshake token. Private device API keys and permanent cloud credentials are <strong>never stored</strong> in plain text within the QR graphic.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Strict one-to-one account ownership lock</li>
                <li>Instant revocation on lost or decommissioned hardware</li>
                <li>Bluetooth Low Energy (BLE 5.2) session establishment</li>
              </ul>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
