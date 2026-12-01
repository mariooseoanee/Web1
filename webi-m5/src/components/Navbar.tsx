import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { label: 'Colección', href: '#coleccion' },
  { label: 'Calibres', href: '#calibres' },
  { label: 'Manufactura', href: '#manufactura' },
];

export function Navbar() {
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

  const isOverDarkHero = !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-200 ease-[var(--ease-horology)] ${isOverDarkHero
          ? 'border-b border-transparent bg-transparent text-white'
          : 'border-b border-hairline bg-canvas/95 text-ink backdrop-blur-md dark:border-obsidian-hairline dark:bg-obsidian/95 dark:text-obsidian-ink'
        }`}
    >
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-5 md:h-20 md:px-10">
        <div className="flex items-center">
          <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[0.875rem] font-normal transition-[color,opacity] duration-200 ${isOverDarkHero
                    ? 'text-white/75 hover:text-white'
                    : 'text-muted hover:text-ink dark:text-obsidian-muted dark:hover:text-obsidian-ink'
                  }`}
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
            className="inline-flex h-10 w-10 items-center justify-center transition-[opacity] duration-200 hover:opacity-70 lg:hidden"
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
            aria-label="Audemars Piguet, volver al inicio"
            className="inline-flex items-center transition-[opacity] duration-200 hover:opacity-80"
          >
            <img
              src="/images/Audemars_Piguet_logo-700x193.webp"
              alt="Audemars Piguet"
              className={`h-7 w-auto object-contain transition-[filter] duration-200 md:h-9 ${
                isOverDarkHero ? 'brightness-0 invert' : 'brightness-0 dark:invert'
              }`}
            />
          </a>
        </div>

        <div className="flex items-center justify-end gap-3">
          <a
            href="#boutique"
            className={`hidden text-[0.875rem] font-normal transition-[color,opacity] duration-200 sm:inline-block ${isOverDarkHero
                ? 'text-white/75 hover:text-white'
                : 'text-muted hover:text-ink dark:text-obsidian-muted dark:hover:text-obsidian-ink'
              }`}
          >
            Boutique
          </a>


        </div>
      </div>

      {menuOpen && (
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
                className="py-1.5 text-[1rem] font-normal text-ink transition-[color] duration-200 hover:text-accent dark:text-obsidian-ink dark:hover:text-obsidian-muted"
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
