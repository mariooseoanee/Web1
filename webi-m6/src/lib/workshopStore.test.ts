import { beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_CONFIG } from '@/lib/chassisData';
import {
  addWorkshopNote,
  createSavedBuild,
  deleteSavedBuild,
  getSavedBuildById,
  getWorkshopSummary,
  listSavedBuilds,
  rateSavedBuild,
  resetWorkshopStore,
  updateSavedBuild,
} from '@/lib/workshopStore';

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
