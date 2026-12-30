export type FormationId = '4-2-2-2' | '4-3-3' | '3-5-2';

export interface Coord {
  /** Horizontal desktop percentage (0 = left Defence goal -> 100 = right Attack goal) */
  x: number;
  /** Vertical desktop percentage (0 = top touchline -> 100 = bottom touchline, centerline = 50) */
  y: number;
}

export interface PitchNode {
  id:
    | 'unit-econ'
    | 'product-gtm'
    | 'dcf-val'
    | 'pricing-stat'
    | 'duckdb-sql'
    | 'ab-testing'
    | 'llm-ai'
    | 'python-auto'
    | 'react-ui'
    | 'ops-api';
  label: string;
  shortCode: string;
  zone: 'Attack' | 'Midfield' | 'Data & AI' | 'Engineering';
  tools: string[];
  proof: string;
  positions: Record<FormationId, Coord>;
}

export interface FormationConfig {
  id: FormationId;
  label: string;
  shortLabel: string;
  tagline: string;
  primaryNodes: PitchNode['id'][];
}

export interface PlaybookSequence {
  id: 'zippto' | 'job-radar' | 'dcf-engine' | 'sg-trade-finance';
  label: string;
  drawerId: string;
  steps: PitchNode['id'][];
  outcome: string;
  metric: string;
}

export interface HeatZone {
  id: 'analytics' | 'valuation' | 'shipping';
  name: string;
  telemetry: string;
  detail: string;
  nodes: PitchNode['id'][];
  /** Center & radius in canonical vertical coordinates */
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  intensity: number;
}

export const FORMATIONS: FormationConfig[] = [
  {
    id: '4-2-2-2',
    label: '4-2-2-2 Hybrid',
    shortLabel: '4-2-2-2',
    tagline: 'Balanced MBA finance, product analytics, and production engineering spine.',
    primaryNodes: ['unit-econ', 'dcf-val', 'duckdb-sql', 'python-auto', 'ops-api'],
  },
  {
    id: '4-3-3',
    label: '4-3-3 Product & Analytics',
    shortLabel: '4-3-3',
    tagline: 'High-press experimentation, LLM workflows, and live user-facing shipping.',
    primaryNodes: ['product-gtm', 'unit-econ', 'duckdb-sql', 'ab-testing', 'llm-ai', 'react-ui'],
  },
  {
    id: '3-5-2',
    label: '3-5-2 Finance & Strategy',
    shortLabel: '3-5-2',
    tagline: 'Valuation-first shape pairing DCF models, factor pricing, and unit economics.',
    primaryNodes: ['dcf-val', 'pricing-stat', 'unit-econ', 'product-gtm', 'duckdb-sql'],
  },
];

export const PITCH_NODES: PitchNode[] = [
  {
    id: 'unit-econ',
    label: 'Unit Economics & P&L',
    shortCode: 'UE',
    zone: 'Attack',
    tools: ['Contribution Margin', 'Store P&L', 'Breakeven', 'Cohort LTV'],
    proof: 'Found -₹21.52 vs ₹97.17 margin across 316,981 delivered Zippto orders (340,249 raw orders).',
    positions: {
      '4-2-2-2': { x: 84, y: 36 },
      '4-3-3': { x: 82, y: 50 },
      '3-5-2': { x: 84, y: 65 },
    },
  },
  {
    id: 'product-gtm',
    label: 'Product & GTM Strategy',
    shortCode: 'GTM',
    zone: 'Attack',
    tools: ['PRD & Specs', 'Market Sizing', 'Funnel Design', 'Stakeholder Alignment'],
    proof: 'Sized the ₹4.1 lakh crore Ditto "Missing Middle" market and shipped India Job Radar for 11 tracks.',
    positions: {
      '4-2-2-2': { x: 84, y: 64 },
      '4-3-3': { x: 82, y: 20 },
      '3-5-2': { x: 60, y: 32 },
    },
  },
  {
    id: 'dcf-val',
    label: 'DCF & Equity Valuation',
    shortCode: 'DCF',
    zone: 'Midfield',
    tools: ['FCFF', 'Reverse DCF', 'CAPM WACC', 'Exit EV/EBITDA'],
    proof: 'Evolved Cipla Ltd. equity research model into a live Nifty 50 DCF engine hosted on GitHub Pages.',
    positions: {
      '4-2-2-2': { x: 64, y: 24 },
      '4-3-3': { x: 18, y: 84 },
      '3-5-2': { x: 84, y: 35 },
    },
  },
  {
    id: 'pricing-stat',
    label: 'Factor Analysis & Pricing',
    shortCode: 'PRC',
    zone: 'Midfield',
    tools: ['SPSS 25', 'Sensitivity Grids', 'Fee Elasticity', 'Survey Design'],
    proof: 'SPSS factor study (N=150) explained 78.9% variance; Operational Efficiency led satisfaction (beta 0.39).',
    positions: {
      '4-2-2-2': { x: 64, y: 76 },
      '4-3-3': { x: 50, y: 76 },
      '3-5-2': { x: 48, y: 14 },
    },
  },
  {
    id: 'duckdb-sql',
    label: 'DuckDB & SQL Pipelines',
    shortCode: 'SQL',
    zone: 'Data & AI',
    tools: ['DuckDB', 'PostgreSQL', 'MySQL', 'Reconciliation Views'],
    proof: 'Built a 10-view DuckDB pipeline over 340,249 raw orders with 12/12 parity assertions.',
    positions: {
      '4-2-2-2': { x: 42, y: 35 },
      '4-3-3': { x: 50, y: 50 },
      '3-5-2': { x: 40, y: 50 },
    },
  },
  {
    id: 'ab-testing',
    label: 'SciPy & A/B Testing',
    shortCode: 'A/B',
    zone: 'Data & AI',
    tools: ['SciPy', 'Welch t-test', 'SRM Checks', 'Diff-in-Diff'],
    proof: 'Verified +14.85% night order lift and novelty decay (+36.57% W9 → −0.03% W16; halo p = 0.275).',
    positions: {
      '4-2-2-2': { x: 42, y: 65 },
      '4-3-3': { x: 50, y: 24 },
      '3-5-2': { x: 60, y: 68 },
    },
  },
  {
    id: 'llm-ai',
    label: 'LLM & AI Workflows',
    shortCode: 'LLM',
    zone: 'Data & AI',
    tools: ['Groq', 'Gemini', 'LLM-to-SQL', 'Custom GPTs'],
    proof: 'Shipped a read-only Groq (gpt-oss-120b) analyst writing verified DuckDB SQL inside Streamlit.',
    positions: {
      '4-2-2-2': { x: 18, y: 16 },
      '4-3-3': { x: 82, y: 80 },
      '3-5-2': { x: 48, y: 86 },
    },
  },
  {
    id: 'python-auto',
    label: 'Python & Automation',
    shortCode: 'PY',
    zone: 'Engineering',
    tools: ['Python 3.11', 'yfinance ETL', 'GitHub Actions', 'Scrapers'],
    proof: 'Automated daily NSE EOD snapshots, twice-daily job scrapes, and +30% faster equity screening.',
    positions: {
      '4-2-2-2': { x: 18, y: 38 },
      '4-3-3': { x: 18, y: 38 },
      '3-5-2': { x: 18, y: 50 },
    },
  },
  {
    id: 'react-ui',
    label: 'React & Interactive UI',
    shortCode: 'UI',
    zone: 'Engineering',
    tools: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS'],
    proof: 'Built India Job Radar PWA, NSE DCF Engine UI, and this portfolio with dark/light tokens.',
    positions: {
      '4-2-2-2': { x: 18, y: 62 },
      '4-3-3': { x: 18, y: 16 },
      '3-5-2': { x: 18, y: 76 },
    },
  },
  {
    id: 'ops-api',
    label: 'APIs, Supabase & Trade Ops',
    shortCode: 'API',
    zone: 'Engineering',
    tools: ['REST APIs', 'SWIFT', 'Supabase RLS', 'Telegram Alerts'],
    proof: 'Connected SWIFT with 6 banking REST APIs at Société Générale, cutting LC issuance from 3d to <4h.',
    positions: {
      '4-2-2-2': { x: 18, y: 84 },
      '4-3-3': { x: 18, y: 62 },
      '3-5-2': { x: 18, y: 24 },
    },
  },
];

export const PLAYBOOK_SEQUENCES: PlaybookSequence[] = [
  {
    id: 'zippto',
    label: 'Zippto Night-Owl',
    drawerId: 'zippto',
    steps: ['python-auto', 'duckdb-sql', 'ab-testing', 'llm-ai', 'unit-econ'],
    outcome: 'Found -₹21.52 vs ₹97.17 margin across 340,249 raw orders (316,981 delivered).',
    metric: '+₹6.89L swing',
  },
  {
    id: 'job-radar',
    label: 'India Job Radar',
    drawerId: 'job-radar',
    steps: ['python-auto', 'ops-api', 'llm-ai', 'react-ui', 'product-gtm'],
    outcome: 'Pulls 450 verified company boards across 19 ATS platforms + 5 standalone feeds, with Groq classification and Telegram/Discord alerts.',
    metric: '24 Sources',
  },
  {
    id: 'dcf-engine',
    label: 'NSE DCF Engine',
    drawerId: 'dcf-engine',
    steps: ['python-auto', 'dcf-val', 'pricing-stat', 'react-ui'],
    outcome: 'Multi-stock GitHub Pages valuation app evolved from Cipla Ltd. equity research.',
    metric: 'Nifty 50 EOD',
  },
  {
    id: 'sg-trade-finance',
    label: 'Société Générale',
    drawerId: 'sg-trade-finance',
    steps: ['ops-api', 'python-auto', 'unit-econ'],
    outcome: 'Automated Letter of Credit workflow, cutting turnaround from 3 days to under 4 hours.',
    metric: '3d → <4h',
  },
];

export const HEAT_ZONES: HeatZone[] = [
  {
    id: 'analytics',
    name: 'Analytics Engine',
    telemetry: 'ZONE: ANALYTICS ENGINE · 340K+ ORDERS · 2 LIVE APPS',
    detail: 'Highest concentration of shipped output: DuckDB cleaning pipelines, SciPy A/B testing, and Python ETL.',
    nodes: ['duckdb-sql', 'python-auto', 'ab-testing'],
    cx: 36,
    cy: 48,
    rx: 23,
    ry: 32,
    intensity: 0.56,
  },
  {
    id: 'valuation',
    name: 'Valuation & Strategy',
    telemetry: 'ZONE: VALUATION & STRATEGY · NIFTY 50 DCF · −₹21.52 AUDIT',
    detail: 'Corporate finance models wired directly to market data, unit economics, and executive P&L recommendations.',
    nodes: ['dcf-val', 'unit-econ'],
    cx: 74,
    cy: 30,
    rx: 20,
    ry: 24,
    intensity: 0.42,
  },
  {
    id: 'shipping',
    name: 'Product Shipping',
    telemetry: 'ZONE: PRODUCT SHIPPING · 6 BANKING APIS · 2× DAILY SYNC',
    detail: 'Production React UIs, Supabase cloud sync, GitHub Actions automation, and SWIFT/REST banking integrations.',
    nodes: ['react-ui', 'ops-api'],
    cx: 20,
    cy: 72,
    rx: 18,
    ry: 22,
    intensity: 0.36,
  },
];
