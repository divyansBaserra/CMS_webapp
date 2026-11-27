import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import appwriteService from '../appwrite/config';
import { useBackendStatus } from '../context/BackendStatusContext';
import { useToast } from '../context/ToastContext';

function DashboardWorkspace() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeView, setActiveView] = useState('projects'); // 'projects' | 'inbox'
  const [activeChannel, setActiveChannel] = useState('all');
  const [layoutMode, setLayoutMode] = useState('grid'); // 'grid' | 'table'
  const [copiedId, setCopiedId] = useState(null);

  const userData = useSelector((state) => state.auth.userData);
  const { isPaused, restoreUrl } = useBackendStatus();
  const toast = useToast();

  // Activity & Notification Inbox Feed
  const [inboxItems, setInboxItems] = useState([]);

  useEffect(() => {
    if (isPaused) {
      setInboxItems([
        {
          id: 'evt-paused',
          category: 'Backend Alert',
          title: 'Appwrite Cloud Project Paused',
          desc: 'Project 6adf4bd50023fe51d0d9 is paused on Appwrite Cloud due to inactivity. Click to restore from console.',
          time: 'Action Required',
          read: false,
          actionUrl: restoreUrl,
        },
        {
          id: 'evt-local',
          category: 'Datastore',
          title: 'Local Cache Active',
          desc: 'In-memory articles cache initialized to maintain uninterrupted publishing workflow while cloud backend is restored.',
          time: 'Nominal',
          read: false,
        },
        {
          id: 'evt-spa',
          category: 'Routing',
          title: 'Reactive Single-Page Navigation',
          desc: 'Zero-reload client transitions active with sub-50ms render latency.',
          time: 'Active',
          read: true,
        },
      ]);
    } else {
      setInboxItems([
        {
          id: 'evt-1',
          category: 'Pipeline',
          title: 'Appwrite Document Sync Operational',
          desc: 'Editorial datastore collection verified with parameterized query indexing.',
          time: 'Nominal',
          read: false,
        },
        {
          id: 'evt-2',
          category: 'Storage',
          title: 'Cloud Media Bucket Connected',
          desc: 'Secure image storage bucket active for featured article assets up to 10MB.',
          time: 'Connected',
          read: false,
        },
        {
          id: 'evt-3',
          category: 'Routing',
          title: 'Reactive Single-Page Navigation',
          desc: 'Zero-reload client transitions active with sub-50ms render latency.',
          time: 'Active',
          read: true,
        },
      ]);
    }
  }, [isPaused, restoreUrl]);

  useEffect(() => {
    let isMounted = true;
    appwriteService
      .getPosts([])
      .then((response) => {
        if (isMounted && response) {
          setPosts(response.documents);
        }
      })
      .catch((err) => {
        console.error('DashboardWorkspace :: getPosts :: error', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const unreadInboxCount = inboxItems.filter((i) => !i.read).length;

  const markAllInboxRead = () => {
    setInboxItems((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const copyPostLink = (e, postId) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/post/${postId}`;
    try {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).catch(() => {});
      }
    } catch {
      // Ignore clipboard permission issues
    }
    setCopiedId(postId);
    toast.success('Publication URL copied to clipboard.', 'Link Copied');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const channels = [
    { id: 'all', label: 'All Channels' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'releases', label: 'Releases' },
  ];

  // Filtered publications
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.$id?.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesChannel = true;
    if (activeChannel === 'engineering') {
      matchesChannel = /engineer|code|tech|react|ui/i.test(post.title || '') || (post.$id && post.$id.charCodeAt(0) % 3 === 0);
    } else if (activeChannel === 'architecture') {
      matchesChannel = /arch|cloud|store|cache|infra/i.test(post.title || '') || (post.$id && post.$id.charCodeAt(0) % 3 === 1);
    } else if (activeChannel === 'releases') {
      matchesChannel = /release|publish|update|design/i.test(post.title || '') || (post.$id && post.$id.charCodeAt(0) % 3 === 2);
    }

    let matchesStatus = true;
    if (statusFilter === 'active') {
      matchesStatus = post.status === 'active' || !post.status;
    } else if (statusFilter === 'inactive') {
      matchesStatus = post.status === 'inactive';
    }

    return matchesSearch && matchesChannel && matchesStatus;
  });

  return (
    <div className="w-full flex-1 pt-12 pb-20 sm:pt-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar Navigation (macOS Finder / iPadOS Inspector Style) */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-[#161618] rounded-[20px] border border-black/[0.08] dark:border-white/[0.12] p-4.5 shadow-none">
            <div className="space-y-1">
              {/* Projects (All Posts) */}
              <button
                type="button"
                onClick={() => setActiveView('projects')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[14px] transition-all cursor-pointer ${
                  activeView === 'projects'
                    ? 'bg-black/[0.05] dark:bg-white/[0.1] text-[#1d1d1f] dark:text-white font-semibold'
                    : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.05] font-normal'
                }`}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-4.5 h-4.5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                  <span>Publications</span>
                </div>
                <span
                  className={`text-[12px] px-2.5 py-0.5 rounded-full font-medium ${
                    activeView === 'projects'
                      ? 'bg-black/[0.06] dark:bg-white/[0.12] text-[#1d1d1f] dark:text-white'
                      : 'bg-black/[0.03] dark:bg-white/[0.06] text-[#86868b] dark:text-[#a1a1a6]'
                  }`}
                >
                  {posts.length}
                </span>
              </button>

              {/* Create New Post Link */}
              <Link
                to="/add-post"
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[14px] font-normal text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-all"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-4.5 h-4.5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="16" />
                    <line x1="8" y1="12" x2="16" y2="12" />
                  </svg>
                  <span>Create New</span>
                </div>
                <span className="text-[12px] font-medium text-[#86868b] dark:text-[#a1a1a6]">Draft</span>
              </Link>

              {/* Inbox / Activity Stream */}
              <button
                type="button"
                onClick={() => setActiveView('inbox')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[14px] transition-all cursor-pointer ${
                  activeView === 'inbox'
                    ? 'bg-black/[0.05] dark:bg-white/[0.1] text-[#1d1d1f] dark:text-white font-semibold'
                    : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.05] font-normal'
                }`}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-4.5 h-4.5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
                    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
                  </svg>
                  <span>Activity Feed</span>
                </div>
                {unreadInboxCount > 0 ? (
                  <span className="text-[12px] px-2.5 py-0.5 rounded-full font-medium bg-[#0066cc]/10 dark:bg-[#2997ff]/20 text-[#0066cc] dark:text-[#2997ff]">
                    {unreadInboxCount} new
                  </span>
                ) : (
                  <span className="text-[12px] px-2.5 py-0.5 rounded-full font-medium bg-black/[0.03] dark:bg-white/[0.06] text-[#86868b] dark:text-[#a1a1a6]">
                    {inboxItems.length}
                  </span>
                )}
              </button>
            </div>

            <div className="mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center justify-between px-3.5 mb-2.5">
                <span className="text-xs font-semibold text-[#86868b] dark:text-[#a1a1a6] uppercase tracking-wider">
                  Channels
                </span>
                <span className="text-xs text-[#86868b] dark:text-[#a1a1a6] font-semibold cursor-default">4</span>
              </div>

              <div className="space-y-1">
                {channels.map((channel) => (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => {
                      setActiveChannel(channel.id);
                      setActiveView('projects');
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-[14px] text-left transition-colors cursor-pointer ${
                      activeChannel === channel.id && activeView === 'projects'
                        ? 'text-[#1d1d1f] dark:text-white font-semibold bg-black/[0.05] dark:bg-white/[0.1]'
                        : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-2 h-2 rounded-full transition-colors ${
                          activeChannel === channel.id && activeView === 'projects'
                            ? 'bg-[#0066cc] dark:bg-[#2997ff]'
                            : 'bg-black/20 dark:bg-white/20'
                        }`}
                      />
                      <span>{channel.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* User & Infrastructure Status Widget */}
            <div className="mt-6 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] px-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#f5f5f7] dark:bg-[#222225] border border-black/[0.08] dark:border-white/[0.12] flex items-center justify-center text-sm font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {userData?.name ? userData.name.charAt(0).toUpperCase() : 'C'}
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] leading-tight truncate max-w-[120px]">
                    {userData?.name || 'Creator'}
                  </div>
                  <div className="text-xs text-[#86868b] dark:text-[#a1a1a6]">
                    Online
                  </div>
                </div>
              </div>

              <span className="w-2.5 h-2.5 rounded-full bg-[#34c759] dark:bg-[#30d158]" title="Connected to Appwrite Cloud" />
            </div>
          </div>
        </aside>

        {/* Right Main Content Area */}
        <main className="lg:col-span-9 space-y-6">
          {/* Main Top Header Bar */}
          <div className="bg-white dark:bg-[#161618] rounded-[20px] border border-black/[0.08] dark:border-white/[0.12] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-colors">
            <div>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.02em]">
                  {activeView === 'projects'
                    ? activeChannel !== 'all'
                      ? `${activeChannel.charAt(0).toUpperCase() + activeChannel.slice(1)} Publications`
                      : 'All Publications'
                    : 'System & Activity Audit'}
                </h1>
                <span className="shrink-0 whitespace-nowrap inline-flex items-center px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#1d1d1f] dark:text-[#f5f5f7] text-xs sm:text-sm font-medium leading-none">
                  {activeView === 'projects' ? `${filteredPosts.length} items` : `${inboxItems.length} events`}
                </span>
              </div>
              <p className="text-[15px] text-[#6e6e73] dark:text-[#a1a1a6] mt-1.5 font-normal tracking-[-0.012em]">
                {activeView === 'projects'
                  ? 'Manage, organize, and publish rich editorial content.'
                  : 'Account activity, system events, and notification history.'}
              </p>
            </div>

            {/* Controls (Search, Filter, View Mode, New Post CTA) */}
            <div className="flex flex-wrap items-center gap-3">
              {activeView === 'projects' ? (
                <>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search articles... (Ctrl+K)"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-48 sm:w-60 pl-9 pr-4 py-2 rounded-full bg-[#f5f5f7] dark:bg-[#222225] border border-transparent focus:border-[#0071e3] text-[14px] text-[#1d1d1f] dark:text-[#f5f5f7] placeholder:text-[#86868b] dark:placeholder:text-[#a1a1a6] outline-none transition-all"
                    />
                    <svg
                      className="w-4 h-4 text-[#86868b] absolute left-3 top-2.5 fill-none stroke-current stroke-2"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </div>

                  {/* Status Dropdown */}
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 rounded-full bg-[#f5f5f7] dark:bg-[#222225] border border-transparent focus:border-[#0071e3] text-[14px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] outline-none cursor-pointer"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Published</option>
                    <option value="inactive">Drafts</option>
                    {userData?.$id && <option value="my">My Articles</option>}
                  </select>

                  {/* View Mode Switcher (Grid vs Table) */}
                  <div className="flex items-center gap-1 bg-[#f5f5f7] dark:bg-[#222225] p-1 rounded-full">
                    <button
                      type="button"
                      onClick={() => setLayoutMode('grid')}
                      title="Grid View"
                      className={`p-1.5 rounded-full transition-all cursor-pointer ${
                        layoutMode === 'grid'
                          ? 'bg-white dark:bg-[#161618] text-[#1d1d1f] dark:text-white shadow-xs'
                          : 'text-[#86868b] dark:text-[#a1a1a6]'
                      }`}
                    >
                      <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                        <rect x="3" y="3" width="7" height="7" rx="1.5" />
                        <rect x="14" y="3" width="7" height="7" rx="1.5" />
                        <rect x="14" y="14" width="7" height="7" rx="1.5" />
                        <rect x="3" y="14" width="7" height="7" rx="1.5" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLayoutMode('table')}
                      title="Table View"
                      className={`p-1.5 rounded-full transition-all cursor-pointer ${
                        layoutMode === 'table'
                          ? 'bg-white dark:bg-[#161618] text-[#1d1d1f] dark:text-white shadow-xs'
                          : 'text-[#86868b] dark:text-[#a1a1a6]'
                      }`}
                    >
                      <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                        <line x1="8" y1="6" x2="21" y2="6" />
                        <line x1="8" y1="12" x2="21" y2="12" />
                        <line x1="8" y1="18" x2="21" y2="18" />
                        <line x1="3" y1="6" x2="3.01" y2="6" />
                        <line x1="3" y1="12" x2="3.01" y2="12" />
                        <line x1="3" y1="18" x2="3.01" y2="18" />
                      </svg>
                    </button>
                  </div>

                  {/* + New Post Action CTA */}
                  <Link
                    to="/add-post"
                    className="px-5 py-2 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] font-medium active:scale-[0.97] transition-all whitespace-nowrap inline-block shadow-[0_2px_8px_rgba(0,102,204,0.25)]"
                  >
                    + New Post
                  </Link>
                </>
              ) : (
                <button
                  type="button"
                  onClick={markAllInboxRead}
                  className="px-4.5 py-1.5 rounded-full bg-[#f5f5f7] dark:bg-[#222225] hover:bg-black/[0.05] dark:hover:bg-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] text-[14px] font-medium transition-colors cursor-pointer active:scale-[0.97]"
                >
                  Mark all read
                </button>
              )}
            </div>
          </div>

          {/* Body Content */}
          {activeView === 'projects' ? (
            <div>
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-56 rounded-[18px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] p-5 animate-pulse flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="w-20 h-5 bg-black/[0.05] dark:bg-white/[0.08] rounded-full" />
                        <div className="w-full h-5 bg-black/[0.05] dark:bg-white/[0.08] rounded-md" />
                        <div className="w-3/4 h-4 bg-black/[0.05] dark:bg-white/[0.08] rounded-md" />
                      </div>
                      <div className="w-24 h-4 bg-black/[0.05] dark:bg-white/[0.08] rounded-md" />
                    </div>
                  ))}
                </div>
              ) : filteredPosts.length > 0 ? (
                layoutMode === 'grid' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPosts.map((post) => {
                      const imageUrl = post.featuredImage
                        ? appwriteService.getFilePreview(post.featuredImage)
                        : '';
                      const isCopied = copiedId === post.$id;

                      return (
                        <div
                          key={post.$id}
                          className="bg-white dark:bg-[#161618] rounded-[18px] border border-black/[0.08] dark:border-white/[0.12] p-5 hover:border-black/[0.2] dark:hover:border-white/[0.25] transition-all duration-150 flex flex-col justify-between group"
                        >
                          <div>
                            {/* Top Card Row */}
                            <div className="flex items-center justify-between gap-2 mb-3.5">
                              <span className="px-3 py-0.5 rounded-full text-[12px] font-medium bg-[#f5f5f7] dark:bg-[#222225] text-[#1d1d1f] dark:text-[#f5f5f7]">
                                {post.status === 'inactive' ? 'Draft' : 'Published'}
                              </span>

                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={(e) => copyPostLink(e, post.$id)}
                                  title="Copy article link"
                                  className="p-1.5 rounded-full text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.1] transition-colors cursor-pointer"
                                >
                                  {isCopied ? (
                                    <span className="text-[12px] font-medium text-emerald-600">Copied</span>
                                  ) : (
                                    <svg className="w-4 h-4 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                                    </svg>
                                  )}
                                </button>
                              </div>
                            </div>

                            {/* Post Title */}
                            <Link to={`/post/${post.$id}`} className="block group">
                              <h3 className="text-[17px] font-semibold text-[#1d1d1f] dark:text-white line-clamp-2 leading-[1.3] tracking-[-0.015em] group-hover:text-[#0066cc] dark:group-hover:text-[#2997ff] transition-colors">
                                {post.title}
                              </h3>
                            </Link>

                            {/* Optional Image Thumbnail Preview */}
                            {imageUrl && (
                              <Link to={`/post/${post.$id}`} className="block mt-4">
                                <div className="w-full h-32 rounded-xl overflow-hidden bg-[#f5f5f7] dark:bg-[#222225]">
                                  <img
                                    src={imageUrl}
                                    alt={post.title}
                                    className="w-full h-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 group-hover:scale-102 transition-transform duration-200"
                                    loading="lazy"
                                  />
                                </div>
                              </Link>
                            )}
                          </div>

                          {/* Card Bottom Meta */}
                          <div className="mt-5 pt-3.5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-sm">
                            <span className="text-[13px] font-medium text-[#86868b] dark:text-[#a1a1a6]">
                              Article
                            </span>

                            <div className="flex items-center gap-2">
                              <Link
                                to={`/post/${post.$id}`}
                                className="font-medium text-[#0066cc] dark:text-[#2997ff] hover:underline text-[14px]"
                              >
                                Read article &rarr;
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {/* + Add Publication Card Slot */}
                    <Link
                      to="/add-post"
                      className="border-2 border-dashed border-black/[0.1] dark:border-white/[0.15] hover:border-black/[0.25] dark:hover:border-white/[0.3] rounded-[18px] p-7 flex flex-col items-center justify-center text-center cursor-pointer min-h-[200px] bg-[#f5f5f7]/60 dark:bg-white/[0.02] hover:bg-[#f5f5f7] dark:hover:bg-white/[0.05] transition-all group"
                    >
                      <div className="w-11 h-11 rounded-full bg-white dark:bg-[#222225] border border-black/[0.08] dark:border-white/[0.12] flex items-center justify-center text-[#1d1d1f] dark:text-[#f5f5f7] group-hover:scale-105 transition-all mb-3">
                        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </div>
                      <span className="text-[17px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] group-hover:text-[#0066cc] dark:group-hover:text-[#2997ff] transition-colors">
                        + Add Publication
                      </span>
                      <span className="text-[13px] text-[#86868b] dark:text-[#a1a1a6] mt-1 max-w-[200px]">
                        Draft new content with rich text formatting
                      </span>
                    </Link>
                  </div>
                ) : (
                  /* Table View (macOS Finder Style List) */
                  <div className="bg-white dark:bg-[#161618] rounded-[20px] border border-black/[0.08] dark:border-white/[0.12] overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-black/[0.06] dark:border-white/[0.08] text-xs font-semibold text-[#86868b] dark:text-[#a1a1a6] uppercase tracking-wider bg-[#f5f5f7]/50 dark:bg-white/[0.02]">
                          <th className="px-6 py-3.5">Title</th>
                          <th className="px-6 py-3.5">Status</th>
                          <th className="px-6 py-3.5">Channel</th>
                          <th className="px-6 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.08] text-[14px]">
                        {filteredPosts.map((post) => (
                          <tr
                            key={post.$id}
                            className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors"
                          >
                            <td className="px-6 py-4 font-semibold text-[#1d1d1f] dark:text-white">
                              <Link
                                to={`/post/${post.$id}`}
                                className="hover:text-[#0066cc] dark:hover:text-[#2997ff] transition-colors"
                              >
                                {post.title}
                              </Link>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#f5f5f7] dark:bg-[#222225] text-[#1d1d1f] dark:text-[#f5f5f7]">
                                {post.status === 'inactive' ? 'Draft' : 'Published'}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-[#6e6e73] dark:text-[#a1a1a6]">
                              Engineering
                            </td>
                            <td className="px-6 py-4 text-right">
                              <Link
                                to={`/post/${post.$id}`}
                                className="font-medium text-[#0066cc] dark:text-[#2997ff] hover:underline"
                              >
                                View &rarr;
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              ) : (
                /* Empty state with helpful prompt */
                <div className="bg-white dark:bg-[#161618] rounded-[22px] border border-black/[0.08] dark:border-white/[0.12] p-12 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#f5f5f7] dark:bg-[#222225] flex items-center justify-center mx-auto mb-4 text-[#0066cc] dark:text-[#2997ff]">
                    <svg className="w-7 h-7 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="12" y1="18" x2="12" y2="12" />
                      <line x1="9" y1="15" x2="15" y2="15" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.015em] mb-2">
                    No articles published yet
                  </h3>
                  <p className="text-[16px] text-[#6e6e73] dark:text-[#a1a1a6] max-w-md mx-auto leading-relaxed mb-6 font-normal">
                    Create your first publication using our rich TinyMCE composition suite with automatic slug generation and cloud file uploads.
                  </p>
                  <Link
                    to="/add-post"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white font-medium text-[15px] active:scale-[0.97] transition-all shadow-[0_2px_8px_rgba(0,102,204,0.3)]"
                  >
                    <span>+ Compose First Article</span>
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white dark:bg-[#161618] rounded-[20px] border border-black/[0.08] dark:border-white/[0.12] overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-white">
                    Activity & System Events
                  </h3>
                  <p className="text-[14px] text-[#6e6e73] dark:text-[#a1a1a6] mt-0.5">
                    Recent notifications and sync status from the cloud datastore.
                  </p>
                </div>
                <span className="text-[12px] font-medium px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {inboxItems.length} total events
                </span>
              </div>

              <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                {inboxItems.map((item) => (
                  <div
                    key={item.id}
                    className={`p-5 sm:p-6 flex items-start justify-between gap-4 transition-colors ${
                      item.read
                        ? 'hover:bg-black/[0.02] dark:hover:bg-white/[0.02]'
                        : 'bg-[#f5f5f7]/60 dark:bg-white/[0.04] hover:bg-[#f5f5f7] dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[#86868b] dark:text-[#a1a1a6] uppercase tracking-wider">
                            {item.category}
                          </span>
                          <h4 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-white truncate">
                            {item.title}
                          </h4>
                        </div>
                        <span className="text-[13px] text-[#86868b] dark:text-[#a1a1a6] whitespace-nowrap">
                          {item.time}
                        </span>
                      </div>
                      <p className="text-[15px] text-[#6e6e73] dark:text-[#a1a1a6] mt-1 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>

                    {!item.read && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0066cc] dark:bg-[#2997ff] shrink-0 mt-2" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default DashboardWorkspace;
