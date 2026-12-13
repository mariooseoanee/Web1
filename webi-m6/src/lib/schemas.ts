import { z } from 'zod';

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
