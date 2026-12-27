# Adarsh Talla — The Tactical Boardroom

Personal portfolio site built for **https://adarsh-talla.github.io/**.

I am an MBA (Finance & Marketing) candidate at MANIT Bhopal (8.52 CGPA) and former Trade Finance Software Engineer at Société Générale. This site collects my shipped analytics products, financial models, automation work, and an interactive 4-2-2-2 capability pitch.

## What's Inside

- **Hero & Telemetry Strip:** Summary metrics (`MANIT BHOPAL MBA '27`, `8.52 CGPA`, `EX-SOCIÉTÉ GÉNÉRALE`, `340K+ ORDERS ANALYSED`), resume download (`/Adarsh_Talla_Resume.pdf`), and a Dark Broadcast / Light Boardroom Paper theme toggle persisted in `localStorage`.
- **Flagship Case Studies:** Editorial grid covering Zippto Night-Owl Analytics, India Job Radar, the NSE All-Stock DCF Valuation Engine, and Société Générale Trade Finance LC Automation. Clicking any card opens a slide-over **Tactical Breakdown** drawer with problem statement, architecture decisions, quantified results, live links, focus trap, and Escape / backdrop close.
- **Interactive 4-2-2-2 Capability Pitch:** Minimalist SVG football pitch (`ST`, `CAM`, `CDM`, `RB / CB / CB / LB`, `GK`) mapping Product & GTM, Finance & Strategy, Data & AI, and Engineering & Ops. Clicking or hovering a line updates a fixed detail panel without shifting layout.
- **Experience, Leadership & Lab:** Work history (Société Générale, Millennium Money Finance), education (MANIT Bhopal, MLRITM Hyderabad), campus roles (DataBiz, CR, Students' Council), and secondary work (Zomato vs. Swiggy SPSS factor analysis, Zomato Global Restaurant Analytics, Ditto Insurance strategy, and 3D Wizard's Chess).
- **Contact:** Direct LinkedIn and GitHub links plus a one-click email copy button (`adarshtalla03@gmail.com`).

## Stack

- **UI:** React 18, TypeScript, Vite 6, Tailwind CSS 3, Framer Motion, Lucide Icons
- **Fonts:** Instrument Serif, Plus Jakarta Sans, JetBrains Mono (`tabular-nums`)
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
    sections/                  # Hero, FlagshipProjects, TacticalDrawer, PitchMap, ExperienceBento, ContactFooter
    ui/                        # TelemetryDot, ThemeToggle
  data/                        # Verified profile, projects, and 4-2-2-2 pitch data
  hooks/                       # Theme state & localStorage persistence
  lib/                         # Shared motion curves/springs and className helper
DESIGN.md                      # Brand tokens, contrast rules, and component specs
```

## Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which runs `npm ci`, `npm run build`, uploads `./dist`, and deploys directly to GitHub Pages. Make sure **Settings → Pages → Source** is set to **GitHub Actions**.

Raw notes, source drafts, and local media live in `/context/`, which is git-ignored and never committed.

## Links

- **Live Site:** https://adarsh-talla.github.io/
- **LinkedIn:** https://www.linkedin.com/in/adarsh-talla/
- **GitHub:** https://github.com/Adarsh-Talla
