import { beforeEach, describe, expect, it } from 'vitest';
import { GET, POST } from '@/app/api/montajes/route';
import { DEFAULT_CONFIG } from '@/lib/chassisData';
import { resetWorkshopStore } from '@/lib/workshopStore';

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
