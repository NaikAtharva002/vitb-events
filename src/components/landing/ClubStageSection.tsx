import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarPlus,
  CheckCircle2,
  CreditCard,
  QrCode,
  TrendingUp,
  Users,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';

type MockTab = 'overview' | 'scanner' | 'payments';

const FEATURES = [
  { label: 'Create and publish events', icon: CalendarPlus },
  { label: 'Manage registrations', icon: Users },
  { label: 'Track payments', icon: CreditCard },
  { label: 'Scan digital passes', icon: QrCode },
  { label: 'Monitor attendance', icon: TrendingUp },
];

export const ClubStageSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MockTab>('overview');

  return (
    <section
      id="for-clubs"
      className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 bg-[#080A12] border-t border-white/[0.06]"
    >
      {/* Subtle Navy / Electric Blue Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 -translate-y-1/2 h-[540px] w-[640px] rounded-full bg-[#536DFF]/12 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1260px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Copy & Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          <span className="font-mono-tabular text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8AA0FF]">
            03 / For Organizers & Clubs
          </span>

          <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-bold tracking-[-0.035em] leading-[1.03] text-white">
            Got an event?
            <br />
            Give it a stage.
          </h2>

          <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[#A2AAC2]">
            From registrations to attendance, VITB Events gives clubs everything they need to bring
            their ideas to life.
          </p>

          <ul className="space-y-3 pt-1">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <li
                  key={feat.label}
                  className="flex items-center gap-3 text-[15px] font-medium text-white/90"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.05] text-[#8AA0FF] shrink-0">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>{feat.label}</span>
                </li>
              );
            })}
          </ul>

          <div className="pt-2">
            <MagneticButton to="/club" variant="primary">
              <span>Explore Club Tools</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </motion.div>

        {/* Right Interactive Laptop / Browser Frame Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <div className="overflow-hidden rounded-[22px] border border-white/15 bg-[#101426] shadow-[0_36px_90px_rgba(0,0,0,0.65)]">
            {/* Browser Chrome Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#0B0E1B] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>

              <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-tabular text-[11px] text-white/60">
                club.vitbevents.in/command-center
              </div>

              <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium text-[#6EE7B7]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22AD76]" />
                Live Sync
              </div>
            </div>

            {/* Interactive Inside-Browser Workspace */}
            <div className="p-4 sm:p-6 space-y-5 bg-gradient-to-b from-[#101426] to-[#0B0E1A]">
              {/* Workspace Header & Tab Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-medium text-white/50">Club Workspace</div>
                  <div className="font-display text-[16px] font-bold text-white">
                    Club Command Center
                  </div>
                </div>
                <div className="inline-flex rounded-xl border border-white/10 bg-[#080A12] p-1">
                  {(['overview', 'scanner', 'payments'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      aria-pressed={activeTab === tab}
                      onClick={() => setActiveTab(tab)}
                      className={[
                        'relative rounded-lg px-2.5 py-1 text-[11.5px] font-medium capitalize transition-colors',
                        activeTab === tab
                          ? 'bg-[#536DFF] text-white'
                          : 'text-white/60 hover:text-white',
                      ].join(' ')}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Mockup Content */}
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: 'Active Events', value: '06', delta: '+2 live' },
                      { label: 'Registrations', value: '1,284', delta: '+18%' },
                      { label: 'Confirmed', value: '1,210', delta: '94.2%' },
                      { label: 'Checked In', value: '412', delta: 'Gate live' },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                      >
                        <div className="text-[11px] text-white/55">{stat.label}</div>
                        <div className="mt-1 font-mono-tabular text-[19px] font-bold text-white">
                          {stat.value}
                        </div>
                        <div className="text-[10.5px] font-medium text-[#8AA0FF]">{stat.delta}</div>
                      </div>
                    ))}
                  </div>

                  {/* Clean SVG Velocity Sparkline Card */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between text-[12px] mb-3">
                      <span className="font-semibold text-white">Registration Momentum</span>
                      <span className="font-mono-tabular text-[#6EE7B7]">+312 today</span>
                    </div>
                    <svg viewBox="0 0 420 90" className="w-full h-20" aria-hidden="true">
                      <defs>
                        <linearGradient id="clubMockGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#536DFF" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#536DFF" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 78 C55 72, 95 55, 145 50 C195 44, 240 28, 290 22 C340 16, 380 8, 420 6 L420 90 L0 90 Z"
                        fill="url(#clubMockGrad)"
                      />
                      <path
                        d="M0 78 C55 72, 95 55, 145 50 C195 44, 240 28, 290 22 C340 16, 380 8, 420 6"
                        fill="none"
                        stroke="#536DFF"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              )}

              {activeTab === 'scanner' && (
                <div className="space-y-3">
                  {[
                    { name: 'Aarav Sharma', id: '23BCE10428', gate: 'AB-1 Aud · Row D', status: 'Checked In' },
                    { name: 'Diya Deshmukh', id: '23BAI10112', gate: 'LC-204 · Pod A2', status: 'Checked In' },
                    { name: 'Pranav Nair', id: '24BCE10891', gate: 'Amphitheatre · Gate 2', status: 'Ready' },
                  ].map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                    >
                      <div>
                        <div className="text-[13px] font-semibold text-white">{row.name}</div>
                        <div className="font-mono-tabular text-[11px] text-white/55">
                          {row.id} · {row.gate}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#22AD76]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#6EE7B7]">
                        <CheckCircle2 className="h-3 w-3" /> {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'payments' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                    <div>
                      <div className="text-[11.5px] text-white/55">Verified UPI Collections</div>
                      <div className="font-mono-tabular text-[22px] font-bold text-white">₹1,06,387</div>
                    </div>
                    <span className="rounded-full bg-[#536DFF]/20 px-3 py-1 text-[11.5px] font-semibold text-[#90A4FF]">
                      0% Platform Fee
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[12.5px] text-white/75">
                    Instant UPI receipt matching & one-click pass activation for paid campus workshops.
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
