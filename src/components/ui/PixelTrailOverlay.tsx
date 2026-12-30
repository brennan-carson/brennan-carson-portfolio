import { useMemo, type CSSProperties } from 'react';
import type { PixelParticle } from '../../hooks/usePixelTrail';
import styles from './PixelTrailOverlay.module.css';

interface PixelTrailOverlayProps {
  particles: PixelParticle[];
  indicator: 'ON' | 'OFF' | null;
}

export function PixelTrailOverlay({ particles, indicator }: PixelTrailOverlayProps) {
  const ambientPixels = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        id: index,
        left: `${Math.round(Math.random() * 100)}%`,
        size: Math.round(2 + Math.random() * 2),
        duration: `${Math.round(11 + Math.random() * 7)}s`,
        delay: `${Math.round(Math.random() * 1400)}ms`,
        drift: `${Math.round(-10 + Math.random() * 20)}px`,
        opacity: `${(0.24 + Math.random() * 0.26).toFixed(2)}`,
      })),
    [],
  );

  return (
    <>
      <div className={styles.overlay} aria-hidden="true">
        {ambientPixels.map((pixel) => (
          <span
            key={`ambient-${pixel.id}`}
            className={styles.ambientPixel}
            style={
              {
                left: pixel.left,
                width: `${pixel.size}px`,
                height: `${pixel.size}px`,
                '--ambient-duration': pixel.duration,
                '--ambient-delay': pixel.delay,
                '--ambient-drift': pixel.drift,
                '--ambient-opacity': pixel.opacity,
              } as CSSProperties
            }
          />
        ))}
        {particles.map((particle) => (
          <span
            key={particle.id}
            className={styles.particle}
            style={
              {
                left: `${particle.x}px`,
                top: `${particle.y}px`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                '--lifetime': `${particle.lifetime}ms`,
                '--dx': `${particle.dx}px`,
                '--dy': `${particle.dy}px`,
                '--particle-color': particle.color,
                '--start-opacity': `${particle.opacity}`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      {indicator && (
        <p className={styles.indicator} aria-live="polite">
          PIXEL TRAIL: {indicator}
        </p>
      )}
    </>
  );
}
