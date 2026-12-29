import { TerminalPrompt } from '../components/ui/TerminalPrompt';
import { RetroNav } from '../components/navigation/RetroNav';
import { SocialIcons } from '../components/ui/SocialIcons';
import { PixelTrailOverlay } from '../components/ui/PixelTrailOverlay';
import { usePixelTrail } from '../hooks/usePixelTrail';
import styles from './HomePage.module.css';

export function HomePage() {
  const { particles, indicator } = usePixelTrail();

  return (
    <div className={styles.page}>
      <PixelTrailOverlay particles={particles} indicator={indicator} />
      <TerminalPrompt />

      <section className={styles.hero}>
        <h1 className={styles.name}>Brennan Carson</h1>
        <p className={styles.title}>Software Engineer</p>
        <p className={styles.description}>Building reliable systems and useful software.</p>
      </section>

      <RetroNav showPrompt={true} />
      <SocialIcons />
    </div>
  );
}
