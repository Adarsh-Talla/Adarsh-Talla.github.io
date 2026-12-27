import { TelemetryDot } from '../ui/TelemetryDot';
import { ThemeToggle } from '../ui/ThemeToggle';
import type { Theme } from '../../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Flagship Work' },
  { href: '#pitch', label: '4-2-2-2 Pitch' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  return (
    <header
      className="sticky top-0 z-40 border-b border-hairline transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-glass)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-ink transition-opacity duration-200 hover:opacity-80"
        >
          <TelemetryDot />
          <span className="font-display text-xl leading-none tracking-[-0.01em]">
            Adarsh Talla
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-lg border border-hairline bg-surface px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors duration-200 hover:border-[var(--border-strong)] sm:inline-flex"
          >
            Get in touch
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
