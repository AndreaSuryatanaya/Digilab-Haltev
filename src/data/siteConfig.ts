export type PlatformType = 'android' | 'ios' | 'web';

export type ServiceSlug =
  | 'product-design'
  | 'build-applications'
  | 'modernize-applications'
  | 'tech-training-consulting';

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  process: { step: string; title: string; detail: string }[];
  metricsHighlight: string;
}

export type PortfolioCategory =
  | 'Mobile App'
  | 'Web Platform'
  | 'UI/UX Design'
  | 'Enterprise & AI';

export interface PortfolioProject {
  id: string;
  slug: string;
  clientName: string;
  title: string;
  subtitle: string;
  category: PortfolioCategory;
  tags: string[];
  platforms: PlatformType[];
  image?: string;
  visualVariant?: 'edutech' | 'analytics';
  year: string;
  industry: string;
  impactMetric: string;
  overview: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  techStack: string[];
  serviceSlug: ServiceSlug;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
  accentBg: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  sector: string;
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  discipline: string;
  initials: string;
  experience: string;
}

/**
 * CENTRALIZED COMPANY CONFIGURATION
 * Edit these values anytime to update Digilab by Haltev's real office address,
 * WhatsApp number, email, and social media links across the entire site.
 */
export const SITE_CONFIG = {
  brandName: 'Digilab by Haltev',
  brandShort: 'Digilab',
  brandSub: 'by Haltev',
  logoSrc: '/assets/aistudio/haltev_55282220.png',
  tagline: "Indonesia's Most Reliable Software Engineer and Product Development Expert",
  heroDescription:
    'We design, build, and maintain end-to-end mobile applications, web platforms, operational dashboards, and AI solutions to accelerate businesses and convert every valuable investment into long-lasting impact and sustainability.',
  footerStatement:
    'Digilab by Haltev aspires to deliver satisfaction and business sustainability through successful digital products and services to our clients in a long-term honest relationship.',
  contact: {
    hqTitle: 'HQ - Jakarta Selatan',
    addressLine1: 'Jl. Kemang Raya No. 48, Bangka,',
    addressLine2: 'Kec. Mampang Prapatan, Kota Jakarta Selatan,',
    addressLine3: 'Daerah Khusus Ibukota Jakarta 12730',
    phoneDisplay: '+62 21 - 5550 1920',
    whatsappNumber: '6281200001920',
    whatsappPrefill:
      'Halo Digilab by Haltev, saya tertarik berdiskusi mengenai pengembangan produk digital.',
    email: 'hello@digilab.haltev.id',
  },
  social: {
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    medium: 'https://medium.com',
  },
  copyrightYear: '2026',
};

export const SERVICES: ServiceItem[] = [
  {
    slug: 'product-design',
    title: 'Product Designs & UI/UX',
    shortTitle: 'Product Designs & UI/UX',
    summary:
      'Our product designs combine sleek and innovative aesthetics with tailored functionality, driven by a passionate vision to create a seamless user experience that makes a difference.',
    description:
      'From early discovery workshops and user journey mapping to interactive Figma design systems and usability validation, we craft intuitive digital interfaces built for conversion and long-term scale.',
    deliverables: [
      'Product Discovery & User Research',
      'Information Architecture & Wireframing',
      'Interactive Prototypes & Design Systems',
      'Usability Testing & Handoff Specs',
    ],
    techStack: ['Figma', 'Design Tokens', 'Storybook', 'Maze', 'WCAG AA'],
    process: [
      {
        step: '01',
        title: 'Discovery & Alignment',
        detail: 'Stakeholder interviews, competitor audits, and clear product KPI definition.',
      },
      {
        step: '02',
        title: 'Flows & Wireframes',
        detail: 'Structuring user journeys and edge cases before visual polish begins.',
      },
      {
        step: '03',
        title: 'Visual Design System',
        detail: 'Tokenized components, typography hierarchy, and accessible contrast standards.',
      },
      {
        step: '04',
        title: 'Validation & Handoff',
        detail: 'Moderated user testing and developer-ready annotations for zero-friction build.',
      },
    ],
    metricsHighlight: 'Average 38% faster onboarding completion across redesigned client apps.',
  },
  {
    slug: 'build-applications',
    title: 'Build Applications',
    shortTitle: 'Build Applications',
    summary:
      'We engineer production-grade mobile apps, web platforms, and scalable backend services tailored to your operational workflows and growth targets.',
    description:
      'Our cross-functional engineering squads ship resilient iOS, Android, and cloud-native web applications backed by automated testing, clean API contracts, and continuous deployment pipelines.',
    deliverables: [
      'Native & Cross-Platform Mobile Apps',
      'High-Throughput Web Portals & Dashboards',
      'Microservices & REST/GraphQL APIs',
      'AI Workflow Integration & Data Pipelines',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Flutter', 'Go', 'Node.js', 'PostgreSQL'],
    process: [
      {
        step: '01',
        title: 'Architecture Blueprint',
        detail: 'Domain modeling, cloud topology, and security boundary planning.',
      },
      {
        step: '02',
        title: 'Iterative Sprints',
        detail: 'Bi-weekly production increments with live staging demos and automated QA.',
      },
      {
        step: '03',
        title: 'Performance & Security QA',
        detail: 'Load testing, penetration checks, and real-device mobile verification.',
      },
      {
        step: '04',
        title: 'Launch & Observability',
        detail: 'App Store/Play Store release management with real-time monitoring alerts.',
      },
    ],
    metricsHighlight: '99.95% crash-free session reliability across deployed mobile & web builds.',
  },
  {
    slug: 'modernize-applications',
    title: 'Modernize Applications',
    shortTitle: 'Modernize Applications',
    summary:
      'Transform legacy monoliths, slow databases, and aging user interfaces into modular, cloud-ready systems without disrupting daily business operations.',
    description:
      'We help enterprises untangle technical debt safely through incremental strangler-fig migrations, cloud containerization, API modernization, and UI refreshes that unlock faster feature delivery.',
    deliverables: [
      'Codebase & Infrastructure Audit',
      'Incremental Monolith-to-Service Migration',
      'Database Optimization & Cloud Containerization',
      'CI/CD Automation & Zero-Downtime Cutover',
    ],
    techStack: ['Kubernetes', 'Docker', 'Terraform', 'AWS / GCP', 'Redis', 'GraphQL'],
    process: [
      {
        step: '01',
        title: 'System Health Audit',
        detail: 'Pinpointing bottlenecks, security exposures, and high-risk dependencies.',
      },
      {
        step: '02',
        title: 'Strangler Roadmap',
        detail: 'Prioritizing high-ROI modules for phased migration with zero service downtime.',
      },
      {
        step: '03',
        title: 'Cloud-Native Refactoring',
        detail: 'Decoupling services, adding observability, and cutting infrastructure waste.',
      },
      {
        step: '04',
        title: 'Team Handover',
        detail: 'Runbooks, automated test coverage, and engineering enablement sessions.',
      },
    ],
    metricsHighlight: 'Up to 62% faster API response times and 35% lower cloud spend.',
  },
  {
    slug: 'tech-training-consulting',
    title: 'Tech Training & Consulting',
    shortTitle: 'Tech Training & Consulting',
    summary:
      'Upskill your internal engineering teams and gain senior architectural guidance on technology selection, AI adoption, and agile product delivery.',
    description:
      'Beyond shipping software, Digilab by Haltev partners with CTOs and engineering leaders through fractional architecture advisory, code quality audits, and hands-on technical bootcamps.',
    deliverables: [
      'CTO & System Architecture Advisory',
      'Hands-On Engineering Team Workshops',
      'Code Quality & DevOps Maturity Audits',
      'AI Readiness & Prototyping Sprints',
    ],
    techStack: ['Clean Architecture', 'CI/CD', 'TypeScript', 'Cloud Ops', 'LLM Workflows'],
    process: [
      {
        step: '01',
        title: 'Capability Assessment',
        detail: 'Evaluating team workflows, tooling gaps, and architectural bottlenecks.',
      },
      {
        step: '02',
        title: 'Tailored Curriculum',
        detail: 'Designing practical labs rooted directly in your team’s real repositories.',
      },
      {
        step: '03',
        title: 'Guided Pairing & Clinics',
        detail: 'Live code reviews, architecture clinics, and sprint coaching.',
      },
      {
        step: '04',
        title: 'Continuous Benchmarking',
        detail: 'Tracking DORA delivery metrics and sustained engineering velocity.',
      },
    ],
    metricsHighlight: '2x faster release cadence achieved within 90 days of team enablement.',
  },
];

export const IMPACT_STATS = [
  {
    id: 'projects',
    value: '200+',
    label: 'Projects',
    description: 'Projects we have delivered with outstanding results.',
  },
  {
    id: 'clients',
    value: '90+',
    label: 'Clients',
    description: 'Awesome clients who have collaborated with us.',
  },
  {
    id: 'downloads',
    value: '50+',
    label: 'Million',
    description: 'Total downloads of all our developed mobile applications.',
  },
  {
    id: 'ratings',
    value: '4.5+',
    label: 'Store Rating',
    description: 'Average ratings on App Store and Google Play Store.',
  },
  {
    id: 'retention',
    value: '60%',
    label: 'Retention',
    description: 'of our clients keep coming back for our brilliant work.',
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { id: 'nusapay', name: 'NusaPay', sector: 'Fintech', featured: true },
  { id: 'medilink', name: 'MediLink Care', sector: 'Healthcare', featured: true },
  { id: 'logitrack', name: 'LogiTrack ID', sector: 'Logistics', featured: true },
  { id: 'urbanmart', name: 'UrbanMart', sector: 'Retail', featured: true },
  { id: 'artha', name: 'ArthaBank', sector: 'Banking', featured: true },
  { id: 'halocargo', name: 'HaloCargo', sector: 'Supply Chain', featured: true },
  { id: 'energrid', name: 'EnerGrid', sector: 'Energy', featured: true },
  { id: 'karyakita', name: 'KaryaKita', sector: 'HR Tech', featured: false },
  { id: 'sehatpro', name: 'SehatPro', sector: 'Telehealth', featured: false },
  { id: 'belanjaku', name: 'BelanjaKu', sector: 'Commerce', featured: false },
  { id: 'transkota', name: 'TransKota', sector: 'Mobility', featured: false },
  { id: 'eduhub', name: 'EduHub Nusantara', sector: 'EdTech', featured: false },
  { id: 'propertiku', name: 'PropertiKu', sector: 'PropTech', featured: false },
  { id: 'sentrakirim', name: 'SentraKirim', sector: 'Courier', featured: false },
  { id: 'finvest', name: 'Finvest Asia', sector: 'WealthTech', featured: false },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'p1',
    slug: 'nusapay-superwallet',
    clientName: 'NusaPay',
    title: 'NusaPay Digital Banking',
    subtitle: 'Mobile banking, QRIS payments, and automated wealth tracking.',
    category: 'Mobile App',
    tags: ['Fintech', 'Digital Banking'],
    platforms: ['android', 'ios'],
    image: '/images/portfolio_finpay_mobile_1795856883504.jpg',
    year: '2025',
    industry: 'Financial Services',
    impactMetric: '2.4M+ active monthly transacting users',
    overview:
      'Digilab by Haltev partnered with NusaPay to re-architect their flagship mobile banking experience, unifying daily QRIS payments, real-time portfolio tracking, and instant savings goals into a single high-speed app.',
    challenge:
      'Legacy hybrid screens caused 4-second cold starts and high drop-off during KYC onboarding.',
    solution:
      'We engineered a clean modular mobile architecture with biometric onboarding, optimistic ledger updates, and a tokenized Haltev UI system.',
    outcomes: [
      'Onboarding drop-off reduced by 41% within 60 days of release',
      '99.97% crash-free session rate across 140+ Android and iOS device profiles',
      '4.8 average App Store & Google Play rating',
    ],
    techStack: ['Flutter', 'Go', 'PostgreSQL', 'Redis', 'Kubernetes'],
    serviceSlug: 'build-applications',
  },
  {
    id: 'p2',
    slug: 'medilink-telehealth-suite',
    clientName: 'MediLink Care',
    title: 'MediLink Telehealth Suite',
    subtitle: 'Omnichannel clinical consultation portal and patient mobile companion.',
    category: 'Web Platform',
    tags: ['Healthcare', 'Telemedicine'],
    platforms: ['android', 'ios', 'web'],
    image: '/images/portfolio_medconnect_platform_1795856883816.jpg',
    year: '2025',
    industry: 'Healthcare',
    impactMetric: '180K+ monthly teleconsultations handled',
    overview:
      'A unified clinical web dashboard and mobile patient portal enabling seamless video consultations, digital prescriptions, and chronic vitals monitoring across 38 partner clinics.',
    challenge:
      'Doctors juggled three disconnected tools for scheduling, EHR notes, and video calls.',
    solution:
      'We designed and built a single-pane clinician workspace paired with real-time WebRTC video consultation and automated pharmacy routing.',
    outcomes: [
      'Reduced average consultation admin overhead by 35%',
      'Synchronized patient vitals and lab PDFs with zero manual re-entry',
      'Full audit logging and role-based access controls across clinic branches',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'WebRTC', 'PostgreSQL'],
    serviceSlug: 'product-design',
  },
  {
    id: 'p3',
    slug: 'logitrack-fleet-command',
    clientName: 'LogiTrack ID',
    title: 'LogiTrack Fleet Command',
    subtitle: 'Real-time archipelago freight visibility and predictive route dispatch.',
    category: 'Enterprise & AI',
    tags: ['Logistics', 'Supply Chain'],
    platforms: ['web', 'android'],
    image: '/images/portfolio_logitrack_fleet_1795856883400.jpg',
    year: '2024',
    industry: 'Logistics & Distribution',
    impactMetric: '22% reduction in empty-mile fleet dispatch',
    overview:
      'An enterprise logistics command center tracking 1,400+ active vehicles and maritime containers across Indonesia with AI-assisted delay prediction and automated driver proof-of-delivery.',
    challenge:
      'Dispatch teams relied on manual spreadsheets and WhatsApp check-ins for inter-island shipments.',
    solution:
      'Built a streaming telemetry ingestion pipeline and interactive dark-mode dispatch console with anomaly alerts and tablet companion views.',
    outcomes: [
      'Real-time GPS & port congestion visibility across 18 hubs',
      '22% fuel and route efficiency improvement in Q1 post-launch',
      'Cut invoice reconciliation cycle from 5 days to 4 hours',
    ],
    techStack: ['Next.js', 'Go', 'TimescaleDB', 'Kafka', 'GCP'],
    serviceSlug: 'modernize-applications',
  },
  {
    id: 'p4',
    slug: 'urbanmart-omnichannel-commerce',
    clientName: 'UrbanMart',
    title: 'UrbanMart Omnichannel App',
    subtitle: 'High-conversion lifestyle commerce with 1-tap instant checkout.',
    category: 'Mobile App',
    tags: ['E-Commerce', 'Lifestyle'],
    platforms: ['android', 'ios'],
    image: '/images/portfolio_retail_commerce_1795856884271.jpg',
    year: '2024',
    industry: 'Retail & Lifestyle',
    impactMetric: '+54% mobile checkout conversion lift',
    overview:
      'A sleek mobile shopping experience built for a multi-brand Indonesian lifestyle retailer, connecting live store inventory with personalized lookbooks and instant courier pickup.',
    challenge:
      'Slow catalog filtering and multi-step checkout caused cart abandonment above 68%.',
    solution:
      'Rebuilt product search with instant faceted indexing, streamlined a 2-step checkout flow, and unified loyalty rewards across online and physical stores.',
    outcomes: [
      '+54% increase in mobile checkout completion',
      'Sub-120ms search and category filter response times',
      '1.1M+ app installs within the first 8 months',
    ],
    techStack: ['React Native', 'TypeScript', 'Elasticsearch', 'Node.js'],
    serviceSlug: 'build-applications',
  },
  {
    id: 'p5',
    slug: 'eduhub-learning-ecosystem',
    clientName: 'EduHub Nusantara',
    title: 'EduHub Campus & LMS',
    subtitle: 'Interactive coding bootcamp portal, live cohorts, and mentor grading.',
    category: 'UI/UX Design',
    tags: ['EdTech', 'Learning Platform'],
    platforms: ['web', 'android', 'ios'],
    visualVariant: 'edutech',
    year: '2025',
    industry: 'Education Technology',
    impactMetric: '45,000+ active tech learners mentored',
    overview:
      'Designed and engineered an end-to-end learning management system for structured technology bootcamps, featuring project rubrics, mentor review queues, and interactive progress milestones.',
    challenge:
      'Instructors needed a frictionless workspace to review hundreds of student code submissions weekly.',
    solution:
      'Created a streamlined rubric grading workspace and student milestone dashboard built around clarity and zero visual clutter.',
    outcomes: [
      'Cohort completion rates rose from 64% to 88%',
      'Mentor assignment review speed improved 2.3x',
      'Unified design system shared across web and mobile apps',
    ],
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    serviceSlug: 'product-design',
  },
  {
    id: 'p6',
    slug: 'arthabank-executive-analytics',
    clientName: 'ArthaBank',
    title: 'ArthaBank Risk & Ops Cockpit',
    subtitle: 'Automated treasury reporting and AI anomaly detection for compliance teams.',
    category: 'Enterprise & AI',
    tags: ['Enterprise', 'AI Analytics'],
    platforms: ['web'],
    visualVariant: 'analytics',
    year: '2025',
    industry: 'Banking & Enterprise',
    impactMetric: '85% faster daily regulatory reporting',
    overview:
      'Modernized an on-premise banking reporting system into a secure internal web platform with automated data validation, real-time SLA dashboards, and AI-assisted transaction anomaly summaries.',
    challenge:
      'Analysts waited up to 6 hours each morning for batch SQL reports to finish running.',
    solution:
      'Implemented incremental stream aggregation, role-scoped audit views, and an executive analytics portal with sub-second drilldowns.',
    outcomes: [
      'Daily compliance report generation cut from 6 hours to 12 minutes',
      'Zero data discrepancies during external banking audits',
      'Trained 24 internal engineers on maintainable TypeScript & Go standards',
    ],
    techStack: ['TypeScript', 'React', 'Go', 'ClickHouse', 'Docker'],
    serviceSlug: 'tech-training-consulting',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rendra Pratama',
    role: 'VP of Engineering',
    company: 'NusaPay',
    initials: 'RP',
    accentBg: '#DCEAFF',
    quote:
      'Digilab by Haltev has proven to work with remarkable engineering discipline and transparent collaboration. Every product milestone was designed carefully, tested thoroughly, and shipped on schedule.',
  },
  {
    id: 't2',
    name: 'Dr. Nadia Kusuma',
    role: 'Chief Product Officer',
    company: 'MediLink Care',
    initials: 'NK',
    accentBg: '#D8F3FF',
    quote:
      'Working with Digilab by Haltev transformed how our clinicians deliver care. Their team quickly translated complex clinical workflows into an intuitive platform that our doctors and patients genuinely enjoy using.',
  },
  {
    id: 't3',
    name: 'Budi Santoso',
    role: 'Head of Digital Operations',
    company: 'LogiTrack ID',
    initials: 'BS',
    accentBg: '#E6EEFF',
    quote:
      'Their team did not just write code—they challenged assumptions, modernized our telemetry pipeline, and equipped our internal staff with clear runbooks and strong post-launch support.',
  },
  {
    id: 't4',
    name: 'Clarissa Wijaya',
    role: 'Director of Digital Commerce',
    company: 'UrbanMart',
    initials: 'CW',
    accentBg: '#E0F7FA',
    quote:
      'Since launching our redesigned mobile storefront with Digilab by Haltev, checkout conversion climbed steadily and our product squad can now iterate twice as fast without regression headaches.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'm1',
    name: 'Andika Putra',
    role: 'Managing Director & Principal Architect',
    discipline: 'System Architecture',
    initials: 'AP',
    experience: '11+ yrs building high-scale fintech & enterprise platforms',
  },
  {
    id: 'm2',
    name: 'Siti Rahmawati',
    role: 'Head of Product Design',
    discipline: 'UI/UX & Research',
    initials: 'SR',
    experience: '9+ yrs leading design systems and enterprise UX discovery',
  },
  {
    id: 'm3',
    name: 'Dimas Nugroho',
    role: 'VP of Engineering',
    discipline: 'Mobile & Cloud Engineering',
    initials: 'DN',
    experience: '10+ yrs scaling mobile squads and cloud-native Go/Node backends',
  },
];
