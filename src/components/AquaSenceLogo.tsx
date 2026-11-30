import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const AquaSenceLogo: React.FC<LogoProps> = ({ 
  className = '', 
  variant = 'dark',
  size = 'md' 
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={`flex items-center gap-2.5 font-bold tracking-tight select-none ${className}`}>
      {/* Custom AquaSence Emblem: Wave + Water Droplet + Pulse Line */}
      <div className={`relative ${iconSizes[size]} rounded-xl bg-gradient-to-br from-aquatic-light via-aquatic to-ocean-900 flex items-center justify-center p-1.5 shadow-md shadow-aquatic/20 text-white overflow-hidden group`}>
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-cyan-400 opacity-20 blur group-hover:opacity-40 transition-opacity" />
        
        <svg 
          viewBox="0 0 40 40" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10 drop-shadow"
        >
          {/* Hydro Droplet Shell */}
          <path 
            d="M20 4C20 4 8 18 8 26C8 32.6274 13.3726 38 20 38C26.6274 38 32 32.6274 32 26C32 18 20 4 20 4Z" 
            stroke="white" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="opacity-90"
          />
          {/* Inner Safety ECG Pulse Wave */}
          <path 
            d="M13 26H16.5L18.5 21L21.5 31L23.5 25L25 27H27" 
            stroke="#20C5E8" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="flex flex-col">
        <span className={`${textSizes[size]} font-extrabold ${variant === 'light' ? 'text-white' : 'text-ocean-900'} leading-none`}>
          Aqua<span className="text-aquatic-light">Sence</span>
        </span>
        <span className="text-[10px] tracking-widest uppercase font-semibold text-aquatic opacity-90">
          Smart Swim Safety
        </span>
      </div>
    </div>
  );
};
