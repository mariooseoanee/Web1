import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { KitCard } from '@/components/KitCard';
import { WorkshopTelemetry } from '@/components/WorkshopTelemetry';
import { fetchEquipos } from '@/lib/equiposService';

export const metadata: Metadata = {
  title: 'Equipos base',
  description:
    'Catálogo de ordenadores preconfigurados por perfil de uso con cálculo eléctrico y fichas técnicas individuales.',
};

const CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'estudio', label: 'Estudio' },
  { id: 'creacion', label: 'Creación' },
  { id: 'gaming', label: 'Gaming 1440p' },
  { id: 'workstation', label: 'Workstation' },
] as const;

export default async function EquiposListadoPage({
  searchParams,
}: {
  searchParams: Promise<{
    categoria?: string;
    simularError?: string;
  }>;
}) {
  const { categoria = 'todos', simularError } = await searchParams;

  const equipos = await fetchEquipos({
    categoria: categoria === 'todos' ? undefined : categoria,
    simularError: simularError === '1',
  });

  function buildHref(nextCat: string) {
    return nextCat === 'todos' ? '/equipos' : `/equipos?categoria=${nextCat}`;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-studio-ink dark:text-stealth-ink">
            Equipos de referencia
          </h1>
          <p className="mt-1.5 text-sm text-studio-muted dark:text-stealth-muted">
            Cuatro equipos calibrados listos para montar o adaptar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <Link
            href="/equipos?simularError=1"
            className="rounded-[2px] border border-studio-line px-3 py-1.5 text-studio-muted transition-colors duration-150 hover:border-red-600 hover:text-red-600 dark:border-stealth-line dark:text-stealth-muted dark:hover:border-red-400 dark:hover:text-red-400"
          >
            Probar error.tsx
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 rounded-[2px] border border-studio-line bg-studio-panel p-4 font-mono text-xs dark:border-stealth-line dark:bg-stealth-panel">
        {CATEGORIES.map((cat) => {
          const active = categoria === cat.id;
          return (
            <Link
              key={cat.id}
              href={buildHref(cat.id)}
              className={`rounded-[2px] border px-3 py-1.5 transition-colors duration-150 ${
                active
                  ? 'border-signal bg-signal text-white dark:border-stealth-signal dark:bg-stealth-signal'
                  : 'border-studio-line bg-studio-bg text-studio-ink hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:hover:border-stealth-ink'
              }`}
            >
              {cat.label}
            </Link>
          );
        })}
      </div>

      {equipos.length === 0 ? (
        <div className="rounded-[2px] border border-studio-line bg-studio-panel p-8 text-center dark:border-stealth-line dark:bg-stealth-panel">
          <p className="text-sm text-studio-muted dark:text-stealth-muted">
            No hay equipos en esta categoría.
          </p>
          <Link
            href="/equipos"
            className="mt-3 inline-block font-mono text-xs text-signal underline dark:text-stealth-signal"
          >
            Restablecer filtros
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {equipos.map((kit) => (
            <KitCard key={kit.id} kit={kit} />
          ))}
        </div>
      )}

      <Suspense
        fallback={
          <div className="h-20 animate-pulse rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel" />
        }
      >
        <WorkshopTelemetry />
      </Suspense>
    </div>
  );
}
