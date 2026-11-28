import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Compass, LayoutDashboard, Users, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PortalAccessModalProps {
  open: boolean;
  intent: 'login' | 'start';
  onClose: () => void;
}

export const PortalAccessModal: React.FC<PortalAccessModalProps> = ({ open, intent, onClose }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const jump = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Enter VITB Events"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="relative z-10 w-full max-w-[530px] overflow-hidden rounded-[22px] border border-white/15 bg-[#101426] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.75)] text-white"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#536DFF]/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#90A4FF]">
                  VITB Events Preview
                </div>
                <h2 className="mt-2 font-display text-[22px] font-bold tracking-[-0.025em]">
                  {intent === 'login' ? 'Choose your workspace' : 'Step onto campus'}
                </h2>
                <p className="mt-1 text-[13.5px] text-white/65">
                  Jump directly into student event discovery, personal QR passes, or club event tools.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.07] text-white/70 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              {[
                {
                  title: 'Student Discovery',
                  desc: 'Browse today’s campus events, featured nights, and workshops',
                  icon: Compass,
                  path: '/discover',
                  accent: 'text-[#536DFF] bg-[#536DFF]/15',
                },
                {
                  title: 'Student Dashboard & Digital Passes',
                  desc: 'View upcoming tickets, scannable QR passes, and personal schedule',
                  icon: LayoutDashboard,
                  path: '/dashboard',
                  accent: 'text-[#9068FF] bg-[#9068FF]/15',
                },
                {
                  title: 'Club Command Center',
                  desc: 'Create events, verify registrations, and scan passes at the gate',
                  icon: Users,
                  path: '/club',
                  accent: 'text-[#34D399] bg-[#34D399]/15',
                },
                {
                  title: 'Interactive Campus Calendar',
                  desc: 'Plan your week and spot weekend events across campus',
                  icon: Calendar,
                  path: '/calendar',
                  accent: 'text-white bg-white/10',
                },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.path}
                    type="button"
                    onClick={() => jump(opt.path)}
                    className="group flex w-full items-center justify-between gap-3 rounded-[16px] border border-white/10 bg-white/[0.03] p-3.5 text-left hover:border-white/25 hover:bg-white/[0.07] transition-all"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-[12px] shrink-0 ${opt.accent}`}>
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[14.5px] font-semibold text-white">{opt.title}</div>
                        <div className="text-[12.5px] leading-snug text-white/60">{opt.desc}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
