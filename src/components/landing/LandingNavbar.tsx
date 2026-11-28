import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LandingNavbarProps {
  onOpenPortalModal: (intent: 'login' | 'start') => void;
}

export const VitbBrandMark: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="36" height="36" rx="10" fill="url(#vitbMarkGrad)" />
    <rect
      x="0.5"
      y="0.5"
      width="35"
      height="35"
      rx="9.5"
      stroke="white"
      strokeOpacity="0.22"
    />
    {/* Abstract intersecting stage spotlight & ticket notch */}
    <path
      d="M10.5 11.5L16.7 24.5H19.3L25.5 11.5H22.2L18 20.8L13.8 11.5H10.5Z"
      fill="white"
    />
    <circle cx="26.5" cy="11.5" r="2" fill="#9068FF" />
    <defs>
      <linearGradient id="vitbMarkGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#536DFF" />
        <stop offset="1" stopColor="#7C5CFF" />
      </linearGradient>
    </defs>
  </svg>
);

export const LandingNavbar: React.FC<LandingNavbarProps> = ({ onOpenPortalModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const targetTop = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={[
            'pointer-events-auto mx-auto flex h-14 sm:h-[60px] max-w-[1260px] items-center justify-between gap-4 rounded-full px-4 sm:px-6 transition-all duration-300',
            scrolled
              ? 'bg-[#080A12]/78 backdrop-blur-xl border border-white/12 shadow-[0_16px_48px_rgba(0,0,0,0.5)]'
              : 'bg-transparent border border-transparent',
          ].join(' ')}
        >
          {/* Left: Custom Wordmark + Icon */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <VitbBrandMark className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-display text-[16px] font-bold tracking-[-0.03em] text-white">
              VITB <span className="font-medium text-white/75">Events</span>
            </span>
          </Link>

          {/* Center Navigation */}
          <nav
            aria-label="Landing navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.08] px-1.5 py-1 backdrop-blur-md"
          >
            <Link
              to="/discover"
              className="rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-white/80 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              Discover
            </Link>
            <Link
              to="/explore"
              className="rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-white/80 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              Explore
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-white/80 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('for-clubs')}
              className="rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-white/80 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              For Clubs
            </button>
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenPortalModal('login')}
              className="rounded-full px-4 py-2 text-[13.5px] font-medium text-white/80 hover:text-white transition-colors"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => onOpenPortalModal('start')}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13.5px] font-semibold text-[#080A12] hover:bg-[#EDF0FF] transition-all active:scale-[0.97] shadow-[0_4px_20px_rgba(83,109,255,0.28)]"
            >
              Get Started
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? 'Close menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#080A12]/96 backdrop-blur-2xl md:hidden flex flex-col justify-between px-6 pt-24 pb-10"
          >
            <nav className="space-y-2">
              {[
                { label: 'Discover Campus', type: 'link' as const, to: '/discover' },
                { label: 'Explore Events', type: 'link' as const, to: '/explore' },
                { label: 'How It Works', type: 'scroll' as const, id: 'how-it-works' },
                { label: 'For Clubs', type: 'scroll' as const, id: 'for-clubs' },
                { label: 'Campus Calendar', type: 'link' as const, to: '/calendar' },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  {item.type === 'link' ? (
                    <Link
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-[18px] font-semibold text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4.5 w-4.5 text-white/50" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left text-[18px] font-semibold text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4.5 w-4.5 text-white/50" />
                    </button>
                  )}
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPortalModal('start');
                }}
                className="w-full rounded-full bg-white py-3.5 text-[15px] font-semibold text-[#080A12]"
              >
                Get Started
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPortalModal('login');
                }}
                className="w-full rounded-full border border-white/15 bg-white/[0.05] py-3.5 text-[15px] font-medium text-white"
              >
                Log In
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
