'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AquaSenceLogo } from './AquaSenceLogo';
import { useApp } from '@/context/AppContext';
import { Menu, X, ShieldAlert, Cpu, Activity, User, ExternalLink } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isDemoMode, toggleDemoMode } = useApp();

  return (
    <header className="sticky top-0 z-50 bg-ocean-900/90 backdrop-blur-md border-b border-ocean-700/60 text-white transition-all">
      {/* Top Banner: Prototype & Demo Notice */}
      <div className="bg-gradient-to-r from-aquatic-hover via-ocean-800 to-ocean-900 text-xs py-1.5 px-4 text-center text-cyan-100 flex items-center justify-center gap-2 border-b border-cyan-500/20">
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-aquatic-light/20 text-aquatic-light uppercase tracking-wider">
          {isDemoMode ? 'Demo Simulator Active' : 'Live Platform Mode'}
        </span>
        <span className="hidden sm:inline">
          Connected Smart Swim Safety Prototype with Telemetry Engine.
        </span>
        <button 
          onClick={toggleDemoMode}
          className="underline hover:text-white font-medium ml-2 cursor-pointer transition-colors"
        >
          {isDemoMode ? 'Switch to Live Mode' : 'Switch to Demo Simulator'}
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center transition-transform hover:scale-105">
            <AquaSenceLogo variant="light" size="md" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-slate-200">
            <Link href="/" className="hover:text-aquatic-light transition-colors">Home</Link>
            <Link href="#technology" className="hover:text-aquatic-light transition-colors">Technology</Link>
            <Link href="#features" className="hover:text-aquatic-light transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-aquatic-light transition-colors">How It Works</Link>
            <Link href="#safety" className="hover:text-aquatic-light transition-colors">Safety</Link>
            <Link href="#flotation" className="hover:text-aquatic-light transition-colors">Flotation Module</Link>
            <Link href="#about" className="hover:text-aquatic-light transition-colors">About Us</Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-aquatic to-cyan-500 text-white font-semibold text-sm shadow-md hover:shadow-cyan-500/30 hover:opacity-95 transition-all"
                >
                  <Activity className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link
                  href="/connect-device"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-ocean-800 border border-ocean-700 hover:border-aquatic-light text-slate-200 text-xs font-semibold transition-all"
                >
                  <Cpu className="w-3.5 h-3.5 text-aquatic-light" />
                  Pair Band
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  href="/auth/signin"
                  className="text-sm font-semibold text-slate-200 hover:text-white px-3 py-2 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/signin"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-aquatic to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-aquatic/30 hover:shadow-cyan-400/40 hover:opacity-95 transition-all"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-ocean-800 focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-ocean-950/95 border-b border-ocean-800 px-5 pt-3 pb-6 space-y-3">
          <Link 
            href="/" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-200 hover:text-aquatic-light"
          >
            Home
          </Link>
          <Link 
            href="#technology" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-200 hover:text-aquatic-light"
          >
            Technology
          </Link>
          <Link 
            href="#features" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-200 hover:text-aquatic-light"
          >
            Features
          </Link>
          <Link 
            href="#how-it-works" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-200 hover:text-aquatic-light"
          >
            How It Works
          </Link>
          <Link 
            href="#safety" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-200 hover:text-aquatic-light"
          >
            Safety
          </Link>
          <Link 
            href="#flotation" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-200 hover:text-aquatic-light"
          >
            Emergency Flotation
          </Link>
          <Link 
            href="#about" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-200 hover:text-aquatic-light"
          >
            About Us
          </Link>

          <div className="pt-4 border-t border-ocean-800 flex flex-col gap-2">
            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-aquatic to-cyan-500 text-white font-semibold text-sm shadow-md"
            >
              Go to Swimmer Dashboard
            </Link>
            <Link
              href="/connect-device"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-2 rounded-xl bg-ocean-800 text-slate-200 font-medium text-sm border border-ocean-700"
            >
              Pair Device (QR Code)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
