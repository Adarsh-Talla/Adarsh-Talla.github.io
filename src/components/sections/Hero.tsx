import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { TelemetryDot } from '../ui/TelemetryDot';
import { UI_EASE_OUT } from '../../lib/motion';

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="border-b border-hairline pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Broadcast-style telemetry strip */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: UI_EASE_OUT }}
          className="mb-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-hairline py-3"
        >
          <TelemetryDot label="Live Profile" className="mr-1" />
          <span className="hidden h-3 w-px bg-hairline sm:inline-block" aria-hidden="true" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] font-medium tracking-[0.06em] text-muted tabular-nums">
            {PROFILE.telemetryItems.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-3">
                <span>{item}</span>
                {idx < PROFILE.telemetryItems.length - 1 && (
                  <span className="h-2.5 w-px bg-[var(--border-strong)]" aria-hidden="true" />
                )}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <h1 className="text-balance font-display text-[clamp(2.85rem,6.6vw,5.4rem)] leading-[1.03] tracking-[-0.025em] text-ink">
              {PROFILE.headline}
            </h1>

            <p className="mt-7 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
              {PROFILE.subhead}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="pressable inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-canvas hover:opacity-90"
              >
                <span>Explore Flagship Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Adarsh_Talla_Resume.pdf"
                className="pressable inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <figure className="overflow-hidden rounded-xl border border-hairline bg-surface shadow-card">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Adarsh Talla"
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-hairline px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-ink">{PROFILE.name}</p>
                  <p className="font-mono text-[11px] text-muted">{PROFILE.location}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-muted tabular-nums">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-pitch" aria-hidden="true" />
                  Full-Time &amp; Collabs
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
