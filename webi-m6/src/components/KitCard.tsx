import Link from 'next/link';
import {
  CPU_OPTIONS,
  FINISH_OPTIONS,
  GPU_OPTIONS,
  PSU_OPTIONS,
  RAM_OPTIONS,
  STORAGE_OPTIONS,
  findOption,
  formatEuro,
} from '@/lib/chassisData';
import type { EnrichedKit } from '@/types/chassis';

interface KitCardProps {
  kit: EnrichedKit;
}

const CATEGORY_ACCENT = {
  estudio: {
    border: 'border-t-2 border-t-mint dark:border-t-stealth-mint',
    text: 'text-mint dark:text-stealth-mint',
  },
  creacion: {
    border: 'border-t-2 border-t-cobalt dark:border-t-stealth-cobalt',
    text: 'text-cobalt dark:text-stealth-cobalt',
  },
  gaming: {
    border: 'border-t-2 border-t-signal dark:border-t-stealth-signal',
    text: 'text-signal dark:text-stealth-signal',
  },
  workstation: {
    border: 'border-t-2 border-t-violet dark:border-t-stealth-violet',
    text: 'text-violet dark:text-stealth-violet',
  },
} as const;

export function KitCard({ kit }: KitCardProps) {
  const finish = findOption(FINISH_OPTIONS, kit.config.finish);
  const cpu = findOption(CPU_OPTIONS, kit.config.cpu);
  const gpu = findOption(GPU_OPTIONS, kit.config.gpu);
  const ram = findOption(RAM_OPTIONS, kit.config.ram);
  const storage = findOption(STORAGE_OPTIONS, kit.config.storage);
  const psu = findOption(PSU_OPTIONS, kit.config.psu);
  const accent = CATEGORY_ACCENT[kit.category];

  return (
    <article
      className={`flex flex-col justify-between rounded-[2px] border p-5 ${accent.border} ${
        kit.recommended
          ? 'border-signal bg-studio-panel dark:border-stealth-signal dark:bg-stealth-panel'
          : 'border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-studio-line pb-3 dark:border-stealth-line">
          <span className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
            {kit.code}
          </span>
          <span className={`font-mono text-[11px] font-semibold ${accent.text}`}>
            {kit.recommended ? 'MÁS EQUILIBRADO' : kit.category.toUpperCase()}
          </span>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-2">
          <h3 className="text-2xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
            {kit.name}
          </h3>
          <span className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-studio-ink dark:text-stealth-ink">
            {formatEuro(kit.metrics.totalPrice)}
          </span>
        </div>

        <div className="mt-1 font-mono text-xs text-signal dark:text-stealth-signal">
          {kit.role}
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
          {kit.description}
        </p>

        <dl className="mt-5 divide-y divide-studio-line border-y border-studio-line font-mono text-xs dark:divide-stealth-line dark:border-stealth-line">
          <div className="flex items-center justify-between gap-2 py-2">
            <dt className="text-studio-muted dark:text-stealth-muted">Caja</dt>
            <dd className="text-right font-medium text-studio-ink dark:text-stealth-ink">
              {finish.name}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2">
            <dt className="text-studio-muted dark:text-stealth-muted">CPU</dt>
            <dd className="text-right font-medium text-studio-ink dark:text-stealth-ink">
              {cpu.name}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2">
            <dt className="text-studio-muted dark:text-stealth-muted">Gráfica</dt>
            <dd className="text-right font-medium text-studio-ink dark:text-stealth-ink">
              {gpu.name}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2">
            <dt className="text-studio-muted dark:text-stealth-muted">RAM</dt>
            <dd className="text-right font-medium text-studio-ink dark:text-stealth-ink">
              {ram.name}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2">
            <dt className="text-studio-muted dark:text-stealth-muted">SSD</dt>
            <dd className="text-right font-medium text-studio-ink dark:text-stealth-ink">
              {storage.name}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2 tabular-nums">
            <dt className="text-studio-muted dark:text-stealth-muted">Fuente</dt>
            <dd className="font-medium text-studio-ink dark:text-stealth-ink">
              {psu.name} ({kit.metrics.totalTdp} W)
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-5">
        <Link
          href={`/equipos/${kit.slug}`}
          className={`block w-full rounded-[2px] border px-3 py-2.5 text-center font-mono text-xs font-semibold uppercase tracking-wider transition-colors duration-150 ${
            kit.recommended
              ? 'border-signal bg-signal text-white hover:bg-signal-hover dark:border-stealth-signal dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover'
              : 'border-studio-ink bg-transparent text-studio-ink hover:bg-studio-ink hover:text-studio-bg dark:border-stealth-ink dark:text-stealth-ink dark:hover:bg-stealth-ink dark:hover:text-stealth-bg'
          }`}
        >
          Ver ficha técnica
        </Link>
      </div>
    </article>
  );
}
