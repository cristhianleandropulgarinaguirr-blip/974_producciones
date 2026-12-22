import React from 'react';
import { imagenes } from '../config/imagenes';

export const BackgroundWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // La imagen de fondo se define en src/config/imagenes.ts ('bg-overlay')
  const activeBg = imagenes['bg-overlay'];

  return (
    <div className="relative min-h-screen w-full bg-[#0A0C10] text-[#E2E2E8]">
      {/* Fixed Full-Screen Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Background Image - clearly visible with vibrant clarity */}
        <img
          src={activeBg}
          alt="974 Producciones Fondo Cinematográfico"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out"
        />

        {/* Ambient Long-Exposure Light Streaks over the background */}
        <div className="absolute inset-0 pointer-events-none mix-blend-screen opacity-50">
          <svg
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            viewBox="0 0 1440 900"
          >
            <defs>
              <linearGradient id="bg-streak-cyan" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00D2FF" stopOpacity="0" />
                <stop offset="50%" stopColor="#00D2FF" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#00FFFF" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="bg-streak-amber" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E5A93C" stopOpacity="0" />
                <stop offset="50%" stopColor="#FF9900" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FFD000" stopOpacity="0.2" />
              </linearGradient>
              <filter id="bg-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              d="M -50,860 Q 520,740 920,440 T 1620,90"
              fill="none"
              stroke="url(#bg-streak-cyan)"
              strokeWidth="5"
              filter="url(#bg-glow)"
            />
            <path
              d="M -30,910 Q 500,710 880,410 T 1560,60"
              fill="none"
              stroke="url(#bg-streak-amber)"
              strokeWidth="4"
              filter="url(#bg-glow)"
            />
          </svg>
        </div>

        {/* Soft, Transparent Overlay - NOT pitch dark, so the background image is clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090D]/80 via-[#0A0C10]/78 to-[#07090D]/85" />

        {/* Subtle vignette around corners only */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,7,10,0.65)_100%)]" />

        {/* Subtle cinematic grain */}
        <div className="absolute inset-0 film-grain opacity-15" />
      </div>

      {/* Main Content */}
      <div className="relative z-10">{children}</div>

    </div>
  );
};
