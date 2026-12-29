import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { FlagshipProjects } from './components/sections/FlagshipProjects';
import { PitchMap } from './components/sections/PitchMap';
import { ExperienceBento } from './components/sections/ExperienceBento';
import { OffThePitch } from './components/sections/OffThePitch';
import { ContactFooter } from './components/sections/ContactFooter';
import { LenisProvider } from './hooks/useLenis';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <LenisProvider>
        <div className="min-h-screen bg-canvas text-ink">
          <Navbar theme={theme} onToggleTheme={toggleTheme} />
          <main>
            <Hero />
            <FlagshipProjects />
            <PitchMap />
            <ExperienceBento />
            <OffThePitch />
          </main>
          <ContactFooter />
        </div>
      </LenisProvider>
    </MotionConfig>
  );
}

export default App;
