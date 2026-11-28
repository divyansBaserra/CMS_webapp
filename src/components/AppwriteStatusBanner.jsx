import React, { useState } from 'react';
import { useBackendStatus } from '../context/BackendStatusContext';
import { useSelector } from 'react-redux';

export default function AppwriteStatusBanner() {
  const { isPaused, isChecking, restoreUrl, refreshHealth, enterDemoMode } = useBackendStatus();
  const authStatus = useSelector((state) => state.auth.status);
  const [dismissed, setDismissed] = useState(false);
  const [checking, setChecking] = useState(false);

  if (!isPaused || dismissed) return null;

  const handleRecheck = async () => {
    setChecking(true);
    await refreshHealth();
    setChecking(false);
  };

  return (
    <aside
      aria-label="Appwrite infrastructure status"
      className="w-full bg-[#ff9500]/[0.08] dark:bg-[#ff9f0a]/[0.12] border-b border-[#ff9500]/25 dark:border-[#ff9f0a]/30 backdrop-blur-xl px-4 py-2.5 text-xs sm:text-[13px] text-amber-950 dark:text-[#ff9f0a] transition-all z-40 select-none"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 bg-[#ff3b30]/15 text-[#ff3b30] dark:bg-[#ff453a]/20 dark:text-[#ff453a]">
            <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </span>

          <span className="font-semibold tracking-[-0.01em] text-[#1d1d1f] dark:text-[#f5f5f7]">
            Appwrite Cloud is paused.
          </span>
          <span className="hidden md:inline text-[#6e6e73] dark:text-[#a1a1a6]">
            Restore in the Appwrite Console to resume cloud operations.
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0 text-xs self-end sm:self-auto">
          <a
            href={restoreUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium shadow-sm active:scale-[0.97] transition-all"
          >
            <span>Restore in Console</span>
            <svg className="w-3 h-3 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>

          {!authStatus && (
            <button
              type="button"
              onClick={enterDemoMode}
              className="px-3 py-1 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.08] dark:border-white/[0.12] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] font-medium active:scale-[0.97] transition-all cursor-pointer"
            >
              Continue as Guest
            </button>
          )}

          <button
            type="button"
            onClick={handleRecheck}
            disabled={checking || isChecking}
            className="px-2.5 py-1 text-xs text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white underline cursor-pointer disabled:opacity-50"
            title="Recheck Appwrite health status"
          >
            {checking ? 'Checking...' : 'Check Connection'}
          </button>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="text-[#86868b] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white transition-colors p-1 rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.1]"
            aria-label="Dismiss banner"
          >
            <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  );
}
