import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LandingFooter } from '../../components/landing/FinalCtaAndFooter';
import { LandingNavbar } from '../../components/landing/LandingNavbar';
import { PortalAccessModal } from '../../components/landing/PortalAccessModal';
import { usePlatform } from '../../context/PlatformContext';

type InfoKind = 'about' | 'contact' | 'privacy' | 'terms';

const COPY: Record<
  InfoKind,
  { eyebrow: string; title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  about: {
    eyebrow: 'About VITB Events',
    title: 'One destination for campus life.',
    subtitle:
      'VITB Events brings student discovery, digital entry passes, and club event operations into one cohesive interface tailored for VIT Bhopal.',
    sections: [
      {
        heading: 'Built for discovery',
        body: 'Students should never have to dig through scattered chat groups to find tonight’s keynote, this weekend’s hackathon, or an open-air music showcase. VITB Events surfaces every event clearly.',
      },
      {
        heading: 'Designed for organizers',
        body: 'From event publishing and registration tiers to live QR gate check-ins, club teams get focused tools without bloated spreadsheets.',
      },
      {
        heading: 'Independent platform showcase',
        body: 'VITB Events is an original platform design crafted for campus communities and student organizers without claiming official university endorsement.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Reach the VITB Events team.',
    subtitle:
      'Questions about onboarding a student club, testing an event flow, or sharing feedback? Send us a note.',
    sections: [],
  },
  privacy: {
    eyebrow: 'Privacy Policy',
    title: 'Simple, respectful data handling.',
    subtitle: 'Your registration details and digital passes belong strictly to your event participation.',
    sections: [
      {
        heading: 'Minimal registration data',
        body: 'Pass issuance uses only essential attendee fields (name, registration ID, branch, and selected tier) required to verify venue entry.',
      },
      {
        heading: 'Local preview storage',
        body: 'When running in standalone preview mode, actions like bookmarks, created events, and passes persist strictly inside your local browser storage.',
      },
    ],
  },
  terms: {
    eyebrow: 'Terms of Use',
    title: 'Clear expectations for attendees & clubs.',
    subtitle: 'Guidelines that keep campus discovery reliable and accessible for everyone.',
    sections: [
      {
        heading: 'Accurate event listings',
        body: 'Organizing clubs are responsible for publishing accurate timings, venues, seat limits, and entry rules.',
      },
      {
        heading: 'Digital Pass verification',
        body: 'Digital QR passes are non-transferable and must match the attendee’s student credentials at the venue gate.',
      },
    ],
  },
};

export const InfoPage: React.FC<{ kind: InfoKind }> = ({ kind }) => {
  const { pushToast } = usePlatform();
  const [portalModal, setPortalModal] = useState<{ open: boolean; intent: 'login' | 'start' }>({
    open: false,
    intent: 'start',
  });
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const data = COPY[kind];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      pushToast({ title: 'Please fill in all fields', tone: 'warning' });
      return;
    }
    setSent(true);
    pushToast({ title: 'Message received', description: 'Thanks for reaching out.', tone: 'success' });
  };

  return (
    <div className="landing-canvas min-h-screen flex flex-col justify-between bg-[#080A12] text-white">
      <LandingNavbar onOpenPortalModal={(intent) => setPortalModal({ open: true, intent })} />

      <main className="mx-auto w-full max-w-[820px] px-4 sm:px-6 pt-32 pb-24 space-y-10">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="space-y-4">
          <span className="font-mono-tabular text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8AA0FF]">
            {data.eyebrow}
          </span>
          <h1 className="font-display text-[36px] sm:text-[50px] font-extrabold tracking-[-0.035em] leading-[1.05]">
            {data.title}
          </h1>
          <p className="text-[17px] leading-relaxed text-[#A2AAC2]">{data.subtitle}</p>
        </div>

        {kind === 'contact' ? (
          <div className="rounded-[22px] border border-white/12 bg-[#101426] p-6 sm:p-8">
            {sent ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#22AD76]" />
                <h2 className="font-display text-[20px] font-bold">Message sent</h2>
                <p className="text-[14px] text-white/65">
                  Thank you, {name}. We&apos;ll follow up at {email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[12.5px] font-medium text-white/75">Name</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#080A12] px-3.5 text-[14px] text-white focus:border-[#536DFF] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[12.5px] font-medium text-white/75">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@vitbhopal.ac.in"
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#080A12] px-3.5 text-[14px] text-white focus:border-[#536DFF] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[12.5px] font-medium text-white/75">Message</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your club or feedback..."
                    className="w-full rounded-xl border border-white/15 bg-[#080A12] p-3.5 text-[14px] text-white focus:border-[#536DFF] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-[#080A12] hover:bg-[#EDF0FF] transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {data.sections.map((sec) => (
              <div
                key={sec.heading}
                className="rounded-[20px] border border-white/10 bg-[#101426]/80 p-6 space-y-2"
              >
                <h2 className="font-display text-[19px] font-bold text-white">{sec.heading}</h2>
                <p className="text-[15px] leading-relaxed text-[#A2AAC2]">{sec.body}</p>
              </div>
            ))}
          </div>
        )}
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
