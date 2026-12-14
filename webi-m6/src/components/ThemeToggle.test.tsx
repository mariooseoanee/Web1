import { afterEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeToggle } from '@/components/ThemeToggle';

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
