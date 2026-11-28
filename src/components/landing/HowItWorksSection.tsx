import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, QrCode, Search, Sparkles, Ticket } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { HOW_IT_WORKS_STEPS } from '../../data/landingShowcase';

export const HowItWorksSection: React.FC = () => {
  const [selectedInterest, setSelectedInterest] = useState<'AI & Tech' | 'Music' | 'Design'>('AI & Tech');

  const previewMap = {
    'AI & Tech': { title: 'Health Hackathon 3.0 & CIPHERX', meta: 'Nov 30 Ideas · Dec 6 Finals' },
    Music: { title: "samVITya'26 · Tejash Sufi Night", meta: 'Fri, Dec 4 · Amphitheatre · 6:30 PM' },
    Design: { title: 'Tech Frenzy Kickoff Expo', meta: 'Today · AB2 Parking · 5:30 PM' },
  };

  return (
    <section
      id="how-it-works"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-[#080A12] border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1260px] space-y-12 sm:space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <span className="font-mono-tabular text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#9068FF]">
            02 / Seamless Flow
          </span>
          <h2 className="mt-3 font-display text-[32px] sm:text-[48px] lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04] text-white">
            Everything happening.
            <br />
            One destination.
          </h2>
        </motion.div>

        {/* Three Visually Distinct Feature Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Panel 01 — DISCOVER */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-b from-[#101426] to-[#0B0D17] p-6 sm:p-7"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-[12px] font-semibold tracking-widest text-[#8AA0FF]">
                  01 — {HOW_IT_WORKS_STEPS[0].title}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#536DFF]/15 text-[#8AA0FF]">
                  <Compass className="h-4.5 w-4.5" />
                </span>
              </div>
              <p className="text-[15.5px] leading-relaxed text-[#B2BACF]">
                {HOW_IT_WORKS_STEPS[0].description}
              </p>
            </div>

            {/* Tactile Mini Discovery UI */}
            <div className="mt-8 rounded-[18px] border border-white/10 bg-[#080A12]/80 p-4 space-y-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[12.5px] text-white/60">
                <Search className="h-3.5 w-3.5 text-[#536DFF]" />
                <span>Find workshops, concerts...</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['AI & Tech', 'Music', 'Design'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedInterest(tab)}
                    className={[
                      'rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors',
                      selectedInterest === tab
                        ? 'bg-[#536DFF] text-white'
                        : 'bg-white/[0.06] text-white/65 hover:text-white',
                    ].join(' ')}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="text-[13.5px] font-semibold text-white">
                  {previewMap[selectedInterest].title}
                </div>
                <div className="mt-0.5 font-mono-tabular text-[11.5px] text-white/55">
                  {previewMap[selectedInterest].meta}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Panel 02 — REGISTER */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-b from-[#13122A] to-[#0B0D17] p-6 sm:p-7"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-[12px] font-semibold tracking-widest text-[#C4ACFF]">
                  02 — {HOW_IT_WORKS_STEPS[1].title}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#9068FF]/15 text-[#C4ACFF]">
                  <Ticket className="h-4.5 w-4.5" />
                </span>
              </div>
              <p className="text-[15.5px] leading-relaxed text-[#B2BACF]">
                {HOW_IT_WORKS_STEPS[1].description}
              </p>
            </div>

            {/* Tactile Mini Apple-Wallet Pass Visual */}
            <div className="mt-8 overflow-hidden rounded-[18px] border border-white/15 bg-[#101426] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-dashed border-white/15 px-4 py-3">
                <div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#C4ACFF]">
                    Digital Pass
                  </div>
                  <div className="text-[13.5px] font-semibold text-white">samVITya&apos;26 Day 01</div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#22AD76]/20 px-2 py-0.5 text-[10.5px] font-semibold text-[#6EE7B7]">
                  <Sparkles className="h-2.5 w-2.5" /> Confirmed
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 p-4">
                <div className="space-y-1 text-[11.5px]">
                  <div className="text-white/50">Seat / Gate</div>
                  <div className="font-medium text-white">Carnival Stage · Gate A</div>
                  <div className="font-mono-tabular text-[10.5px] text-white/55">
                    VITB-2026-SM01
                  </div>
                </div>
                <div className="rounded-xl bg-white p-2 shrink-0">
                  <QRCodeSVG
                    value="VITB-EVENTS-PREVIEW-PASS"
                    size={56}
                    bgColor="#FFFFFF"
                    fgColor="#080A12"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Panel 03 — EXPERIENCE */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-b from-[#0E1A22] to-[#0B0D17] p-6 sm:p-7"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-[12px] font-semibold tracking-widest text-[#6EE7B7]">
                  03 — {HOW_IT_WORKS_STEPS[2].title}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#22AD76]/15 text-[#6EE7B7]">
                  <QrCode className="h-4.5 w-4.5" />
                </span>
              </div>
              <p className="text-[15.5px] leading-relaxed text-[#B2BACF]">
                {HOW_IT_WORKS_STEPS[2].description}
              </p>
            </div>

            {/* Entrance Photo with Subtle Verification Scan Sweep */}
            <div className="relative mt-8 overflow-hidden rounded-[18px] border border-white/15 aspect-[16/10] bg-[#080A12]">
              <img
                src="/images/landing-pass-macro.jpg"
                alt="Student scanning digital pass at auditorium entrance"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A12]/90 via-transparent to-transparent" />
              <motion.div
                animate={{ y: ['0%', '100%', '0%'] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#536DFF] to-transparent shadow-[0_0_16px_#536DFF]"
              />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11.5px]">
                <span className="font-medium text-white">Instant Gate Check-in</span>
                <span className="font-mono-tabular text-[#6EE7B7]">0.4s scan</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
