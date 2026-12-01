import { useCallback, useEffect, useState, type KeyboardEvent } from 'react';
import { TIMEPIECES } from '../data/timepieces';

interface HeroWatchStageProps {
  activeWatchId: string;
  onSelectWatch: (id: string) => void;
  onRequestAppointment: (id: string) => void;
}

const AUTO_ROTATE_MS = 7000;
const TOP_SCROLL_THRESHOLD = 48;

export function HeroWatchStage({
  activeWatchId,
  onSelectWatch,
  onRequestAppointment,
}: HeroWatchStageProps) {
  const [isAtTop, setIsAtTop] = useState(() =>
    typeof window === 'undefined' ? true : window.scrollY <= TOP_SCROLL_THRESHOLD,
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
    const onScroll = () => {
      setIsAtTop(window.scrollY <= TOP_SCROLL_THRESHOLD);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !isAtTop) {
      return;
    }

    const timer = window.setInterval(() => {
      goToIndex(activeIndex + 1);
    }, AUTO_ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, goToIndex, isAtTop]);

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
      aria-roledescription="carrusel"
      aria-label="Presentaciones Audemars Piguet 2026"
      onKeyDown={handleKeyDown}
      className="bg-tapisserie-stage relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-8 text-white md:pt-28 md:pb-10"
    >
      <div className="mx-auto w-full max-w-7xl flex-1 px-5 py-4 md:px-10">
        <p className="animate-llegada mb-8 text-[0.875rem] font-normal text-white/65 md:mb-15">
          Presentamos las últimas novedades de 2026:
        </p>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div
            key={activeWatch.id}
            className="animate-carrusel-texto order-2 flex flex-col items-start gap-5 lg:order-1 lg:col-span-5"
          >
            <h1 className="animate-llegada font-watch text-[clamp(1.9rem,3.1vw,2.95rem)] leading-[1.08] font-medium tracking-[-0.015em] text-white lining-nums">
              {activeWatch.name}
            </h1>

            <div className="flex flex-col gap-1 tabular-nums">
              <p className="text-[0.875rem] text-white/60">{activeWatch.reference}</p>
              <p className="text-[1rem] font-medium text-white">{activeWatch.availability}</p>
            </div>

            <p className="max-w-[44ch] text-[1rem] leading-relaxed text-white/75">
              {activeWatch.summary}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onRequestAppointment(activeWatch.id)}
                className="inline-flex items-center justify-center border border-white/45 px-8 py-3.5 text-[0.875rem] font-medium text-white transition-[background-color,color,border-color] duration-200 ease-[var(--ease-horology)] hover:border-white hover:bg-white hover:text-[#050505]"
              >
                Concertar cita
              </button>
            </div>
          </div>

          <div className="animate-llegada-esfera order-1 flex items-center justify-center lg:order-2 lg:col-span-7 lg:-mt-8">
            <div
              key={activeWatch.id}
              className="animate-carrusel-reloj flex items-center justify-center px-4 md:px-8"
            >
              <img
                src={activeWatch.image}
                alt={activeWatch.alt}
                className="h-[34svh] w-auto object-contain drop-shadow-[0_34px_70px_rgba(0,0,0,0.92)] sm:h-[42svh] lg:h-[58svh]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="animate-llegada-sutil mx-auto flex w-full max-w-7xl flex-col gap-4 border-t border-white/15 px-5 pt-5 md:flex-row md:items-center md:justify-between md:px-10">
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
                className={`border-b pb-1.5 text-left text-[0.875rem] transition-[color,border-color,opacity] duration-200 ease-[var(--ease-horology)] ${isSelected
                  ? 'border-white font-medium text-white'
                  : 'border-transparent text-white/50 hover:text-white/85'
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
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-[border-color,background-color,color] duration-200 hover:border-white hover:bg-white hover:text-[#050505]"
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
            </button>
            <button
              type="button"
              onClick={() => goToIndex(activeIndex + 1)}
              aria-label="Siguiente reloj"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-[border-color,background-color,color] duration-200 hover:border-white hover:bg-white hover:text-[#050505]"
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
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
