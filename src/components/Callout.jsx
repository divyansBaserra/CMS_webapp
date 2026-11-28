import React from 'react';
import { Link } from 'react-router-dom';

export default function Callout({
  variant = 'error', // 'error' | 'warning' | 'success' | 'info'
  title,
  message,
  children,
  action, // { label, onClick, href, to, external }
  secondaryAction, // { label, onClick, href, to }
  onDismiss,
  className = '',
}) {
  const variantConfig = {
    error: {
      container: 'bg-[#fafafc] dark:bg-[#1c1c1e] border-[#ff3b30]/25 dark:border-[#ff453a]/30',
      iconContainer: 'bg-[#ff3b30]/10 dark:bg-[#ff453a]/15 text-[#ff3b30] dark:text-[#ff453a]',
      primaryButton: 'bg-[#0071e3] hover:bg-[#0077ed] text-white',
      icon: (
        <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
    },
    warning: {
      container: 'bg-[#fafafc] dark:bg-[#1c1c1e] border-[#ff9500]/25 dark:border-[#ff9f0a]/30',
      iconContainer: 'bg-[#ff9500]/12 dark:bg-[#ff9f0a]/18 text-[#ff9500] dark:text-[#ff9f0a]',
      primaryButton: 'bg-[#0071e3] hover:bg-[#0077ed] text-white',
      icon: (
        <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
    },
    success: {
      container: 'bg-[#fafafc] dark:bg-[#1c1c1e] border-[#34c759]/25 dark:border-[#30d158]/30',
      iconContainer: 'bg-[#34c759]/12 dark:bg-[#30d158]/18 text-[#34c759] dark:text-[#30d158]',
      primaryButton: 'bg-[#34c759] hover:bg-[#2fb34f] text-white',
      icon: (
        <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
    },
    info: {
      container: 'bg-[#fafafc] dark:bg-[#1c1c1e] border-black/[0.08] dark:border-white/[0.12]',
      iconContainer: 'bg-[#0071e3]/10 dark:bg-[#2997ff]/15 text-[#0066cc] dark:text-[#2997ff]',
      primaryButton: 'bg-[#0071e3] hover:bg-[#0077ed] text-white',
      icon: (
        <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      ),
    },
  };

  const config = variantConfig[variant] || variantConfig.error;

  return (
    <div
      role="alert"
      className={`relative w-full p-4 sm:p-5 rounded-[18px] border text-left transition-all duration-200 flex items-start gap-3.5 shadow-none ${config.container} ${className}`}
    >
      {/* SF Circular Glyph Chip */}
      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${config.iconContainer}`}>
        {config.icon}
      </div>

      {/* Main Body */}
      <div className="flex-1 min-w-0 pr-1">
        {title && (
          <h4 className="text-[14px] sm:text-[14.5px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] tracking-[-0.015em] leading-snug">
            {title}
          </h4>
        )}

        {(message || children) && (
          <div className="mt-1.5 text-[13px] sm:text-[13.5px] text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed font-normal tracking-[-0.01em]">
            {message && <p>{message}</p>}
            {children}
          </div>
        )}

        {/* Tactile Action Pills */}
        {(action || secondaryAction) && (
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            {action && (
              action.href ? (
                <a
                  href={action.href}
                  target={action.external ? '_blank' : '_self'}
                  rel={action.external ? 'noreferrer' : undefined}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium shadow-none active:scale-[0.97] transition-all cursor-pointer ${config.primaryButton}`}
                >
                  <span>{action.label}</span>
                  {action.external && (
                    <svg className="w-3 h-3 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  )}
                </a>
              ) : action.to ? (
                <Link
                  to={action.to}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium shadow-none active:scale-[0.97] transition-all ${config.primaryButton}`}
                >
                  {action.label}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={action.onClick}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium shadow-none active:scale-[0.97] transition-all cursor-pointer ${config.primaryButton}`}
                >
                  {action.label}
                </button>
              )
            )}

            {secondaryAction && (
              secondaryAction.to ? (
                <Link
                  to={secondaryAction.to}
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium bg-black/[0.04] dark:bg-white/[0.08] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.08] dark:border-white/[0.12] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] transition-colors active:scale-[0.97]"
                >
                  {secondaryAction.label}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={secondaryAction.onClick}
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium bg-black/[0.04] dark:bg-white/[0.08] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.08] dark:border-white/[0.12] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] transition-colors active:scale-[0.97] cursor-pointer"
                >
                  {secondaryAction.label}
                </button>
              )
            )}
          </div>
        )}
      </div>

      {/* Dismiss Button */}
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-[#86868b] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white p-1 rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.1] transition-colors cursor-pointer"
          aria-label="Dismiss notice"
        >
          <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
}
