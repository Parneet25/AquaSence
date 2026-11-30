'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AquaSenceLogo } from '@/components/AquaSenceLogo';
import { useApp } from '@/context/AppContext';
import { 
  LayoutDashboard, 
  Activity, 
  Watch, 
  QrCode, 
  Waves, 
  HeartPulse, 
  Users, 
  Bell, 
  Settings, 
  ShieldAlert, 
  LogOut,
  Sliders,
  ExternalLink
} from 'lucide-react';

export const DashboardSidebar: React.FC = () => {
  const pathname = usePathname();
  const { user, logout, isDemoMode, toggleDemoMode } = useApp();

  const navigation = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Live Telemetry', href: '/dashboard#telemetry', icon: Activity },
    { name: 'My Wearable', href: '/devices', icon: Watch },
    { name: 'Connect Device', href: '/connect-device', icon: QrCode },
    { name: 'Swimming Sessions', href: '/sessions', icon: Waves },
    { name: 'Health Analytics', href: '/analytics', icon: HeartPulse },
    { name: 'Emergency Contacts', href: '/contacts', icon: Users },
    { name: 'Alerts & History', href: '/alerts', icon: Bell },
    { name: 'Safety Settings', href: '/settings', icon: Settings },
    { name: 'Admin Portal', href: '/admin', icon: Sliders },
  ];

  return (
    <aside className="w-64 bg-ocean-950 text-slate-300 flex flex-col min-h-screen border-r border-ocean-800/80 shrink-0">
      {/* Brand Header */}
      <div className="h-20 flex items-center px-6 border-b border-ocean-800">
        <Link href="/">
          <AquaSenceLogo variant="light" size="sm" />
        </Link>
      </div>

      {/* Simulator indicator pill */}
      <div className="px-4 py-3 bg-ocean-900/60 border-b border-ocean-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isDemoMode ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
          <span className="font-medium text-slate-200">
            {isDemoMode ? 'Simulated Telemetry' : 'Hardware Direct'}
          </span>
        </div>
        <button 
          onClick={toggleDemoMode}
          className="text-[10px] text-cyan-300 hover:text-white underline cursor-pointer"
        >
          {isDemoMode ? 'Turn Off' : 'Demo On'}
        </button>
      </div>

      {/* Nav List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-aquatic to-cyan-600 text-white shadow-md shadow-aquatic/20'
                  : 'text-slate-400 hover:text-white hover:bg-ocean-900'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User profile footer & logout */}
      <div className="p-4 border-t border-ocean-800 bg-ocean-900/40">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-cyan-950 border border-cyan-500/30 flex items-center justify-center font-bold text-cyan-300 text-xs shrink-0">
            {user?.full_name?.charAt(0) || 'U'}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-white truncate">{user?.full_name || 'Guest Swimmer'}</p>
            <p className="text-[11px] text-slate-400 truncate">{user?.email || 'unauthenticated'}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 transition-all border border-transparent hover:border-rose-900/50"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
