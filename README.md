# Adarsh Talla — The Tactical Boardroom

Personal portfolio site built for **https://adarsh-talla.github.io/**.

I am an MBA (Finance & Marketing) candidate at MANIT Bhopal (8.52 CGPA) and former Trade Finance Software Engineer at Société Générale. This site collects my shipped analytics products, financial models, automation work, honours, and an interactive tactical capability pitch.

## What's Inside

- **Hero & Telemetry:** Pause-on-hover broadcast telemetry marquee, animated KPI counters (`8.52` MBA CGPA, `340,249` Orders Analysed, `Top 300 — Unstop Management Leaderboard`), resume download (`/Adarsh_Talla_Resume.pdf`), and a Dark Broadcast / Light Boardroom Paper theme toggle persisted in `localStorage`.
- **Flagship Case Studies:** Editorial grid covering Zippto Night-Owl Analytics, India Job Radar (450 verified company career portals across 19 hiring platforms + 5 standalone feeds), the NSE All-Stock DCF Valuation Engine, and Société Générale Trade Finance LC Automation. Clicking any card opens a slide-over **Tactical Breakdown** drawer with problem statement, architecture decisions, quantified results, live links, focus trap, Escape/backdrop close, and Lenis scroll locking.
- **Interactive Tactical Capability Pitch:** Opta/StatsBomb-style hairline SVG pitch with 10 shared outfield nodes, live formation morphing (`4-2-2-2 Hybrid`, `4-3-3 Product & Analytics`, `3-5-2 Finance & Strategy`), animated project passing sequences with directional arrowheads and step badges, an impact heatmap view, and a fixed-height Tactical Inspector panel.
- **Experience, Honours & Leadership:** Work history (Société Générale, Millennium Money Finance), education (MANIT Bhopal, MLRITM Hyderabad), Match Record (`Top 300 — Unstop Management Leaderboard`, `20+` case competitions, Tech-Track 2.0 Finalist, IIM Udaipur VAAD-VIVAAD Grand Finalist), campus roles (DataBiz, CR & Students' Council, Tribal Heritage Week), and Research & Lab work.
- **Off the Pitch:** Compact 3-column strip covering Athletics, Campus & Stage, Interests, and Languages (`English · Hindi · Telugu · German (A2)`).
- **Contact:** Direct LinkedIn and GitHub links plus a one-click email copy button (`adarshtalla03@gmail.com`).

## Stack

- **UI & Motion:** React 18, TypeScript, Vite 6, Tailwind CSS 3, Framer Motion, Lenis, Lucide Icons
- **Typography:** Instrument Serif, Plus Jakarta Sans, JetBrains Mono (`tabular-nums`)
- **Deployment:** GitHub Actions → GitHub Pages (`base: '/'` in `vite.config.ts`)

## Run Locally

```bash
npm ci
npm run dev
```

Build the production bundle:

```bash
npm run build
npm run preview
```

## Project Structure

```text
.github/workflows/deploy.yml   # GitHub Pages build & deploy on push to main
public/
  Adarsh_Talla_Resume.pdf      # Downloadable resume
  favicon.svg                  # Obsidian + emerald AT monogram
  og-preview.png               # 1200x630 Open Graph preview image
  media/                       # Portrait and flagship project screenshots
src/
  components/
    layout/                    # Navbar
    sections/                  # Hero, FlagshipProjects, TacticalDrawer, PitchMap, TacticalInspector, ExperienceBento, OffThePitch, ContactFooter
    ui/                        # TelemetryDot, ThemeToggle, NumberTicker, Marquee, BorderBeam
  data/                        # Verified profile, projects, honours, and pitch data
  hooks/                       # Theme state and Lenis scroll provider
  lib/                         # Shared motion curves/springs and className helper
DESIGN.md                      # Brand tokens, contrast rules, and component specs
```

## Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which runs `npm ci`, `npm run build`, uploads `./dist`, and deploys directly to GitHub Pages. Confirm **Settings → Pages → Source** is set to **GitHub Actions**.

Raw notes, source drafts, and local media live in `/context/`, which is git-ignored and never committed.

## Links

- **Live Site:** https://adarsh-talla.github.io/
- **LinkedIn:** https://www.linkedin.com/in/adarsh-talla/
- **GitHub:** https://github.com/Adarsh-Talla
