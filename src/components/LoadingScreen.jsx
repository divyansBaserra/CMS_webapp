import React, { useEffect, useState } from 'react';
import Logo from './Logo';

export default function LoadingScreen({
  message,
  fullscreen = true,
  subtext,
  className = '',
}) {
  const [activeStep, setActiveStep] = useState(0);

  const defaultSteps = [
    'Connecting to services...',
    'Loading workspace...',
    'Fetching articles...',
  ];

  useEffect(() => {
    if (message) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % defaultSteps.length);
    }, 1200);

    return () => clearInterval(interval);
  }, [message, defaultSteps.length]);

  const currentStatus = message || defaultSteps[activeStep];

  const content = (
    <div className="flex flex-col items-center justify-center text-center px-6 select-none animate-fadeIn">
      <div className="relative mb-8 flex items-center justify-center">
        <div className="absolute w-28 h-28 rounded-full bg-[#0071e3]/15 dark:bg-[#2997ff]/20 blur-2xl animate-pulse pointer-events-none" />
        
        <div className="relative z-10 transition-transform duration-700 hover:scale-105">
          <Logo size="lg" iconOnly />
        </div>
      </div>

      <h2 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#1d1d1f] dark:text-[#ffffff] mb-1.5">
        MegaBlog
      </h2>

      <p className="text-[13px] sm:text-[13.5px] font-medium text-[#86868b] dark:text-[#a1a1a6] tracking-[-0.01em] min-h-[20px] transition-all duration-300">
        {currentStatus}
      </p>

      <div className="mt-5 w-48 sm:w-56 h-[3px] rounded-full bg-black/[0.08] dark:bg-white/[0.12] overflow-hidden relative">
        <div
          className="h-full rounded-full bg-[#0071e3] dark:bg-[#2997ff] shadow-[0_0_8px_rgba(41,151,255,0.6)] animate-progressGlide"
        />
      </div>

      {subtext && (
        <span className="mt-4 text-[11px] text-[#a1a1a6] dark:text-[#6e6e73]">
          {subtext}
        </span>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-[#000000] transition-colors duration-300 ${className}`}
        role="status"
        aria-live="polite"
      >
        {content}
      </div>
    );
  }

  return (
    <div className={`py-16 flex items-center justify-center ${className}`} role="status">
      {content}
    </div>
  );
}
