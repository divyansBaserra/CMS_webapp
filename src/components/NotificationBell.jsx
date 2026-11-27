import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useBackendStatus } from '../context/BackendStatusContext';

function NotificationBell({ className = '' }) {
  const [open, setOpen] = useState(false);
  const [readIds, setReadIds] = useState(['evt-node', 'evt-session']); // 1 unread by default (Workspace Initialized)
  const popoverRef = useRef(null);

  const { isPaused, restoreUrl } = useBackendStatus();

  const baseNotifications = useMemo(() => {
    const list = [];

    // If backend is paused, inject high-priority notice at the top
    if (isPaused) {
      list.push({
        id: 'evt-paused',
        category: 'warning',
        title: 'Project Paused on Inactivity',
        message: 'Appwrite Cloud automatically paused project. Restore it in the console to resume cloud queries.',
        time: 'Action Required',
        actionUrl: restoreUrl,
        actionLabel: 'Restore in Console ↗',
      });
    }

    list.push(
      {
        id: 'evt-workspace',
        category: 'workspace',
        title: 'Workspace Initialized',
        message: 'Your editorial repository is active. You can create, edit, and organize articles.',
        time: 'Just now',
        actionLink: '/all-posts',
      },
      {
        id: 'evt-node',
        category: 'system',
        title: 'Cloud Datastore Ready',
        message: 'Appwrite document collections and asset storage are connected and ready.',
        time: '12m ago',
        actionLink: '/features',
      },
      {
        id: 'evt-session',
        category: 'security',
        title: 'Session Secure',
        message: 'Encrypted token session confirmed with client-side credential persistence.',
        time: '1h ago',
        actionLink: '/support',
      }
    );

    return list;
  }, [isPaused, restoreUrl]);

  const unreadCount = baseNotifications.filter((n) => !readIds.includes(n.id)).length;

  // Handle escape key and click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const markAllRead = () => {
    setReadIds(baseNotifications.map((n) => n.id));
  };

  const toggleRead = (id) => {
    setReadIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className={`relative ${className}`} ref={popoverRef}>
      {/* Bell Trigger Button - macOS Frosted Circle Chip */}
      <button
        onClick={() => setOpen(!open)}
        type="button"
        className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.1] transition-all duration-150 active:scale-[0.95] cursor-pointer"
        aria-label="System Notifications"
        title="System Notifications"
      >
        <svg
          className="w-5 h-5 fill-none stroke-current stroke-[1.8]"
          viewBox="0 0 24 24"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>

        {unreadCount > 0 && (
          <span
            className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full ring-2 ring-white dark:ring-black ${
              isPaused ? 'bg-[#ff9500]' : 'bg-[#0066cc] dark:bg-[#2997ff]'
            }`}
          />
        )}
      </button>

      {open && (
        <div
          role="region"
          aria-label="System Notifications List"
          className="absolute right-0 mt-3 w-80 sm:w-[380px] bg-white/95 dark:bg-[#161618]/95 backdrop-blur-2xl rounded-[20px] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.9)] z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        >
          {/* Header */}
          <div className="px-5 py-3.5 border-b border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#86868b] dark:text-[#a1a1a6]">
                NOTIFICATIONS
              </span>
              {unreadCount > 0 && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#0066cc]/10 dark:bg-[#2997ff]/20 text-[#0066cc] dark:text-[#2997ff] border border-[#0066cc]/20 dark:border-[#2997ff]/30">
                  {unreadCount} unread
                </span>
              )}
            </div>

            {unreadCount > 0 ? (
              <button
                onClick={markAllRead}
                type="button"
                className="text-[12px] font-medium text-[#0066cc] dark:text-[#2997ff] hover:underline transition-colors cursor-pointer"
              >
                Mark read
              </button>
            ) : (
              <button
                onClick={() => setReadIds([])}
                type="button"
                className="text-[11px] font-normal text-[#86868b] dark:text-[#a1a1a6] hover:underline transition-colors cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>

          <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06] max-h-[460px] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {baseNotifications.map((n) => {
              const isUnread = !readIds.includes(n.id);

              return (
                <div
                  key={n.id}
                  onClick={() => toggleRead(n.id)}
                  className={`px-5 py-3.5 text-left transition-all duration-150 cursor-pointer group ${
                    isUnread
                      ? 'bg-[#f5f5f7]/60 dark:bg-white/[0.02] hover:bg-[#ebebee] dark:hover:bg-white/[0.05]'
                      : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.03]'
                  }`}
                  title={isUnread ? 'Click to mark as read' : 'Click to mark as unread'}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-[13.5px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] tracking-[-0.01em] truncate">
                      {n.title}
                    </h4>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[11px] text-[#86868b] dark:text-[#a1a1a6] font-normal">
                        {n.time}
                      </span>
                      {isUnread && (
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            n.category === 'warning'
                              ? 'bg-[#ff9500]'
                              : 'bg-[#0066cc] dark:bg-[#2997ff]'
                          }`}
                        />
                      )}
                    </div>
                  </div>

                  <p className="text-[12.5px] text-[#6e6e73] dark:text-[#a1a1a6] mt-1 leading-relaxed font-normal">
                    {n.message}
                  </p>

                  {/* Action link if available */}
                  {n.actionUrl && (
                    <a
                      href={n.actionUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      {n.actionLabel}
                    </a>
                  )}
                  {n.actionLink && !n.actionUrl && (
                    <Link
                      to={n.actionLink}
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpen(false);
                      }}
                      className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-[#0066cc] dark:text-[#2997ff] hover:underline"
                    >
                      <span>View Details</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 border-t border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7]/80 dark:bg-[#111113]/80 flex items-center justify-between">
            <span className="text-[12px] font-medium text-[#86868b] dark:text-[#a1a1a6]">
              {baseNotifications.length} recent events
            </span>
            <Link
              to="/all-posts"
              onClick={() => setOpen(false)}
              className="text-[12px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0066cc] dark:hover:text-[#2997ff] flex items-center gap-1 transition-colors group"
            >
              <span>Open Workspace</span>
              <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
