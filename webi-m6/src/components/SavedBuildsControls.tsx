'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { StarRatingVoter } from '@/components/StarRatingVoter';
import {
  CPU_OPTIONS,
  GPU_OPTIONS,
  PSU_OPTIONS,
  RAM_OPTIONS,
  findOption,
  formatEuro,
} from '@/lib/chassisData';
import type { CommunitySort, SavedBuild } from '@/types/chassis';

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
                  className={`cursor-pointer rounded-[2px] px-3 py-1.5 font-mono text-xs transition-colors duration-150 ${active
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
                  className={`cursor-pointer rounded-[2px] px-2.5 py-1.5 font-mono text-xs transition-colors duration-150 ${active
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
                className={`flex flex-col justify-between rounded-[2px] border p-5 ${isTop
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
