import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DownloadQuoteButton } from '@/components/DownloadQuoteButton';
import { PcDiagramSvgCore } from '@/components/PcDiagramSvgCore';
import {
  BASE_MOTHERBOARD_PRICE,
  CPU_OPTIONS,
  FINISH_OPTIONS,
  GPU_OPTIONS,
  PREBUILT_KITS,
  PSU_OPTIONS,
  RAM_OPTIONS,
  STORAGE_OPTIONS,
  findOption,
  formatEuro,
} from '@/lib/chassisData';
import { fetchEquipoBySlug } from '@/lib/equiposService';

export async function generateStaticParams() {
  return PREBUILT_KITS.map((kit) => ({ slug: kit.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const kit = await fetchEquipoBySlug(slug);
  if (!kit) {
    return {
      title: 'Equipo no encontrado',
      description: 'La referencia solicitada no existe en el catálogo CHASSIS // 01.',
    };
  }
  return {
    title: `${kit.name} (${formatEuro(kit.metrics.totalPrice)})`,
    description: `${kit.role}. ${kit.description}`,
  };
}

export default async function EquipoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const kit = await fetchEquipoBySlug(slug);

  if (!kit) {
    notFound();
  }

  const finish = findOption(FINISH_OPTIONS, kit.config.finish);
  const cpu = findOption(CPU_OPTIONS, kit.config.cpu);
  const gpu = findOption(GPU_OPTIONS, kit.config.gpu);
  const ram = findOption(RAM_OPTIONS, kit.config.ram);
  const storage = findOption(STORAGE_OPTIONS, kit.config.storage);
  const psu = findOption(PSU_OPTIONS, kit.config.psu);

  const specRows = [
    { part: 'Placa base', model: 'B650M AM5 + ventilación base', price: BASE_MOTHERBOARD_PRICE, tdp: 40 },
    { part: 'Caja / Chasis', model: `${finish.name} (${finish.spec})`, price: finish.price, tdp: finish.tdpWatts },
    { part: 'Procesador', model: `${cpu.name} (${cpu.spec})`, price: cpu.price, tdp: cpu.tdpWatts },
    { part: 'Tarjeta gráfica', model: `${gpu.name} (${gpu.spec})`, price: gpu.price, tdp: gpu.tdpWatts },
    { part: 'Memoria RAM', model: `${ram.name} (${ram.spec})`, price: ram.price, tdp: ram.tdpWatts },
    { part: 'Almacenamiento', model: `${storage.name} (${storage.spec})`, price: storage.price, tdp: storage.tdpWatts },
    { part: 'Fuente ATX', model: `${psu.name} (${psu.spec})`, price: psu.price, tdp: psu.tdpWatts },
  ];

  return (
    <article className="space-y-8">
      <div>
        <Link
          href="/equipos"
          className="font-mono text-xs text-studio-muted transition-colors duration-150 hover:text-studio-ink dark:text-stealth-muted dark:hover:text-stealth-ink"
        >
          ← Volver al catálogo
        </Link>
      </div>

      <div className="flex flex-col gap-4 border-b border-studio-line pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-stealth-line">
        <div>
          <span className="font-mono text-xs font-semibold text-signal dark:text-stealth-signal">
            {kit.code} — ENTREGA EN {kit.deliveryHours} H
          </span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-studio-ink sm:text-4xl dark:text-stealth-ink">
            {kit.name} — {kit.role}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
            {kit.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <DownloadQuoteButton
            title={`${kit.code} (${kit.name})`}
            config={kit.config}
            filename={`CHASSIS-01-${kit.slug}.txt`}
          />
          <Link
            href={`/?kit=${kit.slug}`}
            className="rounded-[2px] bg-signal px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
          >
            Personalizar en configurador
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel lg:col-span-6">
          <div className="border-b border-studio-line px-4 py-2.5 font-mono text-xs text-studio-muted dark:border-stealth-line dark:text-stealth-muted">
            ESQUEMA DE MONTAJE // {kit.code}
          </div>
          <PcDiagramSvgCore
            config={kit.config}
            powerStatus={kit.metrics.powerStatus}
            showLabels
          />
          <div className="grid grid-cols-3 border-t border-studio-line font-mono dark:border-stealth-line">
            <div className="border-r border-studio-line p-4 dark:border-stealth-line">
              <div className="text-[11px] text-studio-muted dark:text-stealth-muted">
                PRECIO TOTAL
              </div>
              <div className="mt-1 text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                {formatEuro(kit.metrics.totalPrice)}
              </div>
            </div>
            <div className="border-r border-studio-line p-4 dark:border-stealth-line">
              <div className="text-[11px] text-studio-muted dark:text-stealth-muted">
                CONSUMO / PSU
              </div>
              <div className="mt-1 text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                {kit.metrics.totalTdp}/{kit.metrics.psuCapacity} W
              </div>
            </div>
            <div className="p-4">
              <div className="text-[11px] text-studio-muted dark:text-stealth-muted">
                ACÚSTICA
              </div>
              <div className="mt-1 text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                ~{kit.metrics.estimatedNoiseDba} dBA
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <section className="rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
              Aptitud por carga de trabajo
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {kit.metrics.focusScores.map((item, idx) => {
                const barClass =
                  idx === 0
                    ? 'bg-cobalt dark:bg-stealth-cobalt'
                    : idx === 1
                      ? 'bg-signal dark:bg-stealth-signal'
                      : idx === 2
                        ? 'bg-violet dark:bg-stealth-violet'
                        : 'bg-mint dark:bg-stealth-mint';
                return (
                  <div key={item.label}>
                    <div className="flex items-baseline justify-between gap-2 font-mono text-xs">
                      <span className="text-studio-ink dark:text-stealth-ink">
                        {item.label}
                      </span>
                      <span className="text-studio-muted dark:text-stealth-muted">
                        {item.detail}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full bg-studio-surface dark:bg-stealth-surface">
                      <div
                        className={`h-full ${barClass}`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
              Pruebas de laboratorio
            </h2>
            <dl className="mt-3 divide-y divide-studio-line font-mono text-xs dark:divide-stealth-line">
              {kit.benchmarks.map((bench) => (
                <div
                  key={bench.app}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div>
                    <dt className="font-semibold text-studio-ink dark:text-stealth-ink">
                      {bench.app}
                    </dt>
                    <dd className="text-studio-muted dark:text-stealth-muted">
                      {bench.metric}
                    </dd>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-signal dark:text-stealth-signal">
                    {bench.value}
                  </span>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
              Puntos clave de ingeniería
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-studio-muted dark:text-stealth-muted">
              {kit.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="border-l-2 border-studio-line pl-3 dark:border-stealth-line"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel">
        <div className="border-b border-studio-line px-5 py-3 dark:border-stealth-line">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
            Desglose completo de componentes
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-studio-line bg-studio-surface text-studio-muted dark:border-stealth-line dark:bg-stealth-surface dark:text-stealth-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Categoría</th>
                <th className="px-5 py-3 font-medium">Componente</th>
                <th className="px-5 py-3 text-right font-medium">TDP</th>
                <th className="px-5 py-3 text-right font-medium">Precio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-studio-line dark:divide-stealth-line">
              {specRows.map((row) => (
                <tr key={row.part}>
                  <td className="px-5 py-3 font-medium text-studio-ink dark:text-stealth-ink">
                    {row.part}
                  </td>
                  <td className="px-5 py-3 text-studio-muted dark:text-stealth-muted">
                    {row.model}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums text-studio-muted dark:text-stealth-muted">
                    {row.tdp} W
                  </td>
                  <td className="px-5 py-3 text-right font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                    {row.price === 0 ? 'Incluida' : formatEuro(row.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
