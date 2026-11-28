import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VitbBrandMark } from './LandingNavbar';
import { MagneticButton } from './MagneticButton';

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-28 sm:py-40 px-4 sm:px-6 bg-[#080A12] border-t border-white/[0.06]">
      {/* Full-width Cinematic Concert/Campus Photograph */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/event-cultural-night.jpg"
          alt="Students celebrating at an evening campus music showcase"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080A12] via-[#080A12]/65 to-[#080A12]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A12]/85 via-transparent to-[#080A12]/85" />
      </div>

      {/* Subtle Violet & Electric Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[620px] rounded-full bg-gradient-to-r from-[#536DFF]/25 via-[#9068FF]/22 to-transparent blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1000px] text-center space-y-6 sm:space-y-8">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[44px] sm:text-[68px] lg:text-[84px] font-extrabold tracking-[-0.04em] leading-[0.94] text-white"
        >
          BE THERE WHEN
          <br />
          <span className="bg-gradient-to-r from-white via-[#BCC7FF] to-[#B79EFF] bg-clip-text text-transparent">
            IT HAPPENS.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-lg text-[16.5px] sm:text-[19px] leading-relaxed text-[#C2CAE0]"
        >
          Your next favourite experience is waiting. Discover what&apos;s happening on campus.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="pt-2"
        >
          <MagneticButton to="/discover" variant="primary" className="px-8 py-4 text-[15.5px]">
            <span>Explore What&apos;s Happening</span>
            <ArrowUpRight className="h-4.5 w-4.5" />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
};

export const LandingFooter: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#080A12] px-4 sm:px-6 py-12 sm:py-16 text-white">
      <div className="mx-auto max-w-[1260px] space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2.5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <VitbBrandMark className="h-8 w-8" />
              <span className="font-display text-[17px] font-bold tracking-[-0.03em] text-white">
                VITB Events
              </span>
            </Link>
            <p className="text-[13.5px] text-white/55">
              One Campus. Every Event. One Platform.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px] font-medium text-white/65"
          >
            <Link to="/discover" className="hover:text-white transition-colors">
              Discover
            </Link>
            <Link to="/explore" className="hover:text-white transition-colors">
              Explore Events
            </Link>
            <Link to="/club" className="hover:text-white transition-colors">
              For Clubs
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-[12px] text-white/45">
          <span>
            © {new Date().getFullYear()} VITB Events. Built for campus life at VIT Bhopal.
          </span>
          <span className="font-mono-tabular">THE CAMPUS NEVER STOPS</span>
        </div>
      </div>
    </footer>
  );
};
