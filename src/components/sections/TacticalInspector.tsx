import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  PITCH_NODES,
  type FormationConfig,
  type HeatZone,
  type PitchNode,
  type PlaybookSequence,
} from '../../data/pitch';
import { UI_EASE_OUT } from '../../lib/motion';

interface TacticalInspectorProps {
  mode: 'formation' | 'heatmap';
  activeFormation: FormationConfig;
  selectedNode: PitchNode;
  activeSequence: PlaybookSequence | null;
  activeHeatZone: HeatZone | null;
  onOpenProjectDrawer: (drawerId: string) => void;
  onResetSequence: () => void;
  onSelectNode: (id: PitchNode['id']) => void;
}

export function TacticalInspector({
  mode,
  activeFormation,
  selectedNode,
  activeSequence,
  activeHeatZone,
  onOpenProjectDrawer,
  onResetSequence,
  onSelectNode,
}: TacticalInspectorProps) {
  const reduce = useReducedMotion();

  const viewKey =
    mode === 'heatmap'
      ? `heat-${activeHeatZone?.id ?? 'default'}`
      : activeSequence
        ? `seq-${activeSequence.id}`
        : `node-${selectedNode.id}-${activeFormation.id}`;

  return (
    <div
      aria-live="polite"
      className="flex min-h-[420px] flex-col rounded-xl border border-hairline bg-surface p-6 md:h-[520px] md:min-h-[520px] lg:p-7"
    >
      <AnimatePresence mode="wait" initial={false}>
        {mode === 'heatmap' && activeHeatZone ? (
          <motion.div
            key={viewKey}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: UI_EASE_OUT }}
            className="flex flex-1 flex-col justify-between"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.06em] text-emerald-accessible uppercase">
                Impact Heatmap
              </p>
              <h3 className="mt-1.5 font-display text-3xl leading-tight text-ink">
                {activeHeatZone.name}
              </h3>

              <div className="mt-4 rounded-lg border border-hairline bg-canvas px-3 py-2.5">
                <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-emerald-accessible tabular-nums">
                  {activeHeatZone.telemetry}
                </p>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted">
                {activeHeatZone.detail}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] text-muted uppercase">
                  Nodes In Zone
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeHeatZone.nodes.map((nodeId) => {
                    const node = PITCH_NODES.find((n) => n.id === nodeId);
                    if (!node) return null;
                    return (
                      <span
                        key={nodeId}
                        className="rounded-md border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink"
                      >
                        {node.shortCode} · {node.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-hairline pt-4">
              <p className="font-mono text-[11px] text-muted">
                Intensity weighted by shipped code, data scale, and verified P&amp;L impact.
              </p>
            </div>
          </motion.div>
        ) : activeSequence ? (
          <motion.div
            key={viewKey}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: UI_EASE_OUT }}
            className="flex flex-1 flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.06em] text-emerald-accessible uppercase">
                    Playbook Sequence
                  </p>
                  <h3 className="mt-1 font-display text-3xl leading-tight text-ink">
                    {activeSequence.label}
                  </h3>
                </div>
                <span className="shrink-0 rounded-md border border-[var(--accent-text)]/45 bg-[var(--accent-subtle)] px-2 py-1 font-mono text-[11px] font-medium text-emerald-accessible tabular-nums">
                  {activeSequence.metric}
                </span>
              </div>

              <ol className="mt-5 space-y-2.5">
                {activeSequence.steps.map((nodeId, idx) => {
                  const node = PITCH_NODES.find((n) => n.id === nodeId);
                  if (!node) return null;
                  return (
                    <li key={nodeId}>
                      <button
                        type="button"
                        onClick={() => {
                          onResetSequence();
                          onSelectNode(nodeId);
                        }}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-hairline bg-canvas px-3 py-2 text-left transition-colors duration-150 hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-pitch font-mono text-[10px] font-semibold text-[#090A0C] tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-ink">
                          {node.shortCode}
                        </span>
                        <span className="truncate text-xs text-muted">{node.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <p className="mt-5 border-t border-hairline pt-4 text-sm leading-relaxed text-ink/90">
                {activeSequence.outcome}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenProjectDrawer(activeSequence.drawerId)}
                className="pressable inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-xs font-semibold text-canvas hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <span>Open Tactical Breakdown</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onResetSequence}
                className="pressable inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 font-mono text-[11px] font-medium text-muted hover:border-[var(--border-strong)] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                Reset
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={viewKey}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: UI_EASE_OUT }}
            className="flex flex-1 flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 border-b border-hairline pb-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.06em] text-emerald-accessible uppercase">
                    {selectedNode.zone} · {selectedNode.shortCode}
                  </p>
                  <h3 className="mt-1 font-display text-3xl leading-tight text-ink">
                    {selectedNode.label}
                  </h3>
                </div>
              </div>

              <div className="mt-5">
                <h4 className="font-mono text-[11px] text-muted uppercase">
                  Tools &amp; Methods
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedNode.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-hairline bg-canvas px-2.5 py-1.5 font-mono text-xs text-ink"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-hairline pt-5">
                <h4 className="font-mono text-[11px] text-muted uppercase">
                  Quantified Proof
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/90">
                  {selectedNode.proof}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-hairline pt-4">
              <p className="font-mono text-[11px] text-muted">
                {activeFormation.label} — {activeFormation.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
