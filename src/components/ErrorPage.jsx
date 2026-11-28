import React, { useState } from 'react';
import { useRouteError, isRouteErrorResponse, Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';

function getErrorExplanation({ activeError, statusCode, is404, is403 }) {
  const pathname =
    typeof window !== 'undefined' && window.location && window.location.pathname
      ? window.location.pathname
      : '/';

  const rawMessage = (
    activeError?.statusText ||
    activeError?.message ||
    (typeof activeError === 'string' ? activeError : '')
  ).toLowerCase();

  const stack = (activeError?.stack || '').toLowerCase();

  // 1. 404 Route / Resource Not Found
  if (is404 || statusCode === 404) {
    const cleanPath = pathname.trim().replace(/\/+$/, '') || '/';

    // Route resembles /login (/l, /lo, /log, /signin)
    if (cleanPath === '/l' || cleanPath.startsWith('/log') || cleanPath.startsWith('/sign')) {
      return {
        category: 'Unrecognized URL Route',
        badge: 'Route Not Found',
        title: 'This page could not be found.',
        requestedPath: pathname,
        explanation: `The address "${pathname}" is not recognized as an active page or tool in CMS. It appears to be an incomplete address or a typo.`,
        suggestedPath: '/login',
        suggestedLabel: 'Log In (/login)',
      };
    }

    // Route resembles /signup (/register, /join)
    if (cleanPath.startsWith('/reg') || cleanPath.startsWith('/join')) {
      return {
        category: 'Unrecognized URL Route',
        badge: 'Route Not Found',
        title: 'This page could not be found.',
        requestedPath: pathname,
        explanation: `The address "${pathname}" does not match an active page. If you are looking to create an author account, you can sign up below.`,
        suggestedPath: '/signup',
        suggestedLabel: 'Create Account (/signup)',
      };
    }

    // Route resembles /support (/help, /contact, /faq)
    if (cleanPath === '/s' || cleanPath.startsWith('/sup') || cleanPath.startsWith('/help') || cleanPath.startsWith('/contact')) {
      return {
        category: 'Unrecognized URL Route',
        badge: 'Route Not Found',
        title: 'This page could not be found.',
        requestedPath: pathname,
        explanation: `The address "${pathname}" was not found. If you need assistance with your publication workspace, our support desk is available.`,
        suggestedPath: '/support',
        suggestedLabel: 'Support Desk (/support)',
      };
    }

    // Route resembles a specific post (/post/... or /edit-post/...)
    if (cleanPath.startsWith('/post/') || cleanPath.startsWith('/edit-post/')) {
      return {
        category: 'Publication Not Located',
        badge: 'Article Missing',
        title: 'Publication not found.',
        requestedPath: pathname,
        explanation: `The editorial document requested at "${pathname}" could not be retrieved from the CMS cloud database. The article may have been unpublished, renamed, or deleted.`,
        suggestedPath: '/all-posts',
        suggestedLabel: 'Browse All Publications',
      };
    }

    // Route resembles publications index (/p, /posts, /articles, /blogs)
    if (cleanPath === '/p' || cleanPath === '/post' || cleanPath === '/articles' || cleanPath === '/blogs') {
      return {
        category: 'Unrecognized URL Route',
        badge: 'Route Not Found',
        title: 'This page could not be found.',
        requestedPath: pathname,
        explanation: `The address "${pathname}" does not match an active route. All published articles and editorial stories are available in the publications catalog.`,
        suggestedPath: '/all-posts',
        suggestedLabel: 'View All Publications (/all-posts)',
      };
    }

    // Route resembles dashboard (/d, /dash, /studio, /admin)
    if (cleanPath === '/d' || cleanPath.startsWith('/dash') || cleanPath.startsWith('/studio') || cleanPath.startsWith('/admin')) {
      return {
        category: 'Unrecognized URL Route',
        badge: 'Route Not Found',
        title: 'This page could not be found.',
        requestedPath: pathname,
        explanation: `The address "${pathname}" was not found. The editorial studio workspace is located at /dashboard.`,
        suggestedPath: '/dashboard',
        suggestedLabel: 'Editorial Dashboard (/dashboard)',
      };
    }

    // Route resembles platform features (/f, /feat)
    if (cleanPath === '/f' || cleanPath.startsWith('/feat')) {
      return {
        category: 'Unrecognized URL Route',
        badge: 'Route Not Found',
        title: 'This page could not be found.',
        requestedPath: pathname,
        explanation: `The address "${pathname}" was not found. You can explore our platform architecture and tools on the features page.`,
        suggestedPath: '/features',
        suggestedLabel: 'Platform Features (/features)',
      };
    }

    // Route resembles about page (/a, /ab)
    if (cleanPath === '/a' || cleanPath.startsWith('/ab')) {
      return {
        category: 'Unrecognized URL Route',
        badge: 'Route Not Found',
        title: 'This page could not be found.',
        requestedPath: pathname,
        explanation: `The address "${pathname}" was not found. Learn more about the CMS platform architecture and vision on the About page.`,
        suggestedPath: '/about',
        suggestedLabel: 'About CMS (/about)',
      };
    }

    // General 404
    return {
      category: 'Resource Not Found',
      badge: 'Resource Not Found',
      title: 'This page could not be found.',
      requestedPath: pathname,
      explanation: `No active page, publication, or workspace view matches the address "${pathname}". The link may be mistyped, or the content may have moved.`,
      suggestedPath: '/',
      suggestedLabel: 'Return to Workspace Home',
    };
  }

  // 2. 403 Forbidden / Access Denied
  if (
    is403 ||
    statusCode === 403 ||
    rawMessage.includes('unauthorized') ||
    rawMessage.includes('forbidden') ||
    rawMessage.includes('not authorized')
  ) {
    return {
      category: 'Authorization Required',
      badge: 'Access Forbidden',
      title: 'Access to this workspace is restricted.',
      requestedPath: pathname,
      explanation: `Your current session does not have author or editor credentials to access "${pathname}". Some sections are reserved for verified editorial members.`,
      suggestedPath: '/login',
      suggestedLabel: 'Log In with Author Account',
    };
  }

  // 3. Network or Offline Failure
  if (
    rawMessage.includes('network') ||
    rawMessage.includes('fetch') ||
    rawMessage.includes('failed to fetch') ||
    rawMessage.includes('load failed') ||
    rawMessage.includes('net::err') ||
    stack.includes('networkerror')
  ) {
    return {
      category: 'Network Interrupted',
      badge: 'Connection Lost',
      title: 'Unable to connect to CMS servers.',
      requestedPath: pathname,
      explanation:
        'The application could not reach the editorial cloud servers. This typically indicates a temporary internet disconnect or unstable network.',
      suggestedPath: null,
      suggestedLabel: null,
    };
  }

  // 4. Cloud BaaS / Database Backend Issue
  if (
    rawMessage.includes('appwrite') ||
    rawMessage.includes('document') ||
    rawMessage.includes('collection') ||
    rawMessage.includes('storage') ||
    rawMessage.includes('database') ||
    rawMessage.includes('rate limit')
  ) {
    return {
      category: 'Cloud Service Interruption',
      badge: 'Service Paused',
      title: 'Editorial cloud service temporarily unavailable.',
      requestedPath: pathname,
      explanation:
        'A communication error occurred with the Appwrite cloud database while syncing editorial content. Your local drafts remain intact.',
      suggestedPath: '/',
      suggestedLabel: 'Return to Workspace Home',
    };
  }

  // 5. JavaScript / Render Exception
  return {
    category: 'Interface Interruption',
    badge: 'System Interruption',
    title: 'An unexpected issue occurred.',
    requestedPath: pathname,
    explanation: `A client-side display error occurred while composing this view${pathname !== '/' ? ` for "${pathname}"` : ''}. Your saved drafts and account state remain secure.`,
    suggestedPath: '/',
    suggestedLabel: 'Return to Workspace Home',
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
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  // If routerError is present, ErrorPage was triggered as a route errorElement (standalone)
  const isStandalone = standalone || Boolean(routerError);

  // Normalize error source (React Router error vs ErrorBoundary error vs direct 404)
  const activeError = customError || routerError;
  const isRouter404 = isRouteErrorResponse(activeError) && activeError.status === 404;
  const is404 = customIs404 || isRouter404;

  const statusCode = isRouteErrorResponse(activeError)
    ? activeError.status
    : is404
    ? 404
    : 500;

  const is403 = statusCode === 403;

  // Derive human-readable general error explanation
  const errorInfo = getErrorExplanation({
    activeError,
    statusCode,
    is404,
    is403,
  });

  const rawErrorMessage =
    activeError?.statusText ||
    activeError?.message ||
    (typeof activeError === 'string' ? activeError : null) ||
    errorInfo.explanation;

  const errorStack = activeError?.stack || (typeof activeError === 'string' ? activeError : null);

  const handleCopyDiagnostics = () => {
    const diagnosticPayload = JSON.stringify(
      {
        status: statusCode,
        category: errorInfo.category,
        message: rawErrorMessage,
        requestedPath: errorInfo.requestedPath,
        stack: errorStack,
        url: typeof window !== 'undefined' ? window.location.href : '',
        timestamp: new Date().toISOString(),
      },
      null,
      2
    );

    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(diagnosticPayload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleTryAgain = () => {
    if (resetErrorBoundary) {
      resetErrorBoundary();
    } else {
      window.location.reload();
    }
  };

  // Determine digits for the monumental architectural backdrop
  const leftDigit = '4';
  const rightDigit = is403 ? '3' : is404 ? '4' : '0';
  const portalBadgeText = is403 ? 'RESTRICTED' : is404 ? 'CLOSED' : 'PAUSED';

  return (
    <div
      className={`w-full flex flex-col justify-between text-[#1d1d1f] dark:text-[#f5f5f7] select-none ${
        isStandalone ? 'min-h-screen bg-white dark:bg-black transition-colors' : 'flex-1 pt-6 sm:pt-10 pb-16 sm:pb-20'
      }`}
    >
      {/* 1. Header Bar (Only in standalone full-page crash fallback outside App layout) */}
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

      {/* 2. Main Centered Error Stage */}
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

              {/* Ground Depth Shadow Plinth */}
              <ellipse
                cx="340"
                cy="256"
                rx="290"
                ry="12"
                className="fill-black/[0.08] dark:fill-white/[0.06]"
              />
              {/* Crisp Horizon Datum Baseline */}
              <line
                x1="20"
                y1="250"
                x2="660"
                y2="250"
                className="stroke-[#c7cbd6] dark:stroke-[#3a3c48]"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Architectural Masonry Joints (Honoring User Reference Image) */}
              <line x1="60" y1="92" x2="125" y2="92" className="stroke-[#c7cbd6] dark:stroke-[#3a3c48]" strokeWidth="1.8" />
              <line x1="85" y1="135" x2="140" y2="135" className="stroke-[#c7cbd6] dark:stroke-[#3a3c48]" strokeWidth="1.5" />
              <line x1="550" y1="84" x2="625" y2="84" className="stroke-[#c7cbd6] dark:stroke-[#3a3c48]" strokeWidth="1.8" />
              <line x1="570" y1="130" x2="635" y2="130" className="stroke-[#c7cbd6] dark:stroke-[#3a3c48]" strokeWidth="1.5" />

              {/* Origami Flight Path & Vector Glider (Action Blue Precision) */}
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

              {/* Massive Volumetric Numeral - Left Digit (4) */}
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

              {/* Massive Volumetric Numeral - Right Digit (4 / 3 / 0) */}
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

              {/* Bottom Threshold Spill (Cyan/Sapphire Light Leaking Under Door - Softened) */}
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

              {/* Central Portal Threshold / Step Plinth */}
              <rect
                x="245"
                y="246"
                width="190"
                height="9"
                rx="3.5"
                className="fill-[#b8bdca] dark:fill-[#3e4150] stroke-[#9ea4b4] dark:stroke-[#505466]"
                strokeWidth="1.5"
              />

              {/* Central Architectural Portal - Outer Archway Frame (Solid High-Contrast Structure) */}
              <path
                d="M 262 246 L 262 108 A 78 78 0 0 1 418 108 L 418 246 Z"
                className="fill-[#f5f6f9] dark:fill-[#20222a] stroke-[#c2c7d4] dark:stroke-[#424656]"
                strokeWidth="3"
                filter="url(#portalElevation)"
              />

              {/* Central Architectural Portal - Inner Door Leaf (Crisp Contrast Surface) */}
              <path
                d="M 272 246 L 272 114 A 68 68 0 0 1 408 114 L 408 246 Z"
                className="fill-[#ffffff] dark:fill-[#15161b] stroke-[#dbe0ea] dark:stroke-[#303340]"
                strokeWidth="2"
              />

              {/* Inset Molded Door Panels (Dual Recessed Architectural Millwork) */}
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

              {/* Optical Observation Lens / Sapphire Peephole */}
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
              {/* Sapphire Lens Reticle & Center Radiant Beacon */}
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

              {/* Brushed Metallic Door Lever Handle */}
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

              {/* Hanging Suspension Wires for Plaque */}
              <line x1="353" y1="146" x2="356" y2="164" className="stroke-[#7a8194] dark:stroke-[#949bb0]" strokeWidth="1.5" />
              <line x1="389" y1="146" x2="386" y2="164" className="stroke-[#7a8194] dark:stroke-[#949bb0]" strokeWidth="1.5" />

              {/* Hanging High-Contrast Plaque Sign (-3 deg tilt) */}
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

              {/* Architectural Botanical Nib Leaves on Right */}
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

              {/* Discreet Editorial Nib Ingot on Left Floor */}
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

          {/* Status Capsule Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#86868b] dark:text-[#a1a1a6] text-xs font-semibold uppercase tracking-wider mb-3">
            <span>HTTP {statusCode}</span>
            <span className="w-1 h-1 rounded-full bg-current opacity-60" />
            <span>{errorInfo.badge}</span>
          </div>

          {/* Headline - SF Pro Display 600 with Negative Tracking */}
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-[-0.03em] leading-tight text-[#1d1d1f] dark:text-white mb-4">
            {errorInfo.title}
          </h1>

          <div className="w-full max-w-xl mx-auto mb-8 p-4 sm:p-5 rounded-2xl bg-black/[0.025] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] text-left backdrop-blur-sm transition-colors">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-[#0071e3]/10 dark:bg-[#2997ff]/15 text-[#0071e3] dark:text-[#2997ff]">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
              </div>
              <div className="flex-1 text-[14px] leading-relaxed">
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <span className="font-semibold text-[#1d1d1f] dark:text-white text-[13px] tracking-tight">
                    What happened:
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[#6e6e73] dark:text-[#a1a1a6]">
                    {errorInfo.category}
                  </span>
                  {errorInfo.requestedPath && errorInfo.requestedPath !== '/' && (
                    <code className="text-[11.5px] font-mono px-2 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08] text-[#0071e3] dark:text-[#2997ff] border border-black/[0.04] dark:border-white/[0.06]">
                      {errorInfo.requestedPath}
                    </code>
                  )}
                </div>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-[13.5px] leading-relaxed">
                  {errorInfo.explanation}
                </p>
                {errorInfo.suggestedPath && (
                  <div className="mt-3 pt-2.5 border-t border-black/[0.04] dark:border-white/[0.06] flex items-center gap-2 flex-wrap text-[13px]">
                    <span className="text-[#86868b] dark:text-[#a1a1a6]">Suggested recovery:</span>
                    <Link
                      to={errorInfo.suggestedPath}
                      className="inline-flex items-center gap-1 text-[#0071e3] dark:text-[#2997ff] font-medium hover:underline"
                    >
                      <span>{errorInfo.suggestedLabel}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Pathways (DESIGN.md Pill Spec) */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto mb-6">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[15px] font-medium tracking-tight shadow-sm transition-all duration-200 active:scale-[0.97] cursor-pointer"
            >
              Return to Workspace
            </button>

            <button
              type="button"
              onClick={handleTryAgain}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#f5f5f7] hover:bg-black/[0.06] dark:bg-[#1d1d1f] dark:hover:bg-[#252528] text-[#1d1d1f] dark:text-[#f5f5f7] text-[15px] font-medium tracking-tight border border-black/[0.08] dark:border-white/[0.12] transition-colors active:scale-[0.97] cursor-pointer"
            >
              Try Again
            </button>

            <Link
              to="/support"
              className="w-full sm:w-auto px-5 py-3 rounded-full text-[#0071e3] dark:text-[#2997ff] hover:bg-[#0071e3]/5 dark:hover:bg-[#2997ff]/10 text-[15px] font-medium tracking-tight transition-colors"
            >
              Support Desk &rarr;
            </Link>
          </div>

          {/* Quick Recovery Navigation Chips */}
          <div className="flex items-center justify-center gap-2 flex-wrap text-xs text-[#86868b] dark:text-[#a1a1a6] mb-8">
            <span className="font-medium mr-1">Suggested destinations:</span>
            <Link
              to="/login"
              className={`px-3 py-1 rounded-full font-medium transition-colors ${
                errorInfo.suggestedPath === '/login'
                  ? 'bg-[#0071e3]/10 dark:bg-[#2997ff]/15 text-[#0071e3] dark:text-[#2997ff] hover:bg-[#0071e3]/20 dark:hover:bg-[#2997ff]/25'
                  : 'bg-black/[0.03] dark:bg-white/[0.06] hover:bg-black/[0.07] dark:hover:bg-white/[0.12] text-[#1d1d1f] dark:text-[#f5f5f7]'
              }`}
            >
              Log In
            </Link>
            <Link
              to="/all-posts"
              className={`px-3 py-1 rounded-full font-medium transition-colors ${
                errorInfo.suggestedPath === '/all-posts'
                  ? 'bg-[#0071e3]/10 dark:bg-[#2997ff]/15 text-[#0071e3] dark:text-[#2997ff] hover:bg-[#0071e3]/20 dark:hover:bg-[#2997ff]/25'
                  : 'bg-black/[0.03] dark:bg-white/[0.06] hover:bg-black/[0.07] dark:hover:bg-white/[0.12] text-[#1d1d1f] dark:text-[#f5f5f7]'
              }`}
            >
              Publications
            </Link>
            <Link
              to="/features"
              className={`px-3 py-1 rounded-full font-medium transition-colors ${
                errorInfo.suggestedPath === '/features'
                  ? 'bg-[#0071e3]/10 dark:bg-[#2997ff]/15 text-[#0071e3] dark:text-[#2997ff] hover:bg-[#0071e3]/20 dark:hover:bg-[#2997ff]/25'
                  : 'bg-black/[0.03] dark:bg-white/[0.06] hover:bg-black/[0.07] dark:hover:bg-white/[0.12] text-[#1d1d1f] dark:text-[#f5f5f7]'
              }`}
            >
              Platform Features
            </Link>
            <Link
              to="/about"
              className={`px-3 py-1 rounded-full font-medium transition-colors ${
                errorInfo.suggestedPath === '/about'
                  ? 'bg-[#0071e3]/10 dark:bg-[#2997ff]/15 text-[#0071e3] dark:text-[#2997ff] hover:bg-[#0071e3]/20 dark:hover:bg-[#2997ff]/25'
                  : 'bg-black/[0.03] dark:bg-white/[0.06] hover:bg-black/[0.07] dark:hover:bg-white/[0.12] text-[#1d1d1f] dark:text-[#f5f5f7]'
              }`}
            >
              About MegaBlog
            </Link>
          </div>

          {(rawErrorMessage || errorStack) && (
            <div className="w-full max-w-md pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => setShowDetails(!showDetails)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#86868b] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white transition-colors cursor-pointer outline-none focus:outline-none"
              >
                <span>{showDetails ? 'Hide' : 'View'} Diagnostic Details</span>
                <span className="text-[10px]">{showDetails ? '▲' : '▼'}</span>
              </button>

              {showDetails && (
                <div className="mt-3 text-left p-4 rounded-xl bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] text-xs font-mono">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#86868b] dark:text-[#a1a1a6] uppercase text-[10px] tracking-wider font-semibold">
                      Error Diagnostics
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyDiagnostics}
                      className="text-[11px] text-[#0071e3] dark:text-[#2997ff] hover:underline"
                    >
                      {copied ? 'Copied' : 'Copy Details'}
                    </button>
                  </div>
                  <div className="text-[#ff3b30] dark:text-[#ff453a] break-words mb-2">
                    {rawErrorMessage}
                  </div>
                  {errorStack && (
                    <pre className="max-h-36 overflow-auto text-[11px] text-[#6e6e73] dark:text-[#86868b] whitespace-pre-wrap leading-relaxed">
                      {errorStack}
                    </pre>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* 3. Footer Bar (Only in standalone crash fallback outside App layout) */}
      {isStandalone && (
        <footer className="w-full px-6 py-5 text-center text-xs text-[#86868b] dark:text-[#a1a1a6] border-t border-black/[0.04] dark:border-white/[0.06]">
          MegaBlog &copy; {new Date().getFullYear()} &mdash; All rights reserved.
        </footer>
      )}
    </div>
  );
}
