import type { CSSProperties } from 'react';
import type { PixelParticle } from '../../hooks/usePixelTrail';
import styles from './PixelTrailOverlay.module.css';

interface PixelTrailOverlayProps {
  particles: PixelParticle[];
  indicator: 'ON' | 'OFF' | null;
}

interface AmbientPixel {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: string;
}

export function PixelTrailOverlay({ particles, indicator }: PixelTrailOverlayProps) {
  const ambientPixels: AmbientPixel[] = Array.from({ length: 16 }, (_, index) => {
    const seed = (index * 37 + 11) % 100;
    return {
      id: index,
      left: `${seed}%`,
      size: 2 + (index % 3),
      duration: `${11 + (index % 7)}s`,
      delay: `${index * 90}ms`,
      drift: `${((index % 7) - 3) * 3}px`,
      opacity: (0.24 + (index % 6) * 0.04).toFixed(2),
    };
  });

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
