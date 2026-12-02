import { useEffect, useState } from 'react';
import { BoutiqueSection } from './components/BoutiqueSection';
import { CalibreSection } from './components/CalibreSection';
import { CollectionShowcase } from './components/CollectionShowcase';
import { ExplodedWatchCanvas } from './components/ExplodedWatchCanvas';
import { Footer } from './components/Footer';
import { HeroWatchStage } from './components/HeroWatchStage';
import { ManufactureSection } from './components/ManufactureSection';
import { Navbar } from './components/Navbar';
import { TIMEPIECES } from './data/timepieces';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedTimepieceId, setSelectedTimepieceId] = useState(TIMEPIECES[0].id);
  const [showNavbar, setShowNavbar] = useState(() =>
    typeof window === 'undefined'
      ? false
      : window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateNavbarVisibility = () => {
      if (reducedMotion) {
        setShowNavbar(true);
        return;
      }
      const showcase = document.getElementById('inicio');
      if (!showcase) {
        return;
      }
      const rect = showcase.getBoundingClientRect();
      setShowNavbar(rect.top <= window.innerHeight * 0.45);
    };

    updateNavbarVisibility();
    window.addEventListener('scroll', updateNavbarVisibility, { passive: true });
    window.addEventListener('resize', updateNavbarVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateNavbarVisibility);
      window.removeEventListener('resize', updateNavbarVisibility);
    };
  }, []);

  const handleRequestAppointment = (id: string) => {
    setSelectedTimepieceId(id);
    const target = document.getElementById('boutique');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink dark:bg-obsidian dark:text-obsidian-ink">
      <Navbar theme={theme} onToggleTheme={toggleTheme} visible={showNavbar} />
      <main>
        <ExplodedWatchCanvas />
        <HeroWatchStage
          activeWatchId={selectedTimepieceId}
          onSelectWatch={setSelectedTimepieceId}
          onRequestAppointment={handleRequestAppointment}
        />
        <CollectionShowcase
          selectedId={selectedTimepieceId}
          onSelectTimepiece={setSelectedTimepieceId}
          onRequestAppointment={handleRequestAppointment}
        />
        <CalibreSection />
        <ManufactureSection />
        <BoutiqueSection
          selectedTimepieceId={selectedTimepieceId}
          onSelectTimepiece={setSelectedTimepieceId}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
