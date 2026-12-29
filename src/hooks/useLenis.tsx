import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';

interface LenisContextValue {
  stop: () => void;
  start: () => void;
  scrollTo: (target: string | HTMLElement) => void;
}

const noop = () => {};

const LenisContext = createContext<LenisContextValue>({
  stop: noop,
  start: noop,
  scrollTo: noop,
});

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.0,
    });

    lenisRef.current = lenis;
    document.documentElement.classList.add('lenis-active');

    // Intercept internal hash links so Lenis scrolls cleanly instead of fighting CSS
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector<HTMLElement>(hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -64, duration: 0.75 });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      document.documentElement.classList.remove('lenis-active');
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const api = useMemo<LenisContextValue>(
    () => ({
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
      scrollTo: (target) => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -64, duration: 0.75 });
        } else if (typeof target === 'string') {
          document.querySelector(target)?.scrollIntoView();
        } else {
          target.scrollIntoView();
        }
      },
    }),
    []
  );

  return <LenisContext.Provider value={api}>{children}</LenisContext.Provider>;
}

export function useLenis() {
  return useContext(LenisContext);
}
