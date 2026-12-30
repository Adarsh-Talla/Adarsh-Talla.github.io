export interface ProjectStat {
  label: string;
  value: string;
  positive?: boolean;
  note?: string;
}

export interface FlagshipProject {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  image?: string;
  imageAlt?: string;
  headlineMetric: string;
  headlineLabel: string;
  matchState: string;
  thePlay: string[];
  stats: ProjectStat[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  isInternal?: boolean;
}

export interface LabProject {
  id: string;
  title: string;
  tag: string;
  year: string;
  metric: string;
  summary: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'zippto',
    code: 'CASE 01',
    title: 'Zippto Night-Owl Analytics',
    subtitle: 'Unit Economics, A/B Testing & Live LLM-to-SQL Analyst',
    category: 'Product Analytics',
    year: '2026',
    image: '/media/zippto-preview.jpg',
    imageAlt: 'Zippto Night-Owl Executive Analytics dashboard showing unit economics verdict, KPIs, and AI SQL Analyst interface',
    headlineMetric: '+₹6.89L',
    headlineLabel: '8-week P&L swing',
    matchState:
      'Zippto needed a call on midnight delivery (00:00–04:00 IST) across 4 cities and 16 weeks: keep night ops running, end the ₹25 free-delivery waiver, or close under-used dark stores.',
    thePlay: [
      'Wrote a 10-view DuckDB SQL cleaning pipeline over 340,249 raw orders (316,981 delivered; 102,224 UTC-to-IST fixes; 3,702 duplicates dropped; 10,005 refunds linked).',
      'Ran SciPy checks: SRM balance, 9-metric Welch t-tests, Week 9–16 novelty decay, RCT and DiD Daytime Halo tests, and a 4-week OLS demand forecast.',
      'Built a read-only Groq AI Analyst (openai/gpt-oss-120b with gpt-oss-20b fallback) that writes DuckDB SQL, runs it live, renders Plotly charts, and opens the SQL query for audit.',
    ],
    stats: [
      { label: 'Cleaned Orders', value: '316,981 delivered', note: 'from 340,249 raw orders' },
      { label: 'Night vs. Day Margin', value: '-₹21.52 vs ₹97.17', note: 'Hyderabad: -₹52.14' },
      { label: 'Store Fixed Cost', value: '₹20.6 Lakh', note: 'across 896 store-nights' },
      { label: 'Free-Delivery Lift', value: '+14.85%', positive: true, note: 'W9 +36.57% → W16 -0.03%' },
      { label: 'Projected Turnaround', value: '+₹57,130 / 8 wk', positive: true, note: 'from -₹6.32 Lakh loss' },
      { label: 'Daytime Halo (RCT)', value: 'p = 0.275', note: 'not significant' },
    ],
    stack: ['Python 3.11', 'DuckDB', 'SQL', 'SciPy', 'Streamlit', 'Plotly', 'Groq LLM'],
    liveUrl: 'https://zippto-night-owl-analytic.streamlit.app/',
    liveLabel: 'Launch Live App',
    repoUrl: 'https://github.com/Adarsh-Talla/zippto-night-owl-analytics',
  },
  {
    id: 'job-radar',
    code: 'CASE 02',
    title: 'India Job Radar',
    subtitle: '450 verified company boards across 19 ATS platforms + 5 standalone feeds',
    category: 'Product Engineering',
    year: '2026',
    image: '/media/job-radar-preview.jpg',
    imageAlt: 'India Job Radar web application showing active early-career jobs, category pills, and synced status bar',
    headlineMetric: '24 Sources',
    headlineLabel: '19 ATS · 5 feeds',
    matchState:
      'Early-career candidates (0–2 yrs) in India waste hours checking separate company portals and stale job boards for product, strategy, analytics, and finance roles.',
    thePlay: [
      'Pulls from 19 direct ATS platforms across 450 verified company boards—led by Greenhouse (117), Ashby (76), SmartRecruiters (51), Lever (35), Keka Hire (16), Workday (15), and Oracle Cloud HCM (11), plus 12 more (Rippling, Workable, Teamtailor, Breezy HR, Recruitee, BambooHR, Pinpoint HQ, Zoho Recruit, Phenom People, Freshteam, Eightfold AI, SAP SuccessFactors).',
      'Adds 5 standalone feeds: Amazon Jobs Direct, Unstop, Hiring.cafe (via curl_cffi in CI), Startup Jobs (API with zero-key RSS fallback), and MeetFrank. Keeps direct company links over aggregators and splits active jobs.json from 90-day archived_jobs.json for fast mobile loads.',
      'Wires 3 optional utility APIs: Groq (openai/gpt-oss-20b) for borderline job classification and a BYOK AI Resume Advisor in the job drawer, Telegram Bot & Discord Webhook for instant alerts, and Supabase for cross-device tracking and watchlist sync.',
    ],
    stats: [
      { label: 'Job-Data Sources', value: '24', positive: true, note: '19 direct ATS + 5 standalone feeds' },
      { label: 'Verified ATS Boards', value: '450', positive: true, note: 'Greenhouse 117, Ashby 76, SmartRecruiters 51' },
      { label: 'Standalone Feeds', value: '5', note: 'Amazon, Unstop, Hiring.cafe, Startup Jobs, MeetFrank' },
      { label: 'Optional Utility APIs', value: '3', note: 'Groq LLM, Telegram/Discord, Supabase' },
    ],
    stack: ['React 18', 'Vite 6', 'Tailwind', 'Python', 'Groq', 'Supabase', 'GitHub Actions', 'Telegram'],
    liveUrl: 'https://adarsh-talla.github.io/india-job-radar/',
    liveLabel: 'Launch Live App',
    repoUrl: 'https://github.com/Adarsh-Talla/india-job-radar',
  },
  {
    id: 'dcf-engine',
    code: 'CASE 03',
    title: 'NSE All-Stock DCF Valuation Engine',
    subtitle: 'Interactive Nifty 50 FCFF & Reverse DCF Platform',
    category: 'Finance & Strategy',
    year: '2026',
    image: '/media/dcf-engine-preview.jpg',
    imageAlt: 'NSE All-Stock DCF Valuation Engine displaying Reliance Industries valuation drivers, FCFF forecast chart, and valuation football field',
    headlineMetric: 'Nifty 50',
    headlineLabel: 'Daily EOD pipeline',
    matchState:
      'Excel DCF sheets get slow once you compare multiple NSE stocks, test Bear/Base/Bull cases, or back out the growth rate priced into the share.',
    thePlay: [
      'Turned the Cipla Ltd. equity research model into a 3-file GitHub Pages app. A GitHub Action runs yfinance Mon–Fri at 4:00 PM IST to refresh Nifty 50 data in ₹ Crores.',
      'Built 5-year FCFF sliders, a binary-search Reverse DCF solver, a CAPM WACC builder, Gordon Growth and Exit EV/EBITDA cross-checks, a football field chart vs. the 52-week range, and a 5×5 heatmap.',
      'Added a warning for Banks, NBFCs, and Insurers where standard FCFF DCF does not fit, plus shareable URLs, CSV export, and 1-page PDF printouts.',
    ],
    stats: [
      { label: 'Universe', value: '50 + Custom', note: 'All Nifty 50 constituents' },
      { label: 'Data Pipeline', value: 'Mon–Fri 16:00 IST', positive: true, note: 'Automated yfinance EOD' },
      { label: 'Valuation Models', value: 'FCFF + Exit EV', note: 'Plus Reverse DCF solver' },
      { label: 'Hosting Cost', value: '₹0 / mo', positive: true, note: 'GitHub Pages + Actions' },
    ],
    stack: ['JavaScript', 'Chart.js', 'Tailwind', 'Python 3.11', 'yfinance', 'GitHub Actions'],
    liveUrl: 'https://adarsh-talla.github.io/nse-dcf-valuation/',
    liveLabel: 'Launch Live App',
    repoUrl: 'https://github.com/Adarsh-Talla/nse-dcf-valuation',
  },
  {
    id: 'sg-trade-finance',
    code: 'CASE 04',
    title: 'Trade Finance LC Automation',
    subtitle: 'Société Générale GSC India · Enterprise Workflow',
    category: 'Engineering & Ops',
    year: '2024',
    headlineMetric: '3d → <4h',
    headlineLabel: 'LC issuance cycle',
    matchState:
      'Manual Letter of Credit (LC) issuance across 6 banking systems took 3 days per cycle. Cutting it from 3 days to under 4 hours meant removing manual handoffs and data-mapping errors.',
    thePlay: [
      'Connected SWIFT messages directly to core banking REST APIs across 6 systems to remove manual handoffs.',
      'Collected requirements from ops and engineering, wrote process flows and functional specs, and shipped 2 weeks early.',
      'Wrote SQL reconciliation scripts and Power BI/Excel tracking dashboards. Found and fixed an upstream data-mapping bug before it caused USD 200K in discrepancies.',
    ],
    stats: [
      { label: 'Turnaround Time', value: '3 days → <4 hrs', positive: true, note: 'Delivered 2 weeks early' },
      { label: 'Systems Integrated', value: '6', note: 'SWIFT + REST APIs' },
      { label: 'Error Rate Reduction', value: '−10%', positive: true, note: 'SQL reconciliation scripts' },
      { label: 'Discrepancy Prevented', value: 'USD 200K', positive: true, note: 'Data-mapping defect fix' },
    ],
    stack: ['REST APIs', 'SWIFT', 'SQL', 'Power BI', 'Excel', 'Enterprise Ops'],
    isInternal: true,
  },
];

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'zomato-spss',
    title: 'Zomato vs. Swiggy Factor Analysis',
    tag: 'MBA Research · SPSS 25',
    year: '2025',
    metric: '78.9% variance',
    summary:
      'Grouped 12 service attributes into 3 factors in SPSS 25 (N=150 real plus calibrated survey responses). Operational Efficiency predicted satisfaction most strongly (beta 0.39).',
  },
  {
    id: 'zomato-global',
    title: 'Zomato Global Restaurant Analytics',
    tag: 'Streamlit · Power BI',
    year: '2025',
    metric: '9,551 restaurants',
    summary:
      'Separate global dashboard across 15 countries, 140 cities, and 145 cuisines with Python ETL, USD-normalized pricing, and a 3-page Power BI companion.',
    liveUrl: 'https://zomato-analysis-2.streamlit.app/',
    repoUrl: 'https://github.com/Adarsh-Talla/Zomato-Analysis',
  },
  {
    id: 'ditto',
    title: 'Ditto Insurance Growth Strategy',
    tag: 'Market Research Lead',
    year: '2025',
    metric: '₹4.1L Cr TAM',
    summary:
      'Sized the ₹4.1 lakh crore "Missing Middle" 10-year market. Proposed a phygital GTM with vernacular AI voice pilots and a WhatsApp claims bot.',
  },
  {
    id: 'wizards-chess',
    title: "3D Wizard's Chess — Gothic Sanctum",
    tag: 'Three.js · WebRTC',
    year: '2026',
    metric: '60 FPS WebGL',
    summary:
      'Browser-based 3D chess with sculpted guardians, Minimax AI, procedural Tone.js audio, dual clocks, and peer-to-peer multiplayer via PeerJS.',
    liveUrl: 'https://adarsh-talla.github.io/wizards_chess/',
    repoUrl: 'https://github.com/Adarsh-Talla/wizards_chess',
  },
];
