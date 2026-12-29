import styles from './NotesPage.module.css';

export function NotesPage() {
  return (
    <div className={styles.page}>
      <h1>Notes</h1>
      <div className={styles.separator} />
      <p className={styles.placeholder}>
        Coming soon. Check back later for technical articles and development updates.
      </p>
    </div>
  );
}
