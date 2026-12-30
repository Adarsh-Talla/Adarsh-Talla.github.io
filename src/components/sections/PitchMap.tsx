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

const DESKTOP_W = 1000;
const DESKTOP_H = 620;
const MOBILE_W = 620;
const MOBILE_H = 1000;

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
 * Dataset stores exact horizontal desktop coordinates (x: 0..100 Defence -> Attack, y: 0..100 centerline y=50).
 * Mobile vertical mapping derives directly via mobileX = y, mobileY = 100 - x (Defence bottom, Attack top).
 */
function projectCoord(coord: Coord, isDesktop: boolean): Coord {
  if (isDesktop) return coord;
  return { x: coord.y, y: 100 - coord.x };
}

export function PitchMap({ onOpenProjectDrawer }: PitchMapProps) {
  const [formationId, setFormationId] = useState<FormationId>('4-2-2-2');
  const [mode, setMode] = useState<'formation' | 'heatmap'>('formation');
  const [selectedNodeId, setSelectedNodeId] = useState<PitchNode['id']>('duckdb-sql');
  const [sequenceId, setSequenceId] = useState<string | null>(null);
  const [heatZoneId, setHeatZoneId] = useState<HeatZone['id']>('analytics');

  const isDesktop = useIsDesktop();
  const reduce = useReducedMotion();

  const vbW = isDesktop ? DESKTOP_W : MOBILE_W;
  const vbH = isDesktop ? DESKTOP_H : MOBILE_H;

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
    setSequenceId(null);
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
                  onClick={() => handleFormationChange(f.id)}
                  className={cn(
                    'pressable relative min-h-[40px] cursor-pointer rounded-lg px-3 py-2 font-mono text-[11px] font-medium transition-colors duration-150',
                    isSelected ? 'text-ink' : 'text-muted hover:text-ink'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="formation-tab-pill"
                      transition={reduce ? { duration: 0.1 } : SETTLE_SPRING}
                      className="absolute inset-0 rounded-lg border border-emerald-pitch/60 bg-[var(--accent-subtle)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>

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
                  onClick={() => setMode(m)}
                  className={cn(
                    'pressable relative min-h-[40px] cursor-pointer rounded-lg px-3.5 py-2 font-mono text-[11px] font-medium capitalize transition-colors duration-150',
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
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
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

              {/* Exact proportional SVG + w-0 h-0 center-anchored HTML node overlay */}
              <div
                className={cn(
                  'relative mx-auto w-full select-none',
                  isDesktop ? 'aspect-[1000/620]' : 'aspect-[620/1000] max-w-[360px]'
                )}
              >
                <svg
                  viewBox={`0 0 ${vbW} ${vbH}`}
                  className="block h-full w-full"
                  role="img"
                  aria-label="Interactive Opta-style tactical football pitch mapping finance, product, analytics, and engineering skills"
                >
                  <defs>
                    <marker
                      id="pass-arrow"
                      markerWidth="10"
                      markerHeight="10"
                      refX="7"
                      refY="5"
                      orient="auto"
                      markerUnits="userSpaceOnUse"
                    >
                      <path d="M 0 1 L 8.5 5 L 0 9 Z" fill="var(--accent-emerald)" />
                    </marker>

                    {HEAT_ZONES.map((z) => (
                      <radialGradient key={z.id} id={`heat-${z.id}`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#10B981" stopOpacity={z.intensity} />
                        <stop offset="52%" stopColor="#10B981" stopOpacity={z.intensity * 0.36} />
                        <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                      </radialGradient>
                    ))}
                  </defs>

                  {/* Pitch Boundary */}
                  <rect
                    x={20}
                    y={20}
                    width={vbW - 40}
                    height={vbH - 40}
                    rx={12}
                    fill="var(--bg-canvas)"
                    stroke="var(--pitch-line)"
                    strokeWidth={2}
                  />

                  {isDesktop ? (
                    <>
                      {/* Horizontal symmetrical markings (centerline at y=310, halfway at x=500) */}
                      <line x1={500} y1={20} x2={500} y2={600} stroke="var(--pitch-line)" strokeWidth={1.8} />
                      <circle cx={500} cy={310} r={80} fill="none" stroke="var(--pitch-line)" strokeWidth={1.8} />
                      <circle cx={500} cy={310} r={4} fill="var(--pitch-line)" />
                      {/* Left (Defence) box */}
                      <rect x={20} y={142} width={144} height={336} fill="none" stroke="var(--pitch-line)" strokeWidth={1.8} />
                      <rect x={20} y={226} width={54} height={168} fill="none" stroke="var(--pitch-line)" strokeWidth={1.5} />
                      {/* Right (Attack) box */}
                      <rect x={836} y={142} width={144} height={336} fill="none" stroke="var(--pitch-line)" strokeWidth={1.8} />
                      <rect x={926} y={226} width={54} height={168} fill="none" stroke="var(--pitch-line)" strokeWidth={1.5} />
                    </>
                  ) : (
                    <>
                      {/* Vertical symmetrical markings (centerline at x=310, halfway at y=500) */}
                      <line x1={20} y1={500} x2={600} y2={500} stroke="var(--pitch-line)" strokeWidth={1.8} />
                      <circle cx={310} cy={500} r={80} fill="none" stroke="var(--pitch-line)" strokeWidth={1.8} />
                      <circle cx={310} cy={500} r={4} fill="var(--pitch-line)" />
                      {/* Top (Attack) box */}
                      <rect x={142} y={20} width={336} height={144} fill="none" stroke="var(--pitch-line)" strokeWidth={1.8} />
                      <rect x={226} y={20} width={168} height={54} fill="none" stroke="var(--pitch-line)" strokeWidth={1.5} />
                      {/* Bottom (Defence) box */}
                      <rect x={142} y={836} width={336} height={144} fill="none" stroke="var(--pitch-line)" strokeWidth={1.8} />
                      <rect x={226} y={926} width={168} height={54} fill="none" stroke="var(--pitch-line)" strokeWidth={1.5} />
                    </>
                  )}

                  {/* Heatmap Contours */}
                  <AnimatePresence>
                    {mode === 'heatmap' &&
                      HEAT_ZONES.map((zone) => {
                        const center = projectCoord({ x: zone.cx, y: zone.cy }, isDesktop);
                        const cx = (center.x / 100) * vbW;
                        const cy = (center.y / 100) * vbH;
                        const rx = ((isDesktop ? zone.rx : zone.ry) / 100) * vbW;
                        const ry = ((isDesktop ? zone.ry : zone.rx) / 100) * vbH;
                        const isZoneFocused = heatZoneId === zone.id;
                        return (
                          <motion.ellipse
                            key={zone.id}
                            cx={cx}
                            cy={cy}
                            rx={rx}
                            ry={ry}
                            fill={`url(#heat-${zone.id})`}
                            stroke={isZoneFocused ? 'rgba(16,185,129,0.55)' : 'transparent'}
                            strokeWidth={2}
                            strokeDasharray="8 8"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: isZoneFocused ? 1 : 0.72 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.24, ease: UI_EASE_OUT }}
                          />
                        );
                      })}
                  </AnimatePresence>

                  {/* Animated Playbook Passing Sequence Paths — exact center-to-center coordinates */}
                  <AnimatePresence>
                    {mode === 'formation' &&
                      activeSequence &&
                      activeSequence.steps.slice(0, -1).map((fromId, idx) => {
                        const toId = activeSequence.steps[idx + 1];
                        const a = nodePosMap.get(fromId);
                        const b = nodePosMap.get(toId);
                        if (!a || !b) return null;

                        const x1 = (a.x / 100) * vbW;
                        const y1 = (a.y / 100) * vbH;
                        const x2 = (b.x / 100) * vbW;
                        const y2 = (b.y / 100) * vbH;

                        // Stop arrowhead precisely at the outer edge of the target circle (radius ~32px in SVG units)
                        const dx = x2 - x1;
                        const dy = y2 - y1;
                        const dist = Math.hypot(dx, dy) || 1;
                        const edgePad = isDesktop ? 34 : 46;
                        const tx = x2 - (dx / dist) * edgePad;
                        const ty = y2 - (dy / dist) * edgePad;

                        return (
                          <motion.path
                            key={`${activeSequence.id}-${fromId}-${toId}`}
                            d={`M ${x1} ${y1} L ${tx} ${ty}`}
                            fill="none"
                            pathLength={1}
                            stroke="var(--accent-emerald)"
                            strokeWidth={isDesktop ? 2.6 : 3.4}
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

                {/* Heat Zone Hit Targets (Heatmap Mode) — w-0 h-0 center-anchored */}
                {mode === 'heatmap' &&
                  HEAT_ZONES.map((zone) => {
                    const center = projectCoord({ x: zone.cx, y: zone.cy }, isDesktop);
                    const isFocused = heatZoneId === zone.id;
                    return (
                      <div
                        key={zone.id}
                        style={{ left: `${center.x}%`, top: `${center.y}%` }}
                        className="absolute z-20 h-0 w-0"
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setHeatZoneId(zone.id)}
                          onFocus={() => setHeatZoneId(zone.id)}
                          onClick={() => setHeatZoneId(zone.id)}
                          aria-pressed={isFocused}
                          aria-label={`Inspect heatmap zone ${zone.name}`}
                          className={cn(
                            'absolute top-0 left-0 flex min-h-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border px-3 py-1 font-mono text-[10px] font-medium whitespace-nowrap transition-colors duration-150',
                            isFocused
                              ? 'border-emerald-pitch bg-surface/95 text-emerald-accessible'
                              : 'border-hairline bg-surface/85 text-muted hover:text-ink'
                          )}
                        >
                          {zone.name}
                        </button>
                      </div>
                    );
                  })}

                {/* 10 Shared Morphing Nodes — w-0 h-0 Framer anchor avoids transform overwrite bug */}
                {projectedNodes.map((node) => {
                  const isPrimary = activeFormation.primaryNodes.includes(node.id);
                  const stepIndex = activeSequence ? activeSequence.steps.indexOf(node.id) : -1;
                  const inSequence = stepIndex !== -1;
                  const isSelected = mode === 'formation' && !activeSequence && selectedNodeId === node.id;

                  const nodeOpacity =
                    mode === 'heatmap'
                      ? 0.22
                      : activeSequence
                        ? inSequence
                          ? 1
                          : 0.22
                        : isPrimary
                          ? 1
                          : 0.62;

                  const isHighlighted = mode === 'formation' && (inSequence || isSelected);

                  return (
                    <motion.div
                      key={node.id}
                      animate={{
                        left: `${node.pos.x}%`,
                        top: `${node.pos.y}%`,
                        opacity: nodeOpacity,
                      }}
                      transition={reduce ? { duration: 0.1 } : SETTLE_SPRING}
                      className="absolute z-10 h-0 w-0"
                    >
                      {/* Centered 44x44 tap target anchored at exact (0,0) of wrapper */}
                      <motion.button
                        type="button"
                        onClick={() => {
                          setMode('formation');
                          setSelectedNodeId(node.id);
                          if (activeSequence && !inSequence) setSequenceId(null);
                        }}
                        onFocus={() => {
                          if (mode === 'formation' && !activeSequence) setSelectedNodeId(node.id);
                        }}
                        animate={{ scale: isHighlighted && !reduce ? 1.05 : 1 }}
                        whileTap={reduce ? undefined : { scale: 0.94 }}
                        transition={reduce ? { duration: 0.1 } : TACTILE_SPRING}
                        aria-pressed={isHighlighted}
                        aria-label={`${node.shortCode} ${node.label}${inSequence ? `, sequence step ${stepIndex + 1}` : ''}`}
                        className="group relative -mt-[22px] -ml-[22px] flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-none"
                      >
                        <span
                          className={cn(
                            'flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[10px] font-semibold',
                            isHighlighted
                              ? 'border-emerald-pitch bg-emerald-pitch text-[#090A0C] ring-2 ring-[var(--accent-emerald)]/35 ring-offset-2 ring-offset-[var(--bg-canvas)]'
                              : isPrimary
                                ? 'border-[var(--border-strong)] bg-surface text-ink group-hover:border-emerald-pitch'
                                : 'border-hairline bg-surface text-muted group-hover:border-[var(--border-strong)] group-hover:text-ink'
                          )}
                          style={{
                            transition:
                              'background-color 160ms ease, border-color 160ms ease, color 160ms ease',
                          }}
                        >
                          {node.shortCode}
                        </span>

                        {inSequence && mode === 'formation' && (
                          <motion.span
                            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={TACTILE_SPRING}
                            className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full border border-canvas bg-ink font-mono text-[9px] font-bold text-canvas tabular-nums"
                          >
                            {stepIndex + 1}
                          </motion.span>
                        )}
                      </motion.button>

                      {/* Label sits below the w-0 h-0 center point so its width NEVER shifts the dot */}
                      {mode === 'formation' && (
                        <span
                          className={cn(
                            'pointer-events-none absolute top-[21px] left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded border border-hairline bg-surface/95 px-1.5 py-0.5 font-mono text-[10px] leading-none font-medium md:inline-block',
                            isHighlighted ? 'text-emerald-accessible' : 'text-muted'
                          )}
                        >
                          {node.label.split(' & ')[0]}
                        </span>
                      )}
                    </motion.div>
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
                      onClick={() => handleToggleSequence(seq.id)}
                      className={cn(
                        'pressable min-h-[40px] cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors duration-150',
                        isActive
                          ? 'border-emerald-pitch bg-[var(--accent-subtle)] text-emerald-accessible'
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
