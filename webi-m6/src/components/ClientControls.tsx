'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  useActionState,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { useFormStatus } from 'react-dom';
import {
  addWorkshopNoteAction,
  type NoteFormState,
} from '@/app/montajes/[id]/actions';
import {
  CPU_OPTIONS,
  GPU_OPTIONS,
  PSU_OPTIONS,
  RAM_OPTIONS,
  buildQuoteText,
  findOption,
  formatEuro,
  type BuildConfig,
  type CommunitySort,
  type SavedBuild,
  type ThemeMode,
} from '@/lib/chassisData';

/**
 * Contenedor fijo de la barra de navegación.
 * Usa `fixed` + un espaciador constante para evitar bucles de layout al
 * compactar el padding superior cuando se hace scroll.
 */
export function NavbarShell({ children }: { children: ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((prev) => (prev ? window.scrollY > 4 : window.scrollY > 20));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[padding] duration-200 ${
          isScrolled ? 'px-0 pt-0' : 'px-3 pt-3 sm:px-6 lg:px-8'
        }`}
      >
        <div
          className={`backdrop-blur-md transition-colors duration-200 ${
            isScrolled
              ? 'w-full border-b border-studio-line/85 bg-studio-panel/78 px-4 sm:px-6 lg:px-8 dark:border-stealth-line/85 dark:bg-stealth-panel/78'
              : 'mx-auto max-w-7xl rounded-md border border-studio-line/85 bg-studio-panel/88 px-4 shadow-[0_8px_28px_-12px_rgba(20,20,19,0.14)] dark:border-stealth-line/85 dark:bg-stealth-panel/85 dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.65)]'
          }`}
        >
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3">
            {children}
          </div>
        </div>
      </header>
      <div aria-hidden="true" className="h-[68px] shrink-0" />
    </>
  );
}

const NAV_ITEMS = [
  { href: '/', label: 'Configurador', matchExact: true },
  { href: '/equipos', label: 'Equipos', matchExact: false },
  { href: '/montajes', label: 'Comunidad', matchExact: false },
  { href: '/comparar', label: 'Comparar', matchExact: false },
  { href: '/componentes', label: 'Piezas', matchExact: false },
] as const;

export function NavLinks() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function isActive(href: string, matchExact: boolean): boolean {
    if (matchExact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <nav
        aria-label="Navegación principal"
        className="hidden md:order-2 md:flex items-center gap-1 rounded-sm border border-studio-line/80 bg-studio-surface/85 p-1 dark:border-stealth-line dark:bg-stealth-bg/85"
      >
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href, item.matchExact);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`whitespace-nowrap rounded-[3px] px-3.5 py-1.5 text-xs font-semibold tracking-tight transition-colors duration-150 ${
                active
                  ? 'bg-studio-ink text-studio-bg shadow-xs dark:bg-stealth-ink dark:text-stealth-bg'
                  : 'text-studio-muted hover:bg-studio-panel/70 hover:text-studio-ink dark:text-stealth-muted dark:hover:bg-stealth-panel/70 dark:hover:text-stealth-ink'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="relative order-1 md:hidden">
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-studio-line bg-studio-surface px-3 py-1.5 font-mono text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-surface dark:text-stealth-ink dark:hover:border-stealth-ink"
        >
          <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
        </button>

        {menuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Navegación móvil"
            className="absolute left-0 top-full z-50 mt-2.5 w-48 rounded-md border border-studio-line bg-studio-panel p-1.5 shadow-lg dark:border-stealth-line dark:bg-stealth-panel"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href, item.matchExact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-[3px] px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-studio-ink text-studio-bg dark:bg-stealth-ink dark:text-stealth-bg'
                      : 'text-studio-ink hover:bg-studio-surface dark:text-stealth-ink dark:hover:bg-stealth-surface'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </>
  );
}

const THEME_EVENT = 'chassis-theme-change';

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getServerThemeSnapshot(): ThemeMode {
  return 'light';
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const isDark = theme === 'dark';

  function handleToggle() {
    const root = document.documentElement;
    const currentlyDark = root.classList.contains('dark');
    const next: ThemeMode = currentlyDark ? 'light' : 'dark';
    root.classList.toggle('dark', next === 'dark');
    try {
      window.localStorage.setItem('chassis-theme', next);
    } catch {
      // Ignorar si localStorage no está disponible
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <div className="flex shrink-0 items-center gap-2.5">
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={
          isDark
            ? 'Cambiar a edición clara Silver Studio'
            : 'Cambiar a edición oscura Stealth Black'
        }
        onClick={handleToggle}
        className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-studio-line bg-studio-surface/85 px-2.5 py-1 text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-surface/85 dark:text-stealth-ink dark:hover:border-stealth-ink"
      >
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-4 items-center justify-center text-amber dark:text-stealth-cobalt"
        >
          {isDark ? (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
              <path d="M6.2 1.8a6.2 6.2 0 1 0 8 8 5.2 5.2 0 0 1-8-8Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="8" r="2.8" />
              <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" strokeLinecap="round" />
            </svg>
          )}
        </span>
        <span className="font-mono text-[11px]">
          {isDark ? 'OSC' : 'CLR'}
        </span>
        <span
          aria-hidden="true"
          className="relative inline-flex h-4 w-7 items-center rounded-full border border-studio-line bg-studio-panel p-0.5 dark:border-stealth-line dark:bg-stealth-bg"
        >
          <span
            className={`h-2.5 w-2.5 rounded-full transition-transform duration-200 ${
              isDark
                ? 'translate-x-3 bg-stealth-cobalt'
                : 'translate-x-0 bg-amber'
            }`}
          />
        </span>
      </button>
    </div>
  );
}

interface DownloadQuoteButtonProps {
  title: string;
  config: BuildConfig;
  author?: string;
  filename?: string;
}

export function DownloadQuoteButton({
  title,
  config,
  author,
  filename = 'CHASSIS-01-Ficha-Montaje.txt',
}: DownloadQuoteButtonProps) {
  const [downloaded, setDownloaded] = useState(false);

  function handleDownload() {
    const content = buildQuoteText(title, config, author);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-studio-line bg-studio-panel px-4 py-2.5 font-mono text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-panel dark:text-stealth-ink dark:hover:border-stealth-ink"
    >
      {downloaded ? 'Ficha descargada ✓' : 'Descargar ficha (.txt)'}
    </button>
  );
}

interface StarRatingVoterProps {
  buildId: string;
  averageRating: number;
  ratingCount: number;
  onRated?: (updated: SavedBuild) => void;
  onError?: (message: string) => void;
}

export function StarRatingVoter({
  buildId,
  averageRating,
  ratingCount,
  onRated,
  onError,
}: StarRatingVoterProps) {
  const router = useRouter();
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [votedStars, setVotedStars] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const safeAverage = Number.isFinite(averageRating) ? averageRating : 0;
  const safeCount = Number.isFinite(ratingCount) ? ratingCount : 0;
  const displayedStars = votedStars !== null ? votedStars : (hoveredStar ?? 0);

  async function handleVote(stars: number) {
    if (isSubmitting || votedStars !== null) return;
    setIsSubmitting(true);
    setLocalError(null);

    try {
      const response = await fetch(`/api/montajes/${buildId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ addStars: stars }),
      });

      const payload = (await response.json()) as SavedBuild & { error?: string };
      if (!response.ok) {
        const msg =
          payload.error ??
          `No se pudo registrar el voto (HTTP ${response.status}).`;
        setLocalError(msg);
        onError?.(msg);
        return;
      }

      setVotedStars(stars);
      onRated?.(payload);
      router.refresh();
    } catch {
      const msg = 'Error de red al enviar tu valoración por estrellas.';
      setLocalError(msg);
      onError?.(msg);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label={`Valorar montaje ${buildId} con estrellas`}
          className="inline-flex items-center gap-0.5"
          onMouseLeave={() => setHoveredStar(null)}
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const active = star <= displayedStars;
            return (
              <button
                key={star}
                type="button"
                disabled={isSubmitting || votedStars !== null}
                aria-label={`Dar ${star} ${star === 1 ? 'estrella' : 'estrellas'}`}
                onMouseEnter={() => setHoveredStar(star)}
                onClick={() => void handleVote(star)}
                className={`cursor-pointer px-0.5 text-base leading-none transition-colors duration-150 disabled:cursor-default ${
                  active
                    ? 'text-amber dark:text-stealth-amber'
                    : 'text-studio-muted/75 hover:text-amber dark:text-stealth-muted/75 dark:hover:text-stealth-amber'
                }`}
              >
                {active ? '★' : '☆'}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs tabular-nums text-studio-ink dark:text-stealth-ink">
          {safeCount === 0
            ? 'Sin votos aún'
            : `${safeAverage.toFixed(1).replace('.', ',')} ★ (${safeCount})`}
        </span>
      </div>

      {votedStars !== null && (
        <p
          role="status"
          className="font-mono text-[11px] text-led-ok dark:text-led-ok-dark"
        >
          ¡Voto registrado ({votedStars} ★)!
        </p>
      )}

      {localError && (
        <p
          role="alert"
          className="font-mono text-[11px] text-red-600 dark:text-red-400"
        >
          {localError}
        </p>
      )}
    </div>
  );
}

interface SavedBuildsControlsProps {
  initialBuilds: SavedBuild[];
}

export function SavedBuildsControls({
  initialBuilds,
}: SavedBuildsControlsProps) {
  const router = useRouter();
  const [builds, setBuilds] = useState<SavedBuild[]>(initialBuilds);
  const [sortOrder, setSortOrder] = useState<CommunitySort>('mejores');
  const [minStars, setMinStars] = useState<'todas' | '4' | '4.5'>('todas');
  const [query, setQuery] = useState('');
  const [loadingList, setLoadingList] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function refreshFromApi(
    nextSort: CommunitySort = sortOrder,
    nextMinStars: 'todas' | '4' | '4.5' = minStars,
    nextQuery: string = query,
  ) {
    setErrorMsg(null);
    setLoadingList(true);
    try {
      const params = new URLSearchParams();
      params.set('orden', nextSort);
      if (nextMinStars !== 'todas') params.set('minEstrellas', nextMinStars);
      if (nextQuery.trim()) params.set('q', nextQuery.trim());

      const response = await fetch(`/api/montajes?${params.toString()}`);
      const data = (await response.json()) as {
        builds?: SavedBuild[];
        error?: string;
      };

      if (!response.ok || !data.builds) {
        setErrorMsg(
          data.error ??
            `Error al consultar el catálogo de comunidad (HTTP ${response.status}).`,
        );
        return;
      }
      setBuilds(data.builds);
    } catch {
      setErrorMsg('No se pudo conectar con /api/montajes.');
    } finally {
      setLoadingList(false);
    }
  }

  async function handleSortChange(nextSort: CommunitySort) {
    setSortOrder(nextSort);
    await refreshFromApi(nextSort, minStars, query);
  }

  async function handleMinStarsChange(nextMinStars: 'todas' | '4' | '4.5') {
    setMinStars(nextMinStars);
    await refreshFromApi(sortOrder, nextMinStars, query);
  }

  function handleBuildRated(updated: SavedBuild) {
    setBuilds((prev) => {
      const next = prev.map((item) => (item.id === updated.id ? updated : item));
      if (sortOrder === 'mejores') {
        return [...next].sort((a, b) => {
          if (b.averageRating !== a.averageRating) {
            return b.averageRating - a.averageRating;
          }
          return b.ratingCount - a.ratingCount;
        });
      }
      return next;
    });
  }

  async function handleDelete(id: string) {
    setErrorMsg(null);
    setBusyId(id);

    try {
      const response = await fetch(`/api/montajes/${id}`, {
        method: 'DELETE',
      });
      const payload = (await response.json()) as {
        deleted?: boolean;
        error?: string;
      };

      if (!response.ok) {
        setErrorMsg(
          payload.error ??
            `No se pudo eliminar el montaje (HTTP ${response.status}).`,
        );
        return;
      }

      setBuilds((prev) => prev.filter((item) => item.id !== id));
      router.refresh();
    } catch {
      setErrorMsg('Error de red al eliminar el montaje.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-[2px] border border-studio-line bg-studio-panel p-4 lg:flex-row lg:items-center lg:justify-between dark:border-stealth-line dark:bg-stealth-panel">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Ordenar montajes de la comunidad"
            className="inline-flex flex-wrap gap-1 rounded-[2px] border border-studio-line bg-studio-surface p-1 dark:border-stealth-line dark:bg-stealth-surface"
          >
            {(
              [
                { id: 'mejores', label: 'Mejores valorados' },
                { id: 'recientes', label: 'Recientes' },
              ] as const
            ).map((option) => {
              const active = sortOrder === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => void handleSortChange(option.id)}
                  className={`cursor-pointer rounded-[2px] px-3 py-1.5 font-mono text-xs transition-colors duration-150 ${
                    active
                      ? 'bg-studio-panel font-semibold text-studio-ink dark:bg-stealth-panel dark:text-stealth-ink'
                      : 'text-studio-muted hover:text-studio-ink dark:text-stealth-muted dark:hover:text-stealth-ink'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filtrar por valoración mínima"
            className="inline-flex gap-1 rounded-[2px] border border-studio-line bg-studio-surface p-1 dark:border-stealth-line dark:bg-stealth-surface"
          >
            {(
              [
                { id: 'todas', label: 'Todas' },
                { id: '4', label: '4+ ★' },
                { id: '4.5', label: '4,5+ ★' },
              ] as const
            ).map((option) => {
              const active = minStars === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => void handleMinStarsChange(option.id)}
                  className={`cursor-pointer rounded-[2px] px-2.5 py-1.5 font-mono text-xs transition-colors duration-150 ${
                    active
                      ? 'bg-studio-panel font-semibold text-studio-ink dark:bg-stealth-panel dark:text-stealth-ink'
                      : 'text-studio-muted hover:text-studio-ink dark:text-stealth-muted dark:hover:text-stealth-ink'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void refreshFromApi(sortOrder, minStars, query);
          }}
          className="flex flex-1 gap-2 lg:max-w-xs"
        >
          <label htmlFor="comunidad-search" className="sr-only">
            Buscar montaje por nombre o autor
          </label>
          <input
            id="comunidad-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar montaje o autor..."
            className="w-full rounded-[2px] border border-studio-line bg-studio-bg px-3 py-1.5 text-sm text-studio-ink placeholder:text-studio-muted/70 focus:border-signal focus:outline-none dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:placeholder:text-stealth-muted/70 dark:focus:border-stealth-signal"
          />
          <button
            type="submit"
            disabled={loadingList}
            className="cursor-pointer rounded-[2px] border border-studio-ink bg-transparent px-3 py-1.5 font-mono text-xs font-medium text-studio-ink transition-colors duration-150 hover:bg-studio-ink hover:text-studio-bg disabled:opacity-60 dark:border-stealth-ink dark:text-stealth-ink dark:hover:bg-stealth-ink dark:hover:text-stealth-bg"
          >
            {loadingList ? 'Buscando…' : 'Filtrar'}
          </button>
        </form>
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="rounded-[2px] border border-red-600/50 bg-red-600/10 px-4 py-3 font-mono text-xs text-red-700 dark:border-red-500/50 dark:bg-red-500/10 dark:text-red-300"
        >
          {errorMsg}
        </p>
      )}

      {builds.length === 0 ? (
        <div className="rounded-[2px] border border-studio-line bg-studio-panel p-8 text-center dark:border-stealth-line dark:bg-stealth-panel">
          <p className="text-sm text-studio-muted dark:text-stealth-muted">
            No hay montajes de la comunidad que coincidan con el filtro actual.
          </p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-[2px] bg-signal px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
          >
            Publicar primer montaje
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {builds.map((build, idx) => {
            const cpu = findOption(CPU_OPTIONS, build.config.cpu);
            const gpu = findOption(GPU_OPTIONS, build.config.gpu);
            const ram = findOption(RAM_OPTIONS, build.config.ram);
            const psu = findOption(PSU_OPTIONS, build.config.psu);
            const isBusy = busyId === build.id;
            const isTop = sortOrder === 'mejores' && idx === 0 && build.ratingCount > 0;

            return (
              <article
                key={build.id}
                className={`flex flex-col justify-between rounded-[2px] border p-5 ${
                  isTop
                    ? 'border-amber border-t-2 border-t-amber bg-studio-panel dark:border-stealth-amber dark:border-t-stealth-amber dark:bg-stealth-panel'
                    : 'border-studio-line border-t-2 border-t-cobalt/65 bg-studio-panel dark:border-stealth-line dark:border-t-stealth-cobalt/65 dark:bg-stealth-panel'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-studio-line pb-3 dark:border-stealth-line">
                    <span className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
                      {sortOrder === 'mejores' ? `#${idx + 1} — ` : ''}
                      {build.author}
                    </span>
                    <span className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
                      {build.id.toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-baseline justify-between gap-2">
                    <h3 className="text-xl font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
                      {build.name}
                    </h3>
                    <span className="font-mono text-xl font-semibold tracking-tight tabular-nums text-studio-ink dark:text-stealth-ink">
                      {formatEuro(build.metrics.totalPrice)}
                    </span>
                  </div>

                  <p className="mt-1 font-mono text-xs text-signal dark:text-stealth-signal">
                    {build.metrics.profileTitle}
                  </p>

                  <p className="mt-2 font-mono text-xs text-studio-muted dark:text-stealth-muted">
                    {cpu.name} / {gpu.name} / {ram.name} / {psu.name} ({build.metrics.totalTdp} W)
                  </p>

                  <div className="mt-4 border-t border-studio-line pt-3 dark:border-stealth-line">
                    <StarRatingVoter
                      buildId={build.id}
                      averageRating={build.averageRating}
                      ratingCount={build.ratingCount}
                      onRated={handleBuildRated}
                      onError={setErrorMsg}
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-studio-line pt-3.5 dark:border-stealth-line">
                  <Link
                    href={`/montajes/${build.id}`}
                    className="rounded-[2px] border border-studio-ink bg-transparent px-3.5 py-1.5 font-mono text-xs font-semibold text-studio-ink transition-colors duration-150 hover:bg-studio-ink hover:text-studio-bg dark:border-stealth-ink dark:text-stealth-ink dark:hover:bg-stealth-ink dark:hover:text-stealth-bg"
                  >
                    Ver ficha
                  </Link>

                  <button
                    type="button"
                    disabled={isBusy}
                    aria-label={`Eliminar ${build.name}`}
                    onClick={() => void handleDelete(build.id)}
                    className="cursor-pointer rounded-[2px] border border-studio-line px-2.5 py-1.5 font-mono text-xs text-studio-muted transition-colors duration-150 hover:border-red-600 hover:text-red-600 disabled:opacity-50 dark:border-stealth-line dark:text-stealth-muted dark:hover:border-red-400 dark:hover:text-red-400"
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SubmitNoteButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="cursor-pointer rounded-[2px] bg-signal px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover disabled:cursor-not-allowed disabled:opacity-60 dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
    >
      {pending ? 'Publicando…' : 'Publicar comentario'}
    </button>
  );
}

const INITIAL_NOTE_STATE: NoteFormState = {
  status: 'idle',
  message: '',
  fields: {
    author: '',
    text: '',
  },
};

export function WorkshopNoteForm({ buildId }: { buildId: string }) {
  const boundAction = addWorkshopNoteAction.bind(null, buildId);
  const [state, formAction] = useActionState(boundAction, INITIAL_NOTE_STATE);

  return (
    <form
      action={formAction}
      className="rounded-[2px] border border-studio-line bg-studio-panel p-4 dark:border-stealth-line dark:bg-stealth-panel"
    >
      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
        Dejar comentario en este montaje
      </h3>

      <div className="mt-3 space-y-3">
        <div>
          <label
            htmlFor="note-author"
            className="block font-mono text-xs text-studio-muted dark:text-stealth-muted"
          >
            Tu nombre
          </label>
          <input
            id="note-author"
            name="author"
            type="text"
            defaultValue={state.fields.author}
            placeholder="Ej. Sofía M."
            className="mt-1 w-full rounded-[2px] border border-studio-line bg-studio-bg px-3 py-2 text-sm text-studio-ink placeholder:text-studio-muted/70 focus:border-signal focus:outline-none dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:placeholder:text-stealth-muted/70 dark:focus:border-stealth-signal"
          />
        </div>

        <div>
          <label
            htmlFor="note-text"
            className="block font-mono text-xs text-studio-muted dark:text-stealth-muted"
          >
            Opinión o sugerencia
          </label>
          <textarea
            id="note-text"
            name="text"
            rows={3}
            defaultValue={state.fields.text}
            placeholder="Ej. Muy buena relación consumo/rendimiento para 1440p."
            className="mt-1 w-full rounded-[2px] border border-studio-line bg-studio-bg px-3 py-2 text-sm text-studio-ink placeholder:text-studio-muted/70 focus:border-signal focus:outline-none dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:placeholder:text-stealth-muted/70 dark:focus:border-stealth-signal"
          />
        </div>
      </div>

      {state.message && (
        <p
          role={state.status === 'error' ? 'alert' : 'status'}
          className={`mt-3 rounded-[2px] border px-3 py-2 font-mono text-xs ${
            state.status === 'error'
              ? 'border-red-600/50 bg-red-600/10 text-red-700 dark:border-red-500/50 dark:bg-red-500/10 dark:text-red-300'
              : 'border-led-ok/50 bg-led-ok/10 text-studio-ink dark:border-led-ok-dark/50 dark:bg-led-ok-dark/10 dark:text-stealth-ink'
          }`}
        >
          {state.message}
        </p>
      )}

      <div className="mt-3 flex justify-end">
        <SubmitNoteButton />
      </div>
    </form>
  );
}
