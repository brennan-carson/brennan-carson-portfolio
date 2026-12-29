import { site } from '../../data/site';
import styles from './SocialIcons.module.css';

export function SocialIcons() {
  return (
    <div className={styles.container}>
      {site.linkedinUrl && (
        <a
          href={site.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.icon}
          aria-label="LinkedIn"
        >
          [ in ]
        </a>
      )}
      <a
        href={site.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
        aria-label="GitHub"
      >
        [ ◯ ]
      </a>
    </div>
  );
}
