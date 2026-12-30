import { useState } from 'react';
import { site } from '../data/site';
import styles from './ContactPage.module.css';

export function ContactPage() {
  const [isEmailVisible, setIsEmailVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = site.email ?? '';

  const handleCopyEmail = () => {
    void navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 1200);
    });
  };

  return (
    <article className={styles.page}>
      <h1>Contact</h1>
      <div className={styles.separator} />
      <ul className={styles.links}>
        {email && (
          <li>
            <button
              type="button"
              className={styles.action}
              onClick={() => {
                setIsEmailVisible((previous) => !previous);
              }}
              aria-expanded={isEmailVisible}
            >
              📧 Email
            </button>
            {isEmailVisible && (
              <button type="button" className={styles.action} onClick={handleCopyEmail}>
                {email}
              </button>
            )}
            {copied && <span className={styles.copied}>Copied</span>}
          </li>
        )}
        {site.linkedinUrl && (
          <li>
            <a href={site.linkedinUrl}>💼 LinkedIn</a>
          </li>
        )}
        <li>
          <a href={site.githubUrl}>🐙 GitHub</a>
        </li>
      </ul>
    </article>
  );
}
