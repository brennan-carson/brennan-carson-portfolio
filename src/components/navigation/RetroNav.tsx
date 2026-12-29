import { Link } from 'react-router-dom';
import styles from './RetroNav.module.css';

interface RetroNavProps {
  showPrompt?: boolean;
}

export function RetroNav({ showPrompt = true }: RetroNavProps) {
  return (
    <nav className={styles.nav} aria-label="Main navigation">
      {showPrompt && <span className={styles.prompt}>menu</span>}
      <ul className={styles.links}>
        <li>
          <Link to="/about" className={styles.link}>
            About
          </Link>
        </li>
        <li>
          <Link to="/projects" className={styles.link}>
            Projects
          </Link>
        </li>
        <li>
          <Link to="/notes" className={styles.link}>
            Notes
          </Link>
        </li>
        <li>
          <a href="mailto:brennancarson3@gmail.com" className={styles.link}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
