import { describe, expect, it } from 'vitest';
import { DEFAULT_CONFIG } from '@/lib/chassisData';
import {
  communitySortSchema,
  createBuildSchema,
  patchBuildSchema,
  workshopNoteSchema,
} from '@/lib/schemas';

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
