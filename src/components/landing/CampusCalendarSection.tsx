import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  LANDING_CALENDAR_DAYS,
  LANDING_CALENDAR_EVENTS,
  type LandingCalendarPreviewItem,
} from '../../data/landingShowcase';

type FilterTag = 'All' | LandingCalendarPreviewItem['tag'];

export const CampusCalendarSection: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<'fri' | 'sat' | 'wed' | 'carnival'>('fri');
  const [tagFilter, setTagFilter] = useState<FilterTag>('All');

  const visibleEvents = useMemo(() => {
    if (tagFilter !== 'All') {
      return LANDING_CALENDAR_EVENTS.filter((e) => e.tag === tagFilter);
    }
    return LANDING_CALENDAR_EVENTS.filter((e) => e.dayKey === selectedDay);
  }, [selectedDay, tagFilter]);

  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 bg-[#080A12] border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1260px] space-y-10 sm:space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-mono-tabular text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#9068FF]">
              04 / Smart Scheduling
            </span>
            <h2 className="mt-3 font-display text-[34px] sm:text-[48px] lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04] text-white">
              Your weekend, figured out.
            </h2>
          </motion.div>

          <Link
            to="/calendar"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/85 hover:text-white transition-colors shrink-0"
          >
            Open Full Campus Calendar <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive Calendar Preview Surface */}
        <div className="overflow-hidden rounded-[24px] border border-white/12 bg-[#101426]/90 shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
          {/* Filter Highlights Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0B0E1C] px-5 py-4">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'All', label: 'By Day', dot: '#FFFFFF' },
                  { id: 'Today', label: 'Happening Today', dot: '#536DFF' },
                  { id: 'Weekend', label: 'Weekend Plans', dot: '#9068FF' },
                  { id: 'Workshop', label: 'Upcoming Workshops', dot: '#22AD76' },
                  { id: 'Overlap', label: 'Schedule Overlaps', dot: '#EB9E34' },
                ] as const
              ).map((chip) => {
                const active = tagFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setTagFilter(chip.id)}
                    className={[
                      'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all',
                      active
                        ? 'border-white/25 bg-white/12 text-white'
                        : 'border-white/10 bg-white/[0.03] text-white/65 hover:text-white',
                    ].join(' ')}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: chip.dot }}
                    />
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 text-[12px] text-white/55 font-mono-tabular">
              <Calendar className="h-3.5 w-3.5 text-[#8AA0FF]" />
              <span>Nov – Dec 2026</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Day Selector Column */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10 p-5 space-y-2.5 bg-[#0C1020]">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-white/45 mb-2">
                Select Day
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2">
                {LANDING_CALENDAR_DAYS.map((day) => {
                  const active = tagFilter === 'All' && selectedDay === day.key;
                  const dayCount = LANDING_CALENDAR_EVENTS.filter((e) => e.dayKey === day.key).length;
                  const hasOverlap = LANDING_CALENDAR_EVENTS.some(
                    (e) => e.dayKey === day.key && e.tag === 'Overlap'
                  );

                  return (
                    <button
                      key={day.key}
                      type="button"
                      onClick={() => {
                        setTagFilter('All');
                        setSelectedDay(day.key);
                      }}
                      className={[
                        'flex items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-left transition-all',
                        active
                          ? 'border-[#536DFF]/60 bg-[#536DFF]/15 text-white'
                          : 'border-white/10 bg-white/[0.02] text-white/70 hover:bg-white/[0.05] hover:text-white',
                      ].join(' ')}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tabular text-[18px] font-bold text-white">
                          {day.dateNum}
                        </span>
                        <div>
                          <div className="text-[13px] font-semibold">{day.dayName}</div>
                          <div className="text-[11px] text-white/50">{day.label}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {hasOverlap && (
                          <span
                            title="Schedule overlap highlighted"
                            className="h-2 w-2 rounded-full bg-[#EB9E34]"
                          />
                        )}
                        <span className="font-mono-tabular rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/80">
                          {dayCount}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Schedule Timeline Cards */}
            <div className="lg:col-span-8 p-5 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${tagFilter}-${selectedDay}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  {visibleEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className={[
                        'rounded-[16px] border p-4 transition-colors',
                        ev.tag === 'Overlap'
                          ? 'border-[#EB9E34]/45 bg-[#EB9E34]/10'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/20',
                      ].join(' ')}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <span
                            className="mt-1.5 h-2.5 w-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: ev.accentColor }}
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono-tabular text-[12px] font-semibold text-white/85">
                                {ev.time}
                              </span>
                              <span
                                className="rounded-full px-2 py-0.5 text-[10.5px] font-semibold"
                                style={{
                                  backgroundColor: `${ev.accentColor}26`,
                                  color: '#FFFFFF',
                                }}
                              >
                                {ev.tag}
                              </span>
                            </div>
                            <h3 className="mt-1 font-display text-[16px] font-semibold text-white">
                              {ev.title}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-center gap-3 text-[12.5px] text-white/60">
                              <span>{ev.club}</span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3.5 w-3.5" /> {ev.venue}
                              </span>
                            </div>
                          </div>
                        </div>

                        <Link
                          to="/calendar"
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-white/15 transition-colors self-start sm:self-center shrink-0"
                        >
                          Schedule <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      {ev.overlapNote && (
                        <div className="mt-3 flex items-center gap-2 rounded-xl bg-black/25 px-3 py-2 text-[12px] text-[#FCD38D]">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                          <span>{ev.overlapNote}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
