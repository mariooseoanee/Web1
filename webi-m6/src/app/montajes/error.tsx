'use client';

import Link from 'next/link';

export default function MontajesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-[2px] border border-red-600/50 bg-studio-panel p-8 dark:border-red-500/50 dark:bg-stealth-panel"
    >
      <span className="font-mono text-xs font-semibold text-red-600 dark:text-red-400">
        ERROR EN CATÁLOGO DE COMUNIDAD
      </span>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
        No se pudo consultar el ranking de montajes
      </h1>
      <p className="mt-2 font-mono text-xs text-studio-muted dark:text-stealth-muted">
        {error.message}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-[2px] bg-signal px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
        >
          Reintentar
        </button>
        <Link
          href="/montajes"
          className="rounded-[2px] border border-studio-line bg-studio-bg px-4 py-2 font-mono text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:hover:border-stealth-ink"
        >
          Volver a la comunidad
        </Link>
      </div>
    </div>
  );
}
