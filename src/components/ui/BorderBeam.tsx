import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/cn';

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  delay?: number;
  borderWidth?: number;
}

/**
 * Adapted from Magic UI `border-beam` for framer-motion & DESIGN.md tokens.
 * Strictly 1px pitch-emerald (#10B981) sweep shown only on hovered flagship cards.
 */
export function BorderBeam({
  className,
  size = 110,
  duration = 4.5,
  delay = 0,
  borderWidth = 1,
}: BorderBeamProps) {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100',
        className
      )}
      style={{
        padding: `${borderWidth}px`,
        WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMaskComposite: 'xor',
        mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        maskComposite: 'exclude',
      }}
    >
      <motion.div
        className="absolute aspect-square"
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.9), transparent)',
        }}
        initial={{ offsetDistance: '0%' }}
        animate={{ offsetDistance: ['0%', '100%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
          delay,
        }}
      />
    </div>
  );
}
