import { useEffect, useState } from 'react';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  visible?: boolean;
}

const NAV_LINKS = [
  { label: 'Colección', href: '#coleccion' },
  { label: 'Calibres', href: '#calibres' },
  { label: 'Manufactura', href: '#manufactura' },
];

export function Navbar({ theme, onToggleTheme, visible = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showMenu = menuOpen && visible;
  const hasSurface = scrolled || showMenu;

  return (
    <header
      aria-hidden={!visible}
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter,opacity,transform] duration-300 ease-[var(--ease-horology)] ${visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
        } ${hasSurface
          ? 'border-b border-hairline bg-canvas/95 text-ink backdrop-blur-md dark:border-obsidian-hairline dark:bg-obsidian/95 dark:text-obsidian-ink'
          : 'border-b border-transparent bg-transparent text-ink dark:text-obsidian-ink'
        }`}
    >
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-5 md:h-20 md:px-10">
        <div className="flex items-center">
          <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.875rem] font-normal text-muted transition-[color] duration-200 hover:text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:text-obsidian-muted dark:hover:text-obsidian-ink dark:focus-visible:ring-obsidian-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex size-11 items-center justify-center text-ink transition-[opacity] duration-200 hover:opacity-70 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink lg:hidden dark:text-obsidian-ink dark:focus-visible:ring-obsidian-ink"
          >
            {menuOpen ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M4 9h16M4 15h16" />
              </svg>
            )}
          </button>
        </div>

        <div className="flex justify-center">
          <a
            href="#inicio"
            aria-label="Audemars Piguet, volver arriba"
            className="inline-flex items-center transition-[opacity] duration-200 hover:opacity-80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:focus-visible:ring-obsidian-ink"
          >
            <img
              src="/images/Audemars_Piguet_logo-700x193.webp"
              alt="Audemars Piguet"
              className="h-7 w-auto object-contain brightness-0 transition-[filter] duration-200 md:h-9 dark:invert"
            />
          </a>
        </div>

        <div className="flex items-center justify-end gap-3">
          <a
            href="#boutique"
            className="hidden text-[0.875rem] font-normal text-muted transition-[color] duration-200 hover:text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink sm:inline-block dark:text-obsidian-muted dark:hover:text-obsidian-ink dark:focus-visible:ring-obsidian-ink"
          >
            Boutique
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            aria-pressed={theme === 'dark'}
            className="inline-flex size-11 items-center justify-center border border-hairline text-ink transition-[border-color,background-color,color] duration-200 hover:border-ink hover:bg-surface focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-hairline dark:text-obsidian-ink dark:hover:border-obsidian-ink dark:hover:bg-obsidian-surface dark:focus-visible:ring-obsidian-ink"
          >
            {theme === 'dark' ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
              </svg>
            )}
            <span className="sr-only">
              {theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            </span>
          </button>
        </div>
      </div>

      {showMenu && (
        <nav
          id="mobile-nav-panel"
          aria-label="Navegación móvil"
          className="border-t border-hairline bg-canvas px-5 py-5 lg:hidden dark:border-obsidian-hairline dark:bg-obsidian"
        >
          <div className="flex flex-col gap-3">
            {[...NAV_LINKS, { label: 'Boutique', href: '#boutique' }].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-1.5 text-[1rem] font-normal text-ink transition-[color] duration-200 hover:text-muted dark:text-obsidian-ink dark:hover:text-obsidian-muted"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
