import Link from 'next/link';

export default function RootNotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[2px] border border-studio-line bg-studio-panel p-8 dark:border-stealth-line dark:bg-stealth-panel">
        <span className="font-mono text-xs font-semibold text-signal dark:text-stealth-signal">
          HTTP 404 // RUTA NO ENCONTRADA
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
          Esta dirección no existe en el taller
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
          Comprueba la URL o vuelve al configurador principal para montar un equipo a medida o explorar el catálogo de equipos base.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-[2px] bg-signal px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
          >
            Ir al configurador
          </Link>
          <Link
            href="/equipos"
            className="rounded-[2px] border border-studio-line bg-studio-bg px-4 py-2.5 font-mono text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:hover:border-stealth-ink"
          >
            Ver equipos base
          </Link>
        </div>
      </div>
    </section>
  );
}
