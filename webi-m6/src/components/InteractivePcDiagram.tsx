'use client';

import { useState, type MouseEvent } from 'react';
import { PcDiagramSvgCore } from '@/components/PcDiagramSvgCore';
import type {
  BuildConfig,
  ComponentCategory,
  PowerStatus,
} from '@/types/chassis';

interface InteractivePcDiagramProps {
  config: BuildConfig;
  powerStatus: PowerStatus;
  activeCategory: ComponentCategory | null;
  onSelectCategory?: (category: ComponentCategory) => void;
  compact?: boolean;
}

export function InteractivePcDiagram({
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
            className="inline-flex rounded-xs border border-studio-line bg-studio-surface p-0.5 dark:border-stealth-line dark:bg-stealth-surface"
          >
            <button
              type="button"
              onClick={() => setShowLabels(true)}
              aria-pressed={showLabels}
              className={`cursor-pointer px-2 py-0.5 font-mono text-[11px] transition-colors duration-150 ${showLabels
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
              className={`cursor-pointer px-2 py-0.5 font-mono text-[11px] transition-colors duration-150 ${!showLabels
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
