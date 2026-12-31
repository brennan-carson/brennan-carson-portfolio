import styles from './AboutPage.module.css';

export function AboutPage() {
  return (
    <article className={styles.article}>
      <h1>About Me 📖</h1>
      <div className={styles.separator} />
      <section>
        <p>
          Hello! I&apos;m Brennan, and I&apos;m currently working as a Software Engineer II at UPS.
          Through my work, I&apos;ve had the opportunity to get involved in a variety of areas,
          including software development, AI, cloud technologies, and more.
        </p>
        <p>
          Outside of work, I&apos;ve been trying to spend more time building projects, experimenting
          with new technologies, and continuing to grow as an engineer. This portfolio is a place to
          share some of that work and keep track of what I&apos;ve been working on. It&apos;s also a
          project in itself, giving me an opportunity to build, experiment, and improve something
          along the way.
        </p>
        <p>Take a look around, and don&apos;t hesitate to reach out through LinkedIn or email!</p>
      </section>
    </article>
  );
}
