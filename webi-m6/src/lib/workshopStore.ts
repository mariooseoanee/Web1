import { z } from 'zod';
import {
  calculateMetrics,
  type BuildConfig,
  type CommunitySort,
  type SavedBuild,
  type WorkshopSummary,
} from '@/lib/chassisData';

export const finishIdSchema = z.enum(['silver', 'orange', 'matte-black']);
export const cpuIdSchema = z.enum(['r5-7600', 'r7-9700x', 'r9-9950x']);
export const gpuIdSchema = z.enum([
  'igpu',
  'rtx-4060',
  'rtx-4070-super',
  'rtx-4080-super',
]);
export const ramIdSchema = z.enum(['16gb', '32gb', '64gb']);
export const storageIdSchema = z.enum(['500gb', '1tb', '4tb-dual']);
export const psuIdSchema = z.enum(['550w', '750w', '850w']);

export const buildConfigSchema = z.object({
  finish: finishIdSchema,
  cpu: cpuIdSchema,
  gpu: gpuIdSchema,
  ram: ramIdSchema,
  storage: storageIdSchema,
  psu: psuIdSchema,
});

export const communitySortSchema = z.enum([
  'mejores',
  'recientes',
  'precio-asc',
  'precio-desc',
]);

export const createBuildSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'El nombre del montaje debe tener al menos 3 caracteres')
    .max(60, 'El nombre del montaje no puede superar 60 caracteres'),
  author: z
    .string()
    .trim()
    .min(2, 'El autor debe tener al menos 2 caracteres')
    .max(40, 'El autor no puede superar 40 caracteres'),
  initialNote: z
    .string()
    .trim()
    .max(240, 'La nota inicial no puede superar 240 caracteres')
    .optional(),
  config: buildConfigSchema,
});

export const patchBuildSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, 'El nombre del montaje debe tener al menos 3 caracteres')
      .max(60, 'El nombre del montaje no puede superar 60 caracteres')
      .optional(),
    config: buildConfigSchema.optional(),
    addStars: z
      .number()
      .int('La puntuación debe ser un número entero entre 1 y 5')
      .min(1, 'La puntuación mínima es 1 estrella')
      .max(5, 'La puntuación máxima es 5 estrellas')
      .optional(),
  })
  .refine(
    (data) =>
      data.name !== undefined ||
      data.config !== undefined ||
      data.addStars !== undefined,
    {
      message:
        'Debes indicar al menos un campo para actualizar (name, config o addStars)',
    },
  );

export const workshopNoteSchema = z.object({
  author: z
    .string()
    .trim()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(40, 'El nombre no puede superar 40 caracteres'),
  text: z
    .string()
    .trim()
    .min(5, 'La nota técnica debe tener al menos 5 caracteres')
    .max(240, 'La nota técnica no puede superar 240 caracteres'),
});

export type CreateBuildInput = z.infer<typeof createBuildSchema>;
export type PatchBuildInput = z.infer<typeof patchBuildSchema>;
export type WorkshopNoteInput = z.infer<typeof workshopNoteSchema>;

const SEED_ITEMS: Array<{
  id: string;
  name: string;
  author: string;
  ratingSum: number;
  ratingCount: number;
  config: BuildConfig;
  createdAt: string;
  updatedAt: string;
  notes: Array<{ id: string; author: string; text: string; createdAt: string }>;
}> = [
  {
    id: 'bld-01',
    name: 'Studio Naranja 1440p',
    author: 'Marta Vega',
    ratingSum: 73, // 4.9 ★
    ratingCount: 15,
    config: {
      finish: 'orange',
      cpu: 'r7-9700x',
      gpu: 'rtx-4070-super',
      ram: '32gb',
      storage: '1tb',
      psu: '750w',
    },
    createdAt: '2026-12-08T10:15:00.000Z',
    updatedAt: '2026-12-09T16:40:00.000Z',
    notes: [
      {
        id: 'note-01',
        author: 'Javier M.',
        text: 'Muy equilibrado en temperaturas y ruido: en 1440p no pasa de 28 dBA.',
        createdAt: '2026-12-09T16:40:00.000Z',
      },
    ],
  },
  {
    id: 'bld-02',
    name: 'Nodo IA Local & Render',
    author: 'Carlos Ruiz',
    ratingSum: 58, // 4.8 ★
    ratingCount: 12,
    config: {
      finish: 'matte-black',
      cpu: 'r9-9950x',
      gpu: 'rtx-4080-super',
      ram: '64gb',
      storage: '4tb-dual',
      psu: '850w',
    },
    createdAt: '2026-12-10T09:20:00.000Z',
    updatedAt: '2026-12-11T11:05:00.000Z',
    notes: [
      {
        id: 'note-02',
        author: 'Lucía G.',
        text: 'Ideal para modelos locales de 16 GB VRAM sin cuellos de botella en RAM.',
        createdAt: '2026-12-11T11:05:00.000Z',
      },
    ],
  },
  {
    id: 'bld-03',
    name: 'Compacto Silencioso DAW',
    author: 'Elena Pardo',
    ratingSum: 37, // 4.6 ★
    ratingCount: 8,
    config: {
      finish: 'silver',
      cpu: 'r7-9700x',
      gpu: 'igpu',
      ram: '32gb',
      storage: '1tb',
      psu: '550w',
    },
    createdAt: '2026-12-11T18:30:00.000Z',
    updatedAt: '2026-12-11T18:30:00.000Z',
    notes: [],
  },
  {
    id: 'bld-04',
    name: 'Esports 1080p Aluminio',
    author: 'Diego Navarro',
    ratingSum: 26, // 4.3 ★
    ratingCount: 6,
    config: {
      finish: 'silver',
      cpu: 'r5-7600',
      gpu: 'rtx-4060',
      ram: '16gb',
      storage: '1tb',
      psu: '550w',
    },
    createdAt: '2026-12-12T08:10:00.000Z',
    updatedAt: '2026-12-12T08:10:00.000Z',
    notes: [],
  },
];

function computeAverageRating(ratingSum: number, ratingCount: number): number {
  if (ratingCount <= 0) return 0;
  return Math.round((ratingSum / ratingCount) * 10) / 10;
}

function createSeedBuilds(): SavedBuild[] {
  return SEED_ITEMS.map((item) => ({
    ...item,
    averageRating: computeAverageRating(item.ratingSum, item.ratingCount),
    config: { ...item.config },
    metrics: calculateMetrics(item.config),
    notes: item.notes.map((note) => ({ ...note })),
  }));
}

const STORE_VERSION = 2;

type GlobalWorkshopStore = typeof globalThis & {
  __chassisBuilds?: SavedBuild[];
  __chassisSeq?: number;
  __chassisStoreVersion?: number;
};

function getStoreArray(): SavedBuild[] {
  const g = globalThis as GlobalWorkshopStore;
  if (!g.__chassisBuilds || g.__chassisStoreVersion !== STORE_VERSION) {
    g.__chassisBuilds = createSeedBuilds();
    g.__chassisSeq = 5;
    g.__chassisStoreVersion = STORE_VERSION;
  }
  if (typeof g.__chassisSeq !== 'number') {
    g.__chassisSeq = 5;
  }
  return g.__chassisBuilds;
}

function nextBuildId(): string {
  const g = globalThis as GlobalWorkshopStore;
  const seq = g.__chassisSeq ?? 5;
  g.__chassisSeq = seq + 1;
  return `bld-${String(seq).padStart(2, '0')}`;
}

export function resetWorkshopStore(): void {
  const g = globalThis as GlobalWorkshopStore;
  g.__chassisBuilds = createSeedBuilds();
  g.__chassisSeq = 5;
  g.__chassisStoreVersion = STORE_VERSION;
}

export function listSavedBuilds(filters?: {
  sort?: CommunitySort;
  minStars?: number;
  q?: string;
}): SavedBuild[] {
  const builds = getStoreArray();
  const minStars = filters?.minStars;
  const sort = filters?.sort ?? 'mejores';
  const q = filters?.q?.trim().toLowerCase() ?? '';

  const filtered = builds.filter((build) => {
    if (typeof minStars === 'number' && build.averageRating < minStars) {
      return false;
    }
    if (q) {
      const haystack =
        `${build.name} ${build.author} ${build.metrics.profileTitle}`.toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });

  return filtered.sort((a, b) => {
    if (sort === 'recientes') {
      return b.createdAt.localeCompare(a.createdAt);
    }
    if (sort === 'precio-asc') {
      return a.metrics.totalPrice - b.metrics.totalPrice;
    }
    if (sort === 'precio-desc') {
      return b.metrics.totalPrice - a.metrics.totalPrice;
    }
    // Por defecto ('mejores'): mayor valoración media, desempate por más votos
    if (b.averageRating !== a.averageRating) {
      return b.averageRating - a.averageRating;
    }
    if (b.ratingCount !== a.ratingCount) {
      return b.ratingCount - a.ratingCount;
    }
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function getSavedBuildById(id: string): SavedBuild | undefined {
  return getStoreArray().find((build) => build.id === id);
}

export function createSavedBuild(input: {
  name: string;
  author: string;
  initialNote?: string;
  config: BuildConfig;
}): SavedBuild {
  const store = getStoreArray();
  const now = new Date().toISOString();
  const cleanNote = input.initialNote?.trim();

  const created: SavedBuild = {
    id: nextBuildId(),
    name: input.name.trim(),
    author: input.author.trim(),
    ratingSum: 0,
    ratingCount: 0,
    averageRating: 0,
    config: { ...input.config },
    metrics: calculateMetrics(input.config),
    notes: cleanNote
      ? [
          {
            id: `note-${Date.now()}`,
            author: input.author.trim(),
            text: cleanNote,
            createdAt: now,
          },
        ]
      : [],
    createdAt: now,
    updatedAt: now,
  };

  store.unshift(created);
  return created;
}

export function rateSavedBuild(id: string, stars: number): SavedBuild | null {
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    return null;
  }

  const store = getStoreArray();
  const index = store.findIndex((b) => b.id === id);
  if (index === -1) return null;

  const current = store[index];
  const ratingSum = current.ratingSum + stars;
  const ratingCount = current.ratingCount + 1;
  const updated: SavedBuild = {
    ...current,
    ratingSum,
    ratingCount,
    averageRating: computeAverageRating(ratingSum, ratingCount),
    updatedAt: new Date().toISOString(),
  };

  store[index] = updated;
  return updated;
}

export function updateSavedBuild(
  id: string,
  patch: { name?: string; config?: BuildConfig },
): SavedBuild | null {
  const store = getStoreArray();
  const index = store.findIndex((b) => b.id === id);
  if (index === -1) return null;

  const current = store[index];
  const nextConfig = patch.config ? { ...patch.config } : current.config;
  const updated: SavedBuild = {
    ...current,
    name: patch.name !== undefined ? patch.name.trim() : current.name,
    config: nextConfig,
    metrics: patch.config ? calculateMetrics(nextConfig) : current.metrics,
    updatedAt: new Date().toISOString(),
  };

  store[index] = updated;
  return updated;
}

export function deleteSavedBuild(id: string): boolean {
  const store = getStoreArray();
  const index = store.findIndex((b) => b.id === id);
  if (index === -1) return false;
  store.splice(index, 1);
  return true;
}

export function addWorkshopNote(
  buildId: string,
  note: { author: string; text: string },
): SavedBuild | null {
  const store = getStoreArray();
  const index = store.findIndex((b) => b.id === buildId);
  if (index === -1) return null;

  const current = store[index];
  const now = new Date().toISOString();
  const newNote = {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    author: note.author.trim(),
    text: note.text.trim(),
    createdAt: now,
  };

  const updated: SavedBuild = {
    ...current,
    notes: [newNote, ...current.notes],
    updatedAt: now,
  };

  store[index] = updated;
  return updated;
}

export function getWorkshopSummary(): WorkshopSummary {
  const ranked = listSavedBuilds({ sort: 'mejores' });
  const total = ranked.length;
  if (total === 0) {
    return {
      total: 0,
      totalVotes: 0,
      avgRating: 0,
      avgPrice: 0,
      topRatedName: null,
    };
  }

  let totalVotes = 0;
  let sumRating = 0;
  let ratedCount = 0;
  let sumPrice = 0;

  for (const b of ranked) {
    totalVotes += b.ratingCount;
    if (b.ratingCount > 0) {
      sumRating += b.averageRating;
      ratedCount += 1;
    }
    sumPrice += b.metrics.totalPrice;
  }

  return {
    total,
    totalVotes,
    avgRating: ratedCount > 0 ? Math.round((sumRating / ratedCount) * 10) / 10 : 0,
    avgPrice: Math.round(sumPrice / total),
    topRatedName: ranked[0]?.name ?? null,
  };
}

export interface CommunityTelemetryData {
  summary: WorkshopSummary;
  stockHealth: string;
}

export async function fetchWorkshopTelemetry(): Promise<CommunityTelemetryData> {
  const summary = getWorkshopSummary();
  return {
    summary,
    stockHealth: 'Piezas verificadas AM5 / DDR5 / RTX 40 en stock',
  };
}
