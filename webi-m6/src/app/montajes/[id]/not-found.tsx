import Link from 'next/link';

export default function MontajeNotFound() {
  return (
    <div className="rounded-[2px] border border-studio-line bg-studio-panel p-8 dark:border-stealth-line dark:bg-stealth-panel">
      <span className="font-mono text-xs font-semibold text-signal dark:text-stealth-signal">
        HTTP 404 // MONTAJE NO ENCONTRADO
      </span>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
        No existe ningún montaje con ese identificador en la comunidad
      </h1>
      <p className="mt-2 text-sm text-studio-muted dark:text-stealth-muted">
        Puede que el montaje haya sido eliminado o que la instancia serverless haya reiniciado la memoria temporal.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/montajes"
          className="rounded-[2px] bg-signal px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
        >
          Volver a la comunidad
        </Link>
        <Link
          href="/"
          className="rounded-[2px] border border-studio-line bg-studio-bg px-4 py-2 font-mono text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:hover:border-stealth-ink"
        >
          Publicar montaje
        </Link>
      </div>
    </div>
  );
}
