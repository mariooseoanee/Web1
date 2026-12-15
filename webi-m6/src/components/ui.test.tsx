import '@testing-library/jest-dom/vitest';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  NavbarShell,
  SavedBuildsControls,
  ThemeToggle,
} from '@/components/ClientControls';
import { ConfiguratorWorkbench } from '@/components/ConfiguratorWorkbench';
import {
  DEFAULT_CONFIG,
  calculateMetrics,
  type SavedBuild,
} from '@/lib/chassisData';

const mockRefresh = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    refresh: mockRefresh,
  }),
  usePathname: () => '/',
}));

afterEach(() => {
  cleanup();
});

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

describe('ConfiguratorWorkbench', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('recalcula consumo y muestra advertencia de fuente insuficiente al combinar Ryzen 9, RTX 4080 Super y 550 W', async () => {
    const user = userEvent.setup();
    render(<ConfiguratorWorkbench initialConfig={DEFAULT_CONFIG} />);

    await user.click(screen.getByRole('button', { name: /amd ryzen 9 9950x/i }));
    await user.click(screen.getByRole('button', { name: /rtx 4080 super 16 gb/i }));
    await user.click(screen.getByRole('button', { name: /550 w 80\+ bronze/i }));

    expect(screen.getAllByText(/fuente insuficiente/i).length).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/sube a una fuente superior/i).length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByText(/548\/550 w/i).length).toBeGreaterThan(0);
  });

  it('muestra error de validación accesible al intentar publicar con campos vacíos y no llama a fetch', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);

    const user = userEvent.setup();
    render(<ConfiguratorWorkbench initialConfig={DEFAULT_CONFIG} />);

    await user.click(
      screen.getByRole('button', { name: /publicar en comunidad/i }),
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /al menos 3 caracteres/i,
    );
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('envía POST /api/montajes con la configuración actual y muestra enlace al montaje publicado', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
      json: async () => ({
        id: 'bld-99',
        name: 'Mi PC Estudio',
        author: 'Ada',
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(<ConfiguratorWorkbench initialConfig={DEFAULT_CONFIG} />);

    await user.type(screen.getByLabelText(/nombre del montaje/i), 'Mi PC Estudio');
    await user.type(screen.getByLabelText(/tu nombre/i), 'Ada');
    await user.type(
      screen.getByLabelText(/comentario inicial para la comunidad/i),
      'Comprobar ventiladores frontales',
    );
    await user.click(
      screen.getByRole('button', { name: /publicar en comunidad/i }),
    );

    expect(await screen.findByRole('status')).toHaveTextContent(
      /mi pc estudio.*bld-99/i,
    );
    expect(
      screen.getByRole('link', { name: /ver en comunidad/i }),
    ).toHaveAttribute('href', '/montajes/bld-99');

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('/api/montajes');
    expect(options.method).toBe('POST');
    expect(JSON.parse(String(options.body))).toEqual({
      name: 'Mi PC Estudio',
      author: 'Ada',
      initialNote: 'Comprobar ventiladores frontales',
      config: DEFAULT_CONFIG,
    });
  });

  it('muestra alerta accesible si la API devuelve un error HTTP 500 o falla la red', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => ({ error: 'Error interno del servidor' }),
      }),
    );

    const user = userEvent.setup();
    render(<ConfiguratorWorkbench initialConfig={DEFAULT_CONFIG} />);

    await user.type(screen.getByLabelText(/nombre del montaje/i), 'PC Fallido');
    await user.type(screen.getByLabelText(/tu nombre/i), 'Mario');
    await user.click(
      screen.getByRole('button', { name: /publicar en comunidad/i }),
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /error interno del servidor/i,
    );
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('permite actualizar un montaje existente vía PATCH /api/montajes/[id] tras cambiar componentes', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        id: 'bld-01',
        name: 'Studio Editado',
        author: 'Marta',
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(
      <ConfiguratorWorkbench
        initialConfig={DEFAULT_CONFIG}
        editingBuild={{ id: 'bld-01', name: 'Studio Original', author: 'Marta' }}
      />,
    );

    await user.click(screen.getByRole('button', { name: /64 gb ddr5/i }));
    const nameInput = screen.getByLabelText(/nombre del montaje/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Studio Editado');

    await user.click(
      screen.getByRole('button', { name: /actualizar montaje \(bld-01\)/i }),
    );

    expect(await screen.findByRole('status')).toHaveTextContent(
      /montaje «studio editado» actualizado \(bld-01\)/i,
    );
    expect(fetchMock).toHaveBeenCalledWith('/api/montajes/bld-01', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Studio Editado',
        config: { ...DEFAULT_CONFIG, ram: '64gb' },
      }),
    });
  });
});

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

describe('ThemeToggle', () => {
  afterEach(() => {
    document.documentElement.classList.remove('dark');
    window.localStorage.clear();
  });

  it('cambia de modo oscuro (Stealth Black) a modo claro (Silver Studio) y viceversa', async () => {
    document.documentElement.classList.add('dark');
    window.localStorage.setItem('chassis-theme', 'dark');

    const user = userEvent.setup();
    render(<ThemeToggle />);

    const toggle = screen.getByRole('switch', {
      name: /cambiar a edición clara silver studio/i,
    });
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText('OSC')).toBeInTheDocument();

    await user.click(toggle);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem('chassis-theme')).toBe('light');
    expect(
      screen.getByRole('switch', {
        name: /cambiar a edición oscura stealth black/i,
      }),
    ).toHaveAttribute('aria-checked', 'false');
    expect(screen.getByText('CLR')).toBeInTheDocument();

    await user.click(
      screen.getByRole('switch', {
        name: /cambiar a edición oscura stealth black/i,
      }),
    );

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('chassis-theme')).toBe('dark');
    expect(screen.getByText('OSC')).toBeInTheDocument();
  });
});

function setScrollY(value: number) {
  Object.defineProperty(window, 'scrollY', {
    value,
    writable: true,
    configurable: true,
  });
}

describe('NavbarShell', () => {
  beforeEach(() => {
    setScrollY(0);
  });

  afterEach(() => {
    setScrollY(0);
  });

  it('renderiza los hijos en estado flotante inicial sin bucles de actualización', () => {
    render(
      <NavbarShell>
        <span>CHASSIS // 01</span>
      </NavbarShell>,
    );

    expect(screen.getByText('CHASSIS // 01')).toBeInTheDocument();
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('fixed', 'top-0', 'pt-3');
    expect(header).not.toHaveClass('pt-0');
  });

  it('se fija arriba sin margen al hacer scroll y aplica histéresis al volver', () => {
    render(
      <NavbarShell>
        <span>CHASSIS // 01</span>
      </NavbarShell>,
    );

    const header = screen.getByRole('banner');
    expect(header).toHaveClass('pt-3');

    act(() => {
      setScrollY(40);
      window.dispatchEvent(new Event('scroll'));
    });

    expect(header).toHaveClass('pt-0', 'px-0');
    expect(header).not.toHaveClass('pt-3');

    // Dentro de la banda de histéresis (> 4 px) conserva el estado compacto
    act(() => {
      setScrollY(10);
      window.dispatchEvent(new Event('scroll'));
    });

    expect(header).toHaveClass('pt-0');

    // Por debajo del umbral inferior vuelve al estado flotante inicial
    act(() => {
      setScrollY(0);
      window.dispatchEvent(new Event('scroll'));
    });

    expect(header).toHaveClass('pt-3');
    expect(header).not.toHaveClass('pt-0');
  });
});
