import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, Lock, X } from 'lucide-react';
import type { FlagshipProject } from '../../data/projects';
import { useLenis } from '../../hooks/useLenis';
import { DRAWER_EASE, UI_EASE_OUT } from '../../lib/motion';

interface TacticalDrawerProps {
  project: FlagshipProject | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function TacticalDrawer({ project, onClose }: TacticalDrawerProps) {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const panelRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    // Remember trigger element, freeze Lenis + body scroll, mark background inert
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const backgroundTargets = Array.from(
      document.querySelectorAll<HTMLElement>('#root')
    );
    const prevInert = backgroundTargets.map((el) => el.hasAttribute('inert'));
    backgroundTargets.forEach((el) => el.setAttribute('inert', ''));
    lenis.stop();

    const raf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter(
          (el) =>
            el.getClientRects().length > 0 &&
            window.getComputedStyle(el).visibility !== 'hidden'
        );

        if (focusables.length === 0) {
          e.preventDefault();
          panelRef.current.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !panelRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !panelRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      backgroundTargets.forEach((el, i) => {
        if (!prevInert[i]) el.removeAttribute('inert');
      });
      lenis.start();
      window.removeEventListener('keydown', handleKeyDown);
      restoreFocusRef.current?.focus();
    };
  }, [project, onClose, lenis]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            tabIndex={-1}
            aria-label="Close tactical breakdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: UI_EASE_OUT }}
            onClick={onClose}
            className="absolute inset-0 cursor-pointer bg-black/60 backdrop-blur-[4px]"
          />

          {/* Slide-over panel (iOS/Apple sheet curve, faster exit, Lenis-isolated scroll) */}
          <motion.aside
            ref={panelRef}
            tabIndex={-1}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            initial={reduce ? { opacity: 0 } : { x: '100%' }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0.14, ease: UI_EASE_OUT } }
                : { x: '100%', transition: { duration: 0.2, ease: DRAWER_EASE } }
            }
            transition={{ duration: reduce ? 0.16 : 0.32, ease: DRAWER_EASE }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto overscroll-contain border-l border-hairline bg-surface shadow-drawer focus:outline-none"
          >
            {/* Sticky drawer header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-hairline bg-surface/95 px-6 py-5 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[11px] text-muted tabular-nums">
                  <span>{project.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>
                <h3
                  id="drawer-title"
                  className="mt-1.5 font-display text-3xl leading-tight text-ink sm:text-4xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="pressable inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-canvas text-ink hover:border-[var(--border-strong)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-8 px-6 py-7">
              {project.image && (
                <div className="overflow-hidden rounded-lg border border-hairline bg-canvas">
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    width={2000}
                    height={1125}
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
                  Business Problem
                </h4>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink">
                  {project.matchState}
                </p>
              </div>

              <div className="border-t border-hairline pt-6">
                <h4 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
                  Architecture &amp; Decisions
                </h4>
                <ul className="mt-3 space-y-3">
                  {project.thePlay.map((step, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span className="mt-0.5 shrink-0 font-mono text-xs text-emerald-accessible tabular-nums">
                        0{i + 1}
                      </span>
                      <span className="text-ink/90">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-hairline pt-6">
                <h4 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
                  Quantified Impact
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2">
                  {project.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-canvas p-4"
                    >
                      <p className="font-mono text-[11px] text-muted">{stat.label}</p>
                      <p
                        className={`mt-1.5 font-mono text-xl font-semibold tabular-nums ${
                          stat.positive ? 'text-emerald-accessible' : 'text-ink'
                        }`}
                      >
                        {stat.value}
                      </p>
                      {stat.note && (
                        <p className="mt-1 text-xs text-muted">{stat.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-hairline pt-6">
                <h4 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
                  Stack & Tooling
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t border-hairline bg-surface/95 px-6 py-4 backdrop-blur-md">
              {project.isInternal ? (
                <div className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Internal enterprise workflow — source & app are confidential.</span>
                </div>
              ) : (
                <>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pressable inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-canvas hover:opacity-90"
                    >
                      <span>{project.liveLabel ?? 'Live App'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pressable inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-hairline bg-canvas px-5 py-2.5 text-sm font-medium text-ink hover:border-[var(--border-strong)]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View GitHub Repo</span>
                    </a>
                  )}
                </>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
