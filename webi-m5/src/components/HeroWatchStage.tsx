import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { TIMEPIECES } from '../data/timepieces';

interface HeroWatchStageProps {
  activeWatchId: string;
  onSelectWatch: (id: string) => void;
  onRequestAppointment: (id: string) => void;
}

const AUTO_ROTATE_MS = 7000;

export function HeroWatchStage({
  activeWatchId,
  onSelectWatch,
  onRequestAppointment,
}: HeroWatchStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isHeroActive, setIsHeroActive] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const activeIndex = Math.max(
    TIMEPIECES.findIndex((piece) => piece.id === activeWatchId),
    0,
  );
  const activeWatch = TIMEPIECES[activeIndex];

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + TIMEPIECES.length) % TIMEPIECES.length;
      onSelectWatch(TIMEPIECES[normalized].id);
    },
    [onSelectWatch],
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroActive(entry.intersectionRatio >= 0.55);
        if (entry.intersectionRatio >= 0.2) {
          setHasRevealed(true);
        } else if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight * 0.85) {
          setHasRevealed(false);
        }
      },
      { threshold: [0, 0.2, 0.55] },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !isHeroActive) {
      return;
    }

    const timer = window.setInterval(() => {
      goToIndex(activeIndex + 1);
    }, AUTO_ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, goToIndex, isHeroActive]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToIndex(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToIndex(activeIndex - 1);
    }
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-roledescription="carrusel"
      aria-label="Presentaciones Audemars Piguet 2026"
      onKeyDown={handleKeyDown}
      className="relative z-20 flex min-h-[100svh] flex-col justify-between overflow-hidden bg-canvas pt-24 pb-8 text-ink motion-safe:-mt-[100svh] md:pt-28 md:pb-10 dark:bg-obsidian dark:text-obsidian-ink"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-ink/[0.13] dark:text-obsidian-ink/[0.13]"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grande-tapisserie"
              width="44"
              height="44"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-22)"
            >
              <rect
                x="4"
                y="4"
                width="34"
                height="34"
                fill="currentColor"
                fillOpacity="0.45"
                stroke="currentColor"
                strokeWidth="1"
              />
              <rect
                x="11"
                y="11"
                width="20"
                height="20"
                fill="currentColor"
                fillOpacity="0.15"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grande-tapisserie)" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_38%_at_50%_30%,transparent_0%,var(--color-canvas)_78%)] lg:bg-[radial-gradient(circle_at_64%_48%,transparent_0%,transparent_10%,var(--color-canvas)_46%)] dark:bg-[radial-gradient(ellipse_62%_38%_at_50%_30%,transparent_0%,var(--color-obsidian)_78%)] dark:lg:bg-[radial-gradient(circle_at_64%_48%,transparent_0%,transparent_10%,var(--color-obsidian)_46%)]" />
        <div className="absolute inset-y-0 left-0 hidden w-[48%] bg-gradient-to-r from-canvas via-canvas/85 to-transparent lg:block dark:from-obsidian dark:via-obsidian/85" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-5 py-4 md:px-10">
        <p
          className={`mb-8 text-[0.875rem] font-normal text-muted md:mb-15 dark:text-obsidian-muted ${
            hasRevealed ? 'motion-safe:animate-llegada' : 'opacity-0'
          }`}
        >
          Presentamos las últimas novedades de 2026:
        </p>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-5">
            <div
              key={activeWatch.id}
              className={`flex min-h-[21.5rem] flex-col items-start gap-5 lg:min-h-[24.5rem] ${
                hasRevealed ? 'motion-safe:animate-carrusel-texto' : 'opacity-0'
              }`}
            >
              <h1
                className={`font-watch text-[clamp(1.9rem,3.1vw,2.95rem)] leading-[1.08] font-medium tracking-[-0.015em] text-ink lining-nums dark:text-obsidian-ink ${
                  hasRevealed ? 'motion-safe:animate-llegada' : 'opacity-0'
                }`}
              >
                {activeWatch.name}
              </h1>

              <div className="flex flex-col gap-1 tabular-nums">
                <p className="text-[0.875rem] text-muted dark:text-obsidian-muted">
                  {activeWatch.reference}
                </p>
                <p className="text-[1rem] font-medium text-ink dark:text-obsidian-ink">
                  {activeWatch.availability}
                </p>
              </div>

              <p className="max-w-[44ch] text-[1rem] leading-relaxed text-muted dark:text-obsidian-muted">
                {activeWatch.summary}
              </p>
            </div>

            <div className={`pt-6 ${hasRevealed ? 'motion-safe:animate-llegada-sutil' : 'opacity-0'}`}>
              <button
                type="button"
                onClick={() => onRequestAppointment(activeWatch.id)}
                className="inline-flex items-center justify-center border border-ink px-8 py-3.5 text-[0.875rem] font-medium text-ink transition-[background-color,color,border-color] duration-200 ease-[var(--ease-horology)] hover:bg-ink hover:text-canvas focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-ink/50 dark:text-obsidian-ink dark:hover:border-obsidian-ink dark:hover:bg-obsidian-ink dark:hover:text-obsidian dark:focus-visible:ring-obsidian-ink"
              >
                Concertar cita
              </button>
            </div>
          </div>

          <div
            className={`order-1 flex items-center justify-center lg:order-2 lg:col-span-7 lg:-mt-8 ${
              hasRevealed ? 'motion-safe:animate-llegada-esfera' : 'opacity-0'
            }`}
          >
            <div
              key={activeWatch.id}
              className={`flex items-center justify-center px-4 md:px-8 ${
                hasRevealed ? 'motion-safe:animate-carrusel-reloj' : 'opacity-0'
              }`}
            >
              <img
                src={activeWatch.image}
                alt={activeWatch.alt}
                className="h-[34svh] w-auto object-contain drop-shadow-[0_24px_44px_rgba(10,11,11,0.18)] sm:h-[42svh] lg:h-[58svh] dark:drop-shadow-[0_34px_70px_rgba(0,0,0,0.92)]"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        className={`relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-4 border-t border-hairline px-5 pt-5 md:flex-row md:items-center md:justify-between md:px-10 dark:border-obsidian-hairline ${
          hasRevealed ? 'motion-safe:animate-llegada-sutil' : 'opacity-0'
        }`}
      >
        <div
          role="tablist"
          aria-label="Seleccionar novedad 2026"
          className="grid grid-cols-3 gap-x-4 gap-y-3 sm:grid-cols-6 md:flex md:flex-wrap md:items-center md:gap-6"
        >
          {TIMEPIECES.map((piece) => {
            const isSelected = piece.id === activeWatch.id;
            return (
              <button
                key={piece.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectWatch(piece.id)}
                className={`border-b pb-1.5 text-left text-[0.875rem] transition-[color,border-color,opacity] duration-200 ease-[var(--ease-horology)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:focus-visible:ring-obsidian-ink ${isSelected
                  ? 'border-ink font-medium text-ink dark:border-obsidian-ink dark:text-obsidian-ink'
                  : 'border-transparent text-muted hover:text-ink dark:text-obsidian-muted dark:hover:text-obsidian-ink'
                  }`}
              >
                {piece.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-end">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToIndex(activeIndex - 1)}
              aria-label="Reloj anterior"
              className="inline-flex size-11 items-center justify-center border border-hairline text-ink transition-[border-color,background-color,color] duration-200 hover:border-ink hover:bg-ink hover:text-canvas focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-hairline dark:text-obsidian-ink dark:hover:border-obsidian-ink dark:hover:bg-obsidian-ink dark:hover:text-obsidian dark:focus-visible:ring-obsidian-ink"
            >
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
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span className="sr-only">Reloj anterior</span>
            </button>
            <button
              type="button"
              onClick={() => goToIndex(activeIndex + 1)}
              aria-label="Siguiente reloj"
              className="inline-flex size-11 items-center justify-center border border-hairline text-ink transition-[border-color,background-color,color] duration-200 hover:border-ink hover:bg-ink hover:text-canvas focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-hairline dark:text-obsidian-ink dark:hover:border-obsidian-ink dark:hover:bg-obsidian-ink dark:hover:text-obsidian dark:focus-visible:ring-obsidian-ink"
            >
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
                <path d="m9 18 6-6-6-6" />
              </svg>
              <span className="sr-only">Siguiente reloj</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
