import type { ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#configurador', label: 'Configurador' },
  { href: '#ingenieria', label: 'Claves de montaje' },
  { href: '#kits', label: 'Recomendados' },
  { href: '#documentacion', label: 'Resumen' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 border-b border-studio-line bg-studio-bg/95 backdrop-blur-sm transition-colors duration-200 dark:border-stealth-line dark:bg-stealth-bg/95">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Identidad + indicador de taller */}
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#configurador"
            className="flex items-center gap-2 font-sans text-base font-bold tracking-tight text-studio-ink dark:text-stealth-ink whitespace-nowrap"
          >
            <span
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-[1px] bg-signal dark:bg-stealth-signal"
              aria-hidden="true"
            />
            <span>CHASSIS // 01</span>
          </a>

          <div
            className="hidden sm:flex items-center gap-1.5 border-l border-studio-line pl-3 font-mono text-xs text-studio-muted dark:border-stealth-line dark:text-stealth-muted whitespace-nowrap"
            title="Componentes en stock para montaje en 48 horas"
          >
            <span
              className="inline-block h-2 w-2 rounded-full bg-led-ok dark:bg-led-ok-dark"
              aria-hidden="true"
            />
            <span>Montaje en 48 h</span>
          </div>
        </div>

        {/* Navegación directa en una línea (desktop) */}
        <nav
          aria-label="Secciones principales"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-studio-muted transition-colors duration-150 hover:text-studio-ink dark:text-stealth-muted dark:hover:text-stealth-ink whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Interruptor físico Silver Studio / Stealth Black */}
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden lg:inline font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
            {isDark ? 'Stealth Black' : 'Silver Studio'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={
              isDark
                ? 'Cambiar a edición clara Silver Studio'
                : 'Cambiar a edición oscura Stealth Black'
            }
            onClick={onToggleTheme}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-studio-line bg-studio-panel px-2.5 py-1.5 text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-panel dark:text-stealth-ink dark:hover:border-stealth-ink"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider sm:hidden">
              {isDark ? 'Stealth' : 'Silver'}
            </span>
            <span className="hidden sm:inline font-mono text-[11px]">
              {isDark ? 'OSC' : 'CLR'}
            </span>
            <span
              aria-hidden="true"
              className="relative inline-flex h-4 w-8 items-center rounded-[1px] border border-studio-line bg-studio-surface p-0.5 dark:border-stealth-line dark:bg-stealth-surface"
            >
              <span
                className={`h-2.5 w-3 rounded-[1px] transition-transform duration-200 ${
                  isDark
                    ? 'translate-x-3.5 bg-stealth-signal'
                    : 'translate-x-0 bg-studio-ink'
                }`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
