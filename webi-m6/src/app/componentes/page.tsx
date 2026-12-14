import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BASE_MOTHERBOARD_PRICE,
  BASE_SYSTEM_TDP,
  formatEuro,
  getComponentCatalog,
} from '@/lib/chassisData';

export const metadata: Metadata = {
  title: 'Catálogo de componentes',
  description:
    'Especificaciones eléctricas, códigos internos y precios de las seis familias de componentes compatibles con CHASSIS // 01.',
};

export default async function ComponentesPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria = 'todas' } = await searchParams;
  const catalog = getComponentCatalog();
  const visibleGroups =
    categoria === 'todas'
      ? catalog
      : catalog.filter((group) => group.category === categoria);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="mb-6 border-b border-studio-line pb-6 dark:border-stealth-line">
        <div>
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-studio-ink dark:text-stealth-ink">
            Piezas verificadas
          </h1>
          <p className="mt-1.5 text-sm text-studio-muted dark:text-stealth-muted">
            Base B650M ({formatEuro(BASE_MOTHERBOARD_PRICE)}, {BASE_SYSTEM_TDP} W). Filtra por familia o prueba cualquier pieza.
          </p>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-1.5 font-mono text-xs">
        <Link
          href="/componentes"
          className={`rounded-[2px] border px-3 py-1.5 transition-colors duration-150 ${
            categoria === 'todas'
              ? 'border-signal bg-signal text-white dark:border-stealth-signal dark:bg-stealth-signal'
              : 'border-studio-line bg-studio-panel text-studio-ink hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-panel dark:text-stealth-ink dark:hover:border-stealth-ink'
          }`}
        >
          Todas las familias
        </Link>
        {catalog.map((group) => {
          const active = categoria === group.category;
          return (
            <Link
              key={group.category}
              href={`/componentes?categoria=${group.category}`}
              className={`rounded-[2px] border px-3 py-1.5 transition-colors duration-150 ${
                active
                  ? 'border-signal bg-signal text-white dark:border-stealth-signal dark:bg-stealth-signal'
                  : 'border-studio-line bg-studio-panel text-studio-ink hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-panel dark:text-stealth-ink dark:hover:border-stealth-ink'
              }`}
            >
              {group.stepNumber} {group.title}
            </Link>
          );
        })}
      </div>

      <div className="space-y-6">
        {(visibleGroups.length > 0 ? visibleGroups : catalog).map((group) => (
          <section
            key={group.category}
            className="rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-studio-line px-5 py-3.5 dark:border-stealth-line">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-signal dark:text-stealth-signal">
                  {group.stepNumber}
                </span>
                <h2 className="text-lg font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
                  {group.title}
                </h2>
              </div>
              <span className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
                {group.subtitle}
              </span>
            </div>

            <div className="divide-y divide-studio-line dark:divide-stealth-line">
              {group.options.map((option) => (
                <div
                  key={option.id}
                  className="flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      {option.swatchHex && (
                        <span
                          className="h-4 w-4 shrink-0 rounded-[1px] border border-studio-ink/25 dark:border-stealth-ink/25"
                          style={{ backgroundColor: option.swatchHex }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="font-mono text-xs text-signal dark:text-stealth-signal">
                        {option.code}
                      </span>
                      <span className="text-sm font-semibold text-studio-ink dark:text-stealth-ink">
                        {option.name}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-studio-muted dark:text-stealth-muted">
                      {option.spec}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 font-mono text-xs tabular-nums">
                    <span className="text-studio-muted dark:text-stealth-muted">
                      {option.wattageCapacity
                        ? `${option.wattageCapacity} W`
                        : `${option.tdpWatts} W TDP`}
                    </span>
                    <span className="text-sm font-semibold text-studio-ink dark:text-stealth-ink">
                      {option.price === 0 ? 'Incluida' : formatEuro(option.price)}
                    </span>
                    <Link
                      href={`/?${group.category}=${option.id}`}
                      className="rounded-[2px] border border-studio-line bg-studio-bg px-3 py-1.5 text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:hover:border-stealth-ink"
                    >
                      Probar
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
