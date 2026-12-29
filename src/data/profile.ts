export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  location: string;
  period: string;
  summary: string;
  highlights: { label: string; value: string; positive?: boolean }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  detail: string;
}

export const PROFILE = {
  name: 'Adarsh Talla',
  brand: 'The Tactical Boardroom',
  headline: 'Finance & Product Strategist Who Ships Code',
  subhead:
    'MBA candidate at MANIT Bhopal (8.52 CGPA). Previously automated trade finance workflows at Société Générale. I build analytics pipelines, valuation models, and AI tools that run in production.',
  location: 'Bhopal, India',
  email: 'adarshtalla03@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adarsh-talla/',
  github: 'https://github.com/Adarsh-Talla',
  resumeUrl: '/Adarsh_Talla_Resume.pdf',
  portraitUrl: '/media/portrait.jpg',
  telemetryItems: [
    "MANIT BHOPAL MBA '27",
    '8.52 CGPA',
    'EX-SOCIÉTÉ GÉNÉRALE',
    '340K+ ORDERS ANALYSED',
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'sg',
    role: 'Software Engineer, Trade Finance',
    org: 'Société Générale GSC India',
    location: 'Chennai',
    period: 'Apr 2024 – Oct 2024',
    summary:
      'Integrated SWIFT messages with core banking REST APIs across 6 systems to automate Letter of Credit issuance. Wrote the requirement specs, built Power BI dashboards, and shipped 2 weeks early.',
    highlights: [
      { label: 'Turnaround', value: '3 days → <4 hrs', positive: true },
      { label: 'Error Rate', value: '−10%', positive: true },
      { label: 'Defect Prevented', value: 'USD 200K', positive: true },
    ],
  },
  {
    id: 'mmf',
    role: 'Equity Research Intern',
    org: 'Millennium Money Finance',
    location: 'Mumbai (Remote)',
    period: 'Jun 2026 – Jul 2026',
    summary:
      'Built Excel financial models and a DCF valuation for Cipla Ltd. Automated a Python equity screening pipeline and wrote valuation and market research reports.',
    highlights: [
      { label: 'Screening Speed', value: '+30% faster', positive: true },
      { label: 'Core Coverage', value: 'Cipla Ltd. DCF' },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'MBA, Finance & Marketing',
    institution: 'MANIT Bhopal',
    period: '2025 – 2027',
    score: 'CGPA 8.52',
    detail: 'Coursework: Business Research Methodology, Design Thinking, Managing Startups, Consumer Behaviour, Product & Brand Management, MIS.',
  },
  {
    degree: 'B.Tech, Electronics & Communication Engineering',
    institution: 'MLRITM Hyderabad',
    period: '2019 – 2023',
    score: 'CGPA 8.06',
    detail: 'Core coursework in electronics, systems logic, and software engineering.',
  },
];

export const LEADERSHIP = [
  {
    title: 'Coordinator, DataBiz',
    org: 'Data Science & Analytics Club, MANIT Bhopal',
    detail: 'Co-managed a ₹1 lakh budget and analytics events with 800+ participants; ran pan-India Vizathon 2026 (200+ participants).',
  },
  {
    title: 'Class Representative (CR)',
    org: 'MBA PG Cohort, MANIT Bhopal',
    detail: 'Coordinate schedules, coursework feedback, and issues between the MBA cohort, faculty, and administration.',
  },
  {
    title: "Executive Member, Students' Council",
    org: 'MANIT Bhopal',
    detail: 'Run institute-level student events. Finalist at Tech-Track 2.0 (2025) and IIM Udaipur VAAD-VIVAAD debate (500+ debate participants).',
  },
];
