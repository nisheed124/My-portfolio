
/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Nisheed T',
  pageTitle: 'Nisheed T | MBA Student | HR & Digital Marketing',
  role: 'MBA Student | Aspiring HR & Digital Marketing Professional',
  email: 'nisheed124@gmail.com',
  phone: '918089436959',
  whatsappMessage: 'Hi Nisheed, I visited your portfolio and would like to connect.',
  available: true,
};

/* ───────────── 2. HERO ───────────── */
export const HERO = {
  eyebrow: 'MBA • HR • DIGITAL MARKETING',
  headline: 'NISHEED T',
  roles: ['MBA STUDENT', 'BUSINESS ENTHUSIAST'] as [string, string],
  tagline: 'Connecting People, Creativity and Data to Create Business Impact.',
  primaryButton: 'EXPLORE MY JOURNEY',
  secondaryButton: 'GET IN TOUCH',
  image: '/assets/hero-red-bg.png',
  imageAlt: 'Nisheed T portfolio background',
  imagePosition: '69% center',
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'CONNECTING PEOPLE, CREATIVITY AND DATA',
  redWords: ['PEOPLE', 'DATA'],
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'MBA STUDENT · HR · DIGITAL MARKETING',
  portrait: '/media/nisheed.jpeg',
  portraitAlt: 'Professional portrait of Nisheed T',
  portraitCaption: 'MBA Student',
  paragraphs: [
    'I am a BCA graduate specialising in Data Science from Amrita Vishwa Vidyapeetham, Mysuru, and completed my graduation in 2025.',
    'Currently pursuing my MBA at Lovely Professional University. I am planning to specialise in Human Resource Management and Digital Marketing. With a foundation in Data Science, I am interested in combining analytical thinking, people management and creative marketing to understand and solve business challenges.',
  ],
  technologies: [
    'Microsoft Excel',
    'SQL',
    'Python',
    'Tableau',
    'React.js',
    'Java',
  ],
  focus: [
    'Human Resource Management',
    'Digital Marketing',
    'Data Analytics',
    'Business Strategy',
  ],
};

/* ───────────── 5. SOCIAL LINKS ───────────── */
export const SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/nisheed124',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nisheed-t-928070333/',
  },
] as const;

/* ───────────── 6. TECHNICAL SKILLS ───────────── */
export const SKILL_CARDS: {
  name: string;
  category: string;
  level: string;
}[] = [
  {
    name: 'Microsoft Excel',
    category: 'Data Analysis · Spreadsheets',
    level: 'Proficient',
  },
  {
    name: 'SQL',
    category: 'Database · Data Querying',
    level: 'Proficient',
  },
  {
    name: 'Python',
    category: 'Programming · Data Analysis',
    level: 'Familiar',
  },
  {
    name: 'Tableau',
    category: 'Data Visualization · BI',
    level: 'Proficient',
  },
  {
    name: 'React.js',
    category: 'Frontend · Web Development',
    level: 'Proficient',
  },
  {
    name: 'Java',
    category: 'Programming · OOP',
    level: 'Familiar',
  },
];

/* ───────────── 6b. TECH STACK ───────────── */
export const TECH_STACK: string[] = [
  'React',
  'JavaScript',
  'Python',
  'PostgreSQL',
  'Microsoft Excel',
  'Tableau',
];

/* ───────────── 7. PROJECTS ───────────── */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'attendance-system',
    kind: 'software',
    title: 'Attendance Monitoring System',
    subtitle: 'Smart attendance and student management platform',
    category: 'Web Development',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description: 'A web-based attendance management system designed to help teachers and students manage attendance, leave applications, reports and communication.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'JavaScript'],
    repoUrl: 'https://github.com/nisheed124',
  },
  {
    id: 'data-analytics',
    kind: 'software',
    title: 'Data Analytics Project',
    subtitle: 'Data analysis and visualization',
    category: 'Data Analytics',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description: 'A data analytics project focused on analysing datasets and presenting meaningful insights using data analysis and visualization tools.',
    tags: ['Excel', 'Tableau', 'Data Analytics'],
    repoUrl: 'https://github.com/nisheed124',
  },
  {
    id: 'deloitte-simulation',
    kind: 'software',
    title: 'Deloitte Data Analytics Simulation',
    subtitle: 'Forage virtual job simulation',
    category: 'Professional Development',
    poster: '/assets/thumbnails/project-3-1.jpg',
    description: 'Completed the Deloitte Australia Data Analytics Job Simulation on Forage in March 2026, covering practical data analysis and forensic technology tasks.',
    tags: ['Excel', 'Tableau', 'Data Analytics'],
  },
];

/* ───────────── 8. AREAS OF INTEREST ───────────── */
export const SERVICES_PRICING = [
  {
    id: 'interest-1',
    title: 'Human Resource Management',
    priceLabel: 'Planned Specialisation',
    price: 'HR',
    featured: true,
  },
  {
    id: 'interest-2',
    title: 'Digital Marketing',
    priceLabel: 'Planned Specialisation',
    price: 'Marketing',
    featured: true,
  },
  {
    id: 'interest-3',
    title: 'Data Analytics',
    priceLabel: 'Academic Background',
    price: 'Analytics',
    featured: false,
  },
  {
    id: 'interest-4',
    title: 'Business Analysis',
    priceLabel: 'Career Interest',
    price: 'Business',
    featured: false,
  },
] as const;

/* ───────────── 9. PORTFOLIO HIGHLIGHTS ───────────── */
export const CLIENT_STATS = [
  {
    id: 'stat-1',
    value: 1,
    suffix: '',
    label: 'Bachelor’s Degree Completed',
  },
  {
    id: 'stat-2',
    value: 6,
    suffix: '+',
    label: 'Technical Skills',
  },
  {
    id: 'stat-3',
    value: 3,
    suffix: '',
    label: 'Projects & Activities',
  },
] as const;

/* ───────────── DERIVED – DO NOT EDIT ───────────── */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
