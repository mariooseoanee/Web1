import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfiguratorWorkbench } from '@/components/ConfiguratorWorkbench';
import { DEFAULT_CONFIG } from '@/lib/chassisData';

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
