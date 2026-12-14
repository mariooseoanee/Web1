import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { NavbarShell } from './NavbarShell';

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
