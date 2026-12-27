import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { TelemetryDot } from '../ui/TelemetryDot';
import { UI_EASE_OUT } from '../../lib/motion';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-xl border border-hairline bg-surface p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <TelemetryDot label="Full-Time Whistle" />
              <h2 className="mt-4 text-balance font-display text-4xl leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
                Hiring or building something? Let's talk.
              </h2>
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-muted sm:text-base">
                Open to full-time roles, internships, and product collaborations in PM, Strategy, Finance, or Analytics.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="pressable inline-flex min-h-[44px] min-w-[232px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 font-mono text-xs font-medium text-canvas hover:opacity-90"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.14, ease: UI_EASE_OUT }}
                      className="inline-flex items-center gap-2"
                    >
                      <Check className="h-4 w-4 text-[var(--accent-on-ink)]" aria-hidden="true" />
                      <span>Email copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.14, ease: UI_EASE_OUT }}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="pressable inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-hairline bg-canvas px-4 py-3 text-sm font-medium text-ink hover:border-[var(--border-strong)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="pressable inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-hairline bg-canvas px-4 py-3 text-sm font-medium text-ink hover:border-[var(--border-strong)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center">
          <span>© 2026 {PROFILE.name} · {PROFILE.brand}</span>
          <span>MANIT Bhopal · React, Vite & Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
