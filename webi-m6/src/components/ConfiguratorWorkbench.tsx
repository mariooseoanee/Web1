'use client';

import Link from 'next/link';
import { useState, type FormEvent, type MouseEvent } from 'react';
import { DownloadQuoteButton } from '@/components/ClientControls';
import { PcDiagramSvgCore } from '@/components/PcDiagramSvgCore';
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
  type BuildConfig,
  type ComponentCategory,
  type ComponentOption,
  type PowerStatus,
  type SavedBuild,
} from '@/lib/chassisData';
import { createBuildSchema, patchBuildSchema } from '@/lib/workshopStore';

interface InteractivePcDiagramProps {
  config: BuildConfig;
  powerStatus: PowerStatus;
  activeCategory: ComponentCategory | null;
  onSelectCategory?: (category: ComponentCategory) => void;
  compact?: boolean;
}

function InteractivePcDiagram({
  config,
  powerStatus,
  activeCategory,
  onSelectCategory,
  compact = false,
}: InteractivePcDiagramProps) {
  const [showLabels, setShowLabels] = useState(true);

  function handleCanvasClick(event: MouseEvent<HTMLDivElement>) {
    if (!onSelectCategory) return;
    const element = (event.target as Element | null)?.closest('[data-category]');
    const category = element?.getAttribute('data-category') as ComponentCategory | null;
    if (category) {
      onSelectCategory(category);
    }
  }

  return (
    <div className="relative w-full">
      <div className="flex items-center justify-between border-b border-studio-line px-3 py-2 dark:border-stealth-line">
        <span className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
          VISTA DEL PC
        </span>
        {!compact && (
          <div
            role="group"
            aria-label="Mostrar u ocultar etiquetas técnicas"
            className="inline-flex rounded-[2px] border border-studio-line bg-studio-surface p-0.5 dark:border-stealth-line dark:bg-stealth-surface"
          >
            <button
              type="button"
              onClick={() => setShowLabels(true)}
              aria-pressed={showLabels}
              className={`cursor-pointer px-2 py-0.5 font-mono text-[11px] transition-colors duration-150 ${
                showLabels
                  ? 'bg-studio-panel font-medium text-studio-ink dark:bg-stealth-panel dark:text-stealth-ink'
                  : 'text-studio-muted hover:text-studio-ink dark:text-stealth-muted dark:hover:text-stealth-ink'
              }`}
            >
              Etiquetas
            </button>
            <button
              type="button"
              onClick={() => setShowLabels(false)}
              aria-pressed={!showLabels}
              className={`cursor-pointer px-2 py-0.5 font-mono text-[11px] transition-colors duration-150 ${
                !showLabels
                  ? 'bg-studio-panel font-medium text-studio-ink dark:bg-stealth-panel dark:text-stealth-ink'
                  : 'text-studio-muted hover:text-studio-ink dark:text-stealth-muted dark:hover:text-stealth-ink'
              }`}
            >
              Limpia
            </button>
          </div>
        )}
      </div>

      <div onClick={handleCanvasClick}>
        <PcDiagramSvgCore
          config={config}
          powerStatus={powerStatus}
          activeCategory={activeCategory}
          showLabels={showLabels}
          compact={compact}
          interactive
        />
      </div>
    </div>
  );
}

interface ConfiguratorWorkbenchProps {
  initialConfig: BuildConfig;
  initialSourceLabel?: string | null;
  editingBuild?: {
    id: string;
    name: string;
    author: string;
  } | null;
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

const FOCUS_BAR_ACCENTS = [
  'bg-cobalt dark:bg-stealth-cobalt',
  'bg-signal dark:bg-stealth-signal',
  'bg-violet dark:bg-stealth-violet',
  'bg-mint dark:bg-stealth-mint',
] as const;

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
          <h2 className="text-base font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
            {title}
          </h2>
        </div>
        <span className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
          {subtitle}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {options.map((option) => {
          const isSelected = option.id === selectedId;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(option.id)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[2px] border px-3.5 py-3 text-left transition-colors duration-150 ${
                isSelected
                  ? 'border-signal bg-signal/8 dark:border-stealth-signal dark:bg-stealth-signal/12'
                  : 'border-studio-line bg-studio-bg/60 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-bg/50 dark:hover:border-stealth-ink'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                {option.swatchHex && (
                  <span
                    className="h-5 w-5 shrink-0 rounded-[1px] border border-studio-ink/25 dark:border-stealth-ink/25"
                    style={{ backgroundColor: option.swatchHex }}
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

export function ConfiguratorWorkbench({
  initialConfig,
  initialSourceLabel = null,
  editingBuild = null,
}: ConfiguratorWorkbenchProps) {
  const [config, setConfig] = useState<BuildConfig>(initialConfig);
  const [activeCategory, setActiveCategory] =
    useState<ComponentCategory | null>(null);

  // Estado del formulario para guardar/actualizar el montaje vía Route Handler /api/montajes
  const [buildName, setBuildName] = useState(editingBuild?.name ?? '');
  const [authorName, setAuthorName] = useState(editingBuild?.author ?? '');
  const [initialNote, setInitialNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedBuild, setSavedBuild] = useState<SavedBuild | null>(null);
  const [statusVerb, setStatusVerb] = useState<'registrado' | 'actualizado'>(
    'registrado',
  );

  const metrics = calculateMetrics(config);
  const selectedFinish = findOption(FINISH_OPTIONS, config.finish);
  const selectedCpu = findOption(CPU_OPTIONS, config.cpu);
  const selectedGpu = findOption(GPU_OPTIONS, config.gpu);
  const selectedRam = findOption(RAM_OPTIONS, config.ram);
  const selectedStorage = findOption(STORAGE_OPTIONS, config.storage);
  const selectedPsu = findOption(PSU_OPTIONS, config.psu);

  const powerTextClass =
    metrics.powerStatus === 'optimal'
      ? 'text-led-ok dark:text-led-ok-dark'
      : metrics.powerStatus === 'tight'
        ? 'text-led-warn dark:text-led-warn-dark'
        : 'text-red-600 dark:text-red-400';

  const powerLabel =
    metrics.powerStatus === 'optimal'
      ? 'Energía óptima'
      : metrics.powerStatus === 'tight'
        ? 'Carga alta'
        : 'Fuente insuficiente';

  function handleJumpToCategory(category: ComponentCategory) {
    setActiveCategory(category);
    const el = document.getElementById(`grupo-${category}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function handleUpdateConfig(next: BuildConfig) {
    setConfig(next);
    setSavedBuild(null);
  }

  async function handleSaveBuild(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveError(null);
    setSavedBuild(null);

    const parsed = createBuildSchema.safeParse({
      name: buildName,
      author: authorName,
      initialNote: initialNote.trim() ? initialNote : undefined,
      config,
    });

    if (!parsed.success) {
      setSaveError(
        parsed.error.issues[0]?.message ??
          'Revisa los datos del montaje antes de guardarlo.',
      );
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch('/api/montajes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as SavedBuild & { error?: string };
      if (!response.ok) {
        setSaveError(
          payload.error ??
            `No se pudo guardar el montaje (HTTP ${response.status}).`,
        );
        return;
      }

      setSavedBuild(payload);
      setStatusVerb('registrado');
      setBuildName('');
      setInitialNote('');
    } catch {
      setSaveError(
        'Error de red al conectar con /api/montajes. Inténtalo de nuevo.',
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleUpdateExisting() {
    if (!editingBuild) return;
    setSaveError(null);
    setSavedBuild(null);

    const parsed = patchBuildSchema.safeParse({
      name: buildName,
      config,
    });

    if (!parsed.success) {
      setSaveError(
        parsed.error.issues[0]?.message ??
          'Revisa los datos del montaje antes de actualizar.',
      );
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch(`/api/montajes/${editingBuild.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as SavedBuild & { error?: string };
      if (!response.ok) {
        setSaveError(
          payload.error ??
            `No se pudo actualizar el montaje (HTTP ${response.status}).`,
        );
        return;
      }

      setSavedBuild(payload);
      setStatusVerb('actualizado');
    } catch {
      setSaveError(
        `Error de red al actualizar /api/montajes/${editingBuild.id}. Inténtalo de nuevo.`,
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section
      id="configurador"
      className="mx-auto max-w-7xl px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20"
    >
      <div className="mb-6 border-b border-studio-line pb-6 dark:border-stealth-line lg:mb-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-studio-ink sm:text-5xl lg:text-6xl dark:text-stealth-ink">
              Monta tu ordenador pieza a pieza
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-studio-muted sm:text-base dark:text-stealth-muted">
              Configura las 6 piezas y valida precio y consumo al instante.
            </p>
            {initialSourceLabel && (
              <p className="mt-2 font-mono text-xs text-signal dark:text-stealth-signal">
                {initialSourceLabel}
              </p>
            )}
          </div>
          <div className="font-mono text-xs tabular-nums text-studio-muted dark:text-stealth-muted">
            <span>Placa B650M incluida ({formatEuro(BASE_MOTHERBOARD_PRICE)})</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Visor Móvil Sticky (< lg) */}
        <div className="sticky top-14 z-30 rounded-[2px] border border-studio-line border-t-2 border-t-signal bg-studio-panel dark:border-stealth-line dark:border-t-stealth-signal dark:bg-stealth-panel lg:hidden">
          <InteractivePcDiagram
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
            <div className={`font-mono text-xs font-medium ${powerTextClass}`}>
              <span className="truncate">
                {powerLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Columna izquierda Desktop Sticky (lg+) */}
        <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-[4.25rem]">
          <div className="rounded-[2px] border border-studio-line border-t-2 border-t-signal bg-studio-panel dark:border-stealth-line dark:border-t-stealth-signal dark:bg-stealth-panel">
            <InteractivePcDiagram
              config={config}
              powerStatus={metrics.powerStatus}
              activeCategory={activeCategory}
              onSelectCategory={handleJumpToCategory}
            />

            <div
              key={metrics.profileTitle}
              className="animate-snap border-t border-studio-line p-4 dark:border-stealth-line"
            >
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-signal dark:text-stealth-signal">
                  ENFOQUE RECOMENDADO DE ESTE EQUIPO
                </span>
                <h3 className="mt-0.5 text-lg font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
                  {metrics.profileTitle}
                </h3>
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-studio-muted dark:text-stealth-muted">
                {metrics.profileSummary}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5">
                {metrics.focusScores.map((item, idx) => (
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
                        className={`h-full transition-[width] duration-200 ${FOCUS_BAR_ACCENTS[idx % FOCUS_BAR_ACCENTS.length]}`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {metrics.compatibilityNote && (
                <div className="mt-3.5 rounded-[2px] border border-led-warn/60 bg-led-warn/10 px-3 py-2 font-mono text-xs text-studio-ink dark:border-led-warn-dark/60 dark:bg-led-warn-dark/10 dark:text-stealth-ink">
                  {metrics.compatibilityNote}
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 border-t border-studio-line dark:border-stealth-line">
              <div className="border-r border-studio-line p-3.5 dark:border-stealth-line">
                <div className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
                  PRECIO TOTAL
                </div>
                <div className="mt-1 font-mono text-3xl font-semibold tracking-tight tabular-nums text-studio-ink dark:text-stealth-ink">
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
                <div className={`mt-1 font-mono text-lg font-semibold leading-tight tracking-tight xl:text-xl ${powerTextClass}`}>
                  <span>{powerLabel}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-studio-line bg-studio-surface px-4 py-3 dark:border-stealth-line dark:bg-stealth-surface">
              <div className="min-w-0 font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
                <span className="block truncate font-medium text-studio-ink dark:text-stealth-ink">
                  {selectedFinish.name} / {selectedCpu.name} / {selectedGpu.name}
                </span>
                <span className="block truncate">
                  {selectedRam.name} / {selectedStorage.name} / {selectedPsu.name}
                </span>
              </div>

              <DownloadQuoteButton
                title={buildName.trim() || metrics.profileTitle}
                config={config}
                author={authorName.trim() || undefined}
              />
            </div>
          </div>
        </div>

        {/* Columna derecha: 6 bloques de componentes + envío único al taller */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          <OptionGroup
            id="grupo-finish"
            category="finish"
            stepNumber="01"
            title="Caja / Chasis"
            subtitle="Aluminio y acero"
            options={FINISH_OPTIONS}
            selectedId={config.finish}
            onSelect={(finish) => handleUpdateConfig({ ...config, finish })}
            onHoverCategory={setActiveCategory}
          />

          <OptionGroup
            id="grupo-cpu"
            category="cpu"
            stepNumber="02"
            title="Procesador (CPU)"
            subtitle="Socket AM5"
            options={CPU_OPTIONS}
            selectedId={config.cpu}
            onSelect={(cpu) => handleUpdateConfig({ ...config, cpu })}
            onHoverCategory={setActiveCategory}
          />

          <OptionGroup
            id="grupo-gpu"
            category="gpu"
            stepNumber="03"
            title="Tarjeta Gráfica (GPU)"
            subtitle="PCIe x16"
            options={GPU_OPTIONS}
            selectedId={config.gpu}
            onSelect={(gpu) => handleUpdateConfig({ ...config, gpu })}
            onHoverCategory={setActiveCategory}
          />

          <OptionGroup
            id="grupo-ram"
            category="ram"
            stepNumber="04"
            title="Memoria RAM"
            subtitle="DDR5"
            options={RAM_OPTIONS}
            selectedId={config.ram}
            onSelect={(ram) => handleUpdateConfig({ ...config, ram })}
            onHoverCategory={setActiveCategory}
          />

          <OptionGroup
            id="grupo-storage"
            category="storage"
            stepNumber="05"
            title="Almacenamiento SSD"
            subtitle="M.2 NVMe"
            options={STORAGE_OPTIONS}
            selectedId={config.storage}
            onSelect={(storage) => handleUpdateConfig({ ...config, storage })}
            onHoverCategory={setActiveCategory}
          />

          <OptionGroup
            id="grupo-psu"
            category="psu"
            stepNumber="06"
            title="Fuente de Alimentación"
            subtitle="80+"
            options={PSU_OPTIONS}
            selectedId={config.psu}
            onSelect={(psu) => handleUpdateConfig({ ...config, psu })}
            onHoverCategory={setActiveCategory}
          />

          {/* Resumen compacto móvil/tablet */}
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
            {metrics.compatibilityNote && (
              <div className="mt-3 rounded-[2px] border border-led-warn/60 bg-led-warn/10 px-3 py-2 font-mono text-xs text-studio-ink dark:border-led-warn-dark/60 dark:bg-led-warn-dark/10 dark:text-stealth-ink">
                {metrics.compatibilityNote}
              </div>
            )}
            <div className="mt-4 flex items-center justify-between border-t border-studio-line pt-3 dark:border-stealth-line">
              <div>
                <div className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
                  Total ({metrics.totalTdp}/{metrics.psuCapacity} W)
                </div>
                <div className="font-mono text-xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                  {formatEuro(metrics.totalPrice)}
                </div>
              </div>
              <DownloadQuoteButton
                title={buildName.trim() || metrics.profileTitle}
                config={config}
                author={authorName.trim() || undefined}
              />
            </div>
          </div>

          {/* Formulario único para enviar montaje al Route Handler POST /api/montajes */}
          <form
            onSubmit={handleSaveBuild}
            noValidate
            className="rounded-[2px] border border-studio-line bg-studio-panel p-4 dark:border-stealth-line dark:bg-stealth-panel"
          >
            <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-studio-line pb-2.5 dark:border-stealth-line">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-signal dark:text-stealth-signal">
                  07
                </span>
                <h2 className="text-base font-semibold tracking-tight text-studio-ink dark:text-stealth-ink">
                  Publicar montaje en la comunidad
                </h2>
              </div>
              <span className="font-mono text-xs tabular-nums text-studio-muted dark:text-stealth-muted">
                {formatEuro(metrics.totalPrice)} — {metrics.totalTdp} W
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="build-name-input"
                  className="block font-mono text-xs font-medium text-studio-ink dark:text-stealth-ink"
                >
                  Nombre del montaje
                </label>
                <input
                  id="build-name-input"
                  name="name"
                  type="text"
                  value={buildName}
                  onChange={(e) => setBuildName(e.target.value)}
                  placeholder="Ej. Estudio 4K Silencioso"
                  className="mt-1 w-full rounded-[2px] border border-studio-line bg-studio-bg px-3 py-2 text-sm text-studio-ink placeholder:text-studio-muted/70 focus:border-signal focus:outline-none dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:placeholder:text-stealth-muted/70 dark:focus:border-stealth-signal"
                />
              </div>

              <div>
                <label
                  htmlFor="build-author-input"
                  className="block font-mono text-xs font-medium text-studio-ink dark:text-stealth-ink"
                >
                  Tu nombre
                </label>
                <input
                  id="build-author-input"
                  name="author"
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Ej. Mario Seoane"
                  className="mt-1 w-full rounded-[2px] border border-studio-line bg-studio-bg px-3 py-2 text-sm text-studio-ink placeholder:text-studio-muted/70 focus:border-signal focus:outline-none dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:placeholder:text-stealth-muted/70 dark:focus:border-stealth-signal"
                />
              </div>
            </div>

            <div className="mt-3">
              <label
                htmlFor="build-note-input"
                className="block font-mono text-xs font-medium text-studio-ink dark:text-stealth-ink"
              >
                Comentario inicial para la comunidad (opcional)
              </label>
              <input
                id="build-note-input"
                name="initialNote"
                type="text"
                value={initialNote}
                onChange={(e) => setInitialNote(e.target.value)}
                placeholder="Ej. Priorizar curva silenciosa de ventiladores"
                className="mt-1 w-full rounded-[2px] border border-studio-line bg-studio-bg px-3 py-2 text-sm text-studio-ink placeholder:text-studio-muted/70 focus:border-signal focus:outline-none dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:placeholder:text-stealth-muted/70 dark:focus:border-stealth-signal"
              />
            </div>

            {saveError && (
              <p
                role="alert"
                className="mt-3 rounded-[2px] border border-red-600/50 bg-red-600/10 px-3 py-2 font-mono text-xs text-red-700 dark:border-red-500/50 dark:bg-red-500/10 dark:text-red-300"
              >
                {saveError}
              </p>
            )}

            {savedBuild && (
              <div
                role="status"
                className="mt-3 flex flex-col gap-2 rounded-[2px] border border-led-ok/50 bg-led-ok/10 px-3 py-2.5 font-mono text-xs text-studio-ink sm:flex-row sm:items-center sm:justify-between dark:border-led-ok-dark/50 dark:bg-led-ok-dark/10 dark:text-stealth-ink"
              >
                <span>
                  Montaje «{savedBuild.name}»{' '}
                  {statusVerb === 'registrado' ? 'publicado' : 'actualizado'} (
                  {savedBuild.id}).
                </span>
                <Link
                  href={`/montajes/${savedBuild.id}`}
                  className="font-semibold text-signal underline underline-offset-2 dark:text-stealth-signal"
                >
                  Ver en comunidad →
                </Link>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
              {editingBuild && (
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => void handleUpdateExisting()}
                  className="cursor-pointer rounded-[2px] border border-signal bg-signal/10 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-signal transition-colors duration-150 hover:bg-signal hover:text-white disabled:cursor-not-allowed disabled:opacity-60 dark:border-stealth-signal dark:bg-stealth-signal/10 dark:text-stealth-signal dark:hover:bg-stealth-signal dark:hover:text-white"
                >
                  {isSaving
                    ? 'Guardando…'
                    : `Actualizar montaje (${editingBuild.id})`}
                </button>
              )}
              <button
                type="submit"
                disabled={isSaving}
                className="cursor-pointer rounded-[2px] bg-signal px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover disabled:cursor-not-allowed disabled:opacity-60 dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
              >
                {isSaving
                  ? 'Publicando…'
                  : editingBuild
                    ? 'Publicar como nuevo'
                    : 'Publicar en comunidad'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
