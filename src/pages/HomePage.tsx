import { projects } from '../data/projects';
import { TerminalPrompt } from '../components/ui/TerminalPrompt';
import { RetroNav } from '../components/navigation/RetroNav';
import { SocialIcons } from '../components/ui/SocialIcons';
import styles from './HomePage.module.css';

export function HomePage() {
  // Get selected projects (first 3)
  const selectedProjects = projects.slice(0, 3);

  return (
    <div className={styles.page}>
      {/* Terminal prompt - optional detail */}
      <TerminalPrompt />

      {/* Hero section */}
      <section className={styles.hero}>
        <h1 className={styles.name}>Brennan Carson</h1>
        <p className={styles.title}>Software Engineer</p>
        <p className={styles.description}>Building reliable systems and useful software.</p>
      </section>

      {/* Navigation links */}
      <RetroNav showPrompt={false} />

      {/* Social icons */}
      <SocialIcons />

      {/* Selected projects section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>SELECTED PROJECTS</h2>
        <div className={styles.separator}></div>
        <ul className={styles.projectList}>
          {selectedProjects.map((project, index) => (
            <li key={project.slug} className={styles.projectItem}>
              <span className={styles.projectNumber}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.projectName}>{project.name}</span>
              <span className={styles.projectDots}></span>
              <a href={`/projects/${project.slug}`} className={styles.projectLink}>
                View project →
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Notes/Posts section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>LATEST NOTES</h2>
        <div className={styles.separator}></div>
        <p className={styles.placeholder}>
          Coming soon. Check back later for technical articles and development updates.
        </p>
      </section>
    </div>
  );
}
