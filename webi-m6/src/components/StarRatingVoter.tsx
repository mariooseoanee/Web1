'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { SavedBuild } from '@/types/chassis';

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
