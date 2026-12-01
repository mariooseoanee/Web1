import { useCallback, useEffect, useState, type KeyboardEvent } from 'react';
import { TIMEPIECES } from '../data/timepieces';

interface HeroWatchStageProps {
  activeWatchId: string;
  onSelectWatch: (id: string) => void;
  onRequestAppointment: (id: string) => void;
}

const AUTO_ROTATE_MS = 6000;

export function HeroWatchStage({
  activeWatchId,
  onSelectWatch,
  onRequestAppointment,
}: HeroWatchStageProps) {
  const [isPaused, setIsPaused] = useState(false);

  const activeIndex = Math.max(
    TIMEPIECES.findIndex((piece) => piece.id === activeWatchId),
    0,
  );
  const activeWatch = TIMEPIECES[activeIndex];
  const prevWatch = TIMEPIECES[(activeIndex - 1 + TIMEPIECES.length) % TIMEPIECES.length];
  const nextWatch = TIMEPIECES[(activeIndex + 1) % TIMEPIECES.length];

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + TIMEPIECES.length) % TIMEPIECES.length;
      onSelectWatch(TIMEPIECES[normalized].id);
    },
    [onSelectWatch],
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      goToIndex(activeIndex + 1);
    }, AUTO_ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, goToIndex, isPaused]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setIsPaused(true);
      goToIndex(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setIsPaused(true);
      goToIndex(activeIndex - 1);
    }
  };

  return (
    <section
      id="inicio"
      aria-roledescription="carrusel"
      aria-label="Presentaciones Audemars Piguet 2026"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      className="bg-tapisserie-stage relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-8 text-white md:pt-24 md:pb-10"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-5 py-4 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div
          key={activeWatch.id}
          className="animate-carrusel-texto order-2 flex flex-col items-start gap-5 lg:order-1 lg:col-span-5"
        >
          <h1 className="animate-llegada font-serif text-[clamp(2.15rem,4.2vw,3.95rem)] leading-[1.02] font-normal tracking-[-0.02em] text-white">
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

        <div className="animate-llegada-esfera order-1 flex items-center justify-center lg:order-2 lg:col-span-7">
          <div className="relative flex w-full items-center justify-center">
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                goToIndex(activeIndex - 1);
              }}
              aria-label={`Ver ${prevWatch.name}`}
              className="hidden h-[28svh] shrink-0 cursor-pointer items-center justify-center opacity-20 transition-[opacity,transform] duration-300 ease-[var(--ease-horology)] hover:opacity-50 xl:flex"
            >
              <img
                src={prevWatch.image}
                alt=""
                aria-hidden="true"
                className="h-full w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.85)]"
              />
            </button>

            <div
              key={activeWatch.id}
              className="animate-carrusel-reloj relative z-10 flex items-center justify-center px-4 md:px-8"
            >
              <img
                src={activeWatch.image}
                alt={activeWatch.alt}
                className="h-[34svh] w-auto object-contain drop-shadow-[0_32px_68px_rgba(0,0,0,0.92)] sm:h-[42svh] lg:h-[58svh]"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                goToIndex(activeIndex + 1);
              }}
              aria-label={`Ver ${nextWatch.name}`}
              className="hidden h-[28svh] shrink-0 cursor-pointer items-center justify-center opacity-20 transition-[opacity,transform] duration-300 ease-[var(--ease-horology)] hover:opacity-50 xl:flex"
            >
              <img
                src={nextWatch.image}
                alt=""
                aria-hidden="true"
                className="h-full w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.85)]"
              />
            </button>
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
                onClick={() => {
                  setIsPaused(true);
                  onSelectWatch(piece.id);
                }}
                className={`border-b pb-1.5 text-left text-[0.875rem] transition-[color,border-color,opacity] duration-200 ease-[var(--ease-horology)] ${
                  isSelected
                    ? 'border-white font-medium text-white'
                    : 'border-transparent text-white/50 hover:text-white/85'
                }`}
              >
                {piece.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-4 md:justify-end">
          <span className="text-[0.875rem] text-white/60 tabular-nums">
            {activeIndex + 1} / {TIMEPIECES.length}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                goToIndex(activeIndex - 1);
              }}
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
              onClick={() => {
                setIsPaused(true);
                goToIndex(activeIndex + 1);
              }}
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
