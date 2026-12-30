import styles from './AboutPage.module.css';

export function AboutPage() {
  return (
    <article className={styles.article}>
      <h1>About Me</h1>
      <div className={styles.separator} />
      <section>
        <p>
          Hello! My name&apos;s Brennan, and I&apos;m currently working as a Software Engineer II at
          UPS. Through my job, I&apos;ve gotten to work on a variety of things across software
          development, AI, and cloud technologies.
        </p>
        <p>
          Outside of work, I been trying to spend more time building projects, experimenting with
          new technologies, and trying to become a better overall engineer. This portfolio is a
          place to share some of that work and keep track of what I&apos;ve been working on. It&apos;s
          also meant to be a mini-project of its own, giving me a chance to build and improve
          something alongside other projects.
        </p>
        <p>
          Take a look around, and please feel free to reach out to me via LinkedIn or email!
        </p>
      </section>
    </article>
  );
}
