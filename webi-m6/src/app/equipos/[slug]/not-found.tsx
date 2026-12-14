import Link from 'next/link';

export default function EquipoNotFound() {
  return (
    <div className="rounded-[2px] border border-studio-line bg-studio-panel p-8 dark:border-stealth-line dark:bg-stealth-panel">
      <span className="font-mono text-xs font-semibold text-signal dark:text-stealth-signal">
        HTTP 404 // EQUIPO NO ENCONTRADO
      </span>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
        No existe ninguna configuración base con ese identificador
      </h1>
      <p className="mt-2 text-sm text-studio-muted dark:text-stealth-muted">
        Prueba con uno de los equipos disponibles en el catálogo (core, creator-mini, studio o workstation) o monta tu propio ordenador desde cero.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/equipos"
          className="rounded-[2px] bg-signal px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
        >
          Volver al catálogo
        </Link>
        <Link
          href="/"
          className="rounded-[2px] border border-studio-line bg-studio-bg px-4 py-2 font-mono text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:hover:border-stealth-ink"
        >
          Ir al configurador
        </Link>
      </div>
    </div>
  );
}
