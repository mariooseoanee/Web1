'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const NAV_ITEMS = [
  { href: '/', label: 'Configurador', matchExact: true },
  { href: '/equipos', label: 'Equipos', matchExact: false },
  { href: '/montajes', label: 'Comunidad', matchExact: false },
  { href: '/comparar', label: 'Comparar', matchExact: false },
  { href: '/componentes', label: 'Piezas', matchExact: false },
] as const;

export function NavLinks() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function isActive(href: string, matchExact: boolean): boolean {
    if (matchExact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <nav
        aria-label="Navegación principal"
        className="hidden md:order-2 md:flex items-center gap-1 rounded-sm border border-studio-line/80 bg-studio-surface/85 p-1 dark:border-stealth-line dark:bg-stealth-bg/85"
      >
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href, item.matchExact);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`whitespace-nowrap rounded-[3px] px-3.5 py-1.5 text-xs font-semibold tracking-tight transition-colors duration-150 ${
                active
                  ? 'bg-studio-ink text-studio-bg shadow-xs dark:bg-stealth-ink dark:text-stealth-bg'
                  : 'text-studio-muted hover:bg-studio-panel/70 hover:text-studio-ink dark:text-stealth-muted dark:hover:bg-stealth-panel/70 dark:hover:text-stealth-ink'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="relative order-1 md:hidden">
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-studio-line bg-studio-surface px-3 py-1.5 font-mono text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-surface dark:text-stealth-ink dark:hover:border-stealth-ink"
        >
          <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
        </button>

        {menuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Navegación móvil"
            className="absolute left-0 top-full z-50 mt-2.5 w-48 rounded-md border border-studio-line bg-studio-panel p-1.5 shadow-lg dark:border-stealth-line dark:bg-stealth-panel"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href, item.matchExact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-[3px] px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-studio-ink text-studio-bg dark:bg-stealth-ink dark:text-stealth-bg'
                      : 'text-studio-ink hover:bg-studio-surface dark:text-stealth-ink dark:hover:bg-stealth-surface'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </>
  );
}
