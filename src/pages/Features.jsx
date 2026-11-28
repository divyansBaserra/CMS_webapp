import React, { useRef } from 'react';
import { Container } from '../components';
import { Link } from 'react-router-dom';
import { useGsapPageAnimation } from '../hooks/useGsapPageAnimation';
import useDocumentTitle from '../hooks/useDocumentTitle';

function Features() {
  useDocumentTitle('Features');
  const containerRef = useRef(null);

  const { handleCardMouseMove, handleCardMouseLeave } = useGsapPageAnimation({
    containerRef,
    heroSelector: '.gsap-hero',
    cardsSelector: '.gsap-card',
    sectionsSelector: '.gsap-section',
  });

  const featureList = [
    {
      title: 'Cloud sync you don’t have to think about',
      desc: 'Your stories, cover photos, and drafts stay automatically backed up and ready to edit from any browser, at any time.',
      category: 'Cloud storage',
      icon: (
        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
      ),
    },
    {
      title: 'Instant response',
      desc: 'Every edit, save, and page change happens without lag. Your workspace updates immediately, so you stay in flow.',
      category: 'Performance',
      icon: (
        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
    },
    {
      title: 'A studio made for writing',
      desc: 'Clean formatting, thoughtful typography, and simple tools that stay out of your way until you need them.',
      category: 'Editor',
      icon: (
        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      ),
    },
    {
      title: 'Everything organized',
      desc: 'Search your entire archive in seconds, filter by status, and keep all your publications neat and accessible.',
      category: 'Workspace',
      icon: (
        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      title: 'Private and secure',
      desc: 'Encrypted sessions and granular permissions ensure only you control what gets drafted, edited, and published.',
      category: 'Security',
      icon: (
        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
    },
    {
      title: 'Easy on the eyes. Day or night.',
      desc: 'Thoughtfully tuned light and dark themes with true pitch black and soft contrast, so you can write comfortably for hours.',
      category: 'Display',
      icon: (
        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      ),
    },
  ];

  return (
    <div ref={containerRef} className="w-full flex-1 pt-16 pb-20 sm:pt-20 sm:pb-24">
      <Container className="max-w-6xl">
        <div className="gsap-hero text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.025em] leading-[1.08] mb-5">
            Designed for focus. Built for craft.
          </h1>

          <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-[19px] sm:text-[21px] leading-[1.42] font-normal tracking-[-0.015em]">
            Everything you need to write, edit, and publish great stories—with none of the clutter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {featureList.map((feat) => (
            <div
              key={feat.title}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="gsap-card p-8 rounded-[20px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] hover:border-black/[0.18] dark:hover:border-white/[0.22] cursor-default transition-all flex flex-col justify-between shadow-xs hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center justify-center">
                    {feat.icon}
                  </div>
                  <span className="text-[11.5px] font-medium text-[#86868b] dark:text-[#a1a1a6] uppercase tracking-wider">
                    {feat.category}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white mb-2.5 tracking-[-0.015em] leading-snug">
                  {feat.title}
                </h3>

                <p className="text-[15px] sm:text-[16px] text-[#6e6e73] dark:text-[#a1a1a6] leading-[1.5] font-normal tracking-[-0.01em]">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Action Card */}
        <div className="gsap-section p-8 sm:p-10 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-1.5 tracking-[-0.02em]">
              Ready to start publishing?
            </h3>
            <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-[16px] sm:text-[17px] font-normal tracking-[-0.015em]">
              Create your account in seconds and publish your first article.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/signup"
              className="px-6 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium text-[15px] tracking-[-0.01em] active:scale-[0.97] transition-all shadow-sm"
            >
              Get started free
            </Link>
            <Link
              to="/all-posts"
              className="px-6 py-2.5 rounded-full bg-white dark:bg-[#222225] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] text-[#1d1d1f] dark:text-[#f5f5f7] font-medium text-[15px] tracking-[-0.01em] border border-black/[0.1] dark:border-white/[0.15] active:scale-[0.97] transition-all"
            >
              Explore publications
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Features;
