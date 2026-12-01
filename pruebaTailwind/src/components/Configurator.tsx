import { useState } from 'react';
import {
  BASE_MOTHERBOARD_PRICE,
  CPU_OPTIONS,
  FINISH_OPTIONS,
  GPU_OPTIONS,
  PSU_OPTIONS,
  RAM_OPTIONS,
  STORAGE_OPTIONS,
  calculateMetrics,
  findOption,
  formatEuro,
} from '../data/chassisData';
import type {
  BuildConfig,
  ComponentCategory,
  ComponentOption,
} from '../types';
import { PcBuildDiagramSvg } from './PcBuildDiagramSvg';

interface ConfiguratorProps {
  config: BuildConfig;
  onChangeConfig: (next: BuildConfig) => void;
}

interface OptionGroupProps<T extends string> {
  id: string;
  category: ComponentCategory;
  stepNumber: string;
  title: string;
  subtitle: string;
  options: ComponentOption<T>[];
  selectedId: T;
  onSelect: (id: T) => void;
  onHoverCategory: (category: ComponentCategory | null) => void;
}

function OptionGroup<T extends string>({
  id,
  category,
  stepNumber,
  title,
  subtitle,
  options,
  selectedId,
  onSelect,
  onHoverCategory,
}: OptionGroupProps<T>) {
  return (
    <fieldset
      id={id}
      onMouseEnter={() => onHoverCategory(category)}
      onMouseLeave={() => onHoverCategory(null)}
      onFocus={() => onHoverCategory(category)}
      onBlur={() => onHoverCategory(null)}
      className="scroll-mt-20 rounded-[2px] border border-studio-line bg-studio-panel p-4 dark:border-stealth-line dark:bg-stealth-panel"
    >
      <legend className="sr-only">{title}</legend>
      <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-studio-line pb-2.5 dark:border-stealth-line">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-xs font-semibold text-signal dark:text-stealth-signal">
            {stepNumber}
          </span>
          <h2 className="text-base font-semibold tracking-tight text-studio-ink dark:text-stealth-ink">
            {title}
          </h2>
        </div>
        <span className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
          {subtitle}
        </span>
      </div>

      {/* 1 col en móvil (360px), 2 cols en tablet (768px) y escritorio ancho */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {options.map((option) => {
          const isSelected = option.id === selectedId;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(option.id)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[2px] border px-3.5 py-3 text-left transition-colors duration-150 ${isSelected
                  ? 'border-signal bg-signal/8 dark:border-stealth-signal dark:bg-stealth-signal/12'
                  : 'border-studio-line bg-studio-bg/60 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-bg/50 dark:hover:border-stealth-ink'
                }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                {option.swatchHex ? (
                  <span
                    className="h-5 w-5 shrink-0 rounded-[1px] border border-studio-ink/25 dark:border-stealth-ink/25"
                    style={{ backgroundColor: option.swatchHex }}
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full border ${isSelected
                        ? 'border-signal bg-signal dark:border-stealth-signal dark:bg-stealth-signal'
                        : 'border-studio-muted/50 bg-transparent dark:border-stealth-muted/50'
                      }`}
                    aria-hidden="true"
                  />
                )}
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-studio-ink dark:text-stealth-ink">
                    {option.name}
                  </div>
                  <div className="truncate font-mono text-xs text-studio-muted dark:text-stealth-muted">
                    {option.spec}
                  </div>
                </div>
              </div>

              <div className="shrink-0 text-right font-mono tabular-nums">
                <div className="text-sm font-semibold text-studio-ink dark:text-stealth-ink">
                  {option.price === 0 ? 'Incluida' : `${option.price} €`}
                </div>
                {option.tdpWatts > 0 && (
                  <div className="text-[11px] text-studio-muted dark:text-stealth-muted">
                    {option.tdpWatts} W
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Configurator({ config, onChangeConfig }: ConfiguratorProps) {
  const [reserved, setReserved] = useState(false);
  const [activeCategory, setActiveCategory] =
    useState<ComponentCategory | null>(null);

  const metrics = calculateMetrics(config);
  const selectedFinish = findOption(FINISH_OPTIONS, config.finish);
  const selectedCpu = findOption(CPU_OPTIONS, config.cpu);
  const selectedGpu = findOption(GPU_OPTIONS, config.gpu);
  const selectedRam = findOption(RAM_OPTIONS, config.ram);
  const selectedStorage = findOption(STORAGE_OPTIONS, config.storage);
  const selectedPsu = findOption(PSU_OPTIONS, config.psu);

  const ledClass =
    metrics.powerStatus === 'optimal'
      ? 'bg-led-ok dark:bg-led-ok-dark'
      : metrics.powerStatus === 'tight'
        ? 'bg-led-warn dark:bg-led-warn-dark'
        : 'bg-red-600 dark:bg-red-500';

  const powerLabel =
    metrics.powerStatus === 'optimal'
      ? 'Energía óptima'
      : metrics.powerStatus === 'tight'
        ? 'Carga alta'
        : 'Fuente insuficiente';

  function handleReserve() {
    setReserved(true);
    window.setTimeout(() => setReserved(false), 3200);
  }

  function handleJumpToCategory(category: ComponentCategory) {
    setActiveCategory(category);
    const el = document.getElementById(`grupo-${category}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  return (
    <section
      id="configurador"
      className="mx-auto max-w-7xl px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20"
    >
      {/* Cabecera / Enfoque de PC personal */}
      <div className="mb-6 border-b border-studio-line pb-6 dark:border-stealth-line lg:mb-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-studio-ink sm:text-4xl lg:text-5xl dark:text-stealth-ink">
              Monta tu ordenador pieza a pieza
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-studio-muted sm:text-base dark:text-stealth-muted">
              Elige caja, procesador, gráfica, RAM, SSD y fuente de alimentación. El precio total, los vatios necesarios y para qué uso encaja mejor se calculan al instante.
            </p>
          </div>
          <div className="flex items-center gap-4 font-mono text-xs tabular-nums text-studio-muted dark:text-stealth-muted">
            <span>PLACA B650M BASE: {formatEuro(BASE_MOTHERBOARD_PRICE)}</span>
            <span aria-hidden="true">/</span>
            <span>MONTAJE Y TEST INCLUIDOS</span>
          </div>
        </div>
      </div>

      {/* Layout Split en Desktop (Grid 12 cols) vs Sticky top en móvil */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Visor Móvil Sticky (solo < lg) */}
        <div className="sticky top-14 z-30 rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel lg:hidden">
          <PcBuildDiagramSvg
            config={config}
            powerStatus={metrics.powerStatus}
            activeCategory={activeCategory}
            onSelectCategory={handleJumpToCategory}
            compact
          />
          <div className="flex items-center justify-between gap-2 border-t border-studio-line bg-studio-surface px-3 py-2 dark:border-stealth-line dark:bg-stealth-surface">
            <div className="flex items-center gap-2.5 font-mono tabular-nums">
              <span className="text-base font-semibold text-studio-ink dark:text-stealth-ink">
                {formatEuro(metrics.totalPrice)}
              </span>
              <span className="text-xs text-studio-muted dark:text-stealth-muted">
                {metrics.totalTdp}/{metrics.psuCapacity} W
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-xs">
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full ${ledClass}`}
                aria-hidden="true"
              />
              <span className="truncate text-studio-ink dark:text-stealth-ink">
                {metrics.profileTitle.split(',')[0]}
              </span>
            </div>
          </div>
        </div>

        {/* Columna izquierda Desktop Sticky (lg+) */}
        <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-20">
          <div className="rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel">
            <PcBuildDiagramSvg
              config={config}
              powerStatus={metrics.powerStatus}
              activeCategory={activeCategory}
              onSelectCategory={handleJumpToCategory}
            />

            {/* Diagnóstico en vivo: Para qué está enfocado este ordenador */}
            <div
              key={metrics.profileTitle}
              className="animate-snap border-t border-studio-line p-4 dark:border-stealth-line"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-signal dark:text-stealth-signal">
                    ENFOQUE RECOMENDADO DE ESTE EQUIPO
                  </span>
                  <h3 className="mt-0.5 text-lg font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
                    {metrics.profileTitle}
                  </h3>
                </div>
                <span className="shrink-0 font-mono text-xs tabular-nums text-studio-muted dark:text-stealth-muted">
                  ~{metrics.estimatedNoiseDba} dBA
                </span>
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-studio-muted dark:text-stealth-muted">
                {metrics.profileSummary}
              </p>

              {/* 4 barras de aptitud por uso */}
              <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5">
                {metrics.focusScores.map((item) => (
                  <div key={item.label}>
                    <div className="flex items-baseline justify-between gap-2 font-mono text-[11px]">
                      <span className="truncate text-studio-ink dark:text-stealth-ink">
                        {item.label}
                      </span>
                      <span className="shrink-0 tabular-nums text-studio-muted dark:text-stealth-muted">
                        {item.detail}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full bg-studio-surface dark:bg-stealth-surface">
                      <div
                        className="h-full bg-signal transition-[width] duration-200 dark:bg-stealth-signal"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Aviso de compatibilidad / equilibrio */}
              {metrics.compatibilityNote && (
                <div className="mt-3.5 rounded-[2px] border border-led-warn/60 bg-led-warn/10 px-3 py-2 font-mono text-xs text-studio-ink dark:border-led-warn-dark/60 dark:bg-led-warn-dark/10 dark:text-stealth-ink">
                  {metrics.compatibilityNote}
                </div>
              )}
            </div>

            {/* Telemetría eléctrica y precio */}
            <div className="grid grid-cols-3 border-t border-studio-line dark:border-stealth-line">
              <div className="border-r border-studio-line p-3.5 dark:border-stealth-line">
                <div className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
                  PRECIO TOTAL
                </div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                  {formatEuro(metrics.totalPrice)}
                </div>
              </div>

              <div className="border-r border-studio-line p-3.5 dark:border-stealth-line">
                <div className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
                  CONSUMO / FUENTE
                </div>
                <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                  {metrics.totalTdp} / {metrics.psuCapacity} W
                </div>
              </div>

              <div className="p-3.5">
                <div className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
                  ESTADO ENERGÉTICO
                </div>
                <div className="mt-1.5 flex items-center gap-2 font-mono text-xs font-medium text-studio-ink dark:text-stealth-ink">
                  <span
                    className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${ledClass}`}
                    aria-hidden="true"
                  />
                  <span>{powerLabel}</span>
                </div>
              </div>
            </div>

            {/* Barra de resumen / reserva en Flexbox */}
            <div className="flex items-center justify-between gap-4 border-t border-studio-line bg-studio-surface px-4 py-3 dark:border-stealth-line dark:bg-stealth-surface">
              <div className="min-w-0 font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
                <span className="block truncate font-medium text-studio-ink dark:text-stealth-ink">
                  {selectedFinish.name} · {selectedCpu.name} · {selectedGpu.name}
                </span>
                <span className="block truncate">
                  {selectedRam.name} · {selectedStorage.name} · {selectedPsu.name}
                </span>
              </div>

              <button
                type="button"
                onClick={handleReserve}
                className="shrink-0 cursor-pointer rounded-[2px] bg-signal px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
              >
                {reserved ? 'Montaje guardado ✓' : 'Guardar montaje'}
              </button>
            </div>
          </div>
        </div>

        {/* Columna derecha: 6 bloques de componentes */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          <OptionGroup
            id="grupo-finish"
            category="finish"
            stepNumber="01"
            title="Caja / Chasis"
            subtitle="Aluminio y acero · Lateral abierto"
            options={FINISH_OPTIONS}
            selectedId={config.finish}
            onSelect={(finish) => onChangeConfig({ ...config, finish })}
            onHoverCategory={setActiveCategory}
          />

          <OptionGroup
            id="grupo-cpu"
            category="cpu"
            stepNumber="02"
            title="Procesador (CPU)"
            subtitle="Socket AM5 + Disipación"
            options={CPU_OPTIONS}
            selectedId={config.cpu}
            onSelect={(cpu) => onChangeConfig({ ...config, cpu })}
            onHoverCategory={setActiveCategory}
          />

          <OptionGroup
            id="grupo-gpu"
            category="gpu"
            stepNumber="03"
            title="Tarjeta Gráfica (GPU)"
            subtitle="Integrada o dedicada PCIe"
            options={GPU_OPTIONS}
            selectedId={config.gpu}
            onSelect={(gpu) => onChangeConfig({ ...config, gpu })}
            onHoverCategory={setActiveCategory}
          />

          <OptionGroup
            id="grupo-ram"
            category="ram"
            stepNumber="04"
            title="Memoria RAM"
            subtitle="4 ranuras DIMM DDR5"
            options={RAM_OPTIONS}
            selectedId={config.ram}
            onSelect={(ram) => onChangeConfig({ ...config, ram })}
            onHoverCategory={setActiveCategory}
          />

          <OptionGroup
            id="grupo-storage"
            category="storage"
            stepNumber="05"
            title="Almacenamiento SSD"
            subtitle="Ranuras M.2 NVMe"
            options={STORAGE_OPTIONS}
            selectedId={config.storage}
            onSelect={(storage) => onChangeConfig({ ...config, storage })}
            onHoverCategory={setActiveCategory}
          />

          <OptionGroup
            id="grupo-psu"
            category="psu"
            stepNumber="06"
            title="Fuente de Alimentación"
            subtitle="Certificación 80+"
            options={PSU_OPTIONS}
            selectedId={config.psu}
            onSelect={(psu) => onChangeConfig({ ...config, psu })}
            onHoverCategory={setActiveCategory}
          />

          {/* Panel móvil/tablet de "Para qué está enfocado" + Resumen y CTA (< lg) */}
          <div className="rounded-[2px] border border-studio-line bg-studio-panel p-4 dark:border-stealth-line dark:bg-stealth-panel lg:hidden">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-signal dark:text-stealth-signal">
              ENFOQUE DE ESTE EQUIPO
            </span>
            <h3 className="mt-1 text-lg font-bold text-studio-ink dark:text-stealth-ink">
              {metrics.profileTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-studio-muted dark:text-stealth-muted">
              {metrics.profileSummary}
            </p>

            <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {metrics.focusScores.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-studio-ink dark:text-stealth-ink">
                      {item.label}
                    </span>
                    <span className="text-studio-muted dark:text-stealth-muted">
                      {item.detail}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full bg-studio-surface dark:bg-stealth-surface">
                    <div
                      className="h-full bg-signal dark:bg-stealth-signal"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {metrics.compatibilityNote && (
              <div className="mt-3 rounded-[2px] border border-led-warn/60 bg-led-warn/10 px-3 py-2 font-mono text-xs text-studio-ink dark:border-led-warn-dark/60 dark:bg-led-warn-dark/10 dark:text-stealth-ink">
                {metrics.compatibilityNote}
              </div>
            )}

            <div className="mt-4 flex items-baseline justify-between border-t border-studio-line pt-3 dark:border-stealth-line">
              <div>
                <div className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
                  Total ({metrics.totalTdp}/{metrics.psuCapacity} W)
                </div>
                <div className="font-mono text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                  {formatEuro(metrics.totalPrice)}
                </div>
              </div>
              <span className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
                {powerLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={handleReserve}
              className="mt-3 w-full cursor-pointer rounded-[2px] bg-signal px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
            >
              {reserved ? 'Montaje guardado ✓' : 'Guardar montaje'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
