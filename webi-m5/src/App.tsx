import { useState } from 'react';
import { BoutiqueSection } from './components/BoutiqueSection';
import { CalibreSection } from './components/CalibreSection';
import { CollectionShowcase } from './components/CollectionShowcase';
import { HeroWatchStage } from './components/HeroWatchStage';
import { ManufactureSection } from './components/ManufactureSection';
import { Navbar } from './components/Navbar';
import { TIMEPIECES } from './data/timepieces';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedTimepieceId, setSelectedTimepieceId] = useState(TIMEPIECES[0].id);

  const handleRequestAppointment = (id: string) => {
    setSelectedTimepieceId(id);
    const target = document.getElementById('boutique');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink dark:bg-obsidian dark:text-obsidian-ink">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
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
    </div>
  );
}

export default App;
