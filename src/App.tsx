import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { FlagshipProjects } from './components/sections/FlagshipProjects';
import { PitchMap } from './components/sections/PitchMap';
import { TacticalDrawer } from './components/sections/TacticalDrawer';
import { ExperienceBento } from './components/sections/ExperienceBento';
import { OffThePitch } from './components/sections/OffThePitch';
import { ContactFooter } from './components/sections/ContactFooter';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from './data/projects';
import { LenisProvider } from './hooks/useLenis';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [drawerProject, setDrawerProject] = useState<FlagshipProject | null>(null);

  const openProjectById = (id: string) => {
    const match = FLAGSHIP_PROJECTS.find((p) => p.id === id);
    if (match) setDrawerProject(match);
  };

  return (
    <MotionConfig reducedMotion="user">
      <LenisProvider>
        <div className="min-h-screen bg-canvas text-ink">
          <Navbar theme={theme} onToggleTheme={toggleTheme} />
          <main>
            <Hero />
            <FlagshipProjects onSelectProject={setDrawerProject} />
            <PitchMap onOpenProjectDrawer={openProjectById} />
            <ExperienceBento />
            <OffThePitch />
          </main>
          <ContactFooter />
          <TacticalDrawer project={drawerProject} onClose={() => setDrawerProject(null)} />
        </div>
      </LenisProvider>
    </MotionConfig>
  );
}

export default App;
