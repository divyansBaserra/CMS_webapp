/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    ({ type = 'info', title, message, duration = 3800 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const newToast = { id, type, title, message, duration };

      setToasts((prev) => [...prev.slice(-2), newToast]); // Keep at most 3 visible

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
      return id;
    },
    [removeToast]
  );

  const toast = {
    show: addToast,
    success: (message, title = 'Completed') => addToast({ type: 'success', title, message }),
    error: (message, title = 'Action Failed') => addToast({ type: 'error', title, message }),
    warning: (message, title = 'Notice') => addToast({ type: 'warning', title, message }),
    info: (message, title = 'Information') => addToast({ type: 'info', title, message }),
    dismiss: removeToast,
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}

      <aside
        aria-live="polite"
        aria-label="Notification alerts"
        className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 pointer-events-none max-w-md w-[calc(100%-2rem)]"
      >
        {toasts.map((t) => {
          const isSuccess = t.type === 'success';
          const isError = t.type === 'error';
          const isWarning = t.type === 'warning';

          return (
            <div
              key={t.id}
              role="status"
              className="pointer-events-auto w-full sm:w-auto min-w-[300px] max-w-md px-4 py-3 rounded-full bg-white/95 dark:bg-[#161618]/95 backdrop-blur-2xl border border-black/[0.08] dark:border-white/[0.12] shadow-[0_12px_40px_rgba(0,0,0,0.12)] dark:shadow-[0_16px_50px_rgba(0,0,0,0.85)] flex items-center justify-between gap-3 text-left transition-all duration-300 animate-in fade-in slide-in-from-top-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Refined SF Circular Glyphs */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    isSuccess
                      ? 'bg-[#34c759]/15 text-[#34c759] dark:text-[#30d158]'
                      : isError
                      ? 'bg-[#ff3b30]/15 text-[#ff3b30] dark:text-[#ff453a]'
                      : isWarning
                      ? 'bg-[#ff9500]/15 text-[#ff9500] dark:text-[#ff9f0a]'
                      : 'bg-[#0066cc]/10 text-[#0066cc] dark:text-[#2997ff]'
                  }`}
                >
                  {isSuccess ? (
                    <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  ) : isError ? (
                    <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  ) : isWarning ? (
                    <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                      <line x1="12" y1="9" x2="12" y2="13" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                  ) : (
                    <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="16" x2="12" y2="12" />
                      <line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                  )}
                </div>

                {/* Text Content */}
                <div className="min-w-0 pr-1">
                  <span className="text-[13px] font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.015em] block leading-tight">
                    {t.title}
                  </span>
                  {t.message && (
                    <span className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] tracking-[-0.01em] block truncate leading-tight mt-0.5">
                      {t.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => removeToast(t.id)}
                className="text-[#86868b] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white p-1 rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.1] transition-colors shrink-0"
                aria-label="Dismiss"
              >
                <svg className="w-3 h-3 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          );
        })}
      </aside>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
