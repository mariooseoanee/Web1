import { describe, expect, it } from 'vitest';
import {
  BASE_MOTHERBOARD_PRICE,
  BASE_SYSTEM_TDP,
  CPU_OPTIONS,
  PREBUILT_KITS,
  buildQuoteText,
  calculateMetrics,
  findOption,
  formatEuro,
  getKitBySlug,
  parseConfigFromSearchParams,
} from '@/lib/chassisData';
import type { BuildConfig, CpuId } from '@/types/chassis';

describe('calculateMetrics', () => {
  it('calcula precio, TDP y estado óptimo exactos para el kit Core', () => {
    const core = PREBUILT_KITS.find((k) => k.slug === 'core')!;
    const metrics = calculateMetrics(core.config);

    // 140 base + 110 silver + 195 r5 + 0 igpu + 65 16gb + 45 500gb + 60 550w = 615
    expect(metrics.totalPrice).toBe(BASE_MOTHERBOARD_PRICE + 110 + 195 + 0 + 65 + 45 + 60);
    // 40 base + 65 r5 + 0 igpu + 8 16gb + 4 500gb = 117 W
    expect(metrics.totalTdp).toBe(BASE_SYSTEM_TDP + 65 + 0 + 8 + 4);
    expect(metrics.psuCapacity).toBe(550);
    expect(metrics.powerStatus).toBe('optimal');
    expect(metrics.estimatedNoiseDba).toBe(24);
    expect(metrics.compatibilityNote).toBeNull();
  });

  it('detecta carga alta (tight) cuando supera el 68% de la fuente sin pasar el 85%', () => {
    // 40 base + 170 r9 + 220 rtx4070s + 12 32gb + 6 1tb = 448 W
    // 448 / 550 = 0.8145 -> tight (> 0.68 y <= 0.85)
    const config: BuildConfig = {
      finish: 'silver',
      cpu: 'r9-9950x',
      gpu: 'rtx-4070-super',
      ram: '32gb',
      storage: '1tb',
      psu: '550w',
    };
    const metrics = calculateMetrics(config);

    expect(metrics.totalTdp).toBe(448);
    expect(metrics.powerStatus).toBe('tight');
    expect(metrics.estimatedNoiseDba).toBe(34);
  });

  it('marca fuente insuficiente y emite nota cuando supera el 85% de capacidad', () => {
    // 40 base + 170 r9 + 320 rtx4080s + 18 64gb + 10 4tb = 558 W sobre 550 W -> insufficient
    const config: BuildConfig = {
      finish: 'matte-black',
      cpu: 'r9-9950x',
      gpu: 'rtx-4080-super',
      ram: '64gb',
      storage: '4tb-dual',
      psu: '550w',
    };
    const metrics = calculateMetrics(config);

    expect(metrics.totalTdp).toBe(558);
    expect(metrics.powerStatus).toBe('insufficient');
    expect(metrics.compatibilityNote).toMatch(/fuente superior/i);
  });

  it('avisa de cuello de botella si combina RTX 4080 Super con 16 GB de RAM', () => {
    const config: BuildConfig = {
      finish: 'matte-black',
      cpu: 'r7-9700x',
      gpu: 'rtx-4080-super',
      ram: '16gb',
      storage: '1tb',
      psu: '850w',
    };
    const metrics = calculateMetrics(config);

    expect(metrics.powerStatus).toBe('optimal');
    expect(metrics.compatibilityNote).toMatch(/32 GB de RAM/i);
  });

  it('avisa de fuente sobredimensionada si combina iGPU con fuente de 850 W', () => {
    const config: BuildConfig = {
      finish: 'silver',
      cpu: 'r5-7600',
      gpu: 'igpu',
      ram: '16gb',
      storage: '500gb',
      psu: '850w',
    };
    const metrics = calculateMetrics(config);

    expect(metrics.compatibilityNote).toMatch(/550 W es más que suficiente/i);
  });

  it('asigna nivel acústico intermedio (28 dBA) entre 220 W y 379 W', () => {
    // 40 base + 88 r7 + 115 rtx4060 + 12 32gb + 6 1tb = 261 W
    const creator = getKitBySlug('creator-mini')!;
    const metrics = calculateMetrics(creator.config);

    expect(metrics.totalTdp).toBe(261);
    expect(metrics.estimatedNoiseDba).toBe(28);
  });
});

describe('utilidades de catálogo y parámetros', () => {
  it('findOption devuelve el primer elemento como fallback si el ID es desconocido', () => {
    const result = findOption(CPU_OPTIONS, 'cpu-inexistente' as CpuId);
    expect(result.id).toBe(CPU_OPTIONS[0].id);
  });

  it('formatEuro formatea importes enteros y controla valores no finitos', () => {
    expect(formatEuro(0)).toBe('0 €');
    expect(formatEuro(1545)).toMatch(/1\.?545\s€/);
    expect(formatEuro(Number.NaN)).toBe('0 €');
  });

  it('parseConfigFromSearchParams carga un kit por slug y permite overrides individuales válidos', () => {
    const result = parseConfigFromSearchParams({
      kit: 'core',
      ram: '32gb',
      finish: ['orange', 'silver'],
      gpu: 'gpu-falsa', // debe ignorarse manteniendo igpu del kit core
    });

    expect(result.config.cpu).toBe('r5-7600');
    expect(result.config.gpu).toBe('igpu');
    expect(result.config.ram).toBe('32gb');
    expect(result.config.finish).toBe('orange');
    expect(result.sourceLabel).toMatch(/Core/);
  });

  it('parseConfigFromSearchParams devuelve DEFAULT_CONFIG sin etiqueta si no hay parámetros válidos', () => {
    const result = parseConfigFromSearchParams({ kit: 'desconocido', cpu: 'nada' });
    expect(result.sourceLabel).toBeNull();
    expect(result.config.cpu).toBe('r7-9700x');
  });

  it('buildQuoteText incluye autor, piezas, precio total y consumo', () => {
    const studio = getKitBySlug('studio')!;
    const text = buildQuoteText('PC Studio', studio.config, 'Ada Lovelace');

    expect(text).toContain('Equipo: PC Studio');
    expect(text).toContain('Autor / Cliente: Ada Lovelace');
    expect(text).toContain('RTX 4070 Super 12 GB');
    expect(text).toContain('PRECIO TOTAL:');
  });
});
