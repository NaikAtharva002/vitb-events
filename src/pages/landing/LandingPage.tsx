import React, { useState } from 'react';
import { CampusCalendarSection } from '../../components/landing/CampusCalendarSection';
import { ClubStageSection } from '../../components/landing/ClubStageSection';
import { EventShowcaseSection } from '../../components/landing/EventShowcaseSection';
import { FinalCtaSection, LandingFooter } from '../../components/landing/FinalCtaAndFooter';
import { HeroSection } from '../../components/landing/HeroSection';
import { HowItWorksSection } from '../../components/landing/HowItWorksSection';
import { LandingNavbar } from '../../components/landing/LandingNavbar';
import { PortalAccessModal } from '../../components/landing/PortalAccessModal';
import { TypographicStatementSection } from '../../components/landing/TypographicStatementSection';

export const LandingPage: React.FC = () => {
  const [portalModal, setPortalModal] = useState<{
    open: boolean;
    intent: 'login' | 'start';
  }>({ open: false, intent: 'start' });

  return (
    <div className="landing-canvas min-h-screen w-full overflow-x-clip selection:bg-[#536DFF]/40 selection:text-white">
      <LandingNavbar
        onOpenPortalModal={(intent) => setPortalModal({ open: true, intent })}
      />

      <main>
        <HeroSection />
        <EventShowcaseSection />
        <TypographicStatementSection />
        <HowItWorksSection />
        <ClubStageSection />
        <CampusCalendarSection />
        <FinalCtaSection />
      </main>

      <LandingFooter />

      <PortalAccessModal
        open={portalModal.open}
        intent={portalModal.intent}
        onClose={() => setPortalModal((p) => ({ ...p, open: false }))}
      />
    </div>
  );
};
