# DESIGN.md — "The Tactical Boardroom" (Adarsh Talla Portfolio)

> **Source of Truth:** Derived from `design-system/adarsh-talla-portfolio/MASTER.md` (spacing scale, shadows, accessibility, motion, and anti-pattern rules) with **brand token and aesthetic overrides** for **The Tactical Boardroom**.

---

## 1. Visual Direction & Theme Modes

**"The Tactical Boardroom"** — an editorial, minimalist executive portfolio for **Adarsh Talla** (MBA Finance & Marketing candidate at MANIT Bhopal who ships production code and analytics).

**Core Aesthetic Pillars:**
- **Apple typographic precision:** Generous negative space, razor-sharp hierarchy, disciplined optical alignment, zero visual clutter.
- **Netflix editorial showcase cards:** High-impact, edge-to-edge visual preview frames for flagship case studies with crisp metadata headers, hairline rims, and instant narrative clarity (`Match State → The Play → Full-Time Stats`).
- **Minimalist Opta / StatsBomb football analytics:** Clean tactical pitch lines, crisp geometric node markers, tabular monospace telemetry, and restrained data density — never playful, never loud.

### Color Tokens (Brand Override)

| Token | CSS Variable | Dark Broadcast (Default) | Light Boardroom Paper (Toggle) | Usage |
|-------|--------------|--------------------------|--------------------------------|-------|
| **Canvas** | `--bg-canvas` | `#090A0C` | `#F6F5F0` | Page background, main viewport |
| **Surface** | `--bg-surface` | `#111318` | `#FFFFFF` | Cards, panels, modals, drawers |
| **Primary Text** | `--text-primary` | `#F2F2EE` | `#111318` | Bone white headings/body (Dark), ink (Light) |
| **Muted Slate** | `--text-muted` | `#8A9099` | `#525866` | Captions, metadata, secondary labels |
| **Hairline Border** | `--border-hairline` | `rgba(242, 242, 238, 0.08)` | `rgba(17, 19, 24, 0.10)` | Card edges, dividers, subtle tactical grid lines |
| **Single Accent** | `--accent-emerald` | `#10B981` | `#10B981` | **Strictly** live telemetry dots, positive business lift/metrics, and active pitch nodes |

#### Theme Implementation Note
- Default mode is **Dark Broadcast** (`:root` / `data-theme="dark"`).
- Toggle switches to **Light Boardroom Paper** (`data-theme="light"`), keeping the page canvas warm paper (`#F6F5F0`) with elevated `#FFFFFF` card surfaces so borders and elevation stay crisp without washing out the viewport.
- **No secondary accent colors.** Do not introduce blues, purples, or warm neon gradients from `MASTER.md` defaults. Negative financial deltas (e.g., `−₹21.52`, `−₹52.14`) stay neutral muted slate or monochrome high-contrast text unless explicitly flagged inside a data chart legend.

---

## 2. Typography (Brand Override)

| Role | Font Family | Weights | Styling Rules |
|------|-------------|---------|---------------|
| **Display Headlines** | `Instrument Serif` | `400` (Regular & Italic) | Editorial hero headlines, section titles, pull-quotes. Tight tracking (`-0.02em`), line-height `1.08–1.18`. |
| **UI & Body Copy** | `Plus Jakarta Sans` | `400`, `500`, `600`, `700` | Navigation, narrative copy (`Match State → The Play`), buttons, labels. Base `16px`, line-height `1.5–1.65`. |
| **KPIs, Numbers & Telemetry** | `JetBrains Mono` | `400`, `500`, `600` | All metrics (`340,249`, `−₹21.52`, `+14.85%`, `CGPA 8.52`), live status labels, year ranges, code tags. **Always** enable `font-variant-numeric: tabular-nums`. |

### Google Fonts Import
```css
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
```

---

## 3. Spacing, Layout & Elevation (from `MASTER.md`)

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` (`0.25rem`) | Tight gaps, badge padding |
| `--space-sm` | `8px` (`0.5rem`) | Icon gaps, inline spacing |
| `--space-md` | `16px` (`1rem`) | Standard padding, compact grids |
| `--space-lg` | `24px` (`1.5rem`) | Card padding, section inner gaps |
| `--space-xl` | `32px` (`2rem`) | Major grid gutters |
| `--space-2xl` | `48px` (`3rem`) | Section margins |
| `--space-3xl` | `64px` (`4rem`) | Hero & major vertical band padding |

### Shadow Depths (Restrained Glass / Hairline First)
| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.10)` | Cards, interactive controls |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.10)` | Modals, case-study drawers, popovers |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero media, featured project previews |

### Glass & Hairline Surface Rules
- Navigation bars, sticky filter bars, and drawers may use subtle frosted glass (`backdrop-filter: blur(12px–16px)`) backed by translucent `--bg-canvas` / `--bg-surface` and a `1px solid var(--border-hairline)` rim.
- Keep `max-w-6xl` or `max-w-7xl` editorial container widths with generous vertical breathing room and zero horizontal overflow across `375px`, `768px`, `1024px`, and `1440px`.

---

## 4. Accessibility & Interaction Rules (from `MASTER.md`)

- **Contrast:** Minimum `4.5:1` for body and UI text in both Dark Broadcast and Light Boardroom Paper modes. Verify `#10B981` text contrast on `#FFFFFF` / `#F6F5F0` (use `#10B981` strictly for dots, strokes, bars, and dark-mode positive metrics; use darkened accessible emerald only if a light-mode text pill fails 4.5:1, or pair `#10B981` dot + `--text-primary` label).
- **Focus Visibility:** Every interactive link, button, pitch node, and theme toggle must display a clear `:focus-visible` ring (never `outline: none` without a replacement).
- **Cursor & Affordance:** `cursor: pointer` on all clickable elements.
- **Touch Targets:** Minimum `44×44px` tap area for mobile controls and pitch nodes.
- **Motion:** Smooth `150–300ms` transitions for hover, theme switch, and drawer/panel reveals. Never animate `width`/`height` for layout transitions. Respect `@media (prefers-reduced-motion: reduce)`.
- **Media:** All project previews (`zippto-preview`, `job-radar-preview`, `dcf-engine-preview`) and `portrait.jpg` include descriptive `alt` text and explicit aspect ratios to prevent CLS (`< 0.1`). Interactive demos/videos (if added later) must never autoplay under reduced motion and must retain a static fallback.

---

## 5. Component Spec Summary

- **Primary Button / CTA:** High-contrast monochrome fill (`--text-primary` bg / `--bg-canvas` text) or `#10B981` strictly when representing a live action/deployment; `8px` radius, `12px 24px` padding, `200ms ease` hover lift (`translateY(-1px)`).
- **Secondary Button:** Transparent surface, `1px solid var(--border-hairline)`, `--text-primary` label, crisp border brighten on hover.
- **Case-Study Cards:** `--bg-surface`, `1px solid var(--border-hairline)`, `12px` radius, `24px` padding, subtle border/shadow elevation on hover without layout-shifting scale transforms.
- **Live Telemetry Indicator:** Small `6–8px` `#10B981` dot paired with `JetBrains Mono` uppercase status label.
- **4-2-2-2 Pitch Nodes:** Accessible buttons with `aria-pressed` / `aria-expanded`, `#10B981` active node border/dot, keyboard arrow/tab support.

---

## 6. Anti-Patterns (Do NOT Use)

- ❌ **No neon gradients** — zero glowing cyan/purple/pink mesh gradients or cyber glows
- ❌ **No cheesy football clipart** — no cartoon soccer balls, trophies, turf textures, or loud stadium graphics; keep tactical geometry strictly Opta/StatsBomb hairline minimal
- ❌ **No generic dev templates** — no boilerplate terminal intros, skill progress bars, or cookie-cutter card grids
- ❌ **Pure white full-page canvas** in light mode (use `#F6F5F0` Boardroom Paper canvas; `#FFFFFF` is for elevated surfaces only)
- ❌ **Multi-accent rainbow palettes** (no unapproved blues, purples, or warm neon — `#10B981` is the sole accent)
- ❌ **Emojis as UI icons** (use crisp SVG icons from `lucide-react`)
- ❌ **Missing `cursor: pointer`** on interactive elements
- ❌ **Layout-shifting hovers** (avoid `scale()` transforms that nudge neighboring cards)
- ❌ **Low-contrast muted text** (always meet `4.5:1` minimum)
- ❌ **Instant state changes** (always use `150–300ms` transitions)
- ❌ **Invisible focus states** (never remove focus rings)
- ❌ **Proportional numerals in KPIs** (always apply `tabular-nums` with `JetBrains Mono`)

---

## 7. Pre-Delivery Checklist

- [ ] No emojis used as icons (consistent `lucide-react` SVGs)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth `150–300ms` transitions
- [ ] Both Dark Broadcast and Light Boardroom Paper maintain `4.5:1` text contrast
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected globally
- [ ] Responsive verified at `375px`, `768px`, `1024px`, and `1440px`
- [ ] No content hidden behind fixed/sticky navigation
- [ ] No horizontal scroll on mobile
- [ ] All KPI numbers render in `JetBrains Mono` with `tabular-nums`

---

## 8. Proposed React + Vite + Tailwind Folder Structure

```text
D:\Portfolio\
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Pages build & deploy on push to main
├── context/                        # Local-only raw notes, resume & media (git-ignored)
├── design-system/
│   └── adarsh-talla-portfolio/
│       ├── MASTER.md               # Generated ui-ux-pro-max base system
│       └── preview.html            # Generated static design preview
├── public/
│   ├── media/                      # Optimized web assets copied from /context/media
│   │   ├── portrait.jpg
│   │   ├── zippto-preview.jpg
│   │   ├── job-radar-preview.jpg
│   │   └── dcf-engine-preview.jpg
│   ├── Adarsh_Talla_Resume.pdf     # Public downloadable resume PDF
│   └── favicon.svg
├── src/
│   ├── main.tsx                    # App entry point
│   ├── App.tsx                     # Root layout, theme provider & section composition
│   ├── index.css                   # Tailwind directives, font imports, CSS brand tokens
│   ├── data/
│   │   ├── profile.ts              # Verified identity, experience, education & leadership
│   │   ├── projects.ts             # Flagship (Match State -> Play -> Stats) + Lab shelf
│   │   └── pitch.ts                # 4-2-2-2 capability pitch nodes & skill details
│   ├── hooks/
│   │   └── useTheme.ts             # Dark Broadcast / Light Boardroom Paper state + persistence
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Sticky frosted header, section links & theme toggle
│   │   │   └── Footer.tsx          # Contact links, GitHub/LinkedIn, colophon
│   │   ├── ui/
│   │   │   ├── TelemetryDot.tsx    # Live #10B981 pulse dot + mono status label
│   │   │   ├── ThemeToggle.tsx     # Accessible Dark/Light switch
│   │   │   └── MetricCell.tsx      # JetBrains Mono tabular-nums KPI display
│   │   └── sections/
│   │       ├── Hero.tsx            # Editorial Instrument Serif hero, portrait & top KPIs
│   │       ├── PitchMap.tsx        # Interactive 4-2-2-2 Football Capability Pitch
│   │       ├── FlagshipProjects.tsx# Case-study cards + detail drawer/expandable view
│   │       ├── ExperienceTimeline.tsx # Société Générale, Millennium Money, MANIT leadership
│   │       └── LabShelf.tsx        # Secondary projects (Zomato Global/SPSS, Ditto, Chess, Tailor)
│   └── lib/
│       └── cn.ts                   # Minimal className helper
├── DESIGN.md                       # Finalized design contract (this file)
├── index.html                      # Meta tags, OG preview, Google Fonts preconnect
├── package.json
├── tailwind.config.js              # Mapped to CSS custom properties & 3 brand fonts
├── tsconfig.json
└── vite.config.ts                  # base: '/' for Adarsh-Talla.github.io
```
