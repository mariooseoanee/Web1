import { beforeEach, describe, expect, it } from 'vitest';
import { DELETE, GET, PATCH } from '@/app/api/montajes/[id]/route';
import { resetWorkshopStore } from '@/lib/workshopStore';

describe('Route Handler /api/montajes/[id]', () => {
  beforeEach(() => {
    resetWorkshopStore();
  });

  it('GET devuelve 200 si existe y 404 si no existe', async () => {
    const okRes = await GET(new Request('http://localhost/api/montajes/bld-01'), {
      params: Promise.resolve({ id: 'bld-01' }),
    });
    expect(okRes.status).toBe(200);

    const notFoundRes = await GET(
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
