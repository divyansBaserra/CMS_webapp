import React, { useState } from 'react';
import { Logo, LogoutBtn, ThemeToggle, NotificationBell } from '../index';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const userData = useSelector((state) => state.auth.userData);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Features', path: '/features' },
    { name: 'Support', path: '/support' },
    ...(authStatus
      ? [
          { name: 'All Posts', path: '/all-posts' },
          { name: 'Add Post', path: '/add-post' },
        ]
      : []),
  ];

  return (
    <header className="sticky top-3 sm:top-4 z-50 w-full px-4 sm:px-6 lg:px-8 transition-all">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/80 dark:bg-[#121214]/85 backdrop-blur-2xl rounded-full border border-black/[0.08] dark:border-white/[0.12] shadow-[0_4px_24px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.12)] px-4.5 sm:px-5 py-2 flex items-center justify-between gap-3 transition-all">
          <div className="flex items-center justify-start shrink-0">
            <Link
              to="/"
              className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full"
            >
              <Logo size="sm" />
            </Link>
          </div>

          <div className="flex-initial shrink-0 px-2">
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center p-1 rounded-full bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.04] dark:border-white/[0.06] backdrop-blur-md"
            >
              {navLinks.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `px-3.5 py-1.5 rounded-full text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap transition-all duration-200 select-none ${
                      isActive
                        ? 'bg-white dark:bg-white/[0.14] text-[#1d1d1f] dark:text-white shadow-[0_1px_4px_rgba(0,0,0,0.08)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.4)]'
                        : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center justify-end gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-2">
              <NotificationBell />
              <ThemeToggle />
              <div className="h-4 w-[1px] bg-black/[0.08] dark:bg-white/[0.12] mx-0.5" />

              {!authStatus ? (
                <div className="flex items-center gap-1.5">
                  <Link
                    to="/login"
                    className="text-[13px] font-normal text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:text-[#0071e3] dark:hover:text-[#2997ff] transition-colors px-3 py-1.5 rounded-full whitespace-nowrap hover:bg-black/[0.03] dark:hover:bg-white/[0.06]"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="px-4 py-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium text-[13px] whitespace-nowrap shadow-none active:scale-[0.97] transition-all cursor-pointer"
                  >
                    Get Started
                  </Link>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  {userData?.name && (
                    <div
                      title={userData.name}
                      className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.1] whitespace-nowrap shrink-0 select-none"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#0071e3] dark:bg-[#2997ff] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                        {userData.name.charAt(0).toUpperCase()}
                      </span>
                      <span className="text-[12.5px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] max-w-[120px] truncate">
                        {userData.name}
                      </span>
                    </div>
                  )}
                  <LogoutBtn />
                </div>
              )}
            </div>

            <div className="flex sm:hidden items-center gap-1.5">
              <NotificationBell />
              <ThemeToggle />
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                type="button"
                className="p-1.5 rounded-full text-[#1d1d1f] dark:text-[#f5f5f7] hover:bg-black/[0.05] dark:hover:bg-white/[0.1] transition-colors"
                aria-label="Toggle navigation"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden mt-2 bg-white/95 dark:bg-[#161618]/95 backdrop-blur-2xl rounded-2xl border border-black/[0.08] dark:border-white/[0.12] shadow-xl p-4 space-y-3 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex flex-col space-y-1">
              {navLinks.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-2.5 rounded-xl text-[14px] transition-colors ${
                      isActive
                        ? 'bg-black/[0.05] dark:bg-white/[0.1] text-[#1d1d1f] dark:text-white font-semibold'
                        : 'text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] font-normal'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            <div className="pt-3 border-t border-black/[0.08] dark:border-white/[0.1] flex flex-col gap-2">
              {!authStatus ? (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-2.5 text-center text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:bg-black/[0.04] dark:hover:bg-white/[0.08] rounded-full transition-colors block"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-2.5 text-center text-[14px] font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full active:scale-[0.98] transition-all block shadow-sm"
                  >
                    Get Started
                  </Link>
                </>
              ) : (
                <div className="flex items-center justify-between px-2 pt-1">
                  {userData?.name && (
                    <span className="text-[13px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                      {userData.name}
                    </span>
                  )}
                  <LogoutBtn />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
