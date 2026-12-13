import { PREBUILT_KITS, calculateMetrics, getKitBySlug } from '@/lib/chassisData';
import { getWorkshopSummary } from '@/lib/workshopStore';
import type { EnrichedKit, KitCategory } from '@/types/chassis';

export type EquipoSortOrder = 'recomendado' | 'precio-asc' | 'precio-desc' | 'tdp-asc';

const VALID_CATEGORIES = new Set<KitCategory>([
  'estudio',
  'gaming',
  'creacion',
  'workstation',
]);

export async function fetchEquipos(filters?: {
  categoria?: string;
  orden?: string;
  simularError?: boolean;
}): Promise<EnrichedKit[]> {
  if (filters?.simularError) {
    throw new Error(
      'No se pudo conectar con el inventario del catálogo (error simulado para probar error.tsx).',
    );
  }

  let items: EnrichedKit[] = PREBUILT_KITS.map((kit) => ({
    ...kit,
    metrics: calculateMetrics(kit.config),
  }));

  if (filters?.categoria && VALID_CATEGORIES.has(filters.categoria as KitCategory)) {
    items = items.filter((kit) => kit.category === filters.categoria);
  }

  const orden = filters?.orden;
  if (orden === 'precio-asc') {
    items.sort((a, b) => a.metrics.totalPrice - b.metrics.totalPrice);
  } else if (orden === 'precio-desc') {
    items.sort((a, b) => b.metrics.totalPrice - a.metrics.totalPrice);
  } else if (orden === 'tdp-asc') {
    items.sort((a, b) => a.metrics.totalTdp - b.metrics.totalTdp);
  } else {
    items.sort((a, b) => Number(Boolean(b.recommended)) - Number(Boolean(a.recommended)));
  }

  return items;
}

export async function fetchEquipoBySlug(
  slug: string,
): Promise<EnrichedKit | null> {
  const kit = getKitBySlug(slug);
  if (!kit) return null;
  return {
    ...kit,
    metrics: calculateMetrics(kit.config),
  };
}

export interface CommunityTelemetryData {
  summary: ReturnType<typeof getWorkshopSummary>;
  stockHealth: string;
}

export async function fetchWorkshopTelemetry(): Promise<CommunityTelemetryData> {
  const summary = getWorkshopSummary();
  return {
    summary,
    stockHealth: 'Piezas verificadas AM5 / DDR5 / RTX 40 en stock',
  };
}
