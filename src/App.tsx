import React from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { DigitalPassModal } from './components/events/DigitalPassModal';
import { RegisterModal } from './components/events/RegisterModal';
import { StudentNavbar } from './components/layout/StudentNavbar';
import { CommandPalette } from './components/ui/CommandPalette';
import { ToastContainer } from './components/ui/ToastContainer';
import { PlatformProvider } from './context/PlatformContext';
import { ThemeProvider } from './context/ThemeContext';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';
import { AdminApprovalsPage } from './pages/admin/AdminApprovalsPage';
import { AdminCalendarPage } from './pages/admin/AdminCalendarPage';
import { AdminClubsPage } from './pages/admin/AdminClubsPage';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminShell } from './pages/admin/AdminShell';
import { AdminVenuesPage } from './pages/admin/AdminVenuesPage';
import { ClubAnalyticsPage } from './pages/club/ClubAnalyticsPage';
import { ClubAnnouncementsPage } from './pages/club/ClubAnnouncementsPage';
import { ClubAttendancePage } from './pages/club/ClubAttendancePage';
import { ClubCreateEventPage } from './pages/club/ClubCreateEventPage';
import { ClubEventsPage } from './pages/club/ClubEventsPage';
import { ClubOverviewPage } from './pages/club/ClubOverviewPage';
import { ClubPaymentsPage } from './pages/club/ClubPaymentsPage';
import { ClubRegistrationsPage } from './pages/club/ClubRegistrationsPage';
import { ClubSettingsPage } from './pages/club/ClubSettingsPage';
import { ClubShell } from './pages/club/ClubShell';
import { ClubVolunteersPage } from './pages/club/ClubVolunteersPage';
import { CalendarPage } from './pages/student/CalendarPage';
import { DiscoverPage } from './pages/student/DiscoverPage';
import { EventDetailsPage } from './pages/student/EventDetailsPage';
import { ExplorePage } from './pages/student/ExplorePage';
import { MyRegistrationsPage } from './pages/student/MyRegistrationsPage';
import { StudentDashboardPage } from './pages/student/StudentDashboardPage';
import { InfoPage } from './pages/landing/InfoPage';
import { LandingPage } from './pages/landing/LandingPage';

const StudentShellLayout: React.FC = () => {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <StudentNavbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <PlatformProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <Routes>
              {/* Cinematic Launch Landing Experience */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/about" element={<InfoPage kind="about" />} />
              <Route path="/contact" element={<InfoPage kind="contact" />} />
              <Route path="/privacy" element={<InfoPage kind="privacy" />} />
              <Route path="/terms" element={<InfoPage kind="terms" />} />

              {/* Student Experience */}
              <Route element={<StudentShellLayout />}>
                <Route path="/discover" element={<DiscoverPage />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/registrations" element={<MyRegistrationsPage />} />
                <Route path="/dashboard" element={<StudentDashboardPage />} />
                <Route path="/events/:slug" element={<EventDetailsPage />} />
              </Route>

              {/* Club Command Center */}
              <Route
                path="/club/*"
                element={
                  <ClubShell>
                    <Routes>
                      <Route index element={<ClubOverviewPage />} />
                      <Route path="events" element={<ClubEventsPage />} />
                      <Route path="create" element={<ClubCreateEventPage />} />
                      <Route path="registrations" element={<ClubRegistrationsPage />} />
                      <Route path="attendance" element={<ClubAttendancePage />} />
                      <Route path="payments" element={<ClubPaymentsPage />} />
                      <Route path="volunteers" element={<ClubVolunteersPage />} />
                      <Route path="announcements" element={<ClubAnnouncementsPage />} />
                      <Route path="analytics" element={<ClubAnalyticsPage />} />
                      <Route path="settings" element={<ClubSettingsPage />} />
                      <Route path="*" element={<Navigate to="/club" replace />} />
                    </Routes>
                  </ClubShell>
                }
              />

              {/* University Administration */}
              <Route
                path="/admin/*"
                element={
                  <AdminShell>
                    <Routes>
                      <Route index element={<AdminOverviewPage />} />
                      <Route path="approvals" element={<AdminApprovalsPage />} />
                      <Route path="calendar" element={<AdminCalendarPage />} />
                      <Route path="venues" element={<AdminVenuesPage />} />
                      <Route path="clubs" element={<AdminClubsPage />} />
                      <Route path="analytics" element={<AdminAnalyticsPage />} />
                      <Route path="reports" element={<AdminReportsPage />} />
                      <Route path="*" element={<Navigate to="/admin" replace />} />
                    </Routes>
                  </AdminShell>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <RegisterModal />
            <DigitalPassModal />
            <CommandPalette />
            <ToastContainer />
          </BrowserRouter>
        </MotionConfig>
      </PlatformProvider>
    </ThemeProvider>
  );
};

export default App;
