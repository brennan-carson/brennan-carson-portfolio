import styles from './TerminalPrompt.module.css';

export function TerminalPrompt() {
  return (
    <div className={styles.prompt}>
      <span className={styles.user}>brennan@portfolio</span>
      <span className={styles.separator}>:</span>
      <span className={styles.path}>~</span>
      <span className={styles.separator}>$</span>
      <span className={styles.cursor}>_</span>
    </div>
  );
}
