import { TerminalPrompt } from '../components/ui/TerminalPrompt';
import { RetroNav } from '../components/navigation/RetroNav';
import { SocialIcons } from '../components/ui/SocialIcons';
import styles from './HomePage.module.css';

export function HomePage() {
  return (
    <div className={styles.page}>
      <TerminalPrompt />

      <section className={styles.hero}>
        <h1 className={styles.name}>Brennan Carson</h1>
        <p className={styles.title}>Software Engineer</p>
        <p className={styles.description}>Building reliable systems and useful software.</p>
      </section>

      <RetroNav showPrompt={false} />
      <SocialIcons />
    </div>
  );
}
