import Link from 'next/link';
import { NavbarShell, NavLinks, ThemeToggle } from '@/components/ClientControls';
import {
  CPU_OPTIONS,
  FINISH_OPTIONS,
  GPU_OPTIONS,
  PSU_OPTIONS,
  RAM_OPTIONS,
  STORAGE_OPTIONS,
  findOption,
  formatEuro,
  type EnrichedKit,
} from '@/lib/chassisData';
import { fetchWorkshopTelemetry } from '@/lib/workshopStore';

export function Navbar() {
  return (
    <NavbarShell>
      <Link
        href="/"
        className="group order-2 flex shrink-0 items-center gap-2.5 whitespace-nowrap font-sans text-base font-bold tracking-tight text-studio-ink md:order-1 dark:text-stealth-ink"
      >
        <span
          aria-hidden="true"
          className="flex h-6 w-6 items-center justify-center rounded-[4px] border border-studio-line bg-studio-surface transition-colors duration-150 group-hover:border-signal dark:border-stealth-line dark:bg-stealth-surface dark:group-hover:border-stealth-signal"
        >
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none">
            <rect
              x="2.5"
              y="2.5"
              width="15"
              height="15"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <rect
              x="5.5"
              y="5.5"
              width="4"
              height="4"
              rx="0.75"
              className="fill-signal dark:fill-stealth-signal"
            />
            <rect
              x="11"
              y="6"
              width="3.5"
              height="8"
              rx="0.75"
              fill="currentColor"
              opacity="0.45"
            />
            <line
              x1="5.5"
              y1="13"
              x2="9.5"
              y2="13"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span>CHASSIS</span>
      </Link>

      <NavLinks />

      <div className="order-3 shrink-0">
        <ThemeToggle />
      </div>
    </NavbarShell>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-studio-line bg-studio-surface py-6 dark:border-stealth-line dark:bg-stealth-surface">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 font-mono text-xs text-studio-muted sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-stealth-muted">
        <span className="font-sans text-sm font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
          CHASSIS
        </span>
        <span>Configurador de PC a medida — M6 Next.js 16</span>
      </div>
    </footer>
  );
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

export function KitCard({ kit }: { kit: EnrichedKit }) {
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

export function ThermalBento() {
  return (
    <section
      id="ingenieria"
      className="border-t border-studio-line bg-studio-surface/60 py-14 dark:border-stealth-line dark:bg-stealth-surface/50 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-studio-ink sm:text-4xl dark:text-stealth-ink">
              Claves de montaje a medida
            </h2>
            <p className="mt-1.5 text-sm text-studio-muted dark:text-stealth-muted">
              Validación eléctrica, flujo de aire silencioso y ampliación estándar.
            </p>
          </div>
          <span className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
            ATX / AM5 / PCIe 4.0
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          <article className="animate-snap flex flex-col justify-between rounded-[2px] border border-studio-line border-t-2 border-t-cobalt bg-studio-panel p-5 dark:border-stealth-line dark:border-t-stealth-cobalt dark:bg-stealth-panel lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-cobalt dark:text-stealth-cobalt">
                  01 / VENTILACIÓN
                </span>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
                  Flujo de aire silencioso
                </h3>
              </div>
              <span className="font-mono text-3xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                24 dBA
              </span>
            </div>

            <div className="my-5 rounded-[2px] border border-studio-line bg-studio-bg p-3 dark:border-stealth-line dark:bg-stealth-bg">
              <svg
                viewBox="0 0 360 72"
                className="h-16 w-full"
                role="img"
                aria-label="Curva acústica de 24 dBA frente a torre genérica"
              >
                <line x1="0" y1="56" x2="360" y2="56" stroke="currentColor" className="text-studio-line dark:text-stealth-line" strokeWidth="1" />
                <line x1="0" y1="28" x2="360" y2="28" stroke="currentColor" className="text-studio-line dark:text-stealth-line" strokeDasharray="3 3" strokeWidth="1" />
                <path
                  d="M0 50 Q90 36 180 26 T360 12"
                  fill="none"
                  stroke="currentColor"
                  className="text-studio-muted/45 dark:text-stealth-muted/45"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 54 Q110 50 220 44 T360 35"
                  fill="none"
                  stroke="currentColor"
                  className="text-cobalt dark:text-stealth-cobalt"
                  strokeWidth="2.5"
                />
                <circle cx="360" cy="35" r="3.5" className="fill-cobalt dark:fill-stealth-cobalt" />
                <text x="6" y="22" className="font-mono text-[9px] fill-studio-muted dark:fill-stealth-muted">
                  TORRE GENÉRICA (38 dBA)
                </text>
                <text x="220" y="51" className="font-mono text-[9px] fill-cobalt dark:fill-stealth-cobalt">
                  CURVA SILENCIOSA (24 dBA)
                </text>
              </svg>
            </div>

            <p className="text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
              Entrada frontal directa con disipadores por aire calibrados para trabajar en silencio.
            </p>
          </article>

          <article className="animate-snap flex flex-col justify-between rounded-[2px] border border-studio-line border-t-2 border-t-signal bg-studio-panel p-5 dark:border-stealth-line dark:border-t-stealth-signal dark:bg-stealth-panel lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-signal dark:text-stealth-signal">
                  02 / COMPATIBILIDAD
                </span>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
                  Cálculo real de vatios
                </h3>
              </div>
              <span className="font-mono text-3xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                100 %
              </span>
            </div>

            <div className="my-5 flex items-center justify-between gap-4 rounded-[2px] border border-studio-line bg-studio-bg p-3 dark:border-stealth-line dark:bg-stealth-bg">
              <svg
                viewBox="0 0 140 72"
                className="h-16 w-32 shrink-0"
                role="img"
                aria-label="Indicador de margen de potencia en fuente"
              >
                <rect x="12" y="24" width="116" height="22" fill="none" stroke="currentColor" className="text-studio-ink dark:text-stealth-ink" strokeWidth="1.5" />
                <rect x="15" y="27" width="74" height="16" className="fill-led-ok dark:fill-led-ok-dark" />
                <line x1="106" y1="18" x2="106" y2="52" stroke="currentColor" className="text-signal dark:text-stealth-signal" strokeWidth="1.5" />
                <text x="12" y="15" className="font-mono text-[9px] fill-studio-muted dark:fill-stealth-muted">MARGEN SEGURO</text>
              </svg>
              <div className="space-y-1 font-mono text-xs tabular-nums text-studio-muted dark:text-stealth-muted">
                <div>550 W Bronze</div>
                <div>750 W Gold</div>
                <div>850 W Platinum</div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
              Aviso inmediato si CPU y gráfica superan el margen óptimo de la fuente.
            </p>
          </article>

          <article className="animate-snap flex flex-col justify-between rounded-[2px] border border-studio-line border-t-2 border-t-signal bg-studio-panel p-5 dark:border-stealth-line dark:border-t-stealth-signal dark:bg-stealth-panel lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-signal dark:text-stealth-signal">
                  03 / MANTENIMIENTO
                </span>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
                  Refrigeración por aire pura
                </h3>
              </div>
              <span className="font-mono text-3xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                0 mL
              </span>
            </div>

            <div className="my-5 rounded-[2px] border border-studio-line bg-studio-bg p-3 dark:border-stealth-line dark:bg-stealth-bg">
              <svg
                viewBox="0 0 260 68"
                className="h-16 w-full"
                role="img"
                aria-label="Diagrama de flujo horizontal de aire sin bombas líquidas"
              >
                {[18, 32, 46].map((y) => (
                  <g key={y}>
                    <line
                      x1="18"
                      y1={y}
                      x2="225"
                      y2={y}
                      stroke="currentColor"
                      className="text-signal dark:text-stealth-signal"
                      strokeWidth="1.5"
                      strokeDasharray="5 3"
                    />
                    <polyline
                      points={`218,${y - 4} 226,${y} 218,${y + 4}`}
                      fill="none"
                      stroke="currentColor"
                      className="text-signal dark:text-stealth-signal"
                      strokeWidth="1.5"
                    />
                  </g>
                ))}
                <text x="18" y="62" className="font-mono text-[9px] fill-studio-muted dark:fill-stealth-muted">
                  ADMISIÓN FRONTAL → TORRE CPU / GPU → EXTRACCIÓN TRASERA
                </text>
              </svg>
            </div>

            <p className="text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
              Sin bombas ni riesgo de fugas; filtros magnéticos frontales lavables en segundos.
            </p>
          </article>

          <article className="animate-snap flex flex-col justify-between rounded-[2px] border border-studio-line border-t-2 border-t-cobalt bg-studio-panel p-5 dark:border-stealth-line dark:border-t-stealth-cobalt dark:bg-stealth-panel lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-cobalt dark:text-stealth-cobalt">
                  04 / AMPLIACIÓN FUTURA
                </span>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
                  Piezas estándar intercambiables
                </h3>
              </div>
              <span className="font-mono text-3xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                4× DIMM
              </span>
            </div>

            <div className="my-5 rounded-[2px] border border-studio-line bg-studio-bg p-3 dark:border-stealth-line dark:bg-stealth-bg">
              <svg
                viewBox="0 0 360 68"
                className="h-16 w-full"
                role="img"
                aria-label="Ranuras disponibles para ampliar RAM, segundo SSD M.2 y GPU"
              >
                <rect x="16" y="14" width="64" height="24" fill="currentColor" className="text-studio-surface dark:text-stealth-surface" stroke="currentColor" strokeWidth="1.2" />
                <rect x="92" y="14" width="64" height="24" fill="currentColor" className="text-studio-surface dark:text-stealth-surface" stroke="currentColor" strokeWidth="1.2" />
                <rect x="168" y="14" width="84" height="24" fill="none" stroke="currentColor" className="text-cobalt dark:text-stealth-cobalt" strokeDasharray="3 3" strokeWidth="1.5" />
                <rect x="264" y="14" width="80" height="24" fill="none" stroke="currentColor" className="text-cobalt dark:text-stealth-cobalt" strokeDasharray="3 3" strokeWidth="1.5" />
                <text x="26" y="30" className="font-mono text-[9px] fill-studio-ink dark:fill-stealth-ink">CPU AM5</text>
                <text x="104" y="30" className="font-mono text-[9px] fill-studio-ink dark:fill-stealth-ink">DDR5</text>
                <text x="176" y="30" className="font-mono text-[9px] fill-cobalt dark:fill-stealth-cobalt">+ M.2 LIBRE</text>
                <text x="272" y="30" className="font-mono text-[9px] fill-cobalt dark:fill-stealth-cobalt">+ PCIe x16</text>
                <text x="16" y="56" className="font-mono text-[9px] fill-studio-muted dark:fill-stealth-muted">
                  AMPLÍA RAM, SEGUNDO SSD O GRÁFICA CUANDO LO NECESITES
                </text>
              </svg>
            </div>

            <p className="text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
              Empieza con gráficos integrados o 16 GB y amplía GPU, RAM o SSD más adelante.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export async function WorkshopTelemetry() {
  const telemetry = await fetchWorkshopTelemetry();

  return (
    <aside
      aria-label="Resumen de la comunidad"
      className="flex flex-col gap-3 rounded-[2px] border border-studio-line bg-studio-panel px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-stealth-line dark:bg-stealth-panel"
    >
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
        <span className="font-semibold text-studio-ink dark:text-stealth-ink">
          Comunidad
        </span>
        <span className="text-studio-muted dark:text-stealth-muted">
          {telemetry.summary.total} montajes, {telemetry.summary.totalVotes} votos — Media {formatEuro(telemetry.summary.avgPrice)}
        </span>
      </div>

      <Link
        href="/montajes"
        className="font-mono text-xs font-semibold text-signal hover:underline dark:text-stealth-signal"
      >
        Ver ranking completo →
      </Link>
    </aside>
  );
}
