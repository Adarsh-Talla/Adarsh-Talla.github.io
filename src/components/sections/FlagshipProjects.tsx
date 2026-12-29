import { useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../../data/projects';
import { BorderBeam } from '../ui/BorderBeam';
import { TacticalDrawer } from './TacticalDrawer';

function TradeFinanceSchematic() {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-hairline bg-canvas p-6">
      <div className="flex items-center justify-between font-mono text-[11px] text-muted">
        <span>SWIFT → CORE BANKING</span>
        <span className="text-emerald-accessible tabular-nums">−88% CYCLE TIME</span>
      </div>

      {/* Minimalist Opta-style integration schematic */}
      <svg
        viewBox="0 0 420 120"
        className="w-full"
        role="img"
        aria-label="Schematic of SWIFT messages integrated across 6 banking REST APIs reducing LC issuance from 3 days to under 4 hours"
      >
        {/* Connecting hairlines */}
        <line x1="68" y1="60" x2="150" y2="28" stroke="var(--pitch-line)" strokeWidth="1.2" />
        <line x1="68" y1="60" x2="150" y2="60" stroke="var(--pitch-line)" strokeWidth="1.2" />
        <line x1="68" y1="60" x2="150" y2="92" stroke="var(--pitch-line)" strokeWidth="1.2" />
        <line x1="250" y1="28" x2="332" y2="60" stroke="var(--accent-emerald)" strokeWidth="1.2" strokeOpacity="0.65" />
        <line x1="250" y1="60" x2="332" y2="60" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <line x1="250" y1="92" x2="332" y2="60" stroke="var(--accent-emerald)" strokeWidth="1.2" strokeOpacity="0.65" />

        {/* Origin node */}
        <rect x="8" y="42" width="60" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="38" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="JetBrains Mono, monospace">
          SWIFT
        </text>

        {/* Middle layer: 6 systems grouped */}
        {[
          { y: 12, label: 'API 01 · 02' },
          { y: 44, label: 'API 03 · 04' },
          { y: 76, label: 'API 05 · 06' },
        ].map((box) => (
          <g key={box.label}>
            <rect x="150" y={box.y} width="100" height="32" rx="6" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
            <text x="200" y={box.y + 20} textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono, monospace">
              {box.label}
            </text>
          </g>
        ))}

        {/* Output node */}
        <rect x="332" y="42" width="80" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" />
        <text x="372" y="64" textAnchor="middle" fill="var(--accent-text)" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          &lt; 4 HRS
        </text>
      </svg>

      <div className="flex items-center justify-between border-t border-hairline pt-3 font-mono text-[11px] text-muted tabular-nums">
        <span>3 DAYS BEFORE</span>
        <span>6 SYSTEMS</span>
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3 w-3" aria-hidden="true" />
          ENTERPRISE
        </span>
      </div>
    </div>
  );
}

export function FlagshipProjects() {
  const [selected, setSelected] = useState<FlagshipProject | null>(null);

  return (
    <section id="work" className="border-b border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
              Flagship Case Studies
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
              Selected Match Reports
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm leading-relaxed text-muted">
            Click any card for the problem statement, architecture decisions, and full numbers.
          </p>
        </div>

        {/* Netflix-style editorial showcase grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {FLAGSHIP_PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelected(project)}
              className="card-elevate group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-hairline bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <BorderBeam size={140} duration={4.5} />
              {project.image ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-canvas">
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    width={2000}
                    height={1125}
                    className="card-media-zoom h-full w-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : (
                <TradeFinanceSchematic />
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted tabular-nums">
                    <span>
                      {project.code} · {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl leading-snug text-ink sm:text-[1.75rem]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {project.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-hairline pt-4">
                  <div>
                    <p className="font-mono text-xl font-semibold text-emerald-accessible tabular-nums">
                      {project.headlineMetric}
                    </p>
                    <p className="font-mono text-[11px] text-muted">{project.headlineLabel}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink transition-colors duration-200 group-hover:text-emerald-accessible">
                    <span>Tactical Breakdown</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <TacticalDrawer project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
