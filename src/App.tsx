import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { FlagshipProjects } from './components/sections/FlagshipProjects';
import { PitchMap } from './components/sections/PitchMap';
import { ExperienceBento } from './components/sections/ExperienceBento';
import { ContactFooter } from './components/sections/ContactFooter';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <FlagshipProjects />
          <PitchMap />
          <ExperienceBento />
        </main>
        <ContactFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
