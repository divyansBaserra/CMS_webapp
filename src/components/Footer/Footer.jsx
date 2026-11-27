import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../Logo';

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Company: [
      { name: 'About Us', to: '/about' },
      { name: 'Features', to: '/features' },
      { name: 'Architecture', to: '/about' },
      { name: 'Showcase', to: '/' },
    ],
    Support: [
      { name: 'Help Center', to: '/support' },
      { name: 'Technical Inquiries', to: '/support' },
      { name: 'System Status', to: '/support' },
      { name: 'Editorial Studio', to: '/all-posts' },
    ],
    Legals: [
      { name: 'Privacy Policy', to: '/about' },
      { name: 'Terms of Service', to: '/about' },
      { name: 'Licensing & IP', to: '/about' },
      { name: 'Security Notice', to: '/support' },
    ],
    Resources: [
      { name: 'Publications', to: '/all-posts' },
      { name: 'Editorial Guide', to: '/about' },
      { name: 'API Reference', to: '/features' },
      { name: 'Appwrite Cloud', to: '/support' },
    ],
  };

  return (
    <footer className="mt-auto bg-[#f5f5f7] dark:bg-black border-t border-black/[0.08] dark:border-white/[0.12] text-[#6e6e73] dark:text-[#a1a1a6] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        {/* Main Grid: 4 Cols Brand + 8 Cols Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Brand & Mission Column */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <Link to="/" className="inline-block focus:outline-none rounded-full">
              <Logo size="md" />
            </Link>
            
            <p className="text-[14.5px] sm:text-[15px] text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed max-w-sm font-normal tracking-[-0.01em]">
              A clean, powerful publishing platform for writers, editors, and creators. Crafted for quiet confidence, reliable speed, and pure writing pleasure.
            </p>
          </div>

          {/* 4 Navigation Columns with Enhanced Font Sizing */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="text-left space-y-3.5">
                <h4 className="text-[14.5px] sm:text-[15px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] tracking-[-0.015em]">
                  {title}
                </h4>
                
                <ul className="space-y-2.5 sm:space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.to}
                        className="text-[14px] sm:text-[14.5px] font-normal text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#0071e3] dark:hover:text-[#2997ff] transition-colors inline-block tracking-[-0.01em]"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Secondary Links */}
        <div className="mt-14 pt-8 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[13px] sm:text-[13.5px] text-[#86868b] dark:text-[#a1a1a6] font-normal tracking-[-0.01em]">
            &copy; {currentYear} CMS. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-[13px] sm:text-[13.5px] text-[#86868b] dark:text-[#a1a1a6]">
            <Link to="/about" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-black/20 dark:text-white/20 select-none">•</span>
            <Link to="/about" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span className="text-black/20 dark:text-white/20 select-none">•</span>
            <Link to="/support" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
              System Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
