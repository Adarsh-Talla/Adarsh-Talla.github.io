import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FORMATIONS,
  HEAT_ZONES,
  PITCH_NODES,
  PLAYBOOK_SEQUENCES,
  type Coord,
  type FormationId,
  type HeatZone,
  type PitchNode,
} from '../../data/pitch';
import { cn } from '../../lib/cn';
import { SETTLE_SPRING, TACTILE_SPRING, UI_EASE_OUT } from '../../lib/motion';
import { TacticalInspector } from './TacticalInspector';

interface PitchMapProps {
  onOpenProjectDrawer: (drawerId: string) => void;
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(min-width: 768px)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

/**
 * Canonical pitch coords are vertical (x: left->right, y: attack 0 -> defence 100).
 * On desktop we project horizontally (Defence left -> Attack right).
 */
function projectCoord(coord: Coord, isDesktop: boolean): Coord {
  if (isDesktop) {
    return { x: 100 - coord.y, y: coord.x };
  }
  return coord;
}

export function PitchMap({ onOpenProjectDrawer }: PitchMapProps) {
  const [formationId, setFormationId] = useState<FormationId>('4-2-2-2');
  const [mode, setMode] = useState<'formation' | 'heatmap'>('formation');
  const [selectedNodeId, setSelectedNodeId] = useState<PitchNode['id']>('duckdb-sql');
  const [sequenceId, setSequenceId] = useState<string | null>(null);
  const [heatZoneId, setHeatZoneId] = useState<HeatZone['id']>('analytics');

  const isDesktop = useIsDesktop();
  const reduce = useReducedMotion();

  const activeFormation = FORMATIONS.find((f) => f.id === formationId) ?? FORMATIONS[0];
  const selectedNode = PITCH_NODES.find((n) => n.id === selectedNodeId) ?? PITCH_NODES[0];
  const activeSequence = PLAYBOOK_SEQUENCES.find((s) => s.id === sequenceId) ?? null;
  const activeHeatZone = HEAT_ZONES.find((z) => z.id === heatZoneId) ?? HEAT_ZONES[0];

  const projectedNodes = useMemo(() => {
    return PITCH_NODES.map((node) => ({
      ...node,
      pos: projectCoord(node.positions[formationId], isDesktop),
    }));
  }, [formationId, isDesktop]);

  const nodePosMap = useMemo(() => {
    const map = new Map<PitchNode['id'], Coord>();
    for (const n of projectedNodes) map.set(n.id, n.pos);
    return map;
  }, [projectedNodes]);

  const handleFormationChange = (next: FormationId) => {
    setFormationId(next);
    setSequenceId(null); // Cleanly clear any active playbook sequence
    setMode('formation');
  };

  const handleToggleSequence = (id: string) => {
    setMode('formation');
    setSequenceId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="pitch" className="border-b border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-8">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
            Tactical Capability Board
          </p>
          <h2 className="mt-2 text-balance font-display text-4xl leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
            Interactive Capability Pitch
          </h2>
        </div>

        {/* Segmented Controls Row: Formation Morphing (left) + Formation/Heatmap Switch (right) */}
        <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div
            role="tablist"
            aria-label="Formation selector"
            className="inline-flex flex-wrap gap-1 rounded-xl border border-hairline bg-surface p-1"
          >
            {FORMATIONS.map((f) => {
              const isSelected = formationId === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="tactical-pitch-panel"
                  aria-label={`Switch formation to ${f.label}`}
                  onClick={() => handleFormationChange(f.id)}
                  className={cn(
                    'pressable relative min-h-[40px] cursor-pointer rounded-lg px-3 py-2 font-mono text-[11px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
                    isSelected ? 'text-ink' : 'text-muted hover:text-ink'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="formation-tab-pill"
                      transition={reduce ? { duration: 0.1 } : SETTLE_SPRING}
                      className="absolute inset-0 rounded-lg border border-[var(--accent-text)]/65 bg-[var(--accent-subtle)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>

          {/* Heatmap Toggle */}
          <div
            role="group"
            aria-label="Pitch view mode"
            className="inline-flex self-start rounded-xl border border-hairline bg-surface p-1 md:self-auto"
          >
            {(['formation', 'heatmap'] as const).map((m) => {
              const isActive = mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={m === 'formation' ? 'Show formation view' : 'Show impact heatmap view'}
                  onClick={() => setMode(m)}
                  className={cn(
                    'pressable relative min-h-[40px] cursor-pointer rounded-lg px-3.5 py-2 font-mono text-[11px] font-medium capitalize transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pitch-mode-pill"
                      transition={reduce ? { duration: 0.1 } : SETTLE_SPRING}
                      className="absolute inset-0 rounded-lg border border-[var(--border-strong)] bg-canvas"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{m}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Tactical Board: Desktop 65% Pitch / 35% Inspector; Mobile stacked */}
        <div id="tactical-pitch-panel" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Pitch Container (Left 8 cols ~66% on lg) */}
          <div className="flex flex-col gap-4 lg:col-span-8">
            <div className="rounded-xl border border-hairline bg-surface p-3 sm:p-5">
              {/* Pitch Header Telemetry */}
              <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                <span className="tabular-nums">
                  {isDesktop ? 'DEF ← → ATT' : 'ATT ↑ / DEF ↓'} · {activeFormation.shortLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-accessible">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-pitch" aria-hidden="true" />
                  {mode === 'heatmap'
                    ? activeHeatZone.name.toUpperCase()
                    : activeSequence
                      ? activeSequence.label.toUpperCase()
                      : selectedNode.shortCode}
                </span>
              </div>

              {/* Responsive Pitch Surface */}
              <div
                className={cn(
                  'relative mx-auto w-full select-none',
                  isDesktop ? 'aspect-[100/66]' : 'aspect-[3/4] max-w-[360px]'
                )}
              >
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  role="img"
                  aria-label="Interactive Opta-style tactical football pitch mapping finance, product, analytics, and engineering skills"
                >
                  <defs>
                    {/* Directional arrowhead for animated playbook passing lanes */}
                    <marker
                      id="pass-arrow"
                      markerWidth="5"
                      markerHeight="5"
                      refX="3.8"
                      refY="2.5"
                      orient="auto"
                    >
                      <path d="M 0 0.6 L 4.2 2.5 L 0 4.4 Z" fill="var(--accent-text)" />
                    </marker>

                    {/* Layered emerald heatmap radial gradients */}
                    {HEAT_ZONES.map((z) => (
                      <radialGradient key={z.id} id={`heat-${z.id}`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#10B981" stopOpacity={z.intensity} />
                        <stop offset="52%" stopColor="#10B981" stopOpacity={z.intensity * 0.36} />
                        <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                      </radialGradient>
                    ))}
                  </defs>

                  {/* Pitch Outline & Opta Markings */}
                  <rect
                    x="2"
                    y="2"
                    width="96"
                    height="96"
                    rx="1.5"
                    fill="var(--bg-canvas)"
                    stroke="var(--pitch-line)"
                    strokeWidth="0.4"
                  />

                  {isDesktop ? (
                    <>
                      {/* Horizontal markings: Defence Left -> Attack Right */}
                      <line x1="50" y1="2" x2="50" y2="98" stroke="var(--pitch-line)" strokeWidth="0.35" />
                      <ellipse cx="50" cy="50" rx="8.5" ry="12.5" fill="none" stroke="var(--pitch-line)" strokeWidth="0.35" />
                      <circle cx="50" cy="50" r="0.6" fill="var(--pitch-line)" />
                      {/* Left (Defence) box */}
                      <rect x="2" y="22" width="15" height="56" fill="none" stroke="var(--pitch-line)" strokeWidth="0.35" />
                      <rect x="2" y="36" width="6" height="28" fill="none" stroke="var(--pitch-line)" strokeWidth="0.3" />
                      {/* Right (Attack) box */}
                      <rect x="83" y="22" width="15" height="56" fill="none" stroke="var(--pitch-line)" strokeWidth="0.35" />
                      <rect x="92" y="36" width="6" height="28" fill="none" stroke="var(--pitch-line)" strokeWidth="0.3" />
                    </>
                  ) : (
                    <>
                      {/* Vertical markings: Attack Top -> Defence Bottom */}
                      <line x1="2" y1="50" x2="98" y2="50" stroke="var(--pitch-line)" strokeWidth="0.35" />
                      <ellipse cx="50" cy="50" rx="12" ry="9" fill="none" stroke="var(--pitch-line)" strokeWidth="0.35" />
                      <circle cx="50" cy="50" r="0.6" fill="var(--pitch-line)" />
                      {/* Top (Attack) box */}
                      <rect x="22" y="2" width="56" height="15" fill="none" stroke="var(--pitch-line)" strokeWidth="0.35" />
                      <rect x="36" y="2" width="28" height="6" fill="none" stroke="var(--pitch-line)" strokeWidth="0.3" />
                      {/* Bottom (Defence) box */}
                      <rect x="22" y="83" width="56" height="15" fill="none" stroke="var(--pitch-line)" strokeWidth="0.35" />
                      <rect x="36" y="92" width="28" height="6" fill="none" stroke="var(--pitch-line)" strokeWidth="0.3" />
                    </>
                  )}

                  {/* Heatmap Contours */}
                  <AnimatePresence>
                    {mode === 'heatmap' &&
                      HEAT_ZONES.map((zone) => {
                        const center = projectCoord({ x: zone.cx, y: zone.cy }, isDesktop);
                        const rx = isDesktop ? zone.ry : zone.rx;
                        const ry = isDesktop ? zone.rx : zone.ry;
                        const isZoneFocused = heatZoneId === zone.id;
                        return (
                          <motion.ellipse
                            key={zone.id}
                            cx={center.x}
                            cy={center.y}
                            rx={rx}
                            ry={ry}
                            fill={`url(#heat-${zone.id})`}
                            stroke={isZoneFocused ? 'var(--accent-text)' : 'transparent'}
                            strokeOpacity={isZoneFocused ? 0.65 : 0}
                            strokeWidth="0.4"
                            strokeDasharray="1.5 1.5"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: isZoneFocused ? 1 : 0.72 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.24, ease: UI_EASE_OUT }}
                          />
                        );
                      })}
                  </AnimatePresence>

                  {/* Animated Playbook Passing Sequence Paths */}
                  <AnimatePresence>
                    {mode === 'formation' &&
                      activeSequence &&
                      activeSequence.steps.slice(0, -1).map((fromId, idx) => {
                        const toId = activeSequence.steps[idx + 1];
                        const a = nodePosMap.get(fromId);
                        const b = nodePosMap.get(toId);
                        if (!a || !b) return null;

                        // Shorten segment slightly so arrowheads land neatly beside the target node
                        const dx = b.x - a.x;
                        const dy = b.y - a.y;
                        const len = Math.hypot(dx, dy) || 1;
                        const trimEnd = isDesktop ? 4.2 : 5.6;
                        const tx = b.x - (dx / len) * trimEnd;
                        const ty = b.y - (dy / len) * trimEnd;

                        return (
                          <motion.path
                            key={`${activeSequence.id}-${fromId}-${toId}`}
                            d={`M ${a.x} ${a.y} L ${tx} ${ty}`}
                            fill="none"
                            pathLength={1}
                            stroke="var(--accent-text)"
                            strokeWidth={isDesktop ? '0.62' : '0.78'}
                            strokeLinecap="round"
                            strokeDasharray="1"
                            markerEnd="url(#pass-arrow)"
                            initial={reduce ? { opacity: 0 } : { strokeDashoffset: 1, opacity: 0 }}
                            animate={reduce ? { opacity: 1 } : { strokeDashoffset: 0, opacity: 1 }}
                            exit={{ opacity: 0, transition: { duration: 0.14 } }}
                            transition={{
                              duration: reduce ? 0.12 : 0.28,
                              delay: reduce ? 0 : idx * 0.08,
                              ease: UI_EASE_OUT,
                            }}
                          />
                        );
                      })}
                  </AnimatePresence>
                </svg>

                {/* Interactive Heat Zone Hit Targets (Heatmap Mode) */}
                {mode === 'heatmap' &&
                  HEAT_ZONES.map((zone) => {
                    const center = projectCoord({ x: zone.cx, y: zone.cy }, isDesktop);
                    const isFocused = heatZoneId === zone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onMouseEnter={() => setHeatZoneId(zone.id)}
                        onFocus={() => setHeatZoneId(zone.id)}
                        onClick={() => setHeatZoneId(zone.id)}
                        aria-pressed={isFocused}
                        aria-label={`Inspect heatmap zone ${zone.name}`}
                        style={{
                          left: `${center.x}%`,
                          top: `${center.y}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                        className={cn(
                          'absolute z-20 flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
                          isFocused
                            ? 'border-[var(--accent-text)] bg-surface/95 text-emerald-accessible'
                            : 'border-hairline bg-surface/80 text-muted hover:text-ink'
                        )}
                      >
                        {zone.name}
                      </button>
                    );
                  })}

                {/* 10 Shared Morphing Outfield Nodes */}
                {projectedNodes.map((node) => {
                  const isPrimary = activeFormation.primaryNodes.includes(node.id);
                  const stepIndex = activeSequence ? activeSequence.steps.indexOf(node.id) : -1;
                  const inSequence = stepIndex !== -1;
                  const isSelected = mode === 'formation' && !activeSequence && selectedNodeId === node.id;

                  const nodeOpacity =
                    mode === 'heatmap'
                      ? 0.25
                      : activeSequence
                        ? inSequence
                          ? 1
                          : 0.22
                        : isPrimary
                          ? 1
                          : 0.62;

                  const isHighlighted = mode === 'formation' && (inSequence || isSelected);

                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        setMode('formation');
                        setSelectedNodeId(node.id);
                        if (activeSequence && !inSequence) setSequenceId(null);
                      }}
                      onFocus={() => {
                        if (mode === 'formation' && !activeSequence) setSelectedNodeId(node.id);
                      }}
                      animate={{
                        left: `${node.pos.x}%`,
                        top: `${node.pos.y}%`,
                        opacity: nodeOpacity,
                        scale: isHighlighted && !reduce ? 1.05 : 1,
                      }}
                      whileTap={reduce ? undefined : { scale: 0.94 }}
                      transition={reduce ? { duration: 0.1 } : SETTLE_SPRING}
                      aria-pressed={isHighlighted}
                      aria-label={`${node.zone}: ${node.shortCode} ${node.label}${inSequence ? `, sequence step ${stepIndex + 1}` : ''}`}
                      style={{ transform: 'translate(-50%, -50%)' }}
                      className="group absolute z-10 flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      <span className="relative">
                        <span
                          className={cn(
                            'flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[10px] font-semibold group-focus-visible:ring-2 group-focus-visible:ring-[var(--focus-ring)] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--bg-canvas)]',
                            isHighlighted
                              ? 'border-[var(--accent-text)] bg-emerald-pitch text-[#090A0C] ring-2 ring-[var(--focus-ring)]/40 ring-offset-2 ring-offset-[var(--bg-canvas)]'
                              : isPrimary
                                ? 'border-[var(--border-strong)] bg-surface text-ink group-hover:border-[var(--accent-text)]'
                                : 'border-hairline bg-surface text-muted group-hover:border-[var(--border-strong)] group-hover:text-ink'
                          )}
                          style={{
                            transition:
                              'background-color 160ms ease, border-color 160ms ease, color 160ms ease',
                          }}
                        >
                          {node.shortCode}
                        </span>

                        {/* Sequence Step Badge (1..N) */}
                        {inSequence && mode === 'formation' && (
                          <motion.span
                            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={TACTILE_SPRING}
                            className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-canvas bg-ink font-mono text-[9px] font-bold text-canvas tabular-nums"
                          >
                            {stepIndex + 1}
                          </motion.span>
                        )}
                      </span>

                      {/* Inline pill label (desktop only for clean 390px mobile) */}
                      {mode === 'formation' && (
                        <span
                          className={cn(
                            'hidden whitespace-nowrap rounded border border-hairline bg-surface/95 px-1.5 py-0.5 font-mono text-[10px] leading-none font-medium md:inline-block',
                            isHighlighted ? 'text-emerald-accessible' : 'text-muted'
                          )}
                        >
                          {node.label.split(' & ')[0]}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Playbook Passing Sequence Pills below pitch */}
            <div className="rounded-xl border border-hairline bg-surface p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-muted uppercase">
                  Playbook Passing Sequences
                </span>
                {activeSequence && (
                  <button
                    type="button"
                    onClick={() => setSequenceId(null)}
                    className="cursor-pointer font-mono text-[11px] text-emerald-accessible underline-offset-4 hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {PLAYBOOK_SEQUENCES.map((seq) => {
                  const isActive = sequenceId === seq.id && mode === 'formation';
                  return (
                    <button
                      key={seq.id}
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`Highlight ${seq.label} passing sequence on pitch`}
                      onClick={() => handleToggleSequence(seq.id)}
                      className={cn(
                        'pressable min-h-[40px] cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
                        isActive
                          ? 'border-[var(--accent-text)] bg-[var(--accent-subtle)] text-emerald-accessible'
                          : 'border-hairline bg-canvas text-muted hover:border-[var(--border-strong)] hover:text-ink'
                      )}
                    >
                      {seq.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tactical Inspector Panel (Right 4 cols ~34% on lg, fixed height on md+) */}
          <div className="lg:col-span-4">
            <TacticalInspector
              mode={mode}
              activeFormation={activeFormation}
              selectedNode={selectedNode}
              activeSequence={activeSequence}
              activeHeatZone={activeHeatZone}
              onOpenProjectDrawer={onOpenProjectDrawer}
              onResetSequence={() => setSequenceId(null)}
              onSelectNode={(id) => {
                setMode('formation');
                setSelectedNodeId(id);
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
