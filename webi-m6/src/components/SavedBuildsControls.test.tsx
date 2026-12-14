import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SavedBuildsControls } from '@/components/SavedBuildsControls';
import { calculateMetrics } from '@/lib/chassisData';
import type { SavedBuild } from '@/types/chassis';

const mockRefresh = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    refresh: mockRefresh,
  }),
}));

const SAMPLE_BUILDS: SavedBuild[] = [
  {
    id: 'bld-01',
    name: 'Studio Naranja',
    author: 'Marta',
    ratingSum: 49,
    ratingCount: 10,
    averageRating: 4.9,
    config: {
      finish: 'orange',
      cpu: 'r7-9700x',
      gpu: 'rtx-4070-super',
      ram: '32gb',
      storage: '1tb',
      psu: '750w',
    },
    metrics: calculateMetrics({
      finish: 'orange',
      cpu: 'r7-9700x',
      gpu: 'rtx-4070-super',
      ram: '32gb',
      storage: '1tb',
      psu: '750w',
    }),
    notes: [],
    createdAt: '2026-12-10T10:00:00.000Z',
    updatedAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 'bld-02',
    name: 'Core Silencioso',
    author: 'Elena',
    ratingSum: 16,
    ratingCount: 4,
    averageRating: 4.0,
    config: {
      finish: 'silver',
      cpu: 'r5-7600',
      gpu: 'igpu',
      ram: '16gb',
      storage: '500gb',
      psu: '550w',
    },
    metrics: calculateMetrics({
      finish: 'silver',
      cpu: 'r5-7600',
      gpu: 'igpu',
      ram: '16gb',
      storage: '500gb',
      psu: '550w',
    }),
    notes: [],
    createdAt: '2026-12-11T10:00:00.000Z',
    updatedAt: '2026-12-11T10:00:00.000Z',
  },
];

describe('SavedBuildsControls (Comunidad y estrellas)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    mockRefresh.mockReset();
  });

  it('filtra por valoración mínima consultando GET /api/montajes y actualiza la lista visible', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ builds: [SAMPLE_BUILDS[0]] }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(<SavedBuildsControls initialBuilds={SAMPLE_BUILDS} />);

    expect(screen.getByText('Studio Naranja')).toBeInTheDocument();
    expect(screen.getByText('Core Silencioso')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '4,5+ ★' }));

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/montajes?orden=mejores&minEstrellas=4.5',
    );
    expect(screen.getByText('Studio Naranja')).toBeInTheDocument();
    expect(screen.queryByText('Core Silencioso')).not.toBeInTheDocument();
  });

  it('permite votar con estrellas (PATCH addStars) y eliminar el montaje (DELETE)', async () => {
    const ratedBuild: SavedBuild = {
      ...SAMPLE_BUILDS[1],
      ratingSum: 21,
      ratingCount: 5,
      averageRating: 4.2,
    };
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ratedBuild,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ deleted: true, id: 'bld-02' }),
      });
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(<SavedBuildsControls initialBuilds={[SAMPLE_BUILDS[1]]} />);

    const group = screen.getByRole('group', {
      name: /valorar montaje bld-02 con estrellas/i,
    });
    const starButtons = within(group).getAllByRole('button');
    expect(starButtons).toHaveLength(5);
    starButtons.forEach((btn) => {
      expect(btn).toHaveTextContent('☆');
    });

    await user.click(
      within(group).getByRole('button', { name: /dar 5 estrellas/i }),
    );

    expect(fetchMock).toHaveBeenNthCalledWith(1, '/api/montajes/bld-02', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ addStars: 5 }),
    });
    expect(await screen.findByRole('status')).toHaveTextContent(
      /voto registrado \(5 ★\)/i,
    );
    within(group)
      .getAllByRole('button')
      .forEach((btn) => {
        expect(btn).toHaveTextContent('★');
      });
    expect(screen.getByText('4,2 ★ (5)')).toBeInTheDocument();
    expect(mockRefresh).toHaveBeenCalledTimes(1);

    await user.click(
      screen.getByRole('button', { name: /eliminar core silencioso/i }),
    );
    expect(fetchMock).toHaveBeenNthCalledWith(2, '/api/montajes/bld-02', {
      method: 'DELETE',
    });
    expect(screen.queryByText('Core Silencioso')).not.toBeInTheDocument();
  });

  it('permite ordenar por Recientes sin mostrar filtros de precio', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ builds: SAMPLE_BUILDS }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(<SavedBuildsControls initialBuilds={SAMPLE_BUILDS} />);

    expect(screen.queryByRole('button', { name: /precio/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Recientes' }));
    expect(fetchMock).toHaveBeenCalledWith('/api/montajes?orden=recientes');
  });

  it('muestra alerta si falla la red al ordenar o filtrar', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    const user = userEvent.setup();
    render(<SavedBuildsControls initialBuilds={SAMPLE_BUILDS} />);

    await user.click(screen.getByRole('button', { name: 'Recientes' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no se pudo conectar/i,
    );
  });
});
