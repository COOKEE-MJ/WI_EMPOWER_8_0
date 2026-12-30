import { assetUrl } from '../assets/manifest';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  accent?: string;
}

export interface AboutPhoto {
  id: string;
  indexLabel: string;
  title: string;
  caption: string;
  tag: string;
  image: string;
  fallbackGradient: string;
}

export interface PillarItem {
  code: string;
  title: string;
  description: string;
  accent: string;
  glow: string;
}

export interface SubTrack {
  id: string;
  title: string;
  summary: string;
  pills: string[];
  problemPreview: string;
  accent: string;
}

export interface MasterTrack {
  id: 'software' | 'hardware';
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  countLabel: string;
  accent: string;
  accentRgb: string;
  subTracks: SubTrack[];
}

export interface ScheduleSprint {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  dateRange: string;
  status: 'completed' | 'active' | 'upcoming';
  progress?: number;
  locationBadge?: string;
  summary: string;
  deliverables: string[];
  accent: string;
  elevation: number; // vertical offset in px for stepped spine layout
}

export interface EventWorkshop {
  id: string;
  title: string;
  date: string;
  time: string;
  mode: string;
  status: 'LIVE SOON' | 'OPEN' | 'FILLING FAST' | 'UPCOMING';
  mentor: string;
  mentorRole: string;
  description: string;
  tags: string[];
  accent: string;
}

export interface DrumMoment {
  id: string;
  year: string;
  title: string;
  caption: string;
  image: string;
  fallbackGradient: string;
}

export interface FaqItem {
  id: string;
  code: string;
  question: string;
  answer: string;
  accent: string;
}

export const HACKATHON_TARGET_ISO = '2027-02-20T09:00:00+05:30';

export const NAV_ITEMS: NavItem[] = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'events', label: 'Events', href: '#events' },
  { id: 'schedule', label: 'Schedule', href: '#schedule' },
  { id: 'tracks', label: 'Tracks', href: '#tracks' },
  { id: 'prizes', label: 'Prizes', href: '#prizes' },
  { id: 'faqs', label: 'FAQ', href: '#faqs' },
];

export const HERO_STATS: StatItem[] = [
  { value: '₹3,50,000+', label: 'Prize Pool', accent: '#EC4899' },
  { value: '36 Hours', label: 'Non-Stop Build', accent: '#22D3EE' },
  { value: '50+ Mentors', label: 'Industry Experts', accent: '#A78BFA' },
  { value: '1,000+ Innovators', label: 'Nationwide Reach', accent: '#FB923C' },
];

export const ABOUT_PHOTOS: AboutPhoto[] = [
  {
    id: 'night-sprint',
    indexLabel: '01 / 04',
    title: '36-Hour Obsidian Sprint',
    caption: 'Teams shipping full-stack & AI prototypes deep into the night at IGDTUW.',
    tag: 'EDITION 7.0',
    image: assetUrl('moments/sprint.jpg'),
    fallbackGradient: 'linear-gradient(135deg, rgba(244,63,94,0.35), rgba(13,15,23,0.92), rgba(34,211,238,0.28))',
  },
  {
    id: 'grand-pitch',
    indexLabel: '02 / 04',
    title: 'Grand Finale Demo Stage',
    caption: 'Finalists pitching production-ready architectures to VCs, engineers & IEEE Fellows.',
    tag: 'KEYNOTE STAGE',
    image: assetUrl('moments/pitch.jpg'),
    fallbackGradient: 'linear-gradient(135deg, rgba(167,139,250,0.38), rgba(13,15,23,0.92), rgba(236,72,153,0.3))',
  },
  {
    id: 'hardware-lab',
    indexLabel: '03 / 04',
    title: 'Embedded & Robotics Lab',
    caption: 'Live soldering, edge-AI kits, and sensor arrays brought to life in Hardware Track.',
    tag: 'MAKER BAY',
    image: assetUrl('moments/hardware.jpg'),
    fallbackGradient: 'linear-gradient(135deg, rgba(34,211,238,0.35), rgba(13,15,23,0.92), rgba(251,146,60,0.28))',
  },
  {
    id: 'community-circle',
    indexLabel: '04 / 04',
    title: 'Sisterhood of Builders',
    caption: '5,000+ alumnae connected across global research labs, startups, and Big Tech.',
    tag: 'IEEE WIE',
    image: assetUrl('moments/sprint.jpg'),
    fallbackGradient: 'linear-gradient(135deg, rgba(251,146,60,0.32), rgba(13,15,23,0.92), rgba(236,72,153,0.35))',
  },
];

export const PILLARS: PillarItem[] = [
  {
    code: '01 / BUILD',
    title: 'Innovation',
    description: 'Turn bold problem statements into working software, AI pipelines, and physical prototypes in 36 relentless hours.',
    accent: '#EC4899',
    glow: 'rgba(236, 72, 153, 0.22)',
  },
  {
    code: '02 / LEAD',
    title: 'Leadership',
    description: 'Lead architecture reviews, pitch decks, and engineering decisions in an environment built for women technologists.',
    accent: '#22D3EE',
    glow: 'rgba(34, 211, 238, 0.22)',
  },
  {
    code: '03 / CONNECT',
    title: 'Collaboration',
    description: 'Co-create alongside mentors, open-source maintainers, and interdisciplinary builders from 150+ campuses.',
    accent: '#A78BFA',
    glow: 'rgba(167, 139, 250, 0.22)',
  },
  {
    code: '04 / THRIVE',
    title: 'Growth',
    description: 'Unlock internships, IEEE research visibility, hardware grants, and lifelong mentorship beyond the closing ceremony.',
    accent: '#FB923C',
    glow: 'rgba(251, 146, 60, 0.22)',
  },
];

export const IMPACT_STATS: StatItem[] = [
  { value: '8 Years', label: 'Of Flagship Legacy', accent: '#EC4899' },
  { value: '5,000+', label: 'Alumnae Network', accent: '#22D3EE' },
  { value: '₹15,00,000+', label: 'Cumulative Prizes', accent: '#A78BFA' },
  { value: '100+ Partners', label: 'Industry & IEEE Bodies', accent: '#FB923C' },
];

export const MASTER_TRACKS: MasterTrack[] = [
  {
    id: 'software',
    badge: 'MASTER TRACK // 01',
    title: 'Software Track',
    subtitle: '7 Specialized Domains',
    description:
      'Full-stack systems, intelligent agents, immersive spatial worlds, and resilient fintech infrastructure engineered to scale nationwide.',
    countLabel: '07 Sub-Tracks',
    accent: '#EC4899',
    accentRgb: '236, 72, 153',
    subTracks: [
      {
        id: 'gaming',
        title: 'Gaming',
        summary: 'Procedural worlds, multiplayer netcode, and physics-driven interactive experiences built for community play.',
        pills: ['Unity / Unreal', 'WebGL', 'Multiplayer'],
        problemPreview: 'Design a low-latency co-op puzzle or educational game that makes STEM concepts tactile and replayable.',
        accent: '#EC4899',
      },
      {
        id: 'ar-vr',
        title: 'AR/VR Technologies',
        summary: 'Spatial computing, mixed-reality training labs, and accessible WebXR interfaces for real-world simulation.',
        pills: ['WebXR', 'Three.js', 'Spatial UI'],
        problemPreview: 'Build an AR lab assistant that overlays step-by-step safety and wiring guidance on mobile or headset cameras.',
        accent: '#A78BFA',
      },
      {
        id: 'fintech',
        title: 'Fintech',
        summary: 'Inclusive digital banking, zero-friction UPI tooling, micro-savings engines, and transparent payment rails.',
        pills: ['Payments', 'Open Banking', 'Security'],
        problemPreview: 'Create a vernacular micro-budgeting and credit-readiness platform tailored for first-time women entrepreneurs.',
        accent: '#22D3EE',
      },
      {
        id: 'aiml-finance',
        title: 'AI/ML in Finance',
        summary: 'Real-time anomaly detection, explainable credit scoring, fraud graphs, and portfolio risk copilots.',
        pills: ['Fraud AI', 'Forecasting', 'Explainable ML'],
        problemPreview: 'Engineer an explainable fraud-shield API that flags anomalous transactions with human-readable confidence scores.',
        accent: '#F43F5E',
      },
      {
        id: 'healthcare',
        title: 'Healthcare',
        summary: 'Clinical triage copilots, women’s health telemetry, accessible diagnostics, and privacy-first patient records.',
        pills: ['MedTech', 'Vision AI', 'Privacy'],
        problemPreview: 'Prototype a multilingual symptom-intake companion that structures patient history for rural clinics offline-first.',
        accent: '#22D3EE',
      },
      {
        id: 'green-tech-sw',
        title: 'Green Technology',
        summary: 'Carbon intelligence dashboards, smart-grid forecasting, waste-routing optimizers, and ESG verification.',
        pills: ['Climate Data', 'Optimization', 'Sustainability'],
        problemPreview: 'Build a campus energy & e-waste intelligence dashboard that quantifies live savings and nudges behavioral shifts.',
        accent: '#34D399',
      },
      {
        id: 'ui-ux',
        title: 'UI/UX Design',
        summary: 'Inclusive design systems, WCAG AAA interfaces, cognitive-load reduction, and next-gen interaction choreography.',
        pills: ['Design Systems', 'A11y', 'Prototyping'],
        problemPreview: 'Reimagine an essential public-service workflow with accessible typography, voice cues, and zero-jargon navigation.',
        accent: '#FB923C',
      },
    ],
  },
  {
    id: 'hardware',
    badge: 'MASTER TRACK // 02',
    title: 'Hardware Track',
    subtitle: '3 Maker Domains',
    description:
      'Tactile engineering at the intersection of silicon, sensors, edge intelligence, and human-centered industrial prototyping.',
    countLabel: '03 Sub-Tracks',
    accent: '#22D3EE',
    accentRgb: '34, 211, 238',
    subTracks: [
      {
        id: 'robotics',
        title: 'Robotics & Embedded Systems',
        summary: 'Autonomous navigation, actuator control loops, PCB design, and low-power microcontroller firmware.',
        pills: ['ESP32 / STM32', 'ROS 2', 'PID Control'],
        problemPreview: 'Assemble an obstacle-aware rover or robotic arm module capable of repeatable precision sorting in tight spaces.',
        accent: '#22D3EE',
      },
      {
        id: 'iot',
        title: 'IoT & Smart Devices',
        summary: 'Mesh telemetry networks, wearable safety beacons, edge-AI inference nodes, and industrial diagnostics.',
        pills: ['LoRaWAN / BLE', 'MQTT', 'Edge AI'],
        problemPreview: 'Build a low-power ambient sensor node that streams real-time air-quality or structural alerts with local fallback.',
        accent: '#A78BFA',
      },
      {
        id: 'assistive-green-hw',
        title: 'Assistive & Green Technology',
        summary: 'Affordable prosthetics, haptic navigation aids, solar micro-chargers, and sustainable closed-loop hardware.',
        pills: ['Haptics', 'Solar', 'Accessibility'],
        problemPreview: 'Design an accessible wearable or energy-harvesting prototype improving daily independence for visually or mobility-impaired users.',
        accent: '#FB923C',
      },
    ],
  },
];

export const SCHEDULE_SPRINTS: ScheduleSprint[] = [
  {
    id: 'sprint-01',
    code: 'SPRINT-01',
    shortLabel: 'REG',
    title: 'Registrations & Team Lock',
    dateRange: 'Jan 10 – Feb 04, 2027',
    status: 'completed',
    summary: 'Open call on Devfolio for all-women & mixed collegiate teams (with mandatory women team representation).',
    deliverables: ['Devfolio team profile verified', 'Track preference selected', 'Discord onboarding unlocked'],
    accent: '#EC4899',
    elevation: 28,
  },
  {
    id: 'sprint-02',
    code: 'SPRINT-02',
    shortLabel: 'IDEA',
    title: 'Ideation & Deck Review',
    dateRange: 'Feb 05 – Feb 12, 2027',
    status: 'completed',
    summary: 'Shortlisting phase evaluating originality, architectural feasibility, and measurable real-world impact.',
    deliverables: ['6-slide architecture deck', 'System diagram & tech stack', 'Mentor office-hours feedback'],
    accent: '#A78BFA',
    elevation: -20,
  },
  {
    id: 'sprint-03',
    code: 'SPRINT-03',
    shortLabel: 'HACK',
    title: '36-Hour Build Marathon',
    dateRange: 'Feb 20 – Feb 21, 2027',
    status: 'active',
    progress: 64,
    summary: 'Live coding, midnight mentor checkpoints, hardware maker-bay access, and rapid iterative prototyping.',
    deliverables: ['Mid-way Git commit checkpoint', 'Live mentor rubric sign-off', 'Hardware lab safety check'],
    accent: '#22D3EE',
    elevation: 18,
  },
  {
    id: 'sprint-04',
    code: 'SPRINT-04',
    shortLabel: 'DROP',
    title: 'Code Freeze & Submission',
    dateRange: 'Feb 21, 2027 · 09:00 PM',
    status: 'upcoming',
    summary: 'Hard repository freeze with recorded demo walkthrough, live deployment URL, and Devfolio dossier.',
    deliverables: ['Public GitHub repository', '2-min demo video link', 'Architecture README & slides'],
    accent: '#FB923C',
    elevation: -16,
  },
  {
    id: 'sprint-05',
    code: 'SPRINT-05',
    shortLabel: 'FINALE',
    title: 'Grand Finale & Awards',
    dateRange: 'Feb 22, 2027 · 10:00 AM',
    status: 'upcoming',
    locationBadge: 'IGDTUW Campus · Auditorium',
    summary: 'On-campus live stage demos before jury panels, special sponsor tracks, and ₹3,50,000+ prize distribution.',
    deliverables: ['5-min live pitch + 3-min Q&A', 'Hardware table live test', 'Certificates & trophy ceremony'],
    accent: '#F43F5E',
    elevation: 10,
  },
];

export const EVENT_WORKSHOPS: EventWorkshop[] = [
  {
    id: 'osw-launch',
    title: 'Open Source Week 8.0 Launch',
    date: 'Jan 24, 2027',
    time: '06:00 PM IST',
    mode: 'Live Stream · YouTube',
    status: 'LIVE SOON',
    mentor: 'Ananya Sharma',
    mentorRole: 'Senior Maintainer & IEEE WIE Alumna',
    description: 'Kick off your first meaningful PRs, learn issue triage workflows, and claim starter bounties ahead of the sprint.',
    tags: ['Git', 'OSS', 'Bounties'],
    accent: '#EC4899',
  },
  {
    id: 'genai-llms',
    title: 'Building with GenAI & LLMs',
    date: 'Jan 31, 2027',
    time: '07:00 PM IST',
    mode: 'Interactive Workshop',
    status: 'FILLING FAST',
    mentor: 'Meera Krishnan',
    mentorRole: 'Applied AI Engineer, Google Research',
    description: 'Hands-on session covering RAG pipelines, structured tool calling, latency optimization, and evaluation harnesses.',
    tags: ['LLMs', 'RAG', 'Agents'],
    accent: '#A78BFA',
  },
  {
    id: 'embedded-iot',
    title: 'Embedded Systems & IoT Prototyping',
    date: 'Feb 07, 2027',
    time: '05:00 PM IST',
    mode: 'Hybrid · IGDTUW Lab 3',
    status: 'OPEN',
    mentor: 'Ritika Verma',
    mentorRole: 'Robotics Systems Lead',
    description: 'Wire sensor arrays, flash ESP32 firmware, and stream low-latency MQTT telemetry straight into live dashboards.',
    tags: ['ESP32', 'Sensors', 'IoT'],
    accent: '#22D3EE',
  },
  {
    id: 'uiux-pitching',
    title: 'UI/UX & Pitching Your Hack',
    date: 'Feb 14, 2027',
    time: '06:30 PM IST',
    mode: 'Online Studio Session',
    status: 'UPCOMING',
    mentor: 'Kavya Nair',
    mentorRole: 'Staff Product Designer',
    description: 'Craft razor-sharp demo flows, high-contrast visual hierarchies, and 3-minute storytelling decks that win judges.',
    tags: ['Figma', 'Storytelling', 'Demo'],
    accent: '#FB923C',
  },
];

export const DRUM_MOMENTS: DrumMoment[] = [
  {
    id: 'm1',
    year: 'WI 7.0 · 2026',
    title: 'Midnight Code Sprint',
    caption: '820+ developers building side-by-side through the neon night.',
    image: assetUrl('moments/sprint.jpg'),
    fallbackGradient: 'linear-gradient(135deg, rgba(236,72,153,0.42), rgba(9,10,15,0.92))',
  },
  {
    id: 'm2',
    year: 'WI 6.0 · 2025',
    title: 'Auditorium Finale Pitch',
    caption: 'Top 15 finalist teams pitching live to VCs and IEEE judges.',
    image: assetUrl('moments/pitch.jpg'),
    fallbackGradient: 'linear-gradient(135deg, rgba(167,139,250,0.42), rgba(9,10,15,0.92))',
  },
  {
    id: 'm3',
    year: 'WI 7.0 · 2026',
    title: 'Maker Bay Prototypes',
    caption: 'Assistive robotics & IoT kits tested live at the hardware deck.',
    image: assetUrl('moments/hardware.jpg'),
    fallbackGradient: 'linear-gradient(135deg, rgba(34,211,238,0.42), rgba(9,10,15,0.92))',
  },
  {
    id: 'm4',
    year: 'WI 5.0 · 2024',
    title: 'Keynote & Mentorship Ring',
    caption: '50+ women engineering leaders running 1:1 architecture reviews.',
    image: assetUrl('moments/pitch.jpg'),
    fallbackGradient: 'linear-gradient(135deg, rgba(251,146,60,0.42), rgba(9,10,15,0.92))',
  },
  {
    id: 'm5',
    year: 'WI 4.0 · 2023',
    title: 'Open Source Launchpad',
    caption: 'Hundreds of first-time contributors shipping verified PRs.',
    image: assetUrl('moments/sprint.jpg'),
    fallbackGradient: 'linear-gradient(135deg, rgba(244,63,94,0.42), rgba(9,10,15,0.92))',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    code: 'Q01',
    question: 'Is participation in WI Empower 8.0 completely free?',
    answer:
      'Yes! Registration, workshop access, mentorship sessions, swag kits, and meals during the on-campus grand finale at IGDTUW are 100% free for every shortlisted participant.',
    accent: '#EC4899',
  },
  {
    id: 'faq-2',
    code: 'Q02',
    question: 'What is the allowed team size?',
    answer:
      'Teams can have 2 to 4 members. To uphold our women-focused mission, every team must include at least 50% women participants (and all-women teams are warmly encouraged!).',
    accent: '#22D3EE',
  },
  {
    id: 'faq-3',
    code: 'Q03',
    question: 'Can students from other colleges participate?',
    answer:
      'Absolutely. WI Empower 8.0 is a national-level hackathon open to undergraduate and postgraduate students from any recognized university or college across India.',
    accent: '#A78BFA',
  },
  {
    id: 'faq-4',
    code: 'Q04',
    question: 'Which events are held on-campus at IGDTUW?',
    answer:
      'The pre-hackathon workshops run online/hybrid so anyone can join remotely, while the Grand Finale demos, hardware maker-bay showcase, and awards ceremony take place on-campus at IGDTUW, Kashmere Gate, Delhi.',
    accent: '#FB923C',
  },
  {
    id: 'faq-5',
    code: 'Q05',
    question: 'Are inter-college teams allowed?',
    answer:
      'Yes! Cross-campus and interdisciplinary teams are encouraged—pair designers with backend engineers, ML researchers, and hardware makers from any partner institute.',
    accent: '#F43F5E',
  },
  {
    id: 'faq-6',
    code: 'Q06',
    question: 'What hardware kit requirements apply to the Hardware Track?',
    answer:
      'Teams may bring their own microcontrollers (ESP32, Arduino, Raspberry Pi, STM32), sensors, and power banks. Basic soldering stations, multimeters, jumper kits, and safety gear will be provided in the on-campus Maker Bay.',
    accent: '#22D3EE',
  },
];

export const PRIZE_TIERS = [
  {
    rank: 'GRAND WINNER',
    amount: '₹1,00,000',
    perks: 'Trophy + Cloud Credits + Fast-Track Interviews + Goodies',
    accent: '#EC4899',
  },
  {
    rank: '1ST RUNNER UP',
    amount: '₹70,000',
    perks: 'Trophy + Hardware Grants + API Credits + Swag Kit',
    accent: '#22D3EE',
  },
  {
    rank: '2ND RUNNER UP',
    amount: '₹45,000',
    perks: 'Trophy + Developer Tool Licenses + Mentorship Pass',
    accent: '#A78BFA',
  },
  {
    rank: 'SPECIAL & TRACK BOUNTIES',
    amount: '₹1,35,000+',
    perks: 'Best Hardware · Best Freshers · Best UI/UX · Sponsor Tracks',
    accent: '#FB923C',
  },
];
