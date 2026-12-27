export interface PitchZone {
  id: 'attack' | 'am' | 'dm' | 'defence';
  line: string;
  tabLabel: string;
  role: string;
  shortCode: string;
  summary: string;
  skills: string[];
  proofPoints: string[];
  nodes: { id: string; code: string; label: string; x: number; y: number }[];
}

export const PITCH_ZONES: PitchZone[] = [
  {
    id: 'attack',
    line: 'Attack',
    tabLabel: 'Attack',
    role: 'Product & GTM',
    shortCode: 'ST · 2',
    summary:
      'I turn messy business questions into working specs backed by unit economics, user research, and clean A/B tests.',
    skills: ['Unit Economics', 'A/B Testing', 'Growth Strategy', 'Stakeholder Alignment'],
    proofPoints: [
      'Zippto: flagged ₹25 waiver decay (+36.57% → −0.03%) and proposed cutting 4 stores to 2 in Hyderabad and Gurugram.',
      'Ditto Insurance: sized the ₹4.1 lakh crore "Missing Middle" opportunity and drafted a phygital GTM plan.',
    ],
    nodes: [
      { id: 'st-l', code: 'ST', label: 'Unit Economics', x: 35, y: 15 },
      { id: 'st-r', code: 'ST', label: 'Growth & GTM', x: 65, y: 15 },
    ],
  },
  {
    id: 'am',
    line: 'Attacking Midfield',
    tabLabel: 'Att. Mid',
    role: 'Finance & Strategy',
    shortCode: 'CAM · 2',
    summary:
      'Corporate finance paired with survey and market data to price products, value equities, and stress-test assumptions.',
    skills: ['DCF Valuation', 'Equity Research', 'Factor Analysis', 'Pricing'],
    proofPoints: [
      'NSE DCF Engine: interactive FCFF, Reverse DCF, CAPM WACC, and Exit EV/EBITDA across Nifty 50.',
      'Millennium Money Finance: Cipla Ltd. DCF model and Python screening pipeline (+30% faster).',
    ],
    nodes: [
      { id: 'cam-l', code: 'CAM', label: 'DCF & Valuation', x: 24, y: 33 },
      { id: 'cam-r', code: 'CAM', label: 'Factor Analysis', x: 76, y: 33 },
    ],
  },
  {
    id: 'dm',
    line: 'Holding Midfield',
    tabLabel: 'Hold. Mid',
    role: 'Data & AI',
    shortCode: 'CDM · 2',
    summary:
      'SQL pipelines, A/B tests, and read-only LLM tools that show their exact queries so numbers stay verifiable.',
    skills: ['Python', 'DuckDB / SQL', 'SciPy', 'LLM Workflows (Groq / Gemini)'],
    proofPoints: [
      'Zippto AI Analyst: read-only Groq LLM-to-SQL over DuckDB with an expandable SQL audit drawer.',
      'SQL Advanced certified (HackerRank) and 12/12 parity checks across 316,981 delivered orders.',
    ],
    nodes: [
      { id: 'cdm-l', code: 'CDM', label: 'DuckDB & SciPy', x: 35, y: 52 },
      { id: 'cdm-r', code: 'CDM', label: 'LLM Workflows', x: 65, y: 52 },
    ],
  },
  {
    id: 'defence',
    line: 'Defence',
    tabLabel: 'Defence',
    role: 'Engineering & Ops',
    shortCode: 'DEF · 4+1',
    summary:
      'Web apps, scheduled data pipelines, and banking API integrations built to run reliably with zero babysitting.',
    skills: ['React', 'REST APIs', 'Supabase', 'GitHub Actions', 'Trade Finance Automation'],
    proofPoints: [
      'Société Générale: connected SWIFT and REST APIs across 6 systems, cutting LC issuance from 3 days to under 4 hours.',
      'India Job Radar: zero-server React/Vite PWA synced twice daily with GitHub Actions and Supabase RLS.',
    ],
    nodes: [
      { id: 'rb', code: 'RB', label: 'React & Vite', x: 17, y: 70 },
      { id: 'rcb', code: 'CB', label: 'REST APIs', x: 39, y: 72 },
      { id: 'lcb', code: 'CB', label: 'Supabase', x: 61, y: 72 },
      { id: 'lb', code: 'LB', label: 'GitHub Actions', x: 83, y: 70 },
      { id: 'gk', code: 'GK', label: 'Reliability & QA', x: 50, y: 90 },
    ],
  },
];
