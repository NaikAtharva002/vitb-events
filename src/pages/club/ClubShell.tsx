import React from 'react';
import {
  BarChart3,
  BellRing,
  CalendarPlus,
  CreditCard,
  LayoutDashboard,
  QrCode,
  Settings,
  Ticket,
  Users,
  UsersRound,
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { WorkspaceLayout, type WorkspaceNavItem } from '../../components/layout/WorkspaceLayout';

export const ClubShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeClub, registrations, events } = usePlatform();
  const pendingPayments = registrations.filter((r) => r.paymentStatus === 'pending').length;
  const clubEventsCount = events.filter((e) => e.clubId === activeClub.id).length;

  const navItems: WorkspaceNavItem[] = [
    { label: 'Overview', to: '/club', icon: LayoutDashboard },
    { label: 'Events', to: '/club/events', icon: Ticket, badge: clubEventsCount },
    { label: 'Create Event', to: '/club/create', icon: CalendarPlus },
    { label: 'Registrations', to: '/club/registrations', icon: Users },
    { label: 'Attendance', to: '/club/attendance', icon: QrCode },
    { label: 'Payments', to: '/club/payments', icon: CreditCard, badge: pendingPayments || undefined },
    { label: 'Volunteers', to: '/club/volunteers', icon: UsersRound },
    { label: 'Announcements', to: '/club/announcements', icon: BellRing },
    { label: 'Analytics', to: '/club/analytics', icon: BarChart3 },
    { label: 'Settings', to: '/club/settings', icon: Settings },
  ];

  return (
    <WorkspaceLayout
      workspace="club"
      workspaceTitle="Club Command Center"
      workspaceSubtitle={activeClub.name}
      navItems={navItems}
    >
      {children}
    </WorkspaceLayout>
  );
};
