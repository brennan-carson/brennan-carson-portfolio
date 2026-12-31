import { Link } from 'react-router-dom';
import { allProjects } from '../data/projects';
import styles from './ProjectsPage.module.css';

export function ProjectsPage() {
  return (
    <div className={styles.page}>
      <h1>All Projects</h1>
      <div className={styles.separator} />
      <ul className={styles.projectList}>
        {allProjects.map((project, index) => {
          const repoLink = project.links.find((link) => link.href.includes('github.com'));

          return (
            <li key={project.slug} className={styles.projectItem}>
              <span className={styles.projectNumber}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.projectName}>
                {project.emoji} {project.name}
              </span>
              <span className={styles.projectDots} />
              <div className={styles.projectActions}>
                <Link to={`/projects/${project.slug}`} className={styles.projectLink}>
                  [ VIEW ]
                </Link>
                {repoLink && (
                  <a
                    href={repoLink.href}
                    className={styles.projectLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    [ GITHUB ]
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
