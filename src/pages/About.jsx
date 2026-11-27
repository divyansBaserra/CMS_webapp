import React, { useRef } from 'react';
import { Container } from '../components';
import { Link } from 'react-router-dom';
import { useGsapPageAnimation } from '../hooks/useGsapPageAnimation';
import useDocumentTitle from '../hooks/useDocumentTitle';

function About() {
  useDocumentTitle('About');
  const containerRef = useRef(null);

  const { handleCardMouseMove, handleCardMouseLeave } = useGsapPageAnimation({
    containerRef,
    heroSelector: '.gsap-hero',
    cardsSelector: '.gsap-card',
    sectionsSelector: '.gsap-section',
  });

  const pillars = [
    {
      title: 'Fast by design',
      description:
        'Built on a modern foundation that loads in milliseconds, responds instantly, and stays smooth on every screen.',
      icon: (
        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
    },
    {
      title: 'Seamless flow',
      description:
        'Your session and active drafts stay ready as you move between sections. No flicker, no reloading, just uninterrupted focus.',
      icon: (
        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
    },
    {
      title: 'Dependable storage',
      description:
        'Your articles and cover images are backed up safely in the cloud, protected and available whenever inspiration strikes.',
      icon: (
        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
      ),
    },
    {
      title: 'Pure writing pleasure',
      description:
        'A clean formatting toolbar, responsive link slugs, and rich typography that lets your words take center stage.',
      icon: (
        <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      ),
    },
  ];

  const architecturalFacts = [
    { label: 'Client Response', value: '< 50ms' },
    { label: 'Cloud Storage', value: 'Auto-Saved' },
    { label: 'Typography', value: 'SF Pro' },
    { label: 'Dark Mode', value: 'Pitch Black' },
  ];

  return (
    <div ref={containerRef} className="w-full flex-1 pt-16 pb-20 sm:pt-20 sm:pb-24">
      <Container className="max-w-6xl">
        <div className="gsap-hero text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.025em] leading-[1.08] mb-5">
            A simpler way to write and publish.
          </h1>

          <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-[19px] sm:text-[21px] leading-[1.42] font-normal tracking-[-0.015em]">
            Built for anyone who loves good writing. We removed the bloat, sped up the tools, and focused on what matters most: great stories, beautifully told.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 mb-16">
          {architecturalFacts.map((fact) => (
            <div
              key={fact.label}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="gsap-card p-6 rounded-[20px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] text-center shadow-xs cursor-default transition-shadow hover:shadow-md"
            >
              <div className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-1.5 tracking-[-0.025em]">
                {fact.value}
              </div>
              <div className="text-[13px] font-medium text-[#86868b] dark:text-[#a1a1a6]">
                {fact.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <div className="gsap-section text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.02em]">
              The foundations of our platform
            </h2>
            <p className="text-[16px] sm:text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] mt-1.5 font-normal tracking-[-0.015em]">
              How we balance simplicity on the surface with power underneath.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                className="gsap-card p-8 rounded-[20px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] shadow-xs hover:border-black/[0.18] dark:hover:border-white/[0.22] cursor-default transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#0071e3] dark:text-[#2997ff] flex items-center justify-center mb-5">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white mb-2.5 tracking-[-0.015em]">
                  {pillar.title}
                </h3>
                <p className="text-[15px] sm:text-[16px] text-[#6e6e73] dark:text-[#a1a1a6] leading-[1.5] font-normal tracking-[-0.01em]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="gsap-section p-8 sm:p-10 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-1.5 tracking-[-0.02em]">
              Join writers around the world
            </h3>
            <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-[16px] sm:text-[17px] font-normal tracking-[-0.015em]">
              Start writing on a platform crafted for clarity and focus.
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
              Browse articles
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default About;
