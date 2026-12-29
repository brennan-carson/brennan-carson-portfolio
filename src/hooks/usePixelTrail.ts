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
}

interface UsePixelTrailResult {
  indicator: IndicatorState;
  particles: PixelParticle[];
}

const TRAIL_INTERVAL_MS = 16;
const MAX_PARTICLES = 120;
const INDICATOR_DURATION_MS = 900;

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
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

  const spawnParticle = useCallback((x: number, y: number, spread: number) => {
    const lifetime = Math.round(randomBetween(320, 620));
    const particle: PixelParticle = {
      id: particleIdRef.current++,
      x,
      y,
      size: Math.round(randomBetween(3, 5)),
      lifetime,
      dx: randomBetween(-spread, spread),
      dy: randomBetween(-spread, spread),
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
        spawnParticle(x + randomBetween(-6, 6), y + randomBetween(-6, 6), 10);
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
      spawnParticle(event.clientX, event.clientY, 2);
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
