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
} from '../data/chassisData';
import type { BuildConfig } from '../types';

interface PrebuiltKitsProps {
  onSelectKit: (config: BuildConfig) => void;
}

export function PrebuiltKits({ onSelectKit }: PrebuiltKitsProps) {
  function handleApply(config: BuildConfig) {
    onSelectKit(config);
    const target = document.getElementById('configurador');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section
      id="kits"
      className="border-t border-studio-line py-14 dark:border-stealth-line lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-studio-ink sm:text-3xl dark:text-stealth-ink">
              Ordenadores preconfigurados recomendados
            </h2>
            <p className="mt-1 text-sm text-studio-muted dark:text-stealth-muted">
              Si prefieres partir de una base equilibrada, elige uno de estos tres equipos listos o cárgalo en el configurador para ajustarlo.
            </p>
          </div>
          <span className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
            3 PERFILES DE USO PERSONAL
          </span>
        </div>

        {/* CSS Grid: 1 col móvil (360px), 2 cols tablet (768px), 3 cols paralelas desktop (1280px) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PREBUILT_KITS.map((kit) => {
            const metrics = calculateMetrics(kit.config);
            const finish = findOption(FINISH_OPTIONS, kit.config.finish);
            const cpu = findOption(CPU_OPTIONS, kit.config.cpu);
            const gpu = findOption(GPU_OPTIONS, kit.config.gpu);
            const ram = findOption(RAM_OPTIONS, kit.config.ram);
            const storage = findOption(STORAGE_OPTIONS, kit.config.storage);
            const psu = findOption(PSU_OPTIONS, kit.config.psu);

            return (
              <article
                key={kit.id}
                className={`flex flex-col justify-between rounded-[2px] border p-5 ${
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
                    {kit.recommended ? (
                      <span className="font-mono text-[11px] font-semibold text-signal dark:text-stealth-signal">
                        MÁS EQUILIBRADO
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
                        RECOMENDADO
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="text-xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
                      {kit.name}
                    </h3>
                    <span className="font-mono text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                      {formatEuro(metrics.totalPrice)}
                    </span>
                  </div>

                  <div className="mt-1 font-mono text-xs text-signal dark:text-stealth-signal">
                    {kit.role}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
                    {kit.description}
                  </p>

                  {/* Desglose completo de las 6 piezas */}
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
                      <dd className="flex items-center gap-1.5 font-medium text-studio-ink dark:text-stealth-ink">
                        <span
                          className="inline-block h-2 w-2 rounded-full bg-led-ok dark:bg-led-ok-dark"
                          aria-hidden="true"
                        />
                        <span>
                          {psu.name} ({metrics.totalTdp} W)
                        </span>
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => handleApply(kit.config)}
                  className={`mt-5 w-full cursor-pointer rounded-[2px] border px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors duration-150 ${
                    kit.recommended
                      ? 'border-signal bg-signal text-white hover:bg-signal-hover dark:border-stealth-signal dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover'
                      : 'border-studio-ink bg-transparent text-studio-ink hover:bg-studio-ink hover:text-studio-bg dark:border-stealth-ink dark:text-stealth-ink dark:hover:bg-stealth-ink dark:hover:text-stealth-bg'
                  }`}
                >
                  Cargar en configurador
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
