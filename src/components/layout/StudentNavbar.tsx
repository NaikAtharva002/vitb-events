import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Building2,
  Calendar,
  Check,
  Compass,
  LayoutDashboard,
  Moon,
  Search,
  Sparkles,
  Sun,
  Ticket,
  Users,
} from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { usePlatform } from '../../context/PlatformContext';
import { useTheme } from '../../context/ThemeContext';

const navLinks = [
  { label: 'Discover', to: '/discover' },
  { label: 'Explore', to: '/explore' },
  { label: 'Calendar', to: '/calendar' },
  { label: 'My Registrations', to: '/registrations' },
];

export const StudentNavbar: React.FC = () => {
  const {
    student,
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
    setCommandOpen,
    simulationMode,
    setSimulationMode,
    resetDemoData,
  } = usePlatform();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setNotifOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const initials = student.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);

  return (
    <>
      <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
        <div className="pointer-events-auto mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-4 rounded-[16px] border border-[var(--border)] bg-[var(--nav-bg)] px-4 sm:px-5 backdrop-blur-md shadow-[var(--shadow-sm)]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[var(--accent)] text-white shadow-xs transition-transform group-hover:scale-105">
              <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M7 9L14.2 24H17.8L25 9H21.2L16 20.3L10.8 9H7Z"
                  fill="currentColor"
                />
                <circle cx="24.5" cy="22.5" r="2.2" fill="currentColor" fillOpacity="0.85" />
              </svg>
            </div>
            <div className="leading-none">
              <span className="text-[15.5px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
                VITB Events
              </span>
              <span className="hidden lg:inline-block ml-2 rounded-md bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10.5px] font-medium text-[var(--text-secondary)]">
                VIT Bhopal
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links with Animated Pill */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={[
                    'relative px-3.5 py-1.5 text-[13.5px] font-medium rounded-[10px] transition-colors',
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {isActive && (
                    <motion.span
                      layoutId="student-nav-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 rounded-[10px] bg-[var(--bg-subtle)] -z-10"
                    />
                  )}
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Controls: Quick Search, Notification, Student Avatar */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Quick search (Cmd+K)"
              className="hidden sm:inline-flex items-center gap-2 h-8 rounded-[10px] border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 text-[12.5px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="font-mono-tabular text-[10.5px] text-[var(--text-tertiary)]">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-8 w-8 items-center justify-center rounded-[10px] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Notifications Popover */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((p) => !p);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                aria-expanded={notifOpen}
                className="relative flex h-8 w-8 items-center justify-center rounded-[10px] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Bell className="h-4 w-4" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg-surface)]" />
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-2.5 w-[320px] sm:w-[360px] rounded-[16px] border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-lg)] overflow-hidden"
                  >
                    <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
                      <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                        Notifications
                      </span>
                      {unreadNotificationsCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent-text)] hover:underline"
                        >
                          <Check className="h-3 w-3" /> Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-[320px] overflow-y-auto divide-y divide-[var(--border)]">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-[13px] text-[var(--text-secondary)]">
                          You are all caught up.
                        </div>
                      ) : (
                        notifications.slice(0, 6).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              markNotificationRead(item.id);
                              setNotifOpen(false);
                              if (item.linkTo) navigate(item.linkTo);
                            }}
                            className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-[var(--bg-subtle)]/60 transition-colors"
                          >
                            <span
                              className={[
                                'mt-1.5 h-2 w-2 rounded-full shrink-0',
                                item.read ? 'bg-transparent' : 'bg-[var(--accent)]',
                              ].join(' ')}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="text-[13px] font-medium text-[var(--text-primary)]">
                                {item.title}
                              </div>
                              <p className="mt-0.5 text-[12px] text-[var(--text-secondary)] line-clamp-2">
                                {item.body}
                              </p>
                              <div className="mt-1 text-[11px] text-[var(--text-tertiary)]">
                                {item.timestamp}
                              </div>
                            </div>
                          </button>
                        ))
                      )}
                    </div>
                    <div className="border-t border-[var(--border)] bg-[var(--bg-subtle)]/40 px-4 py-2 text-center">
                      <Link
                        to="/dashboard"
                        onClick={() => setNotifOpen(false)}
                        className="text-[12.5px] font-medium text-[var(--accent-text)] hover:underline"
                      >
                        View personal dashboard
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Student Profile Avatar + Workspace Switcher */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((p) => !p);
                  setNotifOpen(false);
                }}
                aria-label="Student profile menu"
                aria-expanded={profileOpen}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[12px] font-semibold text-[var(--accent-text)] border border-[var(--border)] hover:brightness-95 transition-all"
              >
                {initials}
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-2.5 w-[270px] rounded-[16px] border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-lg)] overflow-hidden"
                  >
                    <div className="border-b border-[var(--border)] px-4 py-3">
                      <div className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                        {student.name}
                      </div>
                      <div className="font-mono-tabular text-[11.5px] text-[var(--text-secondary)]">
                        {student.regNo} · {student.year}
                      </div>
                    </div>

                    <div className="p-1.5 space-y-0.5">
                      <Link
                        to="/dashboard"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        <LayoutDashboard className="h-4 w-4 text-[var(--text-secondary)]" />
                        Student Dashboard
                      </Link>
                      <Link
                        to="/registrations"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        <Ticket className="h-4 w-4 text-[var(--text-secondary)]" />
                        My Digital Passes
                      </Link>
                    </div>

                    <div className="border-t border-[var(--border)] p-1.5 space-y-0.5">
                      <div className="px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                        Switch Platform View
                      </div>
                      <Link
                        to="/club"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center justify-between rounded-[10px] px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        <span className="flex items-center gap-2.5">
                          <Users className="h-4 w-4 text-[var(--accent)]" />
                          Club Command Center
                        </span>
                        <span className="text-[11px] text-[var(--text-tertiary)]">Lead</span>
                      </Link>
                      <Link
                        to="/admin"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center justify-between rounded-[10px] px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        <span className="flex items-center gap-2.5">
                          <Building2 className="h-4 w-4 text-[var(--success)]" />
                          University Admin
                        </span>
                        <span className="text-[11px] text-[var(--text-tertiary)]">DSW</span>
                      </Link>
                    </div>

                    <div className="border-t border-[var(--border)] p-2.5 space-y-2 bg-[var(--bg-subtle)]/40">
                      <div className="flex items-center justify-between px-1">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          <Sparkles className="h-3 w-3" /> View State QA
                        </span>
                        <button
                          type="button"
                          onClick={resetDemoData}
                          className="text-[11px] text-[var(--accent-text)] hover:underline"
                        >
                          Reset data
                        </button>
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {(['normal', 'loading', 'empty', 'error'] as const).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setSimulationMode(mode)}
                            className={[
                              'rounded-[7px] py-1 text-[11px] font-medium capitalize transition-colors',
                              simulationMode === mode
                                ? 'bg-[var(--accent)] text-white'
                                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border)]',
                            ].join(' ')}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (hidden on event detail view where sticky register sits) */}
      {!location.pathname.startsWith('/events/') && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-lg px-2 py-1.5"
        >
          <div className="grid grid-cols-5 gap-1">
            {[
              { label: 'Discover', to: '/discover', icon: Compass },
              { label: 'Explore', to: '/explore', icon: Search },
              { label: 'Calendar', to: '/calendar', icon: Calendar },
              { label: 'Passes', to: '/registrations', icon: Ticket },
              { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
            ].map((item) => {
              const Icon = item.icon;
              const active = location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={[
                    'flex flex-col items-center justify-center rounded-[10px] py-1.5 text-[11px] font-medium transition-colors',
                    active ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]',
                  ].join(' ')}
                >
                  <Icon className="h-4.5 w-4.5 mb-0.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
};
