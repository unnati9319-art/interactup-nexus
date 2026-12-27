export type NavSection =
  | 'home'
  | 'speak'
  | 'circles'
  | 'arena'
  | 'leadership';

export type AudienceRole = 'student' | 'founder' | 'college';

export interface Initiative {
  id: string;
  name: string;
  category: 'speaking' | 'circles' | 'builders' | 'impact';
  cost: string;
  isFree: boolean;
  cadence: string;
  shortTag: string;
  desc: string;
  outcomes: string[];
  applyUrl: string;
  applyLabel: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  tenure: string;
  trait: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  category: 'talks' | 'battles' | 'workshops';
  tag: string;
  title: string;
  desc: string;
  image: string;
}

export interface Announcement {
  id: string;
  badge: string;
  date: string;
  title: string;
  desc: string;
  ctaLabel: string;
  ctaUrl: string;
  highlight?: boolean;
}

export interface SpeakPrompt {
  id: string;
  mode: 'JAM' | 'Mock Press' | 'Turncoat Debate' | 'Startup Pitch';
  prompt: string;
  hint: string;
  keywords: string[];
  sampleSpeech: string;
}

export interface ArenaPlayer {
  rank: number;
  name: string;
  campus: string;
  blocks: number;
  centralEvents: number;
  opponentsDefeated: number;
  streakDays: number;
  certId: string;
  recentEvent: string;
}

export const OFFICIAL_LINKS = {
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappConnect: 'https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t',
  whatsappDirect: 'https://wa.me/918383848516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  fluencyForm: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  connectForm: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  mindNutrientsForm: 'https://forms.gle/HPDf9FKAobU9k91t7',
  blueprintForm: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  theatreForm: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
  existingSite: 'https://interactup.in/',
};

export const IMPACT_METRICS = [
  { value: '6,000+', label: 'Active Speakers & Builders', detail: 'Across India & global chapters' },
  { value: '45+', label: 'Campus Chapters', detail: 'Engineering, Law, Medical, Management & Arts' },
  { value: '120+', label: 'National Showcases', detail: 'JAM, Turncoat, Mock Press & Case Leagues' },
  { value: '100%', label: 'Free Core Access', detail: 'Zero paywall on weekly speaking & circles' },
];

export const ROLE_PATHWAYS: Record<
  AudienceRole,
  {
    eyebrow: string;
    headline: string;
    summary: string;
    steps: { title: string; detail: string; action: string; target: NavSection }[];
    primaryCta: { label: string; target: NavSection };
    secondaryCta: { label: string; href: string };
  }
> = {
  student: {
    eyebrow: 'For College Students (All Streams)',
    headline: 'Go from stage anxiety to commanding any interview, GD, or stage.',
    summary:
      'Whether you study Engineering, Medicine, Law, Management, or Arts—practice impromptu speaking in safe 4-person batches, join peer circles, and earn verified certificates.',
    steps: [
      {
        title: '1. Test your baseline in 30 seconds',
        detail: 'Use the Live Speak Studio right now to measure pace, pauses, and filler words.',
        action: 'Open Speak Studio',
        target: 'speak',
      },
      {
        title: '2. Match to a weekly speaking or peer circle',
        detail: 'Join Mrs. Shweta Shukla’s 4-person Fluency Chapters or bi-weekly Connect Circles.',
        action: 'Take 3-Step Matchmaker',
        target: 'circles',
      },
      {
        title: '3. Compete on weekends & verify credentials',
        detail: 'Win JAM & Turncoat debates to mint blocks in Streak Arena and unlock certificates.',
        action: 'Explore Streak Arena',
        target: 'arena',
      },
    ],
    primaryCta: { label: 'Try 30s Speak Studio', target: 'speak' },
    secondaryCta: { label: 'Join Student WhatsApp Hub', href: OFFICIAL_LINKS.whatsappCommunity },
  },
  founder: {
    eyebrow: 'For Student Builders, Founders & Professionals',
    headline: 'Find co-founders, teach modern AI/strategy, and ship real MVPs.',
    summary:
      'No transactional business-card swapping. Weekly Startup Launchpad check-ins, 10-minute peer teach-backs in Mind Nutrients, and cross-industry leadership networks.',
    steps: [
      {
        title: '1. Rehearse a crisp 30s pitch',
        detail: 'Sharpen your investor hook under pressure in Startup Pitch mode.',
        action: 'Launch Pitch Mode',
        target: 'speak',
      },
      {
        title: '2. Join Startup Launchpad or Mind Nutrients',
        detail: 'Weekly MVP accountability, co-founder discovery, and 6-person rapid teach-backs.',
        action: 'Browse Builder Circles',
        target: 'circles',
      },
      {
        title: '3. Lead operations or Mentor Chapters',
        detail: 'Co-create national initiatives via Blueprint Syndicate and the Executive Guild.',
        action: 'View Leadership & Guild',
        target: 'leadership',
      },
    ],
    primaryCta: { label: 'Explore Builder Circles', target: 'circles' },
    secondaryCta: { label: 'Pitch in Start-Up Group', href: OFFICIAL_LINKS.whatsappDirect },
  },
  college: {
    eyebrow: 'For Deans, Placement Cells & Campus Leads',
    headline: 'Bring New Delhi Immersion & an official InteractUp Chapter to your campus.',
    summary:
      'Partner with InteractUp for customizable 2–7 day University Immersion bootcamps (market sprints, AdMack, mock press, 360° faculty insights) or launch a student-led chapter.',
    steps: [
      {
        title: '1. Review University Immersion architecture',
        detail: '2–7 day New Delhi experiential pedagogy starting ₹3,000/student/day for 20+ cohorts.',
        action: 'Calculate Cohort Immersion',
        target: 'leadership',
      },
      {
        title: '2. Verify student credentials instantly',
        detail: 'HR, placement cells & faculty can validate any IU-CERT ID in one click.',
        action: 'Verify Certificate ID',
        target: 'arena',
      },
      {
        title: '3. Launch a zero-cost Campus Chapter',
        detail: 'Equip your students with weekly debates, live industry audits & placement readiness.',
        action: 'Request Chapter Kit',
        target: 'leadership',
      },
    ],
    primaryCta: { label: 'Plan Campus Partnership', target: 'leadership' },
    secondaryCta: { label: 'Connect on WhatsApp', href: OFFICIAL_LINKS.whatsappDirect },
  },
};

export const INITIATIVES: Initiative[] = [
  {
    id: 'fluency-sessions',
    name: 'Fluency Chapters',
    category: 'speaking',
    cost: 'Free Coaching',
    isFree: true,
    cadence: 'Mon / Wed / Fri batches',
    shortTag: 'Capped at 4 speakers',
    desc: 'Small-group impromptu speaking & operations coaching led by Mrs. Shweta Shukla—strictly capped at 4 learners so everyone gets real diagnostic feedback.',
    outcomes: ['30s & 2-min impromptu drills', 'Body language & tone coaching', 'Verified completion badge'],
    applyUrl: OFFICIAL_LINKS.fluencyForm,
    applyLabel: 'Book Slot Allocation',
  },
  {
    id: 'weekend-sessions',
    name: 'Weekend Debate Showcases',
    category: 'speaking',
    cost: '100% Free',
    isFree: true,
    cadence: 'Every Sat & Sun',
    shortTag: 'JAM · Turncoat · Mock Press',
    desc: 'High-energy weekend battles where students practice Just A Minute (JAM), Mock Press cross-examinations, and Turncoat debates in a supportive arena.',
    outcomes: ['Adjudicated peer feedback', 'Mint Streak Arena blocks', 'Unlock Inner Circle access'],
    applyUrl: OFFICIAL_LINKS.whatsappCommunity,
    applyLabel: 'Join Weekend Arena',
  },
  {
    id: 'theatre-group',
    name: 'Theatre & Vocal Arts',
    category: 'speaking',
    cost: '100% Free',
    isFree: true,
    cadence: 'Weekend workshops',
    shortTag: 'Expression & Storytelling',
    desc: 'Virtual script-reading, vocal projection, and improvisation rounds designed for beginners, writers, and speakers building natural stage presence.',
    outcomes: ['Vocal modulation practice', 'Creative script labs', 'Zero-judgment stage comfort'],
    applyUrl: OFFICIAL_LINKS.theatreForm,
    applyLabel: 'Join Theatre Collective',
  },
  {
    id: 'connect-circle',
    name: 'Connect Circles',
    category: 'circles',
    cost: '100% Free',
    isFree: true,
    cadence: 'Bi-weekly + City Mixers',
    shortTag: '10–12 peer circles',
    desc: 'Safe, non-transactional peer cohorts addressing campus isolation and placement stress—where strangers become real friends across streams.',
    outcomes: ['Curated 10–12 peer cohorts', 'Offline city mixers (BLR / DEL)', 'Mental wellness & peer support'],
    applyUrl: OFFICIAL_LINKS.connectForm,
    applyLabel: 'Find Your Circle',
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients',
    category: 'circles',
    cost: 'Invite Only (Free)',
    isFree: true,
    cadence: 'Weekly 1-hr sprints',
    shortTag: '6–7 peer teach-backs',
    desc: 'Every member studies one complex modern framework—AI workflows, financial valuation, policy, or strategy—and teaches it to 6 peers in 10 sharp minutes.',
    outcomes: ['Learn 6 hard topics per hour', 'Structured rapid explanation', 'Ego-free intellectual network'],
    applyUrl: OFFICIAL_LINKS.mindNutrientsForm,
    applyLabel: 'Apply for Invite',
  },
  {
    id: 'startup-group',
    name: 'Startup Launchpad',
    category: 'builders',
    cost: '100% Free',
    isFree: true,
    cadence: 'Weekly check-ins',
    shortTag: 'MVP + Co-Founder Match',
    desc: 'Turn theories into working MVPs. Present weekly execution roadblocks, test early prototypes with real users, and match with cross-disciplinary co-founders.',
    outcomes: ['Weekly founder check-ins', 'Cross-stream co-founder match', 'Weekend venture pitch arenas'],
    applyUrl: `${OFFICIAL_LINKS.whatsappDirect}?text=${encodeURIComponent("Hi! I'm interested in joining the InteractUp Start-Up Group.")}`,
    applyLabel: 'Connect with Launchpad',
  },
  {
    id: 'blueprint-syndicate',
    name: 'Blueprint Syndicate & Live Projects',
    category: 'builders',
    cost: 'Free Partner Track',
    isFree: true,
    cadence: 'Cohort-based execution',
    shortTag: 'Field Audits & Ops',
    desc: 'Bridge academics and corporate execution through pan-India field assignments (stock & mystery audits, market research) or co-design InteractUp initiatives.',
    outcomes: ['Real corporate field briefs', 'Operations & PM ownership', 'Portfolio proof-of-work'],
    applyUrl: OFFICIAL_LINKS.blueprintForm,
    applyLabel: 'Apply to Syndicate',
  },
  {
    id: 'linkedin-branding',
    name: 'LinkedIn Launchpad & Career Circle',
    category: 'builders',
    cost: 'Mastermind (₹2,500)',
    isFree: false,
    cadence: 'Lifetime Cohort',
    shortTag: 'Profile & CV Growth',
    desc: 'Structured LinkedIn profile audits, organic content prompts, CV critiques, and collaborative amplification alongside senior corporate professionals.',
    outcomes: ['1:1 profile & header review', 'Weekly narrative prompts', 'Peer amplification cohort'],
    applyUrl: 'https://lnkd.in/dD9iUi76',
    applyLabel: 'View Program Details',
  },
  {
    id: 'interactup-social',
    name: 'InteractUp Social & International',
    category: 'impact',
    cost: '100% Free',
    isFree: true,
    cadence: 'Monthly drives & summits',
    shortTag: 'Schools + Global Dialogues',
    desc: 'Grassroots Tier-2/3 student expression fellowships and monthly InteractUp International youth summits uniting student delegates across borders.',
    outcomes: ['Tier-2/3 student fellowships', 'Cross-border youth summits', 'Verified civic impact badges'],
    applyUrl: OFFICIAL_LINKS.whatsappCommunity,
    applyLabel: 'Join Impact Track',
  },
];

export const SPEAK_PROMPTS: SpeakPrompt[] = [
  {
    id: 'p-jam-1',
    mode: 'JAM',
    prompt: 'Should university grades matter less than proof-of-work portfolios for campus placements?',
    hint: 'Open with a clear stance, give 1 concrete example, and wrap with a decisive closing line.',
    keywords: ['portfolio', 'grades', 'skills', 'projects', 'employers', 'proof', 'campus', 'learning', 'practical'],
    sampleSpeech:
      'Honestly, campus placements should treat grades as a floor, not the ceiling. A textbook exam measures memory under one format, whereas a live project or public speaking showcase proves how a student solves ambiguous problems under pressure. When recruiters see shipped work alongside basic academic rigor, both students from Tier-2 campuses and top universities compete fairly on capability rather than rote scores.',
  },
  {
    id: 'p-press-1',
    mode: 'Mock Press',
    prompt: 'You run a 6,000-member free student community with zero ads—how do you keep members genuinely active without burnout?',
    hint: 'Sound calm under cross-examination: anchor on structure (small 4-person batches) and real incentives.',
    keywords: ['community', 'members', 'batches', 'accountability', 'peers', 'circle', 'free', 'active', 'value'],
    sampleSpeech:
      'Great question. Most large communities fail because everyone sits passively in a massive broadcast group. We solve that by breaking 6,000 members into small 4-person fluency batches and weekly 6-person teach-back circles. When people actually speak within their first 48 hours and build real friendships, retention happens naturally without spam or paid ads.',
  },
  {
    id: 'p-turncoat-1',
    mode: 'Turncoat Debate',
    prompt: 'AI tools are making young graduates either 10x sharper or dangerously dependent—argue BOTH sides in 30 seconds.',
    hint: 'Spend 15s defending why AI multiplies builders, then pivot sharply ("However...") to the dependency trap.',
    keywords: ['ai', 'however', 'critical', 'thinking', 'depend', 'fast', 'skills', 'human', 'voice', 'communication'],
    sampleSpeech:
      'AI is the greatest equalizer a college student has ever had—one curious learner can prototype products and research complex markets in hours. However, the moment we let AI think and speak for us, our original voice atrophies. That is why live impromptu speaking and peer debate matter more now than ever: AI can draft slides, but only you can command a room.',
  },
  {
    id: 'p-pitch-1',
    mode: 'Startup Pitch',
    prompt: 'Pitch a campus-first product that eliminates placement anxiety for first-year students in under 30 seconds.',
    hint: 'Follow Problem → Solution → Traction/Hook. Avoid filler words like "basically" or "actually".',
    keywords: ['problem', 'students', 'anxiety', 'practice', 'weekly', 'feedback', 'confidence', 'campus', 'launch'],
    sampleSpeech:
      'Every year, millions of capable college students freeze in their first group discussion simply because they never got safe stage practice. Our platform pairs every freshman with a 4-person micro-speaking circle and a 30-second diagnostic booth starting week one. Within three weeks, nervous first-years speak with structured clarity and walk into internships ready.',
  },
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    badge: 'Open Slots',
    date: 'Live Cohort',
    title: "Mrs. Shweta Shukla's Fluency Chapters: Mon/Wed Slots Open",
    desc: '2 remaining slot allocations for intensive impromptu speaking and operations coaching. Strictly capped at 4 learners per batch for 1:1 diagnostics.',
    ctaLabel: 'Book Slot Allocation',
    ctaUrl: OFFICIAL_LINKS.fluencyForm,
    highlight: true,
  },
  {
    id: 'ann-2',
    badge: 'City Meetup',
    date: 'Offline Chapter',
    title: 'Connect Circle: Bangalore Student & Builder Mixer',
    desc: 'Zero-ego offline meetup bringing students and working professionals across Engineering, Law, Design & Finance together for CV feedback and real connections.',
    ctaLabel: 'Request Invite',
    ctaUrl: OFFICIAL_LINKS.connectForm,
  },
  {
    id: 'ann-3',
    badge: 'National Event',
    date: 'Live on Unstop',
    title: 'InteractUp Nexus National Hackathon — Website Reimagination',
    desc: 'Builders across India reimagining InteractUp’s digital identity—₹50,000 prize pool, ₹50,000 real-deployment bonus, and PPIs with the leadership team.',
    ctaLabel: 'View Hackathon Hub',
    ctaUrl: 'https://unstop.com',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bain_talk',
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Case Mastery with VP, Bain & Company',
    desc: 'Consulting frameworks, structured problem solving, and boardroom communication essentials.',
    image: './assets/gallery/bain_talk.png',
  },
  {
    id: 'paytm_talk',
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Scaling Products with VP, Paytm',
    desc: 'Product operations, customer obsession, and starting early as Gen-Z builders.',
    image: './assets/gallery/paytm_talk.png',
  },
  {
    id: 'volvo_talk',
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Hiring Psychology: HR Lead, Volvo India',
    desc: 'Inside campus recruitment, resume diagnostics, and authentic interview storytelling.',
    image: './assets/gallery/volvo_talk.png',
  },
  {
    id: 'orators_arena',
    category: 'battles',
    tag: 'Debates & Battles',
    title: "The Orator's Arena Championship",
    desc: 'Dynamic impromptu clashes with structured peer-adjudicated scorecards.',
    image: './assets/gallery/orators_arena.png',
  },
  {
    id: 'turncoat',
    category: 'battles',
    tag: 'Debates & Battles',
    title: 'Turncoat Rapid-Switch Debate',
    desc: 'Argue for and against a motion on cue—training mental agility under stage pressure.',
    image: './assets/gallery/turncoat.png',
  },
  {
    id: 'speaking_battle',
    category: 'battles',
    tag: 'Debates & Battles',
    title: 'Weekend Fluency Battle',
    desc: 'Friendly weekend impromptu speaking rounds mentored by Mrs. Shweta Shukla.',
    image: './assets/gallery/speaking_battle.png',
  },
  {
    id: 'meetup_bangalore',
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'Bangalore City Chapter Mixer',
    desc: 'Offline peer networking uniting students and founders across disciplines.',
    image: './assets/gallery/meetup_bangalore.png',
  },
  {
    id: 'startup_scaleup',
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'StartUp to ScaleUp with Satya Mehta',
    desc: 'MVP execution checklists, zero-fluff validation, and early pitch clarity.',
    image: './assets/gallery/startup_scaleup.png',
  },
  {
    id: 'cv_review',
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'Live CV Review & Mock Interviews',
    desc: 'Direct peer and mentor resume clinics unlocking internship & placement offers.',
    image: './assets/gallery/cv_review.png',
  },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: 'comm-megha',
    name: 'Megha',
    role: 'President',
    tenure: '2026 – 2027',
    trait: 'Compassionate guide · Turning ideas into national student action',
    image: './assets/images/committee/megha.png',
  },
  {
    id: 'comm-nayna',
    name: 'Nayna',
    role: 'General Secretary',
    tenure: '2026 – 2027',
    trait: 'Levelheaded voice · Resolute operational leadership',
    image: './assets/images/committee/nayna.png',
  },
  {
    id: 'comm-farahan',
    name: 'Farahan',
    role: 'Core Member',
    tenure: '2026 – 2027',
    trait: 'Curious Initiator · Vocal Visionary',
    image: './assets/images/committee/farahan.png',
  },
  {
    id: 'comm-nishita',
    name: 'Nishita',
    role: 'Core Member',
    tenure: '2026 – 2027',
    trait: 'Driven Dreamer · Articulate Organizer',
    image: './assets/images/committee/nishita.png',
  },
  {
    id: 'comm-indhuja',
    name: 'Indhuja',
    role: 'Core Member',
    tenure: '2026 – 2027',
    trait: 'Dynamic Explorer · Tech Catalyst',
    image: './assets/images/committee/indhuja.png',
  },
  {
    id: 'comm-deven',
    name: 'Deven',
    role: 'Core Member',
    tenure: '2026 – 2027',
    trait: 'Resourceful Strategist · Inspiring Collaborator',
    image: './assets/images/committee/deven.png',
  },
  {
    id: 'comm-sai',
    name: 'Sai',
    role: 'Core Member',
    tenure: '2026 – 2027',
    trait: 'Meticulous Planner · Operational Anchor',
    image: './assets/images/committee/sai.png',
  },
  {
    id: 'comm-ananya',
    name: 'Ananya',
    role: 'Core Member',
    tenure: '2026 – 2027',
    trait: 'Eloquent Communicator · Community Builder',
    image: './assets/images/committee/ananya.png',
  },
  {
    id: 'comm-somyaditya',
    name: 'Somyaditya',
    role: 'Core Member',
    tenure: '2026 – 2027',
    trait: 'Proactive Networker · Growth Catalyst',
    image: './assets/images/committee/somyaditya.png',
  },
  {
    id: 'comm-vedika',
    name: 'Vedika',
    role: 'Core Member',
    tenure: '2026 – 2027',
    trait: 'Empathetic Mentor · Creative Thinker',
    image: './assets/images/committee/vedika.png',
  },
  {
    id: 'comm-nikhil',
    name: 'Nikhil',
    role: 'Core Member',
    tenure: '2026 – 2027',
    trait: 'Energetic · People-oriented · Cultivated mind',
    image: './assets/images/committee/nikhil.png',
  },
];

export const ARENA_PLAYERS: ArenaPlayer[] = [
  {
    rank: 1,
    name: 'Megha R.',
    campus: 'Delhi University · North Campus',
    blocks: 18,
    centralEvents: 7,
    opponentsDefeated: 11,
    streakDays: 42,
    certId: 'IU-CERT-2026-0001',
    recentEvent: 'National Inter-College Impromptu Debate Championship',
  },
  {
    rank: 2,
    name: 'Arjun S.',
    campus: 'NIT Surathkal · Bangalore Chapter',
    blocks: 15,
    centralEvents: 5,
    opponentsDefeated: 10,
    streakDays: 35,
    certId: 'IU-CERT-2026-0142',
    recentEvent: 'Turncoat Rapid-Switch Finals',
  },
  {
    rank: 3,
    name: 'Rhea K.',
    campus: 'SRCC · Delhi Chapter',
    blocks: 12,
    centralEvents: 4,
    opponentsDefeated: 8,
    streakDays: 29,
    certId: 'IU-CERT-2026-0219',
    recentEvent: 'Bain & Co. Casing Conclave',
  },
  {
    rank: 4,
    name: 'Indhuja V.',
    campus: 'VIT Vellore Chapter',
    blocks: 10,
    centralEvents: 4,
    opponentsDefeated: 6,
    streakDays: 24,
    certId: 'IU-CERT-2026-0308',
    recentEvent: 'Mind Nutrients AI Workflow Teach-Back',
  },
  {
    rank: 5,
    name: 'Deven K.',
    campus: 'NMIMS Mumbai Chapter',
    blocks: 9,
    centralEvents: 3,
    opponentsDefeated: 6,
    streakDays: 21,
    certId: 'IU-CERT-2026-0411',
    recentEvent: 'Mock Press Cross-Examination Round',
  },
  {
    rank: 6,
    name: 'Tanvi M.',
    campus: 'Tier-2 Fellowship Cohort',
    blocks: 7,
    centralEvents: 3,
    opponentsDefeated: 4,
    streakDays: 18,
    certId: 'IU-CERT-2026-0520',
    recentEvent: 'Weekend Fluency Showcase',
  },
];

export const TESTIMONIALS = [
  {
    initials: 'AS',
    quote:
      'In my first semester at university, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence—and helped me crack a top-bracket placement.',
    name: 'Arjun S.',
    role: 'Postgraduate Fellow · Class of 2026',
  },
  {
    initials: 'RK',
    quote:
      'Most college clubs revolve around ego and hierarchy. InteractUp is the exact opposite—an authentic safe space where peers genuinely cheer for your growth.',
    name: 'Rhea K.',
    role: 'Undergraduate Leader · Delhi Chapter',
  },
  {
    initials: 'TM',
    quote:
      'The Connect Circles saved my mental health during placement season. Having a grounded circle of supportive peers across campuses makes you unstoppable.',
    name: 'Tanvi M.',
    role: 'Core Committee Member',
  },
];
