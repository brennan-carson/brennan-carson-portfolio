import { useCallback, useEffect, useRef, useState } from 'react';

type IndicatorState = 'ON' | 'OFF' | null;

export interface PixelParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  lifetime: number;
  dx: number;
  dy: number;
  opacity: number;
  color: string;
}

interface UsePixelTrailResult {
  indicator: IndicatorState;
  particles: PixelParticle[];
}

const TRAIL_INTERVAL_MS = 16;
const MAX_PARTICLES = 120;
const INDICATOR_DURATION_MS = 900;
const TRAIL_SHADES = ['#5f8d5f', '#699669', '#6f9c6f', '#77a477', '#7aa87a', '#82b282', '#8bbc8b'];
const BURST_SHADES = ['#739f73', '#7aa87a', '#82b282', '#8bbc8b', '#93c593'];

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function randomItem<T>(items: readonly T[], fallback: T) {
  return items[Math.floor(Math.random() * items.length)] ?? fallback;
}

export function usePixelTrail(): UsePixelTrailResult {
  const [enabled, setEnabled] = useState(false);
  const [indicator, setIndicator] = useState<IndicatorState>(null);
  const [particles, setParticles] = useState<PixelParticle[]>([]);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }

    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [touchInput, setTouchInput] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    if (typeof window.matchMedia !== 'function') {
      return 'ontouchstart' in window;
    }

    return window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  });

  const particleIdRef = useRef(0);
  const trailTickRef = useRef(0);
  const indicatorTimeoutRef = useRef<number | null>(null);
  const particleTimeoutsRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');

    const syncMotionPreference = () => {
      setReducedMotion(mediaQuery.matches);
    };
    const syncTouchInput = () => {
      setTouchInput(coarsePointer.matches || 'ontouchstart' in window);
    };

    syncMotionPreference();
    syncTouchInput();

    mediaQuery.addEventListener('change', syncMotionPreference);
    coarsePointer.addEventListener('change', syncTouchInput);

    return () => {
      mediaQuery.removeEventListener('change', syncMotionPreference);
      coarsePointer.removeEventListener('change', syncTouchInput);
    };
  }, []);

  useEffect(() => {
    const activeTimeouts = particleTimeoutsRef.current;

    return () => {
      if (indicatorTimeoutRef.current !== null) {
        window.clearTimeout(indicatorTimeoutRef.current);
      }

      for (const timeout of activeTimeouts) {
        window.clearTimeout(timeout);
      }
      activeTimeouts.clear();
    };
  }, []);

  const scheduleIndicatorReset = useCallback(() => {
    if (indicatorTimeoutRef.current !== null) {
      window.clearTimeout(indicatorTimeoutRef.current);
    }

    indicatorTimeoutRef.current = window.setTimeout(() => {
      setIndicator(null);
      indicatorTimeoutRef.current = null;
    }, INDICATOR_DURATION_MS);
  }, []);

  const spawnParticle = useCallback((x: number, y: number, spread: number, burst = false) => {
    const lifetime = burst
      ? Math.round(randomBetween(520, 860))
      : Math.round(randomBetween(420, 760));
    const isLarge = Math.random() < 0.2;
    const particle: PixelParticle = {
      id: particleIdRef.current++,
      x,
      y,
      size: isLarge ? Math.round(randomBetween(10, 13)) : Math.round(randomBetween(7, 9)),
      lifetime,
      dx: randomBetween(-spread, spread),
      dy: randomBetween(-spread, spread),
      opacity: burst ? randomBetween(0.85, 1) : randomBetween(0.72, 0.96),
      color: burst
        ? randomItem(BURST_SHADES, BURST_SHADES[0] ?? '#7aa87a')
        : randomItem(TRAIL_SHADES, TRAIL_SHADES[0] ?? '#7aa87a'),
    };

    setParticles((previous) => {
      const next = [...previous, particle];
      return next.length > MAX_PARTICLES ? next.slice(next.length - MAX_PARTICLES) : next;
    });

    const timeout = window.setTimeout(() => {
      setParticles((previous) => previous.filter((item) => item.id !== particle.id));
      particleTimeoutsRef.current.delete(timeout);
    }, lifetime);

    particleTimeoutsRef.current.add(timeout);
  }, []);

  const spawnBurst = useCallback(
    (x: number, y: number, count: number) => {
      for (let index = 0; index < count; index += 1) {
        spawnParticle(x + randomBetween(-6, 6), y + randomBetween(-6, 6), 10, true);
      }
    },
    [spawnParticle],
  );

  const handleMouseMove = useCallback(
    (event: MouseEvent) => {
      if (!enabled || reducedMotion || touchInput) {
        return;
      }

      const now = performance.now();
      if (now - trailTickRef.current < TRAIL_INTERVAL_MS) {
        return;
      }

      trailTickRef.current = now;
      const trailCount = Math.random() < 0.6 ? 2 : 3;
      for (let index = 0; index < trailCount; index += 1) {
        spawnParticle(
          event.clientX + randomBetween(-3, 3),
          event.clientY + randomBetween(-3, 3),
          2,
        );
      }
    },
    [enabled, reducedMotion, spawnParticle, touchInput],
  );

  const handleClick = useCallback(
    (event: MouseEvent) => {
      if (reducedMotion || touchInput) {
        return;
      }

      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('a, button, input, textarea, select, option, summary, [role="button"]')
      ) {
        return;
      }

      setEnabled((previous) => {
        const next = !previous;
        setIndicator(next ? 'ON' : 'OFF');
        scheduleIndicatorReset();

        if (next) {
          spawnBurst(event.clientX, event.clientY, 8);
        }

        return next;
      });
    },
    [reducedMotion, scheduleIndicatorReset, spawnBurst, touchInput],
  );

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, [handleClick, handleMouseMove]);

  return {
    indicator,
    particles,
  };
}
