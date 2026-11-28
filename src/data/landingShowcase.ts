// Isolated preview dataset strictly for the VITB Events launch landing page.
// Production event data lives separately in src/data/seedCatalog.ts and src/services/apiClient.ts.

export interface ShowcaseEventPreview {
  id: string;
  category: string;
  title: string;
  date: string;
  club: string;
  venue: string;
  image: string;
  explorePath: string;
  accent: 'blue' | 'violet' | 'emerald' | 'amber';
  layoutSpan: 'tall' | 'wide' | 'medium' | 'compact';
}

export interface LandingCalendarPreviewItem {
  id: string;
  dayKey: 'fri' | 'sat' | 'wed' | 'carnival';
  time: string;
  title: string;
  club: string;
  venue: string;
  tag: 'Today' | 'Weekend' | 'Workshop' | 'Overlap';
  accentColor: string;
  overlapNote?: string;
}

export const HERO_FLOATING_FRAMES = [
  {
    id: 'hf-1',
    title: 'Health Hackathon 3.0 & CIPHERX',
    meta: 'Nov 30 Ideas · Dec 6 Live Club Finals',
    image: '/images/event-hackathon.jpg',
    tag: 'Technical',
  },
  {
    id: 'hf-2',
    title: "samVITya'26 · Three Nights Live",
    meta: 'Tejash Band · Ananya Sharma · LashCurry',
    image: '/images/event-cultural-night.jpg',
    tag: 'Tech Carnival',
  },
];

export const SHOWCASE_EVENTS: ShowcaseEventPreview[] = [
  {
    id: 'sc-hack',
    category: 'Hackathons',
    title: 'Health Hackathon 3.0 & Gemini for Bharat',
    date: 'Nov 30 Ideas · Dec 12 Challenge Day',
    club: 'HealthTech & AI Communities',
    venue: 'LC-204 & AB1 Auditorium',
    image: '/images/event-hackathon.jpg',
    explorePath: '/explore?cat=Technical',
    accent: 'blue',
    layoutSpan: 'tall',
  },
  {
    id: 'sc-music',
    category: 'Music Festivals',
    title: "samVITya'26 Nights: Tejash Sufi, Ananya Sharma & LashCurry",
    date: 'Dec 4 – Dec 6 · 6:30 PM Onwards',
    club: "samVITya'26 Carnival Stage",
    venue: 'Main Amphitheatre',
    image: '/images/event-cultural-night.jpg',
    explorePath: '/explore?cat=Cultural',
    accent: 'violet',
    layoutSpan: 'wide',
  },
  {
    id: 'sc-culture',
    category: 'Cultural Nights',
    title: 'Tech Frenzy Kickoff: Jamming, Rap Cypher & Dance',
    date: 'Today · Fri, Nov 27 · 5:30 PM',
    club: "samVITya'26 Kickoff Expo",
    venue: 'AB2 Parking Area',
    image: '/images/event-openmic.jpg',
    explorePath: '/events/tech-frenzy-samvitya-kickoff',
    accent: 'amber',
    layoutSpan: 'medium',
  },
  {
    id: 'sc-workshop',
    category: 'Workshops',
    title: 'Future of Aerospace Masterclass & Global Fairs',
    date: 'Nov 27 – Dec 2 · AB1 & Teams',
    club: 'Aerospace & Global Mobility',
    venue: 'Auditorium AB1 & Virtual',
    image: '/images/event-robotics.jpg',
    explorePath: '/explore?cat=Workshop',
    accent: 'blue',
    layoutSpan: 'medium',
  },
  {
    id: 'sc-sports',
    category: 'Carnival Arena',
    title: "samVITya'26 Day 03: Club Showcases & CIPHERX",
    date: 'Sun, Dec 6 · 3:45 PM – 5:45 PM',
    club: 'CIPHERX & Campus Collectives',
    venue: 'LC-204 & Carnival Blocks',
    image: '/images/event-esports-sports.jpg',
    explorePath: '/events/cipherx-samvitya-day-3-challenge',
    accent: 'emerald',
    layoutSpan: 'compact',
  },
  {
    id: 'sc-conf',
    category: 'Tech Conferences',
    title: 'Keynotes: Striver, Love Babbar & Gaurav Taneja',
    date: 'Dec 4 – Dec 6 · 9:30 AM Sessions',
    club: "samVITya'26 Keynote Stage",
    venue: 'Auditorium · AB1',
    image: '/images/event-ai-summit.jpg',
    explorePath: '/events/samvitya-26-day-2-striver-ananya-sharma',
    accent: 'violet',
    layoutSpan: 'compact',
  },
];

export const COLLAGE_MEMORIES = [
  {
    id: 'col-1',
    image: '/images/hero-campus.jpg',
    caption: 'Mini Education Fair & daytime plaza meetups at AB1',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'col-2',
    image: '/images/landing-collage-workshop.jpg',
    caption: 'CIPHERX sprints & Health Hackathon 3.0 build nights',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'col-3',
    image: '/images/event-cinema-photo.jpg',
    caption: 'Tech Frenzy outdoor showcases & courtyard evenings',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'col-4',
    image: '/images/event-robotics.jpg',
    caption: 'Cranfield Aerospace masterclass & hardware labs',
    aspect: 'aspect-[4/5]',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'DISCOVER',
    description:
      "Find events that match your interests, explore what's happening today and plan your weekends.",
    accent: '#536DFF',
  },
  {
    step: '02',
    title: 'REGISTER',
    description:
      'Save your spot, complete registration and receive your personal digital event pass.',
    accent: '#9068FF',
  },
  {
    step: '03',
    title: 'EXPERIENCE',
    description:
      'Show your QR pass at the entrance and become part of the experience.',
    accent: '#22AD76',
  },
];

export const LANDING_CALENDAR_DAYS = [
  { key: 'fri' as const, label: 'Today', dateNum: '27', dayName: 'Fri' },
  { key: 'sat' as const, label: 'Weekend', dateNum: '28', dayName: 'Sat' },
  { key: 'wed' as const, label: 'Masterclass', dateNum: '02', dayName: 'Dec' },
  { key: 'carnival' as const, label: "samVITya'26", dateNum: '04', dayName: 'Dec' },
];

export const LANDING_CALENDAR_EVENTS: LandingCalendarPreviewItem[] = [
  {
    id: 'lcal-1',
    dayKey: 'fri',
    time: '10:00 AM',
    title: 'Mini Education Fair (USA)',
    club: 'IRO Campus Desk',
    venue: 'Auditorium, AB1',
    tag: 'Today',
    accentColor: '#536DFF',
  },
  {
    id: 'lcal-2',
    dayKey: 'fri',
    time: '05:30 PM',
    title: "Tech Frenzy (Expo) — samVITya'26 Kickoff",
    club: 'Walk-in · Jamming & Rap Cypher',
    venue: 'AB2 Parking Area',
    tag: 'Today',
    accentColor: '#536DFF',
  },
  {
    id: 'lcal-3',
    dayKey: 'sat',
    time: '11:00 AM',
    title: 'IDP Virtual Fair · 40+ QS-Ranked Universities',
    club: 'Global Pathways',
    venue: 'Online · 11:00 AM – 3:00 PM',
    tag: 'Weekend',
    accentColor: '#9068FF',
  },
  {
    id: 'lcal-4',
    dayKey: 'wed',
    time: '05:00 PM',
    title: 'The Future of Aerospace Masterclass',
    club: 'Cranfield University · Dr. Saurabh Upadhyay',
    venue: 'Microsoft Teams',
    tag: 'Workshop',
    accentColor: '#22AD76',
  },
  {
    id: 'lcal-5',
    dayKey: 'carnival',
    time: '09:30 AM',
    title: "samVITya'26 Day 01 · Gaurav Taneja & Tejash Sufi Night",
    club: "samVITya'26 Council",
    venue: 'AB1 Aud & Main Amphitheatre',
    tag: 'Weekend',
    accentColor: '#9068FF',
  },
  {
    id: 'lcal-6',
    dayKey: 'carnival',
    time: '03:45 PM',
    title: 'Parallel Robotics Demo Slot Proposal',
    club: 'Aerospace & Mobility Forum',
    venue: 'Main Amphitheatre',
    tag: 'Overlap',
    accentColor: '#EB9E34',
    overlapNote: "Schedule overlap with samVITya'26 Sufi Night stage prep (3:45 PM – 5:45 PM)",
  },
];
