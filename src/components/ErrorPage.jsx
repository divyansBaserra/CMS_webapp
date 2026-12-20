import React from 'react';
import { useRouteError, isRouteErrorResponse, Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';

function getErrorDetails({ activeError, statusCode, is404, is403 }) {
  const pathname =
    typeof window !== 'undefined' && window.location?.pathname
      ? window.location.pathname
      : '/';

  const rawMessage = (
    activeError?.statusText ||
    activeError?.message ||
    (typeof activeError === 'string' ? activeError : '')
  ).toLowerCase();

  const stack = (activeError?.stack || '').toLowerCase();

  if (is404 || statusCode === 404) {
    const cleanPath = pathname.trim().replace(/\/+$/, '') || '/';
    if (cleanPath.startsWith('/post/') || cleanPath.startsWith('/edit-post/')) {
      return {
        badge: 'Article Missing',
        title: 'Publication not found.',
      };
    }
    return {
      badge: 'Page Not Found',
      title: 'This page could not be found.',
    };
  }

  if (
    is403 ||
    statusCode === 403 ||
    rawMessage.includes('unauthorized') ||
    rawMessage.includes('forbidden') ||
    rawMessage.includes('not authorized')
  ) {
    return {
      badge: 'Access Restricted',
      title: 'You do not have access to this page.',
    };
  }

  if (
    rawMessage.includes('network') ||
    rawMessage.includes('fetch') ||
    rawMessage.includes('load failed') ||
    rawMessage.includes('net::err') ||
    stack.includes('networkerror')
  ) {
    return {
      badge: 'Connection Lost',
      title: 'Unable to reach the server.',
    };
  }

  return {
    badge: 'Unexpected Error',
    title: 'Something went wrong.',
  };
}

export default function ErrorPage({
  error: customError,
  resetErrorBoundary,
  is404: customIs404 = false,
  standalone = false,
}) {
  const routerError = useRouteError();
  const navigate = useNavigate();

  const isStandalone = standalone || Boolean(routerError);

  const activeError = customError || routerError;
  const isRouter404 = isRouteErrorResponse(activeError) && activeError.status === 404;
  const is404 = customIs404 || isRouter404;

  const statusCode = isRouteErrorResponse(activeError)
    ? activeError.status
    : is404
    ? 404
    : 500;

  const is403 = statusCode === 403;

  const errorInfo = getErrorDetails({
    activeError,
    statusCode,
    is404,
    is403,
  });

  const handleTryAgain = () => {
    if (resetErrorBoundary) {
      resetErrorBoundary();
    } else {
      window.location.reload();
    }
  };

  const leftDigit = '4';
  const rightDigit = is403 ? '3' : is404 ? '4' : '0';
  const portalBadgeText = is403 ? 'RESTRICTED' : is404 ? 'CLOSED' : 'PAUSED';

  return (
    <div
      className={`w-full flex flex-col justify-between text-[#1d1d1f] dark:text-[#f5f5f7] select-none ${
        isStandalone ? 'min-h-screen bg-white dark:bg-black transition-colors' : 'flex-1 pt-6 sm:pt-10 pb-16 sm:pb-20'
      }`}
    >
      {isStandalone && (
        <header className="w-full px-6 py-5 sm:px-10 flex items-center justify-between border-b border-black/[0.04] dark:border-white/[0.06] bg-white/80 dark:bg-black/80 backdrop-blur-md sticky top-0 z-50">
          <Link to="/" className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Logo size="sm" />
          </Link>
          <span className="text-[11px] font-semibold text-[#86868b] dark:text-[#a1a1a6] tracking-widest uppercase">
            {is404 ? 'HTTP 404' : is403 ? 'HTTP 403' : 'SYSTEM INTERRUPT'}
          </span>
        </header>
      )}

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
        <div className="w-full max-w-3xl text-center flex flex-col items-center">
          
          <div className="w-full flex items-center justify-center relative mb-8 overflow-visible">
            <div className="absolute w-96 h-80 rounded-full bg-[#0071e3]/[0.04] dark:bg-[#2997ff]/[0.08] blur-3xl pointer-events-none -top-10" />

            <svg
              viewBox="0 0 680 290"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative z-10 w-full max-w-[620px] h-auto select-none overflow-visible"
            >
              <defs>
                <filter id="portalElevation" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#000000" floodOpacity="0.18" />
                </filter>
                <filter id="sapphireGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#2997ff" floodOpacity="0.35" />
                </filter>
              </defs>

              <ellipse
                cx="340"
                cy="256"
                rx="290"
                ry="12"
                className="fill-black/[0.08] dark:fill-white/[0.06]"
              />
              <line
                x1="20"
                y1="250"
                x2="660"
                y2="250"
                className="stroke-[#c7cbd6] dark:stroke-[#3a3c48]"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              <line x1="60" y1="92" x2="125" y2="92" className="stroke-[#c7cbd6] dark:stroke-[#3a3c48]" strokeWidth="1.8" />
              <line x1="85" y1="135" x2="140" y2="135" className="stroke-[#c7cbd6] dark:stroke-[#3a3c48]" strokeWidth="1.5" />
              <line x1="550" y1="84" x2="625" y2="84" className="stroke-[#c7cbd6] dark:stroke-[#3a3c48]" strokeWidth="1.8" />
              <line x1="570" y1="130" x2="635" y2="130" className="stroke-[#c7cbd6] dark:stroke-[#3a3c48]" strokeWidth="1.5" />

              <path
                d="M 115 65 C 160 44, 190 115, 232 78"
                className="stroke-[#0071e3]/80 dark:stroke-[#2997ff]/80"
                strokeWidth="2"
                strokeDasharray="4 5"
                fill="none"
                opacity="0.75"
              />
              <path
                d="M 110 58 L 128 67 L 117 73 Z"
                className="fill-[#0071e3] dark:fill-[#2997ff]"
              />

              <text
                x="160"
                y="248"
                textAnchor="middle"
                fontSize="225"
                fontWeight="800"
                fontFamily="SF Pro Display, -apple-system, system-ui, sans-serif"
                letterSpacing="-0.05em"
                className="fill-[#e5e8f0] dark:fill-[#282a35] stroke-[#c0c5d2] dark:stroke-[#464858]"
                strokeWidth="2.5"
              >
                {leftDigit}
              </text>

              <text
                x="520"
                y="248"
                textAnchor="middle"
                fontSize="225"
                fontWeight="800"
                fontFamily="SF Pro Display, -apple-system, system-ui, sans-serif"
                letterSpacing="-0.05em"
                className="fill-[#e5e8f0] dark:fill-[#282a35] stroke-[#c0c5d2] dark:stroke-[#464858]"
                strokeWidth="2.5"
              >
                {rightDigit}
              </text>

              <ellipse
                cx="340"
                cy="250"
                rx="80"
                ry="4"
                className="fill-[#0071e3]/15 dark:fill-[#2997ff]/20"
              />
              <line
                x1="274"
                y1="246"
                x2="406"
                y2="246"
                className="stroke-[#0071e3]/75 dark:stroke-[#2997ff]/80"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <rect
                x="245"
                y="246"
                width="190"
                height="9"
                rx="3.5"
                className="fill-[#b8bdca] dark:fill-[#3e4150] stroke-[#9ea4b4] dark:stroke-[#505466]"
                strokeWidth="1.5"
              />

              <path
                d="M 262 246 L 262 108 A 78 78 0 0 1 418 108 L 418 246 Z"
                className="fill-[#f5f6f9] dark:fill-[#20222a] stroke-[#c2c7d4] dark:stroke-[#424656]"
                strokeWidth="3"
                filter="url(#portalElevation)"
              />

              <path
                d="M 272 246 L 272 114 A 68 68 0 0 1 408 114 L 408 246 Z"
                className="fill-[#ffffff] dark:fill-[#15161b] stroke-[#dbe0ea] dark:stroke-[#303340]"
                strokeWidth="2"
              />

              <rect
                x="282"
                y="148"
                width="52"
                height="84"
                rx="6"
                className="fill-[#edf0f5] dark:fill-[#1b1d24] stroke-[#d0d6e2] dark:stroke-[#282a34]"
                strokeWidth="1.5"
              />
              <rect
                x="346"
                y="148"
                width="52"
                height="84"
                rx="6"
                className="fill-[#edf0f5] dark:fill-[#1b1d24] stroke-[#d0d6e2] dark:stroke-[#282a34]"
                strokeWidth="1.5"
              />

              <circle
                cx="340"
                cy="102"
                r="30"
                className="fill-[#0071e3]/10 dark:fill-[#2997ff]/15 stroke-[#0071e3] dark:stroke-[#2997ff]"
                strokeWidth="2.5"
              />
              <circle
                cx="340"
                cy="102"
                r="22"
                className="fill-[#ffffff] dark:fill-[#0d1829] stroke-[#0071e3]/40 dark:stroke-[#2997ff]/45"
                strokeWidth="1.5"
              />
              <circle
                cx="340"
                cy="102"
                r="4.5"
                className="fill-[#0071e3] dark:fill-[#2997ff]"
                filter="url(#sapphireGlow)"
              />
              <line x1="340" y1="77" x2="340" y2="83" className="stroke-[#0071e3] dark:stroke-[#2997ff]" strokeWidth="2" />
              <line x1="340" y1="121" x2="340" y2="127" className="stroke-[#0071e3] dark:stroke-[#2997ff]" strokeWidth="2" />
              <line x1="315" y1="102" x2="321" y2="102" className="stroke-[#0071e3] dark:stroke-[#2997ff]" strokeWidth="2" />
              <line x1="359" y1="102" x2="365" y2="102" className="stroke-[#0071e3] dark:stroke-[#2997ff]" strokeWidth="2" />

              <circle cx="294" cy="180" r="5" className="fill-[#0071e3] dark:fill-[#2997ff]" />
              <line
                x1="294"
                y1="180"
                x2="324"
                y2="180"
                className="stroke-[#0071e3] dark:stroke-[#2997ff]"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <rect x="291" y="191" width="5" height="9" rx="1.5" className="fill-[#7a8194] dark:fill-[#949bb0]" />

              <line x1="353" y1="146" x2="356" y2="164" className="stroke-[#7a8194] dark:stroke-[#949bb0]" strokeWidth="1.5" />
              <line x1="389" y1="146" x2="386" y2="164" className="stroke-[#7a8194] dark:stroke-[#949bb0]" strokeWidth="1.5" />

              <g transform="rotate(-3 371 174)">
                <rect
                  x="342"
                  y="162"
                  width="58"
                  height="24"
                  rx="6"
                  className="fill-white dark:fill-[#1b1d24] stroke-[#0071e3] dark:stroke-[#2997ff]"
                  strokeWidth="2.2"
                  filter="url(#portalElevation)"
                />
                <circle cx="348" cy="167" r="1.8" className="fill-[#0071e3] dark:fill-[#2997ff]" />
                <circle cx="394" cy="167" r="1.8" className="fill-[#0071e3] dark:fill-[#2997ff]" />
                <text
                  x="371"
                  y="178"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="SF Pro Text, -apple-system, system-ui, sans-serif"
                  letterSpacing="0.1em"
                  className="fill-[#0071e3] dark:fill-[#2997ff]"
                >
                  {portalBadgeText}
                </text>
              </g>

              <g transform="translate(450, 222) scale(0.9)">
                <path
                  d="M10 28 C 12 18, 22 14, 28 8 C 22 20, 18 24, 10 28 Z"
                  className="fill-[#0071e3]/10 dark:fill-[#2997ff]/15 stroke-[#0071e3]/80 dark:stroke-[#2997ff]/80"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 28 C 6 22, 4 14, 2 6 C 10 12, 12 18, 14 28 Z"
                  className="fill-[#0071e3]/[0.08] dark:fill-[#2997ff]/12 stroke-[#0071e3]/80 dark:stroke-[#2997ff]/80"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </g>

              <g transform="translate(190, 230) scale(0.75)">
                <path
                  d="M10 2L16 14L10 26L4 14Z"
                  className="fill-[#0071e3]/10 dark:fill-[#2997ff]/15 stroke-[#0071e3]/80 dark:stroke-[#2997ff]/80"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <line x1="10" y1="2" x2="10" y2="15" className="stroke-[#0071e3]/80 dark:stroke-[#2997ff]/80" strokeWidth="1.4" />
                <circle cx="10" cy="15" r="1.6" className="fill-[#0071e3] dark:fill-[#2997ff]" />
              </g>
            </svg>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#86868b] dark:text-[#a1a1a6] text-xs font-semibold uppercase tracking-wider mb-3">
            <span>HTTP {statusCode}</span>
            <span className="w-1 h-1 rounded-full bg-current opacity-60" />
            <span>{errorInfo.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-[-0.03em] leading-tight text-[#1d1d1f] dark:text-white mb-7">
            {errorInfo.title}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full sm:w-auto px-7 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14.5px] font-medium tracking-tight transition-all duration-200 active:scale-[0.97] cursor-pointer"
            >
              Go Home
            </button>

            {!is404 && (
              <button
                type="button"
                onClick={handleTryAgain}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#f5f5f7] hover:bg-black/[0.06] dark:bg-[#1d1d1f] dark:hover:bg-[#252528] text-[#1d1d1f] dark:text-[#f5f5f7] text-[14.5px] font-medium tracking-tight border border-black/[0.08] dark:border-white/[0.12] transition-colors active:scale-[0.97] cursor-pointer"
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      </main>

      {isStandalone && (
        <footer className="w-full px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#86868b] dark:text-[#a1a1a6] border-t border-black/[0.04] dark:border-white/[0.06]">
          <span>CMS &copy; {new Date().getFullYear()} &mdash; All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link to="/all-posts" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
              Publications
            </Link>
            <Link to="/features" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
              Features
            </Link>
            <Link to="/about" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
              About
            </Link>
            <Link to="/login" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
              Log In
            </Link>
          </div>
        </footer>
      )}
    </div>
  );
}
