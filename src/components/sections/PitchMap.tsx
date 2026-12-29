import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  PITCH_ZONES,
  PROJECT_LANES,
  RECRUITER_LENSES,
  type PitchZone,
  type RecruiterLens,
} from '../../data/pitch';
import { cn } from '../../lib/cn';
import { TAB_SPRING, TACTILE_SPRING, UI_EASE_OUT } from '../../lib/motion';

export function PitchMap() {
  const [lens, setLens] = useState<RecruiterLens>('full');
  const [activeId, setActiveId] = useState<PitchZone['id']>('dm');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const currentLens = RECRUITER_LENSES.find((l) => l.id === lens) ?? RECRUITER_LENSES[0];
  const activeZone = PITCH_ZONES.find((z) => z.id === activeId) ?? PITCH_ZONES[0];
  const selectedLane = PROJECT_LANES.find((p) => p.id === selectedProjectId) ?? null;

  // Lookup table for fast node coordinates when drawing illuminated SVG passing lanes
  const nodeMap = useMemo(() => {
    const map = new Map<string, { x: number; y: number; zoneId: PitchZone['id'] }>();
    for (const zone of PITCH_ZONES) {
      for (const node of zone.nodes) {
        map.set(node.id, { x: node.x, y: node.y, zoneId: zone.id });
      }
    }
    return map;
  }, []);

  const handleLensChange = (nextLens: RecruiterLens) => {
    setLens(nextLens);
    const config = RECRUITER_LENSES.find((l) => l.id === nextLens);
    if (config && !config.activeZones.includes(activeId)) {
      setActiveId(config.defaultZone);
    }
  };

  const toggleProjectLane = (projectId: string) => {
    setSelectedProjectId((prev) => (prev === projectId ? null : projectId));
  };

  return (
    <section id="pitch" className="border-b border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
              Capability Formation
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
              Interactive 4-2-2-2 Pitch
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-relaxed text-muted">
            Switch the recruiter lens or highlight a project to trace the exact skill nodes used to ship it.
          </p>
        </div>

        {/* 3-Mode Recruiter Lens Toggle */}
        <div
          role="tablist"
          aria-label="Recruiter lens filter"
          className="mb-6 inline-flex flex-wrap gap-1 rounded-xl border border-hairline bg-surface p-1"
        >
          {RECRUITER_LENSES.map((item) => {
            const isSelected = lens === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="pitch-board-panel"
                aria-label={`Filter pitch by ${item.label}`}
                onClick={() => handleLensChange(item.id)}
                className={cn(
                  'pressable relative min-h-[40px] cursor-pointer rounded-lg px-3.5 py-2 font-mono text-[11px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
                  isSelected ? 'text-ink' : 'text-muted hover:text-ink'
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="pitch-lens-pill"
                    transition={reduce ? { duration: 0.1 } : TAB_SPRING}
                    className="absolute inset-0 rounded-lg border border-[var(--accent-text)]/60 bg-[var(--accent-subtle)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Fixed-height tactical board layout (zero layout shift on desktop) */}
        <div id="pitch-board-panel" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Minimalist Opta/StatsBomb SVG Pitch + Project Passing Lane Pills */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="rounded-xl border border-hairline bg-surface p-3 sm:p-6">
              <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                <span>FORMATION · 4-2-2-2</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-accessible">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-pitch" aria-hidden="true" />
                  {selectedLane ? selectedLane.shortLabel.toUpperCase() : activeZone.line.toUpperCase()}
                </span>
              </div>

              <div className="relative mx-auto aspect-square w-full max-w-[440px]">
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full"
                  role="img"
                  aria-label="4-2-2-2 tactical pitch mapping product, finance, data, and engineering capabilities"
                >
                  <rect
                    x="4"
                    y="4"
                    width="92"
                    height="92"
                    rx="1.5"
                    fill="var(--bg-canvas)"
                    stroke="var(--pitch-line)"
                    strokeWidth="0.55"
                  />
                  <line x1="4" y1="50" x2="96" y2="50" stroke="var(--pitch-line)" strokeWidth="0.45" />
                  <circle cx="50" cy="50" r="10.5" fill="none" stroke="var(--pitch-line)" strokeWidth="0.45" />
                  <circle cx="50" cy="50" r="0.85" fill="var(--pitch-line)" />

                  <rect x="26" y="4" width="48" height="15" fill="none" stroke="var(--pitch-line)" strokeWidth="0.45" />
                  <rect x="37" y="4" width="26" height="6" fill="none" stroke="var(--pitch-line)" strokeWidth="0.4" />

                  <rect x="26" y="81" width="48" height="15" fill="none" stroke="var(--pitch-line)" strokeWidth="0.45" />
                  <rect x="37" y="90" width="26" height="6" fill="none" stroke="var(--pitch-line)" strokeWidth="0.4" />

                  {/* Tactical line bands */}
                  {[15, 33, 52, 71].map((avgY, i) => {
                    const zone = PITCH_ZONES[i];
                    const isZoneActive = !selectedLane && zone.id === activeId;
                    const inLens = currentLens.activeZones.includes(zone.id);
                    return (
                      <line
                        key={`${zone.id}-band`}
                        x1="10"
                        y1={avgY}
                        x2="90"
                        y2={avgY}
                        stroke={isZoneActive ? 'var(--accent-text)' : 'var(--pitch-line)'}
                        strokeWidth={isZoneActive ? '0.55' : '0.32'}
                        strokeDasharray={isZoneActive ? '1.6 1.2' : '1 1.6'}
                        opacity={isZoneActive ? 0.85 : inLens ? 0.62 : 0.24}
                        style={{ transition: 'stroke 180ms ease, opacity 180ms ease' }}
                      />
                    );
                  })}

                  {/* Default subtle spine lanes */}
                  <g stroke="var(--pitch-line)" strokeWidth="0.38" opacity={selectedLane ? 0.28 : 0.72} style={{ transition: 'opacity 180ms ease' }}>
                    <line x1="35" y1="15" x2="24" y2="33" />
                    <line x1="65" y1="15" x2="76" y2="33" />
                    <line x1="24" y1="33" x2="35" y2="52" />
                    <line x1="76" y1="33" x2="65" y2="52" />
                    <line x1="35" y1="52" x2="39" y2="72" />
                    <line x1="65" y1="52" x2="61" y2="72" />
                    <line x1="35" y1="52" x2="17" y2="70" />
                    <line x1="65" y1="52" x2="83" y2="70" />
                    <line x1="39" y1="72" x2="50" y2="87" />
                    <line x1="61" y1="72" x2="50" y2="87" />
                  </g>

                  {/* Illuminated emerald SVG passing lanes for selected project */}
                  <AnimatePresence>
                    {selectedLane &&
                      selectedLane.edges.map(([fromId, toId], idx) => {
                        const a = nodeMap.get(fromId);
                        const b = nodeMap.get(toId);
                        if (!a || !b) return null;
                        return (
                          <motion.path
                            key={`${selectedLane.id}-${fromId}-${toId}`}
                            d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
                            fill="none"
                            pathLength={1}
                            stroke="var(--accent-text)"
                            strokeWidth="0.85"
                            strokeLinecap="round"
                            strokeDasharray="1"
                            initial={reduce ? { opacity: 0 } : { strokeDashoffset: 1, opacity: 0 }}
                            animate={reduce ? { opacity: 0.95 } : { strokeDashoffset: 0, opacity: 0.95 }}
                            exit={{ opacity: 0, transition: { duration: 0.14, ease: UI_EASE_OUT } }}
                            transition={{
                              duration: reduce ? 0.12 : 0.24,
                              delay: reduce ? 0 : idx * 0.035,
                              ease: UI_EASE_OUT,
                            }}
                          />
                        );
                      })}
                  </AnimatePresence>
                </svg>

                {/* Accessible HTML button nodes */}
                {PITCH_ZONES.map((zone) => {
                  const zoneInLens = currentLens.activeZones.includes(zone.id);
                  return zone.nodes.map((node) => {
                    const inProject = selectedLane?.nodes.includes(node.id) ?? false;
                    const isHighlighted = selectedLane
                      ? inProject
                      : zone.id === activeId && zoneInLens;
                    const isDimmed = selectedLane ? !inProject : !zoneInLens;

                    return (
                      <motion.button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveId(zone.id)}
                        onMouseEnter={() => {
                          if (!selectedLane) setActiveId(zone.id);
                        }}
                        onFocus={() => setActiveId(zone.id)}
                        animate={{
                          opacity: isDimmed ? 0.32 : 1,
                          scale: isHighlighted && !reduce ? 1.04 : 1,
                        }}
                        whileTap={reduce ? undefined : { scale: 0.94 }}
                        transition={TACTILE_SPRING}
                        aria-pressed={isHighlighted}
                        aria-label={`${zone.line}, ${node.code} ${node.label} — ${zone.role}`}
                        style={{
                          left: `${node.x}%`,
                          top: `${node.y}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                        className="group absolute flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                      >
                        <span
                          className={cn(
                            'flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[11px] font-semibold group-focus-visible:ring-2 group-focus-visible:ring-[var(--focus-ring)] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--bg-canvas)]',
                            isHighlighted
                              ? 'border-[var(--accent-text)] bg-emerald-pitch text-[#090A0C] ring-2 ring-[var(--accent-text)]/40 ring-offset-2 ring-offset-[var(--bg-canvas)]'
                              : 'border-[var(--border-strong)] bg-surface text-ink group-hover:border-[var(--accent-text)]'
                          )}
                          style={{
                            transition:
                              'background-color 160ms ease, border-color 160ms ease, color 160ms ease',
                          }}
                        >
                          {node.code}
                        </span>
                        <span
                          className={cn(
                            'hidden whitespace-nowrap rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[11px] leading-none font-medium sm:inline-block',
                            isHighlighted ? 'text-emerald-accessible' : 'text-muted'
                          )}
                          style={{ transition: 'color 160ms ease' }}
                        >
                          {node.label}
                        </span>
                      </motion.button>
                    );
                  });
                })}
              </div>
            </div>

            {/* Project Passing Lane Pills below the pitch */}
            <div className="rounded-xl border border-hairline bg-surface p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-muted uppercase">
                  Project Passing Lanes
                </span>
                {selectedLane && (
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(null)}
                    className="cursor-pointer font-mono text-[11px] text-emerald-accessible underline-offset-4 hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {PROJECT_LANES.map((proj) => {
                  const isActive = selectedProjectId === proj.id;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`Highlight ${proj.label} passing lane on pitch`}
                      onClick={() => toggleProjectLane(proj.id)}
                      className={cn(
                        'pressable min-h-[40px] cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
                        isActive
                          ? 'border-[var(--accent-text)] bg-[var(--accent-subtle)] text-emerald-accessible'
                          : 'border-hairline bg-canvas text-muted hover:border-[var(--border-strong)] hover:text-ink'
                      )}
                    >
                      {proj.label}
                    </button>
                  );
                })}
              </div>
              <p
                aria-live="polite"
                className="mt-2.5 min-h-[1.25rem] font-mono text-[11px] text-muted"
              >
                {selectedLane
                  ? selectedLane.note
                  : 'Select a project to trace its emerald passing lane across the pitch.'}
              </p>
            </div>
          </div>

          {/* Fixed-height Tactical Inspector Panel beside the pitch */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PITCH_ZONES.map((zone) => {
                const isActive = zone.id === activeId;
                const inLens = currentLens.activeZones.includes(zone.id);
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveId(zone.id)}
                    aria-pressed={isActive}
                    className={cn(
                      'pressable relative min-h-[44px] cursor-pointer overflow-hidden rounded-lg border px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
                      isActive
                        ? 'border-[var(--accent-text)] text-ink'
                        : 'border-hairline bg-surface text-muted hover:border-[var(--border-strong)] hover:text-ink',
                      !inLens && !isActive && 'opacity-55'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pitch-active-tab"
                        transition={reduce ? { duration: 0.1 } : TAB_SPRING}
                        className="absolute inset-0 bg-[var(--accent-subtle)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 block">
                      <span className="block font-mono text-[11px] tracking-[0.04em] uppercase tabular-nums">
                        {zone.shortCode}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold">
                        {zone.tabLabel}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Zone Detail Card (fixed min-height prevents vertical jump) */}
            <div className="flex min-h-[456px] flex-1 flex-col rounded-xl border border-hairline bg-surface p-6 sm:min-h-[420px] sm:p-8 lg:min-h-[396px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeZone.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.15, ease: UI_EASE_OUT }}
                  className="flex flex-1 flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-hairline pb-4">
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.08em] text-emerald-accessible uppercase">
                          {activeZone.line} · {activeZone.shortCode}
                        </p>
                        <h3 className="mt-1 font-display text-3xl text-ink sm:text-4xl">
                          {activeZone.role}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-5 text-[15px] leading-relaxed text-muted">
                      {activeZone.summary}
                    </p>

                    <div className="mt-6">
                      <h4 className="font-mono text-[11px] font-medium tracking-[0.08em] text-muted uppercase">
                        Core Capabilities
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {activeZone.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-hairline bg-canvas px-3 py-1.5 font-mono text-xs text-ink"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-hairline pt-5">
                    <h4 className="font-mono text-[11px] font-medium tracking-[0.08em] text-muted uppercase">
                      On-Pitch Evidence
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {activeZone.proofPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-pitch" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
