import React from 'react';

function Logo({
  className = '',
  size = 'md', // 'sm' (header) | 'md' (cards) | 'lg' (hero/about)
  showBadge = false,
  iconOnly = false,
  title = 'CMS',
  variant = 'adaptive', // 'adaptive' (monochrome black/white) | 'blue' (Action Blue #0071e3)
}) {
  const sizeMap = {
    sm: {
      svgSize: 22,
      textSize: 'text-[16px] sm:text-[17px]',
      badgeSize: 'text-[9.5px]',
      gap: 'gap-2',
    },
    md: {
      svgSize: 28,
      textSize: 'text-xl sm:text-[22px]',
      badgeSize: 'text-[10px]',
      gap: 'gap-2.5',
    },
    lg: {
      svgSize: 38,
      textSize: 'text-2xl sm:text-3xl',
      badgeSize: 'text-xs',
      gap: 'gap-3',
    },
  };

  const current = sizeMap[size] || sizeMap.md;

  const glyphColorClass =
    variant === 'blue'
      ? 'text-[#0071e3] dark:text-[#2997ff]'
      : 'text-[#1d1d1f] dark:text-[#ffffff] transition-colors';

  return (
    <div
      className={`inline-flex items-center select-none group transition-opacity hover:opacity-90 ${current.gap} ${className}`}
      aria-label="MegaBlog"
    >
      <div
        className="relative shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
        style={{ width: current.svgSize, height: current.svgSize }}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 32.5 14.5 C 42.5 14.0 43.0 7.0 42.0 5.0 C 33.5 5.5 32.0 9.5 32.5 14.5 Z"
            className={glyphColorClass}
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M 32.0 18.0 C 40.0 18.0 48.0 22.0 48.0 31.0 C 48.0 39.0 38.0 49.0 32.4 59.5 C 32.2 59.8 31.8 59.8 31.6 59.5 C 26.0 49.0 16.0 39.0 16.0 31.0 C 16.0 22.0 24.0 18.0 32.0 18.0 Z M 32.0 29.4 A 3.6 3.6 0 1 0 32.0 36.6 A 3.6 3.6 0 1 0 32.0 29.4 Z M 30.7 34.5 H 33.3 V 60.0 H 30.7 Z"
            className={glyphColorClass}
          />
        </svg>
      </div>

      {/* Brand Text: CMS next to the logo */}
      {!iconOnly && (
        showBadge ? (
          <span
            className={`uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#1d1d1f] dark:text-white border border-black/[0.08] dark:border-white/[0.12] transition-colors ${current.badgeSize}`}
          >
            {title || 'CMS'}
          </span>
        ) : (
          <span
            className={`font-semibold tracking-[-0.025em] text-[#1d1d1f] dark:text-white transition-colors ${current.textSize}`}
          >
            {title || 'CMS'}
          </span>
        )
      )}
    </div>
  );
}

export default Logo;
