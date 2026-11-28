import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Building2,
  Compass,
  Menu,
  Moon,
  Search,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { usePlatform } from '../../context/PlatformContext';
import { useTheme } from '../../context/ThemeContext';

export interface WorkspaceNavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

interface WorkspaceLayoutProps {
  workspace: 'club' | 'admin';
  workspaceTitle: string;
  workspaceSubtitle: string;
  navItems: WorkspaceNavItem[];
  children: React.ReactNode;
}

export const WorkspaceLayout: React.FC<WorkspaceLayoutProps> = ({
  workspace,
  workspaceTitle,
  workspaceSubtitle,
  navItems,
  children,
}) => {
  const { setCommandOpen } = usePlatform();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const renderSidebarBody = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-6">
        {/* Brand & Workspace Context */}
        <div className="px-2">
          <Link
            to="/discover"
            onClick={onNavigate}
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Student Discover
          </Link>
          <div className="mt-3 flex items-center gap-2.5">
            <div
              className={[
                'flex h-9 w-9 items-center justify-center rounded-[11px] text-white shrink-0 shadow-xs',
                workspace === 'club' ? 'bg-[var(--accent)]' : 'bg-[#17191F] dark:bg-[#2B3040]',
              ].join(' ')}
            >
              {workspace === 'club' ? (
                <Users className="h-4.5 w-4.5" />
              ) : (
                <Building2 className="h-4.5 w-4.5" />
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[14.5px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] truncate">
                {workspaceTitle}
              </div>
              <div className="text-[12px] text-[var(--text-secondary)] truncate">
                {workspaceSubtitle}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav aria-label={`${workspaceTitle} navigation`} className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.to === `/${workspace}`
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={[
                  'relative flex items-center justify-between gap-2.5 rounded-[11px] px-3 py-2 text-[13.5px] font-medium transition-colors',
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]/60',
                ].join(' ')}
              >
                {active && (
                  <motion.span
                    layoutId={`workspace-pill-${workspace}`}
                    transition={{ type: 'spring', stiffness: 460, damping: 35 }}
                    className="absolute inset-0 rounded-[11px] bg-[var(--bg-surface)] border border-[var(--border)] shadow-[var(--shadow-xs)] -z-10"
                  />
                )}
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-[var(--accent)]' : 'text-[var(--text-tertiary)]'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge !== 0 && (
                  <span className="font-mono-tabular rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-text)]">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Experience Switcher */}
      <div className="border-t border-[var(--border)] pt-4 space-y-1.5">
        <div className="px-2 text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
          Experiences
        </div>
        <Link
          to="/discover"
          onClick={onNavigate}
          className="flex items-center gap-2 rounded-[10px] px-3 py-1.5 text-[12.5px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors"
        >
          <Compass className="h-3.5 w-3.5" />
          Student Discover
        </Link>
        {workspace === 'club' ? (
          <Link
            to="/admin"
            onClick={onNavigate}
            className="flex items-center gap-2 rounded-[10px] px-3 py-1.5 text-[12.5px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Building2 className="h-3.5 w-3.5" />
            University Admin
          </Link>
        ) : (
          <Link
            to="/club"
            onClick={onNavigate}
            className="flex items-center gap-2 rounded-[10px] px-3 py-1.5 text-[12.5px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Users className="h-3.5 w-3.5" />
            Club Command Center
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex lg:w-[258px] lg:shrink-0 lg:flex-col border-r border-[var(--border)] bg-[var(--bg-primary)] px-4 py-5 sticky top-0 h-screen overflow-y-auto">
        {renderSidebarBody()}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 420, damping: 38 }}
              className="relative z-10 w-[272px] max-w-[85vw] bg-[var(--bg-primary)] border-r border-[var(--border)] p-4 overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close sidebar"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
              >
                <X className="h-4 w-4" />
              </button>
              {renderSidebarBody(() => setMobileDrawerOpen(false))}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open menu"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
            <div className="text-[13.5px] font-medium text-[var(--text-secondary)]">
              <span className="text-[var(--text-primary)] font-semibold">{workspaceTitle}</span>
              <span className="hidden sm:inline"> · VIT Bhopal University</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="inline-flex items-center gap-2 h-8 rounded-[10px] border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-[12.5px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Quick jump</span>
              <kbd className="font-mono-tabular text-[10.5px] text-[var(--text-tertiary)]">⌘K</kbd>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1280px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
