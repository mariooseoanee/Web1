import { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 120;
const LERP_FACTOR = 0.2;
const STUDIO_BG = '#e7e8e7';

function getFrameSrc(index: number): string {
  const clamped = Math.min(Math.max(Math.round(index), 0), FRAME_COUNT - 1);
  const frameNumber = String(clamped + 1).padStart(4, '0');
  return `/images/exploded/frame_${frameNumber}.webp`;
}

function clamp01(value: number): number {
  return Math.min(Math.max(value, 0), 1);
}

function findNearestLoadedFrame(
  frames: Array<HTMLImageElement | null>,
  targetIndex: number,
): HTMLImageElement | null {
  const direct = frames[targetIndex];
  if (direct && direct.complete && direct.naturalWidth > 0) {
    return direct;
  }

  for (let offset = 1; offset < FRAME_COUNT; offset++) {
    const prev = targetIndex - offset;
    if (prev >= 0) {
      const candidate = frames[prev];
      if (candidate && candidate.complete && candidate.naturalWidth > 0) {
        return candidate;
      }
    }
    const next = targetIndex + offset;
    if (next < FRAME_COUNT) {
      const candidate = frames[next];
      if (candidate && candidate.complete && candidate.naturalWidth > 0) {
        return candidate;
      }
    }
  }

  return null;
}

export function ExplodedWatchCanvas() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<Array<HTMLImageElement | null>>(Array(FRAME_COUNT).fill(null));
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) {
      return;
    }

    const context = canvas.getContext('2d', { alpha: false });
    if (!context) {
      return;
    }

    let isDisposed = false;
    let rafId = 0;

    const drawFrame = (frameIndex: number) => {
      const img = findNearestLoadedFrame(framesRef.current, frameIndex);
      const cw = canvas.width;
      const ch = canvas.height;
      if (!img || cw === 0 || ch === 0) {
        return;
      }

      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      if (cw >= ch) {
        context.fillStyle = STUDIO_BG;
        context.fillRect(0, 0, cw, ch);

        const scale = Math.max(cw / iw, ch / ih);
        const drawWidth = iw * scale;
        const drawHeight = ih * scale;
        const dx = (cw - drawWidth) / 2;
        const dy = (ch - drawHeight) / 2;

        context.drawImage(img, dx, dy, drawWidth, drawHeight);
      } else {
        const t = clamp01(frameIndex / (FRAME_COUNT - 1));
        const edgeLuma = Math.round(232 - t * 8);
        const centerLuma = Math.round(239 - t * 8);
        const edgeColor = `rgb(${edgeLuma}, ${edgeLuma}, ${edgeLuma})`;
        const centerColor = `rgb(${centerLuma}, ${centerLuma}, ${centerLuma})`;

        const studioGradient = context.createLinearGradient(0, 0, cw, 0);
        studioGradient.addColorStop(0, edgeColor);
        studioGradient.addColorStop(0.5, centerColor);
        studioGradient.addColorStop(1, edgeColor);
        context.fillStyle = studioGradient;
        context.fillRect(0, 0, cw, ch);

        const scale = Math.min(cw / (iw * 0.54), ch / ih);
        const drawWidth = iw * scale;
        const drawHeight = ih * scale;
        const dx = (cw - drawWidth) / 2;
        const dy = ch - drawHeight;

        context.drawImage(img, dx, dy, drawWidth, drawHeight);

        if (dy > 0) {
          const blendLuma = Math.round((edgeLuma + centerLuma) / 2);
          const seamBlend = context.createLinearGradient(0, dy - 1, 0, dy + 4);
          seamBlend.addColorStop(0, `rgba(${blendLuma}, ${blendLuma}, ${blendLuma}, 0.65)`);
          seamBlend.addColorStop(1, `rgba(${blendLuma}, ${blendLuma}, ${blendLuma}, 0)`);
          context.fillStyle = seamBlend;
          context.fillRect(0, dy - 1, cw, 5);
        }
      }

      lastDrawnFrameRef.current = frameIndex;
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.max(Math.round(rect.width * dpr), 1);
      const nextHeight = Math.max(Math.round(rect.height * dpr), 1);

      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
        drawFrame(Math.round(currentFrameRef.current));
      }
    };

    const tick = () => {
      rafId = 0;
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) < 0.05) {
        currentFrameRef.current = targetFrameRef.current;
      } else {
        currentFrameRef.current += diff * LERP_FACTOR;
        rafId = window.requestAnimationFrame(tick);
      }

      const nextIndex = Math.round(currentFrameRef.current);
      if (nextIndex !== lastDrawnFrameRef.current) {
        drawFrame(nextIndex);
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateFromScroll = () => {
      if (reducedMotion) {
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrolled = Math.max(-rect.top, 0);
      const explodeSpan = Math.max(section.offsetHeight - 2 * window.innerHeight, 1);
      const explodeProgress = clamp01(scrolled / explodeSpan);

      targetFrameRef.current = explodeProgress * (FRAME_COUNT - 1);
      scheduleTick();

      const headerOpacity = clamp01(1 - explodeProgress / 0.28);
      if (headerRef.current) {
        headerRef.current.style.opacity = headerOpacity.toFixed(3);
        headerRef.current.style.transform = `translateY(${((headerOpacity - 1) * 14).toFixed(1)}px)`;
      }

      const exitProgress = clamp01((scrolled - explodeSpan) / Math.max(window.innerHeight, 1));
      if (veilRef.current) {
        veilRef.current.style.opacity = (exitProgress * 0.85).toFixed(3);
      }
      canvas.style.transform = `scale(${(1 - exitProgress * 0.03).toFixed(4)})`;
    };

    const firstImg = new Image();
    firstImg.decoding = 'async';
    firstImg.src = getFrameSrc(0);
    framesRef.current[0] = firstImg;
    firstImg.onload = () => {
      if (!isDisposed && lastDrawnFrameRef.current === -1) {
        drawFrame(0);
      }
    };

    for (let i = 1; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameSrc(i);
      framesRef.current[i] = img;
      img.onload = () => {
        if (!isDisposed && Math.round(currentFrameRef.current) === i) {
          drawFrame(i);
        }
      };
    }

    resizeCanvas();
    updateFromScroll();

    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });

    return () => {
      isDisposed = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', updateFromScroll);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [reducedMotion]);

  return (
    <section
      id="despiece"
      ref={sectionRef}
      aria-label="Despiece mecánico Audemars Piguet"
      className={`relative z-10 bg-studio ${reducedMotion ? 'min-h-[100svh]' : 'min-h-[340svh]'}`}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-studio">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="motion-safe:animate-despiece-llegada block h-full w-full will-change-transform"
        />
        <div
          ref={headerRef}
          aria-hidden="true"
          className="motion-safe:animate-llegada-sutil pointer-events-none absolute inset-x-0 top-0 hidden h-[44svh] flex-col items-center justify-center px-6 pt-8 text-center will-change-transform max-md:portrait:flex"
        >
          <img
            src="/images/Audemars_Piguet_logo-700x193.webp"
            alt=""
            className="h-7 w-auto brightness-0"
          />
          <p className="mt-4 text-xs font-medium tracking-widest text-ink/70 uppercase">
            Le Brassus · 2026
          </p>
          <div className="mt-6 flex flex-col items-center gap-2 text-xs tracking-widest text-ink/55 uppercase">
            <span>Desliza para descubrir</span>
            <span className="h-6 w-px bg-ink/30" />
          </div>
        </div>
        <div
          ref={veilRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 bg-canvas dark:bg-obsidian"
        />
      </div>
    </section>
  );
}
