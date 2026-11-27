import React, { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import appwriteService from '../appwrite/config';
import { Container, PostCard, DashboardWorkspace, StatusPill } from '../components';

gsap.registerPlugin(ScrollTrigger);

function Home() {
  const [posts, setPosts] = useState([]);
  const [activeShowcaseTab, setActiveShowcaseTab] = useState('editor');
  const authStatus = useSelector((state) => state.auth.status);
  const location = useLocation();

  // GSAP animation element refs
  const heroSectionRef = useRef(null);
  const heroBadgeRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroSubtitleRef = useRef(null);
  const heroCtaRef = useRef(null);
  const showcaseWindowRef = useRef(null);
  const tabContentRef = useRef(null);
  const isFirstTabRender = useRef(true);

  useEffect(() => {
    let isMounted = true;
    appwriteService
      .getPosts()
      .then((response) => {
        if (isMounted && response) {
          setPosts(response.documents);
        }
      })
      .catch((err) => {
        console.error('Home :: getPosts :: error', err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (authStatus) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
        onComplete: () => {
          ScrollTrigger.refresh();
        },
      });

      tl.fromTo(
        heroBadgeRef.current,
        { opacity: 0, y: -16, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6 }
      )
        .fromTo(
          heroTitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
          '-=0.38'
        )
        .fromTo(
          heroSubtitleRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.72 },
          '-=0.5'
        )
        .fromTo(
          heroCtaRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.62 },
          '-=0.45'
        )
        .fromTo(
          showcaseWindowRef.current,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'willChange',
          },
          '-=0.45'
        );

      const scrollTargets = heroSectionRef.current?.parentElement?.querySelectorAll(
        '.bento-card, .home-scroll-section'
      ) || [];

      scrollTargets.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          end: 'bottom 15%',
          onEnter: () => {
            gsap.fromTo(
              el,
              { opacity: 0, y: 36, scale: 0.98 },
              { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out', overwrite: 'auto' }
            );
          },
          onLeave: () => {
            gsap.to(el, { opacity: 0.45, y: -18, duration: 0.5, ease: 'power2.inOut', overwrite: 'auto' });
          },
          onEnterBack: () => {
            gsap.fromTo(
              el,
              { opacity: 0.45, y: -18, scale: 0.98 },
              { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out', overwrite: 'auto' }
            );
          },
          onLeaveBack: () => {
            gsap.to(el, { opacity: 0.45, y: 28, duration: 0.5, ease: 'power2.inOut', overwrite: 'auto' });
          },
        });
      });
    }, heroSectionRef);

    return () => {
      ctx.revert();
    };
  }, [authStatus, location.pathname, location.key]);

  useEffect(() => {
    if (isFirstTabRender.current) {
      isFirstTabRender.current = false;
      return;
    }
    if (tabContentRef.current) {
      gsap.fromTo(
        tabContentRef.current,
        { opacity: 0, y: 8, scale: 0.99 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out', force3D: true }
      );
    }
  }, [activeShowcaseTab]);

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    gsap.to(card, {
      rotateY: x * 4.5,
      rotateX: -y * 4.5,
      scale: 1.012,
      transformPerspective: 1000,
      duration: 0.25,
      ease: 'power1.out',
    });
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.45,
      ease: 'power2.out',
    });
  };

  // When logged in, render the Workspace Dashboard layout
  if (authStatus) {
    return <DashboardWorkspace />;
  }

  // Curated editorial sample publications shown when backend is cold
  const fallbackShowcaseArticles = [
    {
      $id: 'arch-reactive-spa',
      title: 'The Art of Fast Software: Why Milliseconds Matter',
      category: 'Design',
      readTime: '4 min read',
      date: 'Published today',
      author: 'Marcus Vance',
      summary:
        'Great software feels weightless. How sub-50ms transitions and smart local caching keep writers in a state of pure creative flow.',
    },
    {
      $id: 'cloud-datastores',
      title: 'Designing Intuitive Interfaces: Principles of Modern Software',
      category: 'Design',
      readTime: '5 min read',
      date: 'Yesterday',
      author: 'Elena Rostova',
      summary:
        'Most modern tools try too hard with neon badges and endless dials. How calm typography and true pitch black create space to think.',
    },
    {
      $id: 'editorial-composition',
      title: 'Cloud Storage That Never Gets in Your Way',
      category: 'Engineering',
      readTime: '3 min read',
      date: 'Nov 20, 2026',
      author: 'Devon Hayes',
      summary:
        'Automatic backups, instant previews, and zero lost drafts. How resilient cloud storage protects your work without breaking your stride.',
    },
  ];

  return (
    <div className="w-full flex-1 flex flex-col justify-between">
      <section
        ref={heroSectionRef}
        className="relative pt-20 sm:pt-28 md:pt-36 pb-16 sm:pb-24 text-center px-4 overflow-hidden bg-white dark:bg-black transition-colors"
      >
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <div
            ref={heroBadgeRef}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/70 dark:bg-white/[0.08] backdrop-blur-md text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.08] dark:border-white/[0.12] text-[13px] font-medium tracking-tight mb-6 shadow-xs"
          >
            <span className="w-2 h-2 rounded-full bg-[#0071e3] dark:bg-[#2997ff]" />
            <span>Editorial Studio • Engineered for craft</span>
          </div>

          <h1
            ref={heroTitleRef}
            className="text-5xl sm:text-6xl md:text-7xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.03em] leading-[1.06] mb-6 transition-colors"
          >
            Write freely. Publish beautifully.
          </h1>

          <p
            ref={heroSubtitleRef}
            className="text-[#6e6e73] dark:text-[#a1a1a6] text-xl sm:text-2xl max-w-2xl mx-auto leading-[1.4] mb-10 font-normal tracking-[-0.015em] transition-colors"
          >
            A clean, powerful publishing platform for writers, editors, and creators. Instant performance, thoughtful typography, and true peace of mind.
          </p>

          <div
            ref={heroCtaRef}
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
          >
            <Link
              to="/signup"
              className="px-7 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium text-[16px] sm:text-[17px] tracking-[-0.015em] active:scale-[0.97] transition-all shadow-none"
            >
              Get started free
            </Link>
            <Link
              to="/features"
              className="px-7 py-3 rounded-full bg-white/70 dark:bg-black/40 backdrop-blur-md hover:bg-black/[0.04] dark:hover:bg-white/[0.08] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.1] dark:border-white/[0.15] font-medium text-[16px] sm:text-[17px] tracking-[-0.015em] active:scale-[0.97] transition-all"
            >
              Explore platform &rarr;
            </Link>
          </div>

          <div
            ref={showcaseWindowRef}
            className="w-full max-w-5xl rounded-[24px] bg-white/95 dark:bg-[#161618]/95 backdrop-blur-2xl border border-black/[0.1] dark:border-white/[0.15] shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden text-left will-change-[transform,opacity]"
          >
            <div className="px-5 py-3.5 bg-[#f5f5f7]/80 dark:bg-[#111113]/80 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                <span className="ml-3 text-xs font-medium text-[#86868b] dark:text-[#a1a1a6] hidden sm:inline">
                  megablog // draft-preview.md
                </span>
              </div>

              {/* Segmented Control Switcher */}
              <div className="flex items-center gap-1 bg-black/[0.05] dark:bg-white/[0.08] p-1 rounded-full text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setActiveShowcaseTab('editor')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeShowcaseTab === 'editor'
                      ? 'bg-white dark:bg-[#222225] text-[#1d1d1f] dark:text-white shadow-xs font-semibold'
                      : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white'
                  }`}
                >
                  Editor
                </button>
                <button
                  type="button"
                  onClick={() => setActiveShowcaseTab('pipeline')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeShowcaseTab === 'pipeline'
                      ? 'bg-white dark:bg-[#222225] text-[#1d1d1f] dark:text-white shadow-xs font-semibold'
                      : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white'
                  }`}
                >
                  Publishing
                </button>
                <button
                  type="button"
                  onClick={() => setActiveShowcaseTab('platform')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeShowcaseTab === 'platform'
                      ? 'bg-white dark:bg-[#222225] text-[#1d1d1f] dark:text-white shadow-xs font-semibold'
                      : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white'
                  }`}
                >
                  Platform
                </button>
              </div>
            </div>

            {/* Showcase Dynamic Body with GSAP tab ref */}
            <div ref={tabContentRef} className="p-6 sm:p-8">
              {activeShowcaseTab === 'editor' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/[0.06] dark:border-white/[0.08] pb-5">
                    <div>
                      <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0066cc]/10 dark:bg-[#2997ff]/20 text-[#0066cc] dark:text-[#2997ff] mb-2">
                        Technology
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.015em]">
                        Building Resilient Web Applications with Modern React
                      </h3>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-xs font-medium text-[#6e6e73] dark:text-[#a1a1a6]">
                        1,240 words • 4 min read
                      </span>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                        Saved to Cloud
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="p-4 rounded-[16px] bg-[#f5f5f7] dark:bg-[#111113] border border-black/[0.06] dark:border-white/[0.08]">
                      <div className="text-xs font-semibold text-[#86868b] dark:text-[#a1a1a6] uppercase tracking-wider mb-1">
                        Author
                      </div>
                      <div className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
                        Alex Morgan
                      </div>
                      <div className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                        Software Engineer
                      </div>
                    </div>
                    <div className="p-4 rounded-[16px] bg-[#f5f5f7] dark:bg-[#111113] border border-black/[0.06] dark:border-white/[0.08]">
                      <div className="text-xs font-semibold text-[#86868b] dark:text-[#a1a1a6] uppercase tracking-wider mb-1">
                        Category
                      </div>
                      <div className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
                        Architecture
                      </div>
                      <div className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                        Web Development
                      </div>
                    </div>
                    <div className="p-4 rounded-[16px] bg-[#f5f5f7] dark:bg-[#111113] border border-black/[0.06] dark:border-white/[0.08]">
                      <div className="text-xs font-semibold text-[#86868b] dark:text-[#a1a1a6] uppercase tracking-wider mb-1">
                        Backend
                      </div>
                      <div className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
                        Appwrite Cloud
                      </div>
                      <div className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                        Database & Storage
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-[18px] bg-[#f5f5f7]/70 dark:bg-[#111113]/80 border border-black/[0.06] dark:border-white/[0.08] text-[15px] text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">
                    &ldquo;Writing great technical articles requires a fast, distraction-free environment. With instant auto-saving, Markdown formatting, and responsive previews, drafting and publishing becomes an effortless experience.&rdquo;
                  </div>
                </div>
              )}

              {activeShowcaseTab === 'pipeline' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.08] pb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white">
                        Publishing Workflow
                      </h3>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                        From local draft to live publication in seconds.
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#0066cc]/10 text-[#0066cc] dark:text-[#2997ff]">
                      All Systems Active
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { channel: 'Rich Text Editor', target: 'WYSIWYG & Markdown', latency: 'Fast', status: 'Active' },
                      { channel: 'Asset Storage', target: 'Cloud Image Uploads', latency: 'Optimized', status: 'Connected' },
                      { channel: 'Single-Page Routing', target: 'Instant Navigation', latency: '< 50ms', status: 'Ready' },
                      { channel: 'Security Standards', target: 'CSP & Encrypted Auth', latency: 'Enforced', status: 'Protected' },
                    ].map((pipe) => (
                      <div
                        key={pipe.channel}
                        className="p-4 rounded-[16px] bg-[#f5f5f7] dark:bg-[#111113] border border-black/[0.06] dark:border-white/[0.08] hover:border-[#0071e3]/30 transition-colors"
                      >
                        <div className="text-sm font-semibold text-[#1d1d1f] dark:text-white">
                          {pipe.channel}
                        </div>
                        <div className="text-xs text-[#86868b] dark:text-[#a1a1a6] mt-0.5">
                          {pipe.target}
                        </div>
                        <div className="mt-3 pt-2.5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>{pipe.status}</span>
                          </span>
                          <span className="text-[#86868b] dark:text-[#a1a1a6] font-mono">{pipe.latency}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeShowcaseTab === 'platform' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.08] pb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white">
                        Modern Architecture
                      </h3>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                        Lightweight, responsive, and built on reliable open-source tooling.
                      </p>
                    </div>
                    <StatusPill />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                    <div className="p-4 rounded-[16px] bg-[#f5f5f7] dark:bg-[#111113] border border-black/[0.06] dark:border-white/[0.08]">
                      <div className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] dark:text-white">
                        &lt; 50ms
                      </div>
                      <div className="text-xs text-[#86868b] dark:text-[#a1a1a6] mt-1 font-medium">
                        Route Transitions
                      </div>
                    </div>
                    <div className="p-4 rounded-[16px] bg-[#f5f5f7] dark:bg-[#111113] border border-black/[0.06] dark:border-white/[0.08]">
                      <div className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] dark:text-white">
                        100%
                      </div>
                      <div className="text-xs text-[#86868b] dark:text-[#a1a1a6] mt-1 font-medium">
                        Responsive Layout
                      </div>
                    </div>
                    <div className="p-4 rounded-[16px] bg-[#f5f5f7] dark:bg-[#111113] border border-black/[0.06] dark:border-white/[0.08]">
                      <div className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] dark:text-white">
                        React 19
                      </div>
                      <div className="text-xs text-[#86868b] dark:text-[#a1a1a6] mt-1 font-medium">
                        Modern Components
                      </div>
                    </div>
                    <div className="p-4 rounded-[16px] bg-[#f5f5f7] dark:bg-[#111113] border border-black/[0.06] dark:border-white/[0.08]">
                      <div className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] dark:text-white">
                        Vite
                      </div>
                      <div className="text-xs text-[#86868b] dark:text-[#a1a1a6] mt-1 font-medium">
                        Fast Bundler & HMR
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f5f5f7] dark:bg-[#0c0c0e] border-y border-black/[0.08] dark:border-white/[0.12] transition-colors">
        <Container className="max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.025em] mb-3">
              Built for writers. Tuned for speed.
            </h2>
            <p className="text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] font-normal leading-[1.47] tracking-[-0.015em]">
              Everything you need to craft, organize, and share your ideas with the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="bento-card p-8 rounded-[22px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] flex flex-col justify-between shadow-xs transition-shadow hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.7)] cursor-default"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#0071e3] dark:text-[#2997ff] flex items-center justify-center mb-5 font-semibold text-sm">
                  01
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.015em] mb-2.5">
                  Instant navigation
                </h3>
                <p className="text-[16px] sm:text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] leading-[1.5] font-normal tracking-[-0.01em]">
                  Move between stories, drafts, and settings with zero waiting. Pages load immediately without disruptive full-screen refreshes.
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-sm">
                <span className="text-[#86868b] dark:text-[#a1a1a6] font-medium">Single-page engine</span>
                <span className="text-[#0071e3] dark:text-[#2997ff] font-medium">Sub-50ms speed &rarr;</span>
              </div>
            </div>

            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="bento-card p-8 rounded-[22px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] flex flex-col justify-between shadow-xs transition-shadow hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.7)] cursor-default"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#0071e3] dark:text-[#2997ff] flex items-center justify-center mb-5 font-semibold text-sm">
                  02
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.015em] mb-2.5">
                  Secure cloud storage
                </h3>
                <p className="text-[16px] sm:text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] leading-[1.5] font-normal tracking-[-0.01em]">
                  Your articles, cover photos, and drafts stay safely backed up in the cloud, always encrypted and ready to edit from any device.
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-sm">
                <span className="text-[#86868b] dark:text-[#a1a1a6] font-medium">Cloud integration</span>
                <span className="text-[#0071e3] dark:text-[#2997ff] font-medium">Always backed up &rarr;</span>
              </div>
            </div>

            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="bento-card p-8 rounded-[22px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] flex flex-col justify-between shadow-xs transition-shadow hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.7)] cursor-default"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#0071e3] dark:text-[#2997ff] flex items-center justify-center mb-5 font-semibold text-sm">
                  03
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.015em] mb-2.5">
                  Always in sync
                </h3>
                <p className="text-[16px] sm:text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] leading-[1.5] font-normal tracking-[-0.01em]">
                  Your login session and active work are preserved seamlessly. Pick up right where you left off, even if you close your browser.
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-sm">
                <span className="text-[#86868b] dark:text-[#a1a1a6] font-medium">Session persistence</span>
                <span className="text-[#0071e3] dark:text-[#2997ff] font-medium">Zero data loss &rarr;</span>
              </div>
            </div>

            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="bento-card p-8 rounded-[22px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] flex flex-col justify-between shadow-xs transition-shadow hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.7)] cursor-default"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#0071e3] dark:text-[#2997ff] flex items-center justify-center mb-5 font-semibold text-sm">
                  04
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.015em] mb-2.5">
                  Effortless writing
                </h3>
                <p className="text-[16px] sm:text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] leading-[1.5] font-normal tracking-[-0.01em]">
                  A clean, distraction-free editor with rich formatting, smart auto-slugs, and responsive previews that let your words take center stage.
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-sm">
                <span className="text-[#86868b] dark:text-[#a1a1a6] font-medium">Distraction-free studio</span>
                <span className="text-[#0071e3] dark:text-[#2997ff] font-medium">Pure focus &rarr;</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Publications Grid */}
      <section className="home-scroll-section py-20 bg-white dark:bg-black transition-colors">
        <Container className="max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.02em]">
                {posts.length > 0 ? 'Recent Articles' : 'Featured Stories'}
              </h2>
              <p className="text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] mt-1 font-normal tracking-[-0.015em]">
                Fresh perspectives on design, engineering, and digital craft.
              </p>
            </div>
            <Link
              to="/signup"
              className="text-[16px] font-medium text-[#0066cc] hover:underline dark:text-[#2997ff] transition-colors self-start sm:self-auto"
            >
              Start writing now &rarr;
            </Link>
          </div>

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {posts.slice(0, 8).map((post) => (
                <PostCard key={post.$id} {...post} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {fallbackShowcaseArticles.map((article) => (
                <div
                  key={article.$id}
                  className="p-7 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] hover:border-black/[0.2] dark:hover:border-white/[0.25] transition-all flex flex-col justify-between shadow-xs hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-0.5 rounded-full text-[12px] font-medium bg-black/[0.05] dark:bg-white/[0.08] text-[#1d1d1f] dark:text-[#f5f5f7]">
                        {article.category}
                      </span>
                      <span className="text-xs text-[#86868b] dark:text-[#a1a1a6]">
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white mb-2.5 leading-[1.3] tracking-[-0.015em]">
                      {article.title}
                    </h3>

                    <p className="text-[15px] text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed font-normal mb-6">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-xs font-medium text-[#86868b] dark:text-[#a1a1a6]">
                    <span>By {article.author}</span>
                    <span className="text-[#0066cc] dark:text-[#2997ff] font-medium">Read whitepaper &rarr;</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Final Action Banner */}
      <section className="home-scroll-section py-20 bg-[#f5f5f7] dark:bg-[#0c0c0e] border-t border-black/[0.08] dark:border-white/[0.12] text-center px-4">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.025em] mb-4">
            Start your publishing journey today.
          </h2>
          <p className="text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] leading-[1.47] font-normal mb-8 max-w-xl">
            Join creators and writers publishing articles with clean design, rich formatting, and seamless cloud storage.
          </p>
          <Link
            to="/signup"
            className="px-8 py-3.5 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white font-medium text-[17px] active:scale-[0.97] transition-all shadow-none"
          >
            Get started free
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
