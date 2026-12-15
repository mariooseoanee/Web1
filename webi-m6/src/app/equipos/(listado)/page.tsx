import type { Metadata } from 'next';
import { Suspense } from 'react';
import { KitCard, WorkshopTelemetry } from '@/components/ServerComponents';
import { fetchEquipos } from '@/lib/chassisData';

export const metadata: Metadata = {
  title: 'Equipos base',
  description:
    'Catálogo de ordenadores preconfigurados por perfil de uso con cálculo eléctrico y fichas técnicas individuales.',
};

export default async function EquiposListadoPage({
  searchParams,
}: {
  searchParams: Promise<{
    simularError?: string;
  }>;
}) {
  const { simularError } = await searchParams;

  const equipos = await fetchEquipos({
    simularError: simularError === '1',
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-[-0.03em] text-studio-ink dark:text-stealth-ink">
          Equipos de referencia
        </h1>
        <p className="mt-1.5 text-sm text-studio-muted dark:text-stealth-muted">
          Cuatro equipos calibrados listos para montar o adaptar.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {equipos.map((kit) => (
          <KitCard key={kit.id} kit={kit} />
        ))}
      </div>

      <Suspense
        fallback={
          <div className="h-20 animate-pulse rounded-xs border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel" />
        }
      >
        <WorkshopTelemetry />
      </Suspense>
    </div>
  );
}
