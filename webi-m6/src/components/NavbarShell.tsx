'use client';

import { useEffect, useState, type ReactNode } from 'react';

/**
 * Contenedor fijo de la barra de navegación.
 * Usa `fixed` + un espaciador constante para evitar bucles de layout al
 * compactar el padding superior cuando se hace scroll.
 */
export function NavbarShell({ children }: { children: ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((prev) => (prev ? window.scrollY > 4 : window.scrollY > 20));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[padding] duration-200 ${
          isScrolled ? 'px-0 pt-0' : 'px-3 pt-3 sm:px-6 lg:px-8'
        }`}
      >
        <div
          className={`backdrop-blur-md transition-colors duration-200 ${
            isScrolled
              ? 'w-full border-b border-studio-line/85 bg-studio-panel/78 px-4 sm:px-6 lg:px-8 dark:border-stealth-line/85 dark:bg-stealth-panel/78'
              : 'mx-auto max-w-7xl rounded-md border border-studio-line/85 bg-studio-panel/88 px-4 shadow-[0_8px_28px_-12px_rgba(20,20,19,0.14)] dark:border-stealth-line/85 dark:bg-stealth-panel/85 dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.65)]'
          }`}
        >
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3">
            {children}
          </div>
        </div>
      </header>
      <div aria-hidden="true" className="h-[68px] shrink-0" />
    </>
  );
}
