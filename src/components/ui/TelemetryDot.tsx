import { cn } from '../../lib/cn';

interface TelemetryDotProps {
  label?: string;
  className?: string;
}

export function TelemetryDot({ label, className }: TelemetryDotProps) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-pitch opacity-55" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-pitch" />
      </span>
      {label && (
        <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-muted uppercase tabular-nums">
          {label}
        </span>
      )}
    </span>
  );
}
