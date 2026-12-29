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
            [ about me ]
          </Link>
        </li>
        <li>
          <Link to="/projects" className={styles.link}>
            [ projects ]
          </Link>
        </li>
        <li>
          <Link to="/notes" className={styles.link}>
            [ posts ]
          </Link>
        </li>
        <li>
          <a href="mailto:brennancarson3@gmail.com" className={styles.link}>
            [ contact ]
          </a>
        </li>
      </ul>
    </nav>
  );
}
