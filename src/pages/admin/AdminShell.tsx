import React from 'react';
import {
  BarChart3,
  Building,
  CalendarRange,
  CheckSquare,
  FileSpreadsheet,
  LayoutDashboard,
  Shield,
} from 'lucide-react';
import { WorkspaceLayout, type WorkspaceNavItem } from '../../components/layout/WorkspaceLayout';
import { usePlatform } from '../../context/PlatformContext';

export const AdminShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { events, conflicts } = usePlatform();
  const pendingCount = events.filter((e) => e.status === 'pending').length;

  const navItems: WorkspaceNavItem[] = [
    { label: 'Overview', to: '/admin', icon: LayoutDashboard },
    { label: 'Approval Queue', to: '/admin/approvals', icon: CheckSquare, badge: pendingCount || undefined },
    {
      label: 'Campus Calendar',
      to: '/admin/calendar',
      icon: CalendarRange,
      badge: conflicts.length || undefined,
    },
    { label: 'Venue Availability', to: '/admin/venues', icon: Building },
    { label: 'Club Directory', to: '/admin/clubs', icon: Shield },
    { label: 'Registration Analytics', to: '/admin/analytics', icon: BarChart3 },
    { label: 'Attendance Reports', to: '/admin/reports', icon: FileSpreadsheet },
  ];

  return (
    <WorkspaceLayout
      workspace="admin"
      workspaceTitle="University Administration"
      workspaceSubtitle="Office of Student Welfare · VIT Bhopal"
      navItems={navItems}
    >
      {children}
    </WorkspaceLayout>
  );
};
