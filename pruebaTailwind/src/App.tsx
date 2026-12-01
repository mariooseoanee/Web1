import { useEffect, useState } from 'react';
import { Configurator } from './components/Configurator';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PrebuiltKits } from './components/PrebuiltKits';
import { ThermalBento } from './components/ThermalBento';
import { DEFAULT_CONFIG } from './data/chassisData';
import type { BuildConfig, ThemeMode } from './types';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('chassis-theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [config, setConfig] = useState<BuildConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('chassis-theme', theme);
  }, [theme]);

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  return (
    <div className="min-h-screen bg-studio-bg text-studio-ink transition-colors duration-200 dark:bg-stealth-bg dark:text-stealth-ink">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
      <main>
        <Configurator config={config} onChangeConfig={setConfig} />
        <ThermalBento />
        <PrebuiltKits onSelectKit={setConfig} />
      </main>
      <Footer config={config} />
    </div>
  );
}

export default App;
