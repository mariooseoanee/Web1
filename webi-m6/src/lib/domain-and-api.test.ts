import { beforeEach, describe, expect, it } from 'vitest';
import { DELETE, GET as GET_ID, PATCH } from '@/app/api/montajes/[id]/route';
import { GET, POST } from '@/app/api/montajes/route';
import {
  BASE_MOTHERBOARD_PRICE,
  BASE_SYSTEM_TDP,
  CPU_OPTIONS,
  DEFAULT_CONFIG,
  PREBUILT_KITS,
  buildQuoteText,
  calculateMetrics,
  findOption,
  formatEuro,
  getKitBySlug,
  parseConfigFromSearchParams,
  type BuildConfig,
  type CpuId,
} from '@/lib/chassisData';
import {
  addWorkshopNote,
  communitySortSchema,
  createBuildSchema,
  createSavedBuild,
  deleteSavedBuild,
  getSavedBuildById,
  getWorkshopSummary,
  listSavedBuilds,
  patchBuildSchema,
  rateSavedBuild,
  resetWorkshopStore,
  updateSavedBuild,
  workshopNoteSchema,
} from '@/lib/workshopStore';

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

describe('schemas Zod de comunidad', () => {
  it('acepta un montaje válido y recorta espacios en blanco', () => {
    const res = createBuildSchema.safeParse({
      name: '  Estación CAD  ',
      author: '  Ada  ',
      initialNote: '  Revisar flujo frontal  ',
      config: DEFAULT_CONFIG,
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.data.name).toBe('Estación CAD');
      expect(res.data.author).toBe('Ada');
      expect(res.data.initialNote).toBe('Revisar flujo frontal');
    }
  });

  it('rechaza nombres solo con espacios o por debajo del mínimo', () => {
    const res = createBuildSchema.safeParse({
      name: '   ab  ',
      author: 'Ada',
      config: DEFAULT_CONFIG,
    });

    expect(res.success).toBe(false);
  });

  it('rechaza un ID de componente que no pertenece al catálogo', () => {
    const res = createBuildSchema.safeParse({
      name: 'Montaje válido',
      author: 'Ada',
      config: {
        ...DEFAULT_CONFIG,
        gpu: 'rtx-5090-falsa',
      },
    });

    expect(res.success).toBe(false);
  });

  it('patchBuildSchema rechaza un objeto vacío y valida addStars entero entre 1 y 5', () => {
    expect(patchBuildSchema.safeParse({}).success).toBe(false);
    expect(patchBuildSchema.safeParse({ addStars: 0 }).success).toBe(false);
    expect(patchBuildSchema.safeParse({ addStars: 6 }).success).toBe(false);
    expect(patchBuildSchema.safeParse({ addStars: 4.5 }).success).toBe(false);
    expect(patchBuildSchema.safeParse({ addStars: 5 }).success).toBe(true);
  });

  it('communitySortSchema valida los modos de ordenación', () => {
    expect(communitySortSchema.safeParse('mejores').success).toBe(true);
    expect(communitySortSchema.safeParse('recientes').success).toBe(true);
    expect(communitySortSchema.safeParse('aleatorio').success).toBe(false);
  });

  it('workshopNoteSchema exige al menos 5 caracteres en el texto de la nota', () => {
    expect(
      workshopNoteSchema.safeParse({ author: 'Ana', text: 'Ok' }).success,
    ).toBe(false);
    expect(
      workshopNoteSchema.safeParse({
        author: 'Ana',
        text: 'Voltajes verificados tras 2h de carga.',
      }).success,
    ).toBe(true);
  });
});

describe('workshopStore (comunidad y estrellas)', () => {
  beforeEach(() => {
    resetWorkshopStore();
  });

  it('arranca con 4 montajes ordenados por valoración media descendente', () => {
    const all = listSavedBuilds({ sort: 'mejores' });
    const summary = getWorkshopSummary();

    expect(all).toHaveLength(4);
    expect(all[0].id).toBe('bld-01');
    expect(all[0].averageRating).toBeGreaterThanOrEqual(all[1].averageRating);
    expect(summary.total).toBe(4);
    expect(summary.totalVotes).toBe(41);
    expect(summary.topRatedName).toBe('Studio Naranja 1440p');
  });

  it('filtra por valoración mínima (minStars) y por búsqueda de texto', () => {
    expect(listSavedBuilds({ minStars: 4.5 })).toHaveLength(3);
    expect(listSavedBuilds({ q: 'MARTA' })).toHaveLength(1);
    expect(listSavedBuilds({ q: 'inexistente-xyz' })).toHaveLength(0);
  });

  it('crea un montaje nuevo con 0 estrellas y calcula sus métricas en servidor', () => {
    const created = createSavedBuild({
      name: 'PC Pruebas',
      author: 'Mario',
      initialNote: 'Silencioso',
      config: DEFAULT_CONFIG,
    });

    expect(created.id).toBe('bld-05');
    expect(created.averageRating).toBe(0);
    expect(created.ratingCount).toBe(0);
    expect(created.metrics.totalPrice).toBe(1525);
    expect(created.notes).toHaveLength(1);
    expect(getSavedBuildById('bld-05')?.name).toBe('PC Pruebas');
  });

  it('registra votos de estrellas (1..5), recalcula la media y rechaza votos inválidos', () => {
    expect(rateSavedBuild('no-existe', 5)).toBeNull();
    expect(rateSavedBuild('bld-04', 0)).toBeNull();
    expect(rateSavedBuild('bld-04', 6)).toBeNull();

    // bld-04 empieza con sum=26, count=6 -> 4.3 ★
    const afterVote = rateSavedBuild('bld-04', 5);
    expect(afterVote?.ratingSum).toBe(31);
    expect(afterVote?.ratingCount).toBe(7);
    expect(afterVote?.averageRating).toBe(4.4);
  });

  it('actualiza nombre/config, añade comentarios y elimina montajes', () => {
    expect(updateSavedBuild('no-existe', { name: 'X' })).toBeNull();
    expect(deleteSavedBuild('no-existe')).toBe(false);
    expect(
      addWorkshopNote('no-existe', { author: 'Ana', text: 'Comentario prueba' }),
    ).toBeNull();

    const updated = updateSavedBuild('bld-03', { name: 'DAW Editado' });
    expect(updated?.name).toBe('DAW Editado');

    const withNote = addWorkshopNote('bld-03', {
      author: 'Ana',
      text: 'Excelente configuración para audio.',
    });
    expect(withNote?.notes).toHaveLength(1);

    expect(deleteSavedBuild('bld-03')).toBe(true);
    expect(getSavedBuildById('bld-03')).toBeUndefined();
  });

  it('reinicializa automáticamente un almacén legado en globalThis sin averageRating (HMR)', () => {
    const g = globalThis as typeof globalThis & {
      __chassisBuilds?: unknown[];
      __chassisStoreVersion?: number;
    };
    g.__chassisBuilds = [{ id: 'legacy-1', name: 'Viejo' }];
    delete g.__chassisStoreVersion;

    const migrated = listSavedBuilds();
    expect(migrated).toHaveLength(4);
    expect(Number.isFinite(migrated[0].averageRating)).toBe(true);
    expect(migrated[0].averageRating).toBeGreaterThan(0);
  });
});

describe('Route Handler /api/montajes', () => {
  beforeEach(() => {
    resetWorkshopStore();
  });

  it('GET devuelve el ranking de la comunidad con estado 200 y resumen', async () => {
    const res = await GET(new Request('http://localhost/api/montajes'));
    const body = (await res.json()) as {
      total: number;
      builds: Array<{ averageRating: number }>;
    };

    expect(res.status).toBe(200);
    expect(body.total).toBe(4);
    expect(body.builds).toHaveLength(4);
    expect(body.builds[0].averageRating).toBeGreaterThanOrEqual(
      body.builds[1].averageRating,
    );
  });

  it('GET filtra por minEstrellas y devuelve 400 si orden o minEstrellas son inválidos', async () => {
    const okRes = await GET(
      new Request('http://localhost/api/montajes?orden=mejores&minEstrellas=4.5'),
    );
    const okBody = (await okRes.json()) as { total: number };
    expect(okRes.status).toBe(200);
    expect(okBody.total).toBe(3);

    const badSort = await GET(
      new Request('http://localhost/api/montajes?orden=inventado'),
    );
    expect(badSort.status).toBe(400);

    const badStars = await GET(
      new Request('http://localhost/api/montajes?minEstrellas=9'),
    );
    expect(badStars.status).toBe(400);
  });

  it('POST crea un montaje válido con estado 201 y 0 votos iniciales', async () => {
    const postRes = await POST(
      new Request('http://localhost/api/montajes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Render Naranja',
          author: 'Lucía',
          config: DEFAULT_CONFIG,
        }),
      }),
    );

    expect(postRes.status).toBe(201);
    const created = (await postRes.json()) as {
      id: string;
      name: string;
      ratingCount: number;
      averageRating: number;
    };
    expect(created.name).toBe('Render Naranja');
    expect(created.ratingCount).toBe(0);
    expect(created.averageRating).toBe(0);

    const getRes = await GET(new Request('http://localhost/api/montajes'));
    const list = (await getRes.json()) as { total: number };
    expect(list.total).toBe(5);
  });

  it('POST devuelve 400 ante JSON malformado o datos que fallan Zod', async () => {
    const malformed = await POST(
      new Request('http://localhost/api/montajes', {
        method: 'POST',
        body: '{no-es-json',
      }),
    );
    expect(malformed.status).toBe(400);

    const invalid = await POST(
      new Request('http://localhost/api/montajes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'A',
          author: '',
          config: DEFAULT_CONFIG,
        }),
      }),
    );
    expect(invalid.status).toBe(400);
  });
});

describe('Route Handler /api/montajes/[id]', () => {
  beforeEach(() => {
    resetWorkshopStore();
  });

  it('GET devuelve 200 si existe y 404 si no existe', async () => {
    const okRes = await GET_ID(new Request('http://localhost/api/montajes/bld-01'), {
      params: Promise.resolve({ id: 'bld-01' }),
    });
    expect(okRes.status).toBe(200);

    const notFoundRes = await GET_ID(
      new Request('http://localhost/api/montajes/bld-999'),
      {
        params: Promise.resolve({ id: 'bld-999' }),
      },
    );
    expect(notFoundRes.status).toBe(404);
  });

  it('PATCH suma estrellas con addStars (200) y valida errores con 400 y 404', async () => {
    const badEmpty = await PATCH(
      new Request('http://localhost/api/montajes/bld-01', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      }),
      { params: Promise.resolve({ id: 'bld-01' }) },
    );
    expect(badEmpty.status).toBe(400);

    const badStars = await PATCH(
      new Request('http://localhost/api/montajes/bld-01', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ addStars: 6 }),
      }),
      { params: Promise.resolve({ id: 'bld-01' }) },
    );
    expect(badStars.status).toBe(400);

    const missingRes = await PATCH(
      new Request('http://localhost/api/montajes/bld-999', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ addStars: 5 }),
      }),
      { params: Promise.resolve({ id: 'bld-999' }) },
    );
    expect(missingRes.status).toBe(404);

    // bld-04 empieza con sum=26, count=6 -> +5 => sum=31, count=7, avg=4.4
    const okRes = await PATCH(
      new Request('http://localhost/api/montajes/bld-04', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ addStars: 5 }),
      }),
      { params: Promise.resolve({ id: 'bld-04' }) },
    );
    const updated = (await okRes.json()) as {
      ratingCount: number;
      averageRating: number;
    };
    expect(okRes.status).toBe(200);
    expect(updated.ratingCount).toBe(7);
    expect(updated.averageRating).toBe(4.4);
  });

  it('PATCH con nueva config recalcula precio y TDP en servidor', async () => {
    const res = await PATCH(
      new Request('http://localhost/api/montajes/bld-03', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Compacto con RTX 4060',
          config: {
            finish: 'orange',
            cpu: 'r7-9700x',
            gpu: 'rtx-4060',
            ram: '32gb',
            storage: '1tb',
            psu: '750w',
          },
        }),
      }),
      { params: Promise.resolve({ id: 'bld-03' }) },
    );

    const updated = (await res.json()) as {
      name: string;
      metrics: { totalPrice: number; totalTdp: number };
    };
    expect(res.status).toBe(200);
    expect(updated.name).toBe('Compacto con RTX 4060');
    expect(updated.metrics.totalPrice).toBe(1245);
    expect(updated.metrics.totalTdp).toBe(261);
  });

  it('DELETE borra un montaje existente (200) y devuelve 404 si ya no existe', async () => {
    const okRes = await DELETE(
      new Request('http://localhost/api/montajes/bld-02', { method: 'DELETE' }),
      { params: Promise.resolve({ id: 'bld-02' }) },
    );
    expect(okRes.status).toBe(200);

    const secondRes = await DELETE(
      new Request('http://localhost/api/montajes/bld-02', { method: 'DELETE' }),
      { params: Promise.resolve({ id: 'bld-02' }) },
    );
    expect(secondRes.status).toBe(404);
  });
});
