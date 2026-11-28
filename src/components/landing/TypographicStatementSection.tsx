import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { COLLAGE_MEMORIES } from '../../data/landingShowcase';

export const TypographicStatementSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const colAY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const colBY = useTransform(scrollYProgress, [0, 1], [-25, 25]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden py-24 sm:py-36 px-4 sm:px-6 bg-[#080A12]"
    >
      {/* Subtle Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[780px] rounded-full bg-gradient-to-tr from-[#536DFF]/14 via-[#9068FF]/12 to-transparent blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1260px] space-y-14 sm:space-y-20">
        {/* Oversized Scroll-Triggered Headline */}
        <div className="max-w-[1040px]">
          <h2 className="font-display text-[40px] sm:text-[62px] lg:text-[78px] font-extrabold tracking-[-0.04em] leading-[0.96] text-white">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, margin: '-90px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                NOT JUST EVENTS.
              </motion.span>
            </span>
            <span className="block overflow-hidden mt-1">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, margin: '-90px' }}
                transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="block bg-gradient-to-r from-white via-[#B5C3FF] to-[#9068FF] bg-clip-text text-transparent"
              >
                EXPERIENCES THAT STAY.
              </motion.span>
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl text-[17px] sm:text-[20px] leading-[1.55] text-[#A2AAC2]"
          >
            Meet new people. Learn something unexpected. Build something incredible. Make memories
            that last beyond campus.
          </motion.p>
        </div>

        {/* Parallax Photographic Collage */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 items-center">
          <motion.div style={{ y: colAY }} className="lg:col-span-4 space-y-5">
            <figure className="group overflow-hidden rounded-[20px] border border-white/10 bg-[#101426]">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={COLLAGE_MEMORIES[0].image}
                  alt={COLLAGE_MEMORIES[0].caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="px-4 py-3 text-[12.5px] text-white/65">
                {COLLAGE_MEMORIES[0].caption}
              </figcaption>
            </figure>
          </motion.div>

          <motion.div style={{ y: colBY }} className="lg:col-span-4">
            <figure className="group overflow-hidden rounded-[22px] border border-white/15 bg-[#101426] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <div className="aspect-[16/11] sm:aspect-[4/4.3] overflow-hidden">
                <img
                  src={COLLAGE_MEMORIES[1].image}
                  alt={COLLAGE_MEMORIES[1].caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="px-4 py-3 text-[12.5px] text-white/75">
                {COLLAGE_MEMORIES[1].caption}
              </figcaption>
            </figure>
          </motion.div>

          <motion.div style={{ y: colAY }} className="sm:col-span-2 lg:col-span-4 space-y-5">
            <figure className="group overflow-hidden rounded-[20px] border border-white/10 bg-[#101426]">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={COLLAGE_MEMORIES[2].image}
                  alt={COLLAGE_MEMORIES[2].caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="px-4 py-3 text-[12.5px] text-white/65">
                {COLLAGE_MEMORIES[2].caption}
              </figcaption>
            </figure>

            <figure className="group overflow-hidden rounded-[20px] border border-white/10 bg-[#101426]">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={COLLAGE_MEMORIES[3].image}
                  alt={COLLAGE_MEMORIES[3].caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="px-4 py-3 text-[12.5px] text-white/65">
                {COLLAGE_MEMORIES[3].caption}
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
