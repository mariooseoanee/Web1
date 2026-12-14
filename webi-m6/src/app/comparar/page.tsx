import type { Metadata } from 'next';
import Link from 'next/link';
import { PcDiagramSvgCore } from '@/components/PcDiagramSvgCore';
import {
  CPU_OPTIONS,
  FINISH_OPTIONS,
  GPU_OPTIONS,
  PREBUILT_KITS,
  PSU_OPTIONS,
  RAM_OPTIONS,
  STORAGE_OPTIONS,
  calculateMetrics,
  findOption,
  formatEuro,
} from '@/lib/chassisData';
import { listSavedBuilds } from '@/lib/workshopStore';
import type { BuildConfig, BuildMetrics } from '@/types/chassis';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Comparar equipos',
  description:
    'Comparador técnico lado a lado entre configuraciones base y montajes de la comunidad.',
};

interface ComparableEntry {
  key: string;
  label: string;
  config: BuildConfig;
  metrics: BuildMetrics;
  href: string;
}

export default async function CompararPage({
  searchParams,
}: {
  searchParams: Promise<{ a?: string; b?: string }>;
}) {
  const { a, b } = await searchParams;
  const communityBuilds = listSavedBuilds({ sort: 'mejores' });

  const entries: ComparableEntry[] = [
    ...PREBUILT_KITS.map((kit) => ({
      key: `kit:${kit.slug}`,
      label: `Base: ${kit.name}`,
      config: kit.config,
      metrics: calculateMetrics(kit.config),
      href: `/equipos/${kit.slug}`,
    })),
    ...communityBuilds.map((build) => {
      const safeAvg = Number.isFinite(build.averageRating)
        ? build.averageRating
        : 0;
      return {
        key: `build:${build.id}`,
        label: `Comunidad: ${build.name} (${safeAvg.toFixed(1).replace('.', ',')} ★)`,
        config: build.config,
        metrics: build.metrics,
        href: `/montajes/${build.id}`,
      };
    }),
  ];

  const entryA = entries.find((item) => item.key === a) ?? entries[0];
  const entryB =
    entries.find((item) => item.key === b) ?? entries[2] ?? entries[1] ?? entries[0];

  const diffPrice = entryB.metrics.totalPrice - entryA.metrics.totalPrice;
  const diffTdp = entryB.metrics.totalTdp - entryA.metrics.totalTdp;

  function describeConfig(cfg: BuildConfig) {
    return {
      finish: findOption(FINISH_OPTIONS, cfg.finish).name,
      cpu: findOption(CPU_OPTIONS, cfg.cpu).name,
      gpu: findOption(GPU_OPTIONS, cfg.gpu).name,
      ram: findOption(RAM_OPTIONS, cfg.ram).name,
      storage: findOption(STORAGE_OPTIONS, cfg.storage).name,
      psu: findOption(PSU_OPTIONS, cfg.psu).name,
    };
  }

  const descA = describeConfig(entryA.config);
  const descB = describeConfig(entryB.config);

  const comparisonRows = [
    { label: 'Caja', a: descA.finish, b: descB.finish },
    { label: 'Procesador', a: descA.cpu, b: descB.cpu },
    { label: 'Gráfica', a: descA.gpu, b: descB.gpu },
    { label: 'Memoria RAM', a: descA.ram, b: descB.ram },
    { label: 'Almacenamiento', a: descA.storage, b: descB.storage },
    { label: 'Fuente', a: descA.psu, b: descB.psu },
    {
      label: 'Precio total',
      a: formatEuro(entryA.metrics.totalPrice),
      b: formatEuro(entryB.metrics.totalPrice),
    },
    {
      label: 'Consumo / Fuente',
      a: `${entryA.metrics.totalTdp} / ${entryA.metrics.psuCapacity} W`,
      b: `${entryB.metrics.totalTdp} / ${entryB.metrics.psuCapacity} W`,
    },
    {
      label: 'Ruido estimado',
      a: `~${entryA.metrics.estimatedNoiseDba} dBA`,
      b: `~${entryB.metrics.estimatedNoiseDba} dBA`,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="border-b border-studio-line pb-5 dark:border-stealth-line">
        <h1 className="text-4xl font-bold tracking-[-0.03em] text-studio-ink dark:text-stealth-ink">
          Comparar equipos
        </h1>
        <p className="mt-1.5 text-sm text-studio-muted dark:text-stealth-muted">
          Contrasta precio, consumo, ruido y componentes entre dos configuraciones.
        </p>
      </div>

      <form
        method="GET"
        className="grid grid-cols-1 gap-4 rounded-[2px] border border-studio-line bg-studio-panel p-4 sm:grid-cols-3 sm:items-end dark:border-stealth-line dark:bg-stealth-panel"
      >
        <div>
          <label
            htmlFor="compare-a"
            className="block font-mono text-xs font-medium text-studio-ink dark:text-stealth-ink"
          >
            Equipo A
          </label>
          <select
            id="compare-a"
            name="a"
            defaultValue={entryA.key}
            className="mt-1 w-full rounded-[2px] border border-studio-line bg-studio-bg px-3 py-2 text-sm text-studio-ink focus:border-signal focus:outline-none dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:focus:border-stealth-signal"
          >
            {entries.map((item) => (
              <option key={item.key} value={item.key}>
                {item.label} — {formatEuro(item.metrics.totalPrice)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="compare-b"
            className="block font-mono text-xs font-medium text-studio-ink dark:text-stealth-ink"
          >
            Equipo B
          </label>
          <select
            id="compare-b"
            name="b"
            defaultValue={entryB.key}
            className="mt-1 w-full rounded-[2px] border border-studio-line bg-studio-bg px-3 py-2 text-sm text-studio-ink focus:border-signal focus:outline-none dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:focus:border-stealth-signal"
          >
            {entries.map((item) => (
              <option key={item.key} value={item.key}>
                {item.label} — {formatEuro(item.metrics.totalPrice)}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="cursor-pointer rounded-[2px] bg-signal px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
        >
          Comparar ahora
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {[
          {
            tag: 'EQUIPO A',
            entry: entryA,
            cardBorder: 'border-t-2 border-t-cobalt dark:border-t-stealth-cobalt',
            tagText: 'text-cobalt dark:text-stealth-cobalt',
            barBg: 'bg-cobalt dark:bg-stealth-cobalt',
          },
          {
            tag: 'EQUIPO B',
            entry: entryB,
            cardBorder: 'border-t-2 border-t-mint dark:border-t-stealth-mint',
            tagText: 'text-mint dark:text-stealth-mint',
            barBg: 'bg-mint dark:bg-stealth-mint',
          },
        ].map(({ tag, entry, cardBorder, tagText, barBg }) => (
          <section
            key={tag}
            className={`rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel ${cardBorder}`}
          >
            <div className="flex items-center justify-between border-b border-studio-line px-4 py-2.5 font-mono text-xs dark:border-stealth-line">
              <span className={`font-semibold ${tagText}`}>
                {tag}
              </span>
              <Link
                href={entry.href}
                className="font-semibold text-studio-ink hover:underline dark:text-stealth-ink"
              >
                {entry.label}
              </Link>
            </div>
            <PcDiagramSvgCore
              config={entry.config}
              powerStatus={entry.metrics.powerStatus}
              compact
            />
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-studio-line p-4 dark:border-stealth-line">
              {entry.metrics.focusScores.map((score) => (
                <div key={score.label}>
                  <div className="flex items-baseline justify-between gap-2 font-mono text-[11px]">
                    <span className="truncate text-studio-ink dark:text-stealth-ink">
                      {score.label}
                    </span>
                    <span className="shrink-0 tabular-nums text-studio-muted dark:text-stealth-muted">
                      {score.score}/100
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full bg-studio-surface dark:bg-stealth-surface">
                    <div
                      className={`h-full ${barBg}`}
                      style={{ width: `${score.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[2px] border border-studio-line bg-studio-panel p-4 font-mono text-xs dark:border-stealth-line dark:bg-stealth-panel">
          <span className="text-studio-muted dark:text-stealth-muted">
            DIFERENCIA DE PRECIO (B − A)
          </span>
          <div className="mt-1 text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
            {diffPrice > 0 ? `+${formatEuro(diffPrice)}` : formatEuro(diffPrice)}
          </div>
        </div>
        <div className="rounded-[2px] border border-studio-line bg-studio-panel p-4 font-mono text-xs dark:border-stealth-line dark:bg-stealth-panel">
          <span className="text-studio-muted dark:text-stealth-muted">
            DIFERENCIA ELÉCTRICA (B − A)
          </span>
          <div className="mt-1 text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
            {diffTdp > 0 ? `+${diffTdp} W` : `${diffTdp} W`}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel">
        <table className="w-full text-left font-mono text-xs">
          <thead className="border-b border-studio-line bg-studio-surface dark:border-stealth-line dark:bg-stealth-surface">
            <tr>
              <th className="px-5 py-3 font-medium text-studio-muted dark:text-stealth-muted">
                Parámetro
              </th>
              <th className="px-5 py-3 font-semibold text-studio-ink dark:text-stealth-ink">
                <Link href={entryA.href} className="hover:underline">
                  {entryA.label}
                </Link>
              </th>
              <th className="px-5 py-3 font-semibold text-studio-ink dark:text-stealth-ink">
                <Link href={entryB.href} className="hover:underline">
                  {entryB.label}
                </Link>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-studio-line dark:divide-stealth-line">
            {comparisonRows.map((row) => (
              <tr key={row.label}>
                <td className="px-5 py-3 text-studio-muted dark:text-stealth-muted">
                  {row.label}
                </td>
                <td className="px-5 py-3 font-medium text-studio-ink dark:text-stealth-ink">
                  {row.a}
                </td>
                <td className="px-5 py-3 font-medium text-studio-ink dark:text-stealth-ink">
                  {row.b}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
