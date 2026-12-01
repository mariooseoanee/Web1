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
import type { BuildConfig } from '../types';

interface FooterProps {
  config: BuildConfig;
}

export function Footer({ config }: FooterProps) {
  const [downloaded, setDownloaded] = useState(false);

  function handleDownloadSummary() {
    const metrics = calculateMetrics(config);
    const finish = findOption(FINISH_OPTIONS, config.finish);
    const cpu = findOption(CPU_OPTIONS, config.cpu);
    const gpu = findOption(GPU_OPTIONS, config.gpu);
    const ram = findOption(RAM_OPTIONS, config.ram);
    const storage = findOption(STORAGE_OPTIONS, config.storage);
    const psu = findOption(PSU_OPTIONS, config.psu);

    const summaryContent = [
      'CHASSIS // 01 — PRESUPUESTO Y HOJA DE MONTAJE PERSONALIZADO',
      '==============================================================',
      `Enfoque detectado: ${metrics.profileTitle}`,
      `${metrics.profileSummary}`,
      '',
      'DESGLOSE DE COMPONENTES:',
      `- Placa base B650M:       ${formatEuro(BASE_MOTHERBOARD_PRICE)}`,
      `- Caja / Chasis:          ${finish.name} (${formatEuro(finish.price)})`,
      `- Procesador (CPU):       ${cpu.name} (${formatEuro(cpu.price)})`,
      `- Tarjeta Gráfica (GPU):  ${gpu.name} (${formatEuro(gpu.price)})`,
      `- Memoria RAM:            ${ram.name} (${formatEuro(ram.price)})`,
      `- Almacenamiento SSD:     ${storage.name} (${formatEuro(storage.price)})`,
      `- Fuente Alimentación:    ${psu.name} (${formatEuro(psu.price)})`,
      '',
      `PRECIO TOTAL: ${formatEuro(metrics.totalPrice)}`,
      `CONSUMO ESTIMADO: ${metrics.totalTdp} W / Fuente ${metrics.psuCapacity} W`,
      `RUIDO ESTIMADO: ~${metrics.estimatedNoiseDba} dBA`,
    ].join('\n');

    const blob = new Blob([summaryContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CHASSIS-01-Presupuesto-Montaje.txt';
    link.click();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  }

  return (
    <footer
      id="documentacion"
      className="border-t border-studio-line bg-studio-surface py-12 dark:border-stealth-line dark:bg-stealth-surface"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-sans text-base font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
              <span
                className="inline-block h-2.5 w-2.5 rounded-[1px] bg-signal dark:bg-stealth-signal"
                aria-hidden="true"
              />
              <span>CHASSIS // 01</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
              Constructor personal de ordenadores a medida con componentes estándar, cálculo de consumo en tiempo real y montaje calibrado.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
              Garantía de montaje
            </h3>
            <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-studio-muted dark:text-stealth-muted">
              <li>3 años de garantía por componente</li>
              <li>Test de estrés térmico de 12 horas</li>
              <li>Cableado limpio y BIOS actualizada</li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
              Tu presupuesto actual
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-studio-muted dark:text-stealth-muted">
              Descarga la ficha de tu montaje actual con el desglose de las 6 piezas, consumo y perfil de uso.
            </p>
            <button
              type="button"
              onClick={handleDownloadSummary}
              className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-studio-line bg-studio-panel px-3 py-2 font-mono text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-panel dark:text-stealth-ink dark:hover:border-stealth-ink"
            >
              <span>
                {downloaded
                  ? 'Ficha descargada ✓'
                  : 'Descargar ficha de montaje (.txt)'}
              </span>
            </button>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
              Especificación
            </h3>
            <dl className="mt-2.5 space-y-1.5 font-mono text-xs text-studio-muted dark:text-stealth-muted">
              <div className="flex justify-between gap-2">
                <dt>Plataforma:</dt>
                <dd className="text-studio-ink dark:text-stealth-ink">AM5 / DDR5</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>Revisión:</dt>
                <dd className="text-studio-ink dark:text-stealth-ink">REV. 02.0</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>Práctica:</dt>
                <dd className="text-studio-ink dark:text-stealth-ink">M5 · Web I</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-studio-line pt-6 font-mono text-xs text-studio-muted sm:flex-row sm:items-center dark:border-stealth-line dark:text-stealth-muted">
          <span>CHASSIS // 01 — Configurador personal de ordenadores</span>
          <span>Práctica M5 · React + TypeScript + Tailwind CSS v4</span>
        </div>
      </div>
    </footer>
  );
}
