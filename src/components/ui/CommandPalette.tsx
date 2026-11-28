import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  Compass,
  LayoutDashboard,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  Ticket,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePlatform } from '../../context/PlatformContext';
import { useTheme } from '../../context/ThemeContext';

export const CommandPalette: React.FC = () => {
  const { commandOpen, setCommandOpen, approvedEvents, studentRegistrations, openPassModal } =
    usePlatform();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandOpen) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
  }, [commandOpen]);

  useEffect(() => {
    if (!commandOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCommandOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [commandOpen, setCommandOpen]);

  const matchingEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return approvedEvents.slice(0, 4);
    return approvedEvents
      .filter(
        (ev) =>
          ev.title.toLowerCase().includes(q) ||
          ev.clubName.toLowerCase().includes(q) ||
          ev.category.toLowerCase().includes(q) ||
          ev.venueName.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [approvedEvents, query]);

  const go = (path: string) => {
    setCommandOpen(false);
    navigate(path);
  };

  const quickActions = [
    { label: 'VITB Events Launch Page', hint: 'Overview', icon: Compass, action: () => go('/') },
    { label: 'Student Discover', hint: 'Campus Feed', icon: Compass, action: () => go('/discover') },
    { label: 'Explore All Events', hint: 'Search & Filters', icon: Search, action: () => go('/explore') },
    { label: 'Campus Calendar', hint: 'Month & Week', icon: Calendar, action: () => go('/calendar') },
    { label: 'Student Dashboard', hint: 'Passes & Activity', icon: LayoutDashboard, action: () => go('/dashboard') },
    { label: 'Club Command Center', hint: 'ACM VITB Lead', icon: Users, action: () => go('/club') },
    { label: 'University Administration', hint: 'Institutional Portal', icon: Building2, action: () => go('/admin') },
    {
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      hint: 'Appearance',
      icon: theme === 'dark' ? Sun : Moon,
      action: () => {
        toggleTheme();
        setCommandOpen(false);
      },
    },
  ].filter(
    (item) =>
      !query.trim() ||
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.hint.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {commandOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setCommandOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-[4px]"
          />
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 450, damping: 34 }}
            className="relative z-10 w-full max-w-[580px] overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4.5 w-4.5 text-[var(--text-tertiary)] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to events, passes, clubs, or workspaces..."
                className="w-full bg-transparent text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[11px] font-mono-tabular text-[var(--text-secondary)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2 space-y-3">
              {matchingEvents.length > 0 && (
                <div>
                  <div className="px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                    Campus Events
                  </div>
                  <div className="space-y-0.5">
                    {matchingEvents.map((ev) => (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => go(`/events/${ev.slug}`)}
                        className="flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2 text-left hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={ev.posterUrl}
                            alt=""
                            className="h-9 w-12 rounded-[8px] object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-medium text-[var(--text-primary)] truncate">
                              {ev.title}
                            </div>
                            <div className="text-[12px] text-[var(--text-secondary)] truncate">
                              {ev.displayDate} · {ev.venueName}
                            </div>
                          </div>
                        </div>
                        <span className="text-[11.5px] font-medium text-[var(--accent-text)] shrink-0">
                          {ev.price === 0 ? 'Free' : `₹${ev.price}`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {!query.trim() && studentRegistrations.length > 0 && (
                <div>
                  <div className="px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                    Your Digital Passes
                  </div>
                  {studentRegistrations.slice(0, 2).map((reg) => {
                    const ev = approvedEvents.find((e) => e.id === reg.eventId);
                    if (!ev) return null;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => {
                          setCommandOpen(false);
                          openPassModal(reg.id);
                        }}
                        className="flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-left hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Ticket className="h-4 w-4 text-[var(--accent)] shrink-0" />
                          <span className="text-[13.5px] font-medium text-[var(--text-primary)] truncate">
                            Open Pass · {ev.title}
                          </span>
                        </div>
                        <span className="font-mono-tabular text-[11.5px] text-[var(--text-secondary)]">
                          {reg.passCode.slice(-5)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {quickActions.length > 0 && (
                <div>
                  <div className="px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                    Navigation & Workspaces
                  </div>
                  <div className="space-y-0.5">
                    {quickActions.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={item.action}
                          className="flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-left hover:bg-[var(--bg-subtle)] transition-colors"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-[var(--text-secondary)]" />
                            <span className="text-[13.5px] font-medium text-[var(--text-primary)]">
                              {item.label}
                            </span>
                          </div>
                          <span className="text-[12px] text-[var(--text-tertiary)]">{item.hint}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/50 px-4 py-2 text-[11.5px] text-[var(--text-tertiary)]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                VITB Events · VIT Bhopal University
              </span>
              <span>Cmd/Ctrl + K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
