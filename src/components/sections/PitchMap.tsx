import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PITCH_ZONES, type PitchZone } from '../../data/pitch';
import { cn } from '../../lib/cn';
import { TAB_SPRING, TACTILE_SPRING, UI_EASE_OUT } from '../../lib/motion';

export function PitchMap() {
  const [activeId, setActiveId] = useState<PitchZone['id']>('dm');
  const reduce = useReducedMotion();
  const activeZone = PITCH_ZONES.find((z) => z.id === activeId) ?? PITCH_ZONES[0];

  return (
    <section id="pitch" className="border-b border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
              Capability Formation
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
              Interactive 4-2-2-2 Pitch
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-relaxed text-muted">
            Hover or click any line to see the skills and shipped work behind it.
          </p>
        </div>

        {/* Fixed-height tactical board layout (zero layout shift) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Minimalist Opta/StatsBomb SVG Pitch */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-hairline bg-surface p-3 sm:p-6">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted">
                <span>FORMATION · 4-2-2-2</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-accessible">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-pitch" aria-hidden="true" />
                  {activeZone.line.toUpperCase()}
                </span>
              </div>

              <div className="relative mx-auto aspect-[3/4] w-full max-w-[420px]">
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
                    strokeWidth="0.45"
                  />
                  <line x1="4" y1="50" x2="96" y2="50" stroke="var(--pitch-line)" strokeWidth="0.4" />
                  <circle cx="50" cy="50" r="10.5" fill="none" stroke="var(--pitch-line)" strokeWidth="0.4" />
                  <circle cx="50" cy="50" r="0.8" fill="var(--pitch-line)" />

                  <rect x="26" y="4" width="48" height="15" fill="none" stroke="var(--pitch-line)" strokeWidth="0.4" />
                  <rect x="37" y="4" width="26" height="6" fill="none" stroke="var(--pitch-line)" strokeWidth="0.35" />

                  <rect x="26" y="81" width="48" height="15" fill="none" stroke="var(--pitch-line)" strokeWidth="0.4" />
                  <rect x="37" y="90" width="26" height="6" fill="none" stroke="var(--pitch-line)" strokeWidth="0.35" />

                  {/* Tactical line bands */}
                  {[15, 33, 52, 71].map((avgY, i) => {
                    const zone = PITCH_ZONES[i];
                    const isActive = zone.id === activeId;
                    return (
                      <line
                        key={`${zone.id}-band`}
                        x1="10"
                        y1={avgY}
                        x2="90"
                        y2={avgY}
                        stroke={isActive ? 'var(--accent-emerald)' : 'var(--pitch-line)'}
                        strokeWidth={isActive ? '0.45' : '0.25'}
                        strokeDasharray={isActive ? '1.6 1.2' : '1 1.6'}
                        opacity={isActive ? 0.7 : 0.45}
                        style={{ transition: 'stroke 180ms ease, opacity 180ms ease' }}
                      />
                    );
                  })}

                  {/* Spine passing lanes */}
                  <g stroke="var(--pitch-line)" strokeWidth="0.3" opacity="0.55">
                    <line x1="35" y1="15" x2="24" y2="33" />
                    <line x1="65" y1="15" x2="76" y2="33" />
                    <line x1="24" y1="33" x2="35" y2="52" />
                    <line x1="76" y1="33" x2="65" y2="52" />
                    <line x1="35" y1="52" x2="39" y2="72" />
                    <line x1="65" y1="52" x2="61" y2="72" />
                    <line x1="35" y1="52" x2="17" y2="70" />
                    <line x1="65" y1="52" x2="83" y2="70" />
                    <line x1="39" y1="72" x2="50" y2="90" />
                    <line x1="61" y1="72" x2="50" y2="90" />
                  </g>
                </svg>

                {/* Accessible HTML button nodes with tactile spring response */}
                {PITCH_ZONES.map((zone) => {
                  const isActive = zone.id === activeId;
                  return zone.nodes.map((node) => (
                    <motion.button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveId(zone.id)}
                      onMouseEnter={() => setActiveId(zone.id)}
                      onFocus={() => setActiveId(zone.id)}
                      whileTap={reduce ? undefined : { scale: 0.94 }}
                      transition={TACTILE_SPRING}
                      aria-pressed={isActive}
                      aria-label={`${zone.line}: ${zone.role} (${node.label})`}
                      style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className="group absolute flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center justify-center gap-1 focus-visible:outline-none"
                    >
                      <span
                        className={cn(
                          'flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[11px] font-semibold',
                          isActive
                            ? 'border-emerald-pitch bg-emerald-pitch text-[#090A0C] ring-2 ring-[var(--accent-emerald)]/35 ring-offset-2 ring-offset-[var(--bg-canvas)]'
                            : 'border-[var(--border-strong)] bg-surface text-ink group-hover:border-emerald-pitch'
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
                          isActive ? 'text-emerald-accessible' : 'text-muted'
                        )}
                        style={{ transition: 'color 160ms ease' }}
                      >
                        {node.label}
                      </span>
                    </motion.button>
                  ));
                })}
              </div>
            </div>
          </div>

          {/* Fixed-height Detail Panel beside the pitch (zero layout shift) */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {/* Compact line selector tabs with shared layoutId indicator */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PITCH_ZONES.map((zone) => {
                const isActive = zone.id === activeId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveId(zone.id)}
                    aria-pressed={isActive}
                    className={cn(
                      'pressable relative min-h-[44px] cursor-pointer overflow-hidden rounded-lg border px-3 py-2 text-left',
                      isActive
                        ? 'border-emerald-pitch text-ink'
                        : 'border-hairline bg-surface text-muted hover:border-[var(--border-strong)] hover:text-ink'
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
