import { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 114;
const LERP_FACTOR = 0.2;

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
  const backdropRef = useRef<HTMLDivElement>(null);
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

    const context = canvas.getContext('2d');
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

      context.clearRect(0, 0, cw, ch);

      if (cw >= ch) {
        const scale = Math.max(cw / iw, ch / ih);
        const drawWidth = iw * scale;
        const drawHeight = ih * scale;
        const dx = (cw - drawWidth) / 2;
        const dy = (ch - drawHeight) / 2;

        context.drawImage(img, dx, dy, drawWidth, drawHeight);
      } else {
        const scale = Math.min(cw / (iw * 0.52), ch / ih);
        const drawWidth = iw * scale;
        const drawHeight = ih * scale;
        const dx = cw / 2 - drawWidth * 0.495;
        const dy = Math.max(ch - drawHeight - ch * 0.06, 0);

        context.drawImage(img, dx, dy, drawWidth, drawHeight);

        context.save();
        context.globalCompositeOperation = 'destination-out';

        if (dy > 0) {
          const featherHeight = drawHeight * 0.25;
          const topMist = context.createLinearGradient(0, dy - 2, 0, dy + featherHeight);
          topMist.addColorStop(0, 'rgba(0, 0, 0, 1)');
          topMist.addColorStop(0.16, 'rgba(0, 0, 0, 0.98)');
          topMist.addColorStop(0.36, 'rgba(0, 0, 0, 0.78)');
          topMist.addColorStop(0.6, 'rgba(0, 0, 0, 0.38)');
          topMist.addColorStop(0.82, 'rgba(0, 0, 0, 0.1)');
          topMist.addColorStop(1, 'rgba(0, 0, 0, 0)');
          context.fillStyle = topMist;
          context.fillRect(0, dy - 2, cw, featherHeight + 2);
        }

        const bottomEdge = dy + drawHeight;
        if (bottomEdge < ch) {
          const bottomFeather = drawHeight * 0.15;
          const bottomMist = context.createLinearGradient(
            0,
            bottomEdge - bottomFeather,
            0,
            bottomEdge + 2,
          );
          bottomMist.addColorStop(0, 'rgba(0, 0, 0, 0)');
          bottomMist.addColorStop(0.35, 'rgba(0, 0, 0, 0.22)');
          bottomMist.addColorStop(0.72, 'rgba(0, 0, 0, 0.78)');
          bottomMist.addColorStop(0.92, 'rgba(0, 0, 0, 0.98)');
          bottomMist.addColorStop(1, 'rgba(0, 0, 0, 1)');
          context.fillStyle = bottomMist;
          context.fillRect(0, bottomEdge - bottomFeather, cw, bottomFeather + 2);
        }

        context.restore();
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

      if (backdropRef.current) {
        backdropRef.current.style.transform = `scale(${(1 + explodeProgress * 0.06).toFixed(4)})`;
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
      className={`relative z-10 bg-studio ${reducedMotion ? 'min-h-svh' : 'min-h-[340svh]'}`}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-studio">
        <div
          ref={backdropRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden items-center justify-center px-6 will-change-transform md:flex lg:px-10"
        >
          <img
            src="/images/ap-wordmark-backdrop.webp"
            alt=""
            className="motion-safe:animate-llegada w-full max-w-[92vw] object-contain opacity-95 select-none xl:max-w-[1480px]"
          />
        </div>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="motion-safe:animate-despiece-llegada relative z-10 block h-full w-full will-change-transform"
        />
        <div
          aria-hidden="true"
          className="motion-safe:animate-llegada-sutil pointer-events-none absolute inset-x-0 top-0 z-20 hidden h-[38svh] flex-col items-center justify-center px-6 pt-8 text-center max-md:portrait:flex"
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
          className="pointer-events-none absolute inset-0 z-30 bg-canvas dark:bg-obsidian"
        />
      </div>
    </section>
  );
}