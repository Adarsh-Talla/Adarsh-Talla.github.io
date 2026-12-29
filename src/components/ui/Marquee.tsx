import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: ReactNode;
  repeat?: number;
}

/**
 * Adapted from Magic UI `marquee` for Tailwind v3 & DESIGN.md tokens.
 * Pauses cleanly on hover/focus and stops completely under prefers-reduced-motion.
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = true,
  children,
  repeat = 4,
  ...props
}: MarqueeProps) {
  const repeatCount = Math.max(0, Math.floor(repeat));

  return (
    <div
      {...props}
      className={cn(
        'marquee-mask group flex overflow-hidden [--marquee-duration:38s] [--marquee-gap:2rem]',
        className
      )}
    >
      {Array.from({ length: repeatCount }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          style={{
            gap: 'var(--marquee-gap)',
            paddingRight: 'var(--marquee-gap)',
          }}
          className={cn(
            'flex shrink-0 items-center justify-around animate-marquee motion-reduce:animate-none',
            pauseOnHover && 'group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]',
            reverse && '[animation-direction:reverse]'
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
