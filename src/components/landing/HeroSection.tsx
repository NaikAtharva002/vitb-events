import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HERO_FLOATING_FRAMES } from '../../data/landingShowcase';
import { MagneticButton } from './MagneticButton';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const frameOneY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const frameTwoY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#080A12] pt-24 pb-16 sm:pt-28 sm:pb-20 flex flex-col justify-between"
    >
      {/* Parallax Cinematic Stage Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/landing-hero-stage.jpg"
          alt="Students gathered at an open-air university amphitheater stage illuminated with electric blue and violet lights"
          className="h-full w-full object-cover object-center opacity-70"
        />
        {/* Layered atmospheric overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080A12]/80 via-[#080A12]/48 to-[#080A12]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A12]/90 via-[#080A12]/55 to-transparent" />
      </motion.div>

      {/* Subtle Ambient Electric Blue & Violet Light Effects */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-[12%] h-[420px] w-[420px] rounded-full bg-[#536DFF]/25 blur-[130px] z-0"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.28, 0.48, 0.28], scale: [1.04, 0.98, 1.04] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-10 right-[10%] h-[380px] w-[380px] rounded-full bg-[#9068FF]/22 blur-[140px] z-0"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1260px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Typographic Composition */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            {/* Live Campus Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#536DFF] opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#536DFF]" />
              </span>
              <span className="font-mono-tabular text-[11px] font-semibold tracking-[0.14em] text-white/90 uppercase">
                THE CAMPUS IS ALIVE
              </span>
            </motion.div>

            {/* Oversized Hero Headline */}
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[78px] xl:text-[86px] font-extrabold tracking-[-0.04em] leading-[0.95] text-white">
              {['YOUR CAMPUS.', 'YOUR MOMENT.', 'YOUR STAGE.'].map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.08 + idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={[
                      'block',
                      idx === 2
                        ? 'bg-gradient-to-r from-white via-[#B8C4FF] to-[#B79EFF] bg-clip-text text-transparent'
                        : 'text-white',
                    ].join(' ')}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[540px] text-[16px] sm:text-[18.5px] leading-[1.6] text-[#A9B1C7]"
            >
              Every event, every experience, every opportunity. Discover everything happening around
              you, all in one place.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticButton to="/explore" variant="primary">
                <span>Explore Events</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton to="/club/create" variant="secondary">
                <Sparkles className="h-4 w-4 text-[#9068FF]" />
                <span>Organize an Event</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Layered Photographic Depth Cards */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            {/* Mobile: clean horizontal-row cards with zero text truncation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:hidden">
              {HERO_FLOATING_FRAMES.map((frame, i) => (
                <Link
                  key={frame.id}
                  to={i === 0 ? '/explore?cat=Technical' : '/explore?cat=Cultural'}
                  className="group flex items-center gap-3.5 rounded-[16px] border border-white/15 bg-[#101426]/85 p-2.5 backdrop-blur-md shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
                >
                  <div className="h-18 w-24 shrink-0 overflow-hidden rounded-[11px]">
                    <img
                      src={frame.image}
                      alt={frame.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[10.5px] font-semibold uppercase tracking-wider ${
                        i === 0 ? 'text-[#8AA0FF]' : 'text-[#B69BFF]'
                      }`}
                    >
                      {frame.tag}
                    </div>
                    <div className="mt-0.5 text-[14px] font-semibold text-white leading-snug">
                      {frame.title}
                    </div>
                    <div className="text-[11.5px] text-white/60 leading-snug">{frame.meta}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/50 shrink-0 mr-1" />
                </Link>
              ))}
            </div>

            {/* Desktop: staggered diagonal column so both cards & captions stay 100% visible */}
            <div className="hidden lg:flex flex-col gap-4">
              {/* Top-Right Frame */}
              <motion.div
                style={{ y: frameOneY }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="self-end w-[86%] z-10 group overflow-hidden rounded-[20px] border border-white/15 bg-[#101426]/85 backdrop-blur-md shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
              >
                <Link to="/explore?cat=Technical" className="block">
                  <div className="aspect-[2/1] overflow-hidden">
                    <img
                      src={HERO_FLOATING_FRAMES[0].image}
                      alt={HERO_FLOATING_FRAMES[0].title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-4 py-3.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8AA0FF]">
                        {HERO_FLOATING_FRAMES[0].tag}
                      </div>
                      <div className="mt-0.5 text-[14.5px] font-semibold text-white truncate">
                        {HERO_FLOATING_FRAMES[0].title}
                      </div>
                      <div className="text-[12px] text-white/60 truncate">
                        {HERO_FLOATING_FRAMES[0].meta}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/50 group-hover:text-white shrink-0 transition-colors" />
                  </div>
                </Link>
              </motion.div>

              {/* Bottom-Left Staggered Frame */}
              <motion.div
                style={{ y: frameTwoY }}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="self-start w-[86%] z-20 group overflow-hidden rounded-[20px] border border-white/15 bg-[#101426]/92 backdrop-blur-xl shadow-[0_32px_80px_rgba(0,0,0,0.78)]"
              >
                <Link to="/explore?cat=Cultural" className="block">
                  <div className="aspect-[2/1] overflow-hidden">
                    <img
                      src={HERO_FLOATING_FRAMES[1].image}
                      alt={HERO_FLOATING_FRAMES[1].title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-4 py-3.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#B69BFF]">
                        {HERO_FLOATING_FRAMES[1].tag}
                      </div>
                      <div className="mt-0.5 text-[14.5px] font-semibold text-white truncate">
                        {HERO_FLOATING_FRAMES[1].title}
                      </div>
                      <div className="text-[12px] text-white/60 truncate">
                        {HERO_FLOATING_FRAMES[1].meta}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/50 group-hover:text-white shrink-0 transition-colors" />
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="relative z-10 mx-auto mt-8 flex flex-col items-center gap-2 text-white/50"
      >
        <span className="font-mono-tabular text-[10.5px] uppercase tracking-[0.2em]">
          Scroll to explore
        </span>
        <div className="relative h-8 w-px overflow-hidden bg-white/15">
          <motion.div
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-4 w-full bg-gradient-to-b from-transparent via-[#536DFF] to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
};
