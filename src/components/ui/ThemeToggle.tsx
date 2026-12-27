import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import type { Theme } from '../../hooks/useTheme';
import { UI_EASE_OUT } from '../../lib/motion';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';
  const reduce = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to Light Boardroom Paper theme' : 'Switch to Dark Broadcast theme'}
      title={isDark ? 'Boardroom Paper (Light)' : 'Dark Broadcast'}
      className="pressable inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-surface text-ink hover:border-[var(--border-strong)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, rotate: -20 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, rotate: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, rotate: 20 }}
          transition={{ duration: 0.16, ease: UI_EASE_OUT }}
          className="inline-flex items-center justify-center"
        >
          {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
