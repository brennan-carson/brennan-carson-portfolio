import { Link } from 'react-router-dom';
import styles from './RetroNav.module.css';

interface RetroNavProps {
  showPrompt?: boolean;
}

export function RetroNav({ showPrompt = true }: RetroNavProps) {
  return (
    <nav className={styles.nav} aria-label="Main navigation">
      {showPrompt && <span className={styles.prompt}>&gt;</span>}
      <ul className={styles.links}>
        <li>
          <Link to="/about" className={styles.link}>
            <span className={styles.bracket}>[</span> about me{' '}
            <span className={styles.bracket}>]</span>
          </Link>
        </li>
        <li>
          <Link to="/projects" className={styles.link}>
            <span className={styles.bracket}>[</span> projects{' '}
            <span className={styles.bracket}>]</span>
          </Link>
        </li>
        <li>
          <Link to="/notes" className={styles.link}>
            <span className={styles.bracket}>[</span> posts{' '}
            <span className={styles.bracket}>]</span>
          </Link>
        </li>
        <li>
          <Link to="/contact" className={styles.link}>
            <span className={styles.bracket}>[</span> contact{' '}
            <span className={styles.bracket}>]</span>
          </Link>
        </li>
      </ul>
      {showPrompt && <span className={styles.spacer} aria-hidden="true" />}
    </nav>
  );
}
