import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SHOWCASE_EVENTS, type ShowcaseEventPreview } from '../../data/landingShowcase';

const accentTagClass: Record<ShowcaseEventPreview['accent'], string> = {
  blue: 'bg-[#536DFF]/20 text-[#9FB2FF] border-[#536DFF]/35',
  violet: 'bg-[#9068FF]/20 text-[#C9B3FF] border-[#9068FF]/35',
  emerald: 'bg-[#22AD76]/20 text-[#6EE7B7] border-[#22AD76]/35',
  amber: 'bg-[#EB9E34]/20 text-[#FCD38D] border-[#EB9E34]/35',
};

const EditorialShowcaseCard: React.FC<{
  item: ShowcaseEventPreview;
  className?: string;
  imageAspect?: string;
  delay?: number;
}> = ({ item, className = '', imageAspect = 'aspect-[16/10]', delay = 0 }) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    className={[
      'group relative overflow-hidden rounded-[22px] border border-white/10 bg-[#101426]',
      className,
    ].join(' ')}
  >
    <Link to={item.explorePath} className="block h-full w-full">
      <div className={`relative h-full w-full overflow-hidden ${imageAspect}`}>
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A12] via-[#080A12]/45 to-transparent" />
      </div>

      {/* Category pill top-left */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center rounded-full border backdrop-blur-md px-3 py-1 text-[11.5px] font-semibold tracking-tight ${accentTagClass[item.accent]}`}
        >
          {item.category}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/35 text-white/80 backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-[#080A12]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Editorial Bottom Metadata */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium text-white/70">
          <span className="font-mono-tabular text-white/85">{item.date}</span>
          <span className="text-white/35">·</span>
          <span>{item.club}</span>
        </div>
        <h3 className="mt-1.5 font-display text-[19px] sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.2] text-white group-hover:text-[#B8C4FF] transition-colors">
          {item.title}
        </h3>
        <div className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white/85 group-hover:text-white">
          <span>Explore {item.category}</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  </motion.article>
);

export const EventShowcaseSection: React.FC = () => {
  const [hackathons, music, cultural, workshops, sports, conferences] = SHOWCASE_EVENTS;

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#080A12]">
      <div className="mx-auto max-w-[1260px] space-y-10 sm:space-y-14">
        {/* Asymmetric Section Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-mono-tabular text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8AA0FF]">
              01 / Campus Pulse
            </span>
            <h2 className="mt-3 font-display text-[32px] sm:text-[48px] lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.03] text-white">
              Something is always
              <br />
              happening.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-sm space-y-3"
          >
            <p className="text-[15px] leading-relaxed text-[#949CB4]">
              From midnight code sprints and keynote stages to open-air music nights and indoor
              finals — explore every corner of campus life.
            </p>
            <Link
              to="/discover"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white hover:text-[#90A4FF] transition-colors"
            >
              Open Student Discover <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        {/* Asymmetric Editorial Magazine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Left Tall Vertical Feature */}
          <EditorialShowcaseCard
            item={hackathons}
            className="md:col-span-5 min-h-[380px] md:min-h-[600px]"
            imageAspect="h-full min-h-[380px] md:min-h-[600px]"
            delay={0.05}
          />

          {/* Right Staggered Column */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <EditorialShowcaseCard
              item={music}
              className="sm:col-span-2 min-h-[290px]"
              imageAspect="aspect-[16/9] sm:aspect-[21/10]"
              delay={0.12}
            />
            <EditorialShowcaseCard
              item={cultural}
              className="min-h-[280px]"
              imageAspect="aspect-[4/3] sm:aspect-[4/4.2]"
              delay={0.18}
            />
            <EditorialShowcaseCard
              item={workshops}
              className="min-h-[280px]"
              imageAspect="aspect-[4/3] sm:aspect-[4/4.2]"
              delay={0.24}
            />
          </div>

          {/* Lower Asymmetric Pair */}
          <EditorialShowcaseCard
            item={sports}
            className="md:col-span-7 min-h-[280px] sm:min-h-[320px]"
            imageAspect="aspect-[16/10] md:aspect-[16/8.5]"
            delay={0.1}
          />
          <EditorialShowcaseCard
            item={conferences}
            className="md:col-span-5 min-h-[280px] sm:min-h-[320px]"
            imageAspect="aspect-[16/10] md:aspect-[4/3]"
            delay={0.16}
          />
        </div>
      </div>
    </section>
  );
};
