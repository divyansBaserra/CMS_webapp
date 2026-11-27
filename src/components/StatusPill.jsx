import React from 'react';
import { useBackendStatus } from '../context/BackendStatusContext';

export default function StatusPill({
  className = '',
  showPulse = true,
  compact = false,
  onClick,
}) {
  const { isPaused, isOperational, restoreUrl } = useBackendStatus();

  if (isPaused) {
    return (
      <a
        href={restoreUrl}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium tracking-[-0.01em] bg-amber-500/[0.08] dark:bg-[#ff9f0a]/[0.12] text-amber-800 dark:text-[#ff9f0a] border border-amber-500/25 dark:border-[#ff9f0a]/30 hover:bg-amber-500/[0.14] dark:hover:bg-[#ff9f0a]/[0.18] transition-all duration-200 active:scale-[0.97] cursor-pointer group shadow-sm select-none shrink-0 ${className}`}
        title="Appwrite Cloud project is paused. Click to restore in console."
      >
        <span className="relative flex h-2 w-2 shrink-0">
          {showPulse && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          )}
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff9500]" />
        </span>
        {compact ? (
          <span className="font-semibold flex items-center gap-0.5">
            Paused <span className="opacity-75">↗</span>
          </span>
        ) : (
          <>
            <span className="font-semibold">Backend Paused</span>
            <span className="text-[11px] opacity-75 group-hover:opacity-100 transition-opacity">
              • Restore ↗
            </span>
          </>
        )}
      </a>
    );
  }

  if (isOperational) {
    return (
      <div
        onClick={onClick}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium tracking-[-0.01em] bg-emerald-500/[0.08] dark:bg-[#30d158]/[0.12] text-emerald-700 dark:text-[#30d158] border border-emerald-500/20 dark:border-[#30d158]/25 shadow-sm transition-all duration-200 select-none shrink-0 ${className}`}
        title="All services, document stores, and client runtimes operational."
      >
        <span className="relative flex h-2 w-2 shrink-0">
          {showPulse && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 duration-1000" />
          )}
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34c759]" />
        </span>
        <span>{compact ? 'Optimal' : 'All Systems Operational'}</span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium tracking-[-0.01em] bg-black/[0.04] dark:bg-white/[0.06] text-[#86868b] dark:text-[#a1a1a6] border border-black/[0.06] dark:border-white/[0.1] shadow-sm select-none shrink-0 ${className}`}
      title="Checking infrastructure health..."
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="animate-pulse relative inline-flex rounded-full h-2 w-2 bg-slate-400" />
      </span>
      <span>{compact ? 'Checking...' : 'Verifying Systems...'}</span>
    </div>
  );
}
