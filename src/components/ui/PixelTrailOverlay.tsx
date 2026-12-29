import type { CSSProperties } from 'react';
import type { PixelParticle } from '../../hooks/usePixelTrail';
import styles from './PixelTrailOverlay.module.css';

interface PixelTrailOverlayProps {
  particles: PixelParticle[];
  indicator: 'ON' | 'OFF' | null;
}

export function PixelTrailOverlay({ particles, indicator }: PixelTrailOverlayProps) {
  return (
    <>
      <div className={styles.overlay} aria-hidden="true">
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
