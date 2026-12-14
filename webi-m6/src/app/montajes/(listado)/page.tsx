import type { Metadata } from 'next';
import Link from 'next/link';
import { SavedBuildsControls } from '@/components/SavedBuildsControls';
import { formatEuro } from '@/lib/chassisData';
import { getWorkshopSummary, listSavedBuilds } from '@/lib/workshopStore';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Comunidad — Mejores montajes',
  description:
    'Catálogo creado por los usuarios de la web ordenado por puntuación de estrellas.',
};

export default async function MontajesListadoPage({
  searchParams,
}: {
  searchParams: Promise<{ simularError?: string }>;
}) {
  const { simularError } = await searchParams;
  if (simularError === '1') {
    throw new Error(
      'Error simulado al consultar el catálogo de la comunidad.',
    );
  }

  const builds = listSavedBuilds({ sort: 'mejores' });
  const summary = getWorkshopSummary();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-studio-ink dark:text-stealth-ink">
            Mejores montajes
          </h1>
          <p className="mt-1.5 text-sm text-studio-muted dark:text-stealth-muted">
            Vota con estrellas los mejores equipos publicados por la comunidad.
          </p>
        </div>

        <Link
          href="/montajes?simularError=1"
          className="self-start rounded-[2px] border border-studio-line px-3 py-1.5 font-mono text-xs text-studio-muted transition-colors duration-150 hover:border-red-600 hover:text-red-600 dark:border-stealth-line dark:text-stealth-muted dark:hover:border-red-400 dark:hover:text-red-400"
        >
          Probar error.tsx
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-[2px] border border-studio-line border-t-2 border-t-cobalt bg-studio-panel p-4 dark:border-stealth-line dark:border-t-stealth-cobalt dark:bg-stealth-panel">
          <div className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
            MONTAJES PUBLICADOS
          </div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
            {summary.total}
          </div>
        </div>
        <div className="rounded-[2px] border border-studio-line border-t-2 border-t-signal bg-studio-panel p-4 dark:border-stealth-line dark:border-t-stealth-signal dark:bg-stealth-panel">
          <div className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
            VOTOS TOTALES
          </div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
            {summary.totalVotes}
          </div>
        </div>
        <div className="rounded-[2px] border border-studio-line border-t-2 border-t-amber bg-studio-panel p-4 dark:border-stealth-line dark:border-t-stealth-amber dark:bg-stealth-panel">
          <div className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
            MEDIA COMUNIDAD
          </div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-amber dark:text-stealth-amber">
            {summary.avgRating > 0
              ? `${summary.avgRating.toFixed(1).replace('.', ',')} ★`
              : '—'}
          </div>
        </div>
        <div className="rounded-[2px] border border-studio-line border-t-2 border-t-mint bg-studio-panel p-4 dark:border-stealth-line dark:border-t-stealth-mint dark:bg-stealth-panel">
          <div className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
            PRESUPUESTO MEDIO
          </div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
            {formatEuro(summary.avgPrice)}
          </div>
        </div>
      </div>

      <SavedBuildsControls initialBuilds={builds} />
    </div>
  );
}
