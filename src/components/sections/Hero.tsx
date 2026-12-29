import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { TelemetryDot } from '../ui/TelemetryDot';
import { Marquee } from '../ui/Marquee';
import { NumberTicker } from '../ui/NumberTicker';
import { UI_EASE_OUT } from '../../lib/motion';

const TELEMETRY_FEED = [
  "MANIT BHOPAL MBA '27",
  '8.52 CGPA',
  'EX-SOCIÉTÉ GÉNÉRALE',
  '340K+ ORDERS ANALYSED',
  'TOP 300 GLOBAL UNSTOP',
  'NIFTY 50 DCF ENGINE',
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="border-b border-hairline pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Slow, pause-on-hover Magic UI broadcast telemetry strip */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: UI_EASE_OUT }}
          className="mb-10 flex items-center gap-4 border-y border-hairline py-2.5"
        >
          <TelemetryDot label="Live Profile" className="shrink-0" />
          <span className="h-3.5 w-px shrink-0 bg-[var(--border-strong)]" aria-hidden="true" />
          <div className="min-w-0 flex-1 overflow-hidden">
            <Marquee pauseOnHover repeat={3} className="[--marquee-duration:44s] [--marquee-gap:2rem]">
              {TELEMETRY_FEED.map((item) => (
                <span
                  key={item}
                  className="inline-flex shrink-0 items-center gap-8 font-mono text-[11px] font-medium tracking-[0.06em] text-muted uppercase tabular-nums"
                >
                  <span>{item}</span>
                  <span className="h-2.5 w-px bg-[var(--border-strong)]" aria-hidden="true" />
                </span>
              ))}
            </Marquee>
          </div>
        </motion.div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: UI_EASE_OUT }}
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

            {/* Restrained NumberTicker KPI strip */}
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-6 sm:grid-cols-4">
              <div>
                <dt className="font-mono text-[11px] text-muted uppercase">MBA CGPA</dt>
                <dd className="mt-1 text-xl font-semibold text-ink sm:text-2xl">
                  <NumberTicker value={8.52} decimalPlaces={2} />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted uppercase">Raw Orders</dt>
                <dd className="mt-1 text-xl font-semibold text-ink sm:text-2xl">
                  <NumberTicker value={340249} />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted uppercase">Unstop Global</dt>
                <dd className="mt-1 text-xl font-semibold text-emerald-accessible sm:text-2xl">
                  <NumberTicker value={300} prefix="Top " />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted uppercase">LC Cycle Time</dt>
                <dd className="mt-1 text-xl font-semibold text-emerald-accessible sm:text-2xl">
                  <NumberTicker value={3} suffix="d" />
                  <span className="font-mono text-base font-normal text-muted"> → </span>
                  <NumberTicker value={4} prefix="<" suffix="h" />
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Editorial Portrait Frame */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: UI_EASE_OUT }}
            className="lg:col-span-4"
          >
            <figure className="overflow-hidden rounded-xl border border-hairline bg-surface shadow-card">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                <picture>
                  <source srcSet="/media/portrait.webp" type="image/webp" />
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Portrait of Adarsh Talla"
                    width={880}
                    height={988}
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </div>
              <figcaption className="flex items-center justify-between gap-2 border-t border-hairline px-4 py-3">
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
