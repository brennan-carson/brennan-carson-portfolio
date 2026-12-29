import styles from './AboutPage.module.css';

export function AboutPage() {
  return (
    <article className={styles.article}>
      <h1>About Me</h1>
      <div className={styles.separator} />
      <section>
        <p>
          I'm a software engineer passionate about building reliable systems and useful software.
          With experience in full-stack development, cloud infrastructure, and system design, I
          focus on writing clean, maintainable code and thoughtful architecture.
        </p>
        <p>
          In my work, I prioritize clarity, testability, and pragmatism. I enjoy tackling complex
          problems, learning new technologies, and collaborating with others to build products that
          matter.
        </p>
      </section>
      <section>
        <h2 className={styles.heading}>Technical Interests</h2>
        <ul className={styles.list}>
          <li>Distributed systems and reliability</li>
          <li>Cloud infrastructure and DevOps</li>
          <li>Full-stack web development</li>
          <li>Performance optimization</li>
          <li>System design and architecture</li>
        </ul>
      </section>
    </article>
  );
}
