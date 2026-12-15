import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  DownloadQuoteButton,
  StarRatingVoter,
  WorkshopNoteForm,
} from '@/components/ClientControls';
import { PcDiagramSvgCore } from '@/components/PcDiagramSvgCore';
import {
  BASE_MOTHERBOARD_PRICE,
  CPU_OPTIONS,
  FINISH_OPTIONS,
  GPU_OPTIONS,
  PSU_OPTIONS,
  RAM_OPTIONS,
  STORAGE_OPTIONS,
  findOption,
  formatEuro,
} from '@/lib/chassisData';
import { getSavedBuildById } from '@/lib/workshopStore';

export const dynamic = 'force-dynamic';

const FOCUS_BAR_ACCENTS = [
  'bg-cobalt dark:bg-stealth-cobalt',
  'bg-signal dark:bg-stealth-signal',
  'bg-violet dark:bg-stealth-violet',
  'bg-mint dark:bg-stealth-mint',
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const build = getSavedBuildById(id);
  if (!build) {
    return {
      title: 'Montaje no encontrado',
      description: 'El montaje solicitado no existe en la comunidad CHASSIS // 01.',
    };
  }
  return {
    title: `${build.name} (${build.id})`,
    description: `Montaje de ${build.author}: ${build.metrics.profileTitle} (${formatEuro(build.metrics.totalPrice)}).`,
  };
}

export default async function MontajeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const build = getSavedBuildById(id);

  if (!build) {
    notFound();
  }

  const finish = findOption(FINISH_OPTIONS, build.config.finish);
  const cpu = findOption(CPU_OPTIONS, build.config.cpu);
  const gpu = findOption(GPU_OPTIONS, build.config.gpu);
  const ram = findOption(RAM_OPTIONS, build.config.ram);
  const storage = findOption(STORAGE_OPTIONS, build.config.storage);
  const psu = findOption(PSU_OPTIONS, build.config.psu);

  const specRows = [
    { part: 'Placa base', model: 'B650M AM5 + ventilación base', price: BASE_MOTHERBOARD_PRICE, tdp: 40 },
    { part: 'Caja / Chasis', model: finish.name, price: finish.price, tdp: finish.tdpWatts },
    { part: 'Procesador', model: cpu.name, price: cpu.price, tdp: cpu.tdpWatts },
    { part: 'Tarjeta gráfica', model: gpu.name, price: gpu.price, tdp: gpu.tdpWatts },
    { part: 'Memoria RAM', model: ram.name, price: ram.price, tdp: ram.tdpWatts },
    { part: 'Almacenamiento', model: storage.name, price: storage.price, tdp: storage.tdpWatts },
    { part: 'Fuente ATX', model: psu.name, price: psu.price, tdp: psu.tdpWatts },
  ];

  return (
    <article className="space-y-8">
      <div>
        <Link
          href="/montajes"
          className="font-mono text-xs text-studio-muted transition-colors duration-150 hover:text-studio-ink dark:text-stealth-muted dark:hover:text-stealth-ink"
        >
          ← Volver a la comunidad
        </Link>
      </div>

      <div className="flex flex-col gap-4 border-b border-studio-line pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-stealth-line">
        <div>
          <span className="font-mono text-xs font-semibold text-signal dark:text-stealth-signal">
            {build.id.toUpperCase()} — POR {build.author.toUpperCase()}
          </span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
            {build.name}
          </h1>
          <p className="mt-1.5 font-mono text-xs text-studio-muted dark:text-stealth-muted">
            Enfoque: {build.metrics.profileTitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <DownloadQuoteButton
            title={build.name}
            config={build.config}
            author={build.author}
            filename={`CHASSIS-01-${build.id}.txt`}
          />
          <Link
            href={`/?montaje=${build.id}`}
            className="rounded-[2px] bg-signal px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
          >
            Editar componentes en configurador
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel lg:col-span-6">
          <div className="border-b border-studio-line px-4 py-2.5 font-mono text-xs text-studio-muted dark:border-stealth-line dark:text-stealth-muted">
            ESQUEMA DEL MONTAJE // {build.id.toUpperCase()}
          </div>
          <PcDiagramSvgCore
            config={build.config}
            powerStatus={build.metrics.powerStatus}
            showLabels
          />
          <div className="grid grid-cols-3 border-t border-studio-line font-mono dark:border-stealth-line">
            <div className="border-r border-studio-line p-4 dark:border-stealth-line">
              <div className="text-[11px] text-studio-muted dark:text-stealth-muted">
                TOTAL
              </div>
              <div className="mt-1 text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                {formatEuro(build.metrics.totalPrice)}
              </div>
            </div>
            <div className="border-r border-studio-line p-4 dark:border-stealth-line">
              <div className="text-[11px] text-studio-muted dark:text-stealth-muted">
                CONSUMO / PSU
              </div>
              <div className="mt-1 text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                {build.metrics.totalTdp}/{build.metrics.psuCapacity} W
              </div>
            </div>
            <div className="p-4">
              <div className="text-[11px] text-studio-muted dark:text-stealth-muted">
                RUIDO EST.
              </div>
              <div className="mt-1 text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                ~{build.metrics.estimatedNoiseDba} dBA
              </div>
            </div>
          </div>

          <section className="border-t border-studio-line p-5 dark:border-stealth-line">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
              Aptitud por carga de trabajo
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-studio-muted dark:text-stealth-muted">
              {build.metrics.profileSummary}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {build.metrics.focusScores.map((item, idx) => (
                <div key={item.label}>
                  <div className="flex items-baseline justify-between gap-2 font-mono text-xs">
                    <span className="truncate text-studio-ink dark:text-stealth-ink">
                      {item.label}
                    </span>
                    <span className="shrink-0 tabular-nums text-studio-muted dark:text-stealth-muted">
                      {item.detail}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-studio-surface dark:bg-stealth-surface">
                    <div
                      className={`h-full ${FOCUS_BAR_ACCENTS[idx % FOCUS_BAR_ACCENTS.length]}`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <section className="rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel">
            <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
              Valoración de la comunidad
            </h2>
            <StarRatingVoter
              buildId={build.id}
              averageRating={build.averageRating}
              ratingCount={build.ratingCount}
            />
          </section>

          <section className="rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel">
            <div className="border-b border-studio-line px-5 py-3 dark:border-stealth-line">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
                Componentes seleccionados
              </h2>
            </div>
            <dl className="divide-y divide-studio-line font-mono text-xs dark:divide-stealth-line">
              {specRows.map((row) => (
                <div
                  key={row.part}
                  className="flex items-center justify-between gap-3 px-5 py-2.5"
                >
                  <dt className="text-studio-muted dark:text-stealth-muted">
                    {row.part}
                  </dt>
                  <dd className="text-right font-medium text-studio-ink dark:text-stealth-ink">
                    {row.model} ({row.price === 0 ? 'Incluida' : formatEuro(row.price)})
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {build.metrics.compatibilityNote && (
            <div className="rounded-[2px] border border-led-warn/60 bg-led-warn/10 px-4 py-3 font-mono text-xs text-studio-ink dark:border-led-warn-dark/60 dark:bg-led-warn-dark/10 dark:text-stealth-ink">
              {build.metrics.compatibilityNote}
            </div>
          )}

          <WorkshopNoteForm buildId={build.id} />
        </div>
      </div>

      <section className="rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
          Comentarios de la comunidad ({build.notes.length})
        </h2>

        {build.notes.length === 0 ? (
          <p className="mt-3 text-sm text-studio-muted dark:text-stealth-muted">
            Todavía no hay comentarios publicados para este montaje.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-studio-line dark:divide-stealth-line">
            {build.notes.map((note) => (
              <li key={note.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-semibold text-studio-ink dark:text-stealth-ink">
                    {note.author}
                  </span>
                  <span className="text-studio-muted dark:text-stealth-muted">
                    {new Date(note.createdAt).toLocaleString('es-ES')}
                  </span>
                </div>
                <p className="mt-1 text-sm text-studio-muted dark:text-stealth-muted">
                  {note.text}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}
