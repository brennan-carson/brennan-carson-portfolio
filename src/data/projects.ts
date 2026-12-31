import type { Project } from '../types/project';

export const projects: readonly Project[] = [
  {
    slug: 'watchtower',
    emoji: '🗼',
    name: 'Watchtower',
    tagline: 'A full-stack learning platform for structured lessons and interactive exercises.',
    description:
      'In development. The planned platform supports structured lessons, interactive exercises, automated assessments, and personalized progress tracking. The current implementation includes FastAPI and PostgreSQL APIs with modular service layers, JWT/RBAC, migrations, validation, and centralized exception handling; responsive React/TypeScript exercises with real-time feedback; and Redis-backed asynchronous exercise evaluation with retries. The project also includes pytest unit/integration suites, GitHub Actions quality gates, Docker Compose, and architecture/API documentation.',
    status: 'in-development',
    technologies: [
      'Python',
      'FastAPI',
      'TypeScript',
      'React',
      'PostgreSQL',
      'Redis',
      'Docker',
      'Docker Compose',
      'JWT',
      'RBAC',
      'pytest',
      'GitHub Actions',
    ],
    links: [{ label: 'GitHub Repo', href: 'https://github.com/brennan-carson/watchtower' }],
  },
  {
    slug: 'lantern-llm',
    emoji: '💡',
    name: 'lantern-llm',
    tagline: 'An early-stage LLM project focused on practical workflows and developer tooling.',
    description:
      'Early-stage and actively evolving. The project is currently in discovery/prototyping with core architecture and scope still being shaped, with an emphasis on practical LLM workflows and iterative experimentation.',
    status: 'in-development',
    technologies: ['Python', 'TypeScript', 'LLM APIs'],
    links: [{ label: 'GitHub Repo', href: 'https://github.com/brennan-carson/lantern-llm' }],
  },
  {
    slug: 'brennan-carson-portfolio',
    emoji: '🧑‍💻',
    name: 'This Portfolio!',
    tagline: 'A retro-inspired personal portfolio built as an evolving engineering project.',
    description:
      'This site serves as both a professional portfolio and an active project. It highlights experience and project work while also functioning as a place to iterate on UI systems, accessibility, testing, routing, and CI/CD deployment practices over time.',
    status: 'in-development',
    technologies: ['React', 'TypeScript', 'Vite', 'Vitest', 'Playwright', 'GitHub Actions'],
    links: [
      {
        label: 'GitHub Repo',
        href: 'https://github.com/brennan-carson/brennan-carson-portfolio',
      },
    ],
  },
  {
    slug: 'fastapi-pdf-summarizer',
    emoji: '📄',
    name: 'FastAPI PDF Summarizer',
    tagline: 'A PDF summarization API with structured output.',
    description:
      'Built a Docker-packaged PDF upload API with text extraction, recursive chunking, and multi-stage OpenAI summarization. It returns structured summaries and key takeaways, with input validation and error responses.',
    status: 'completed',
    technologies: ['Python', 'FastAPI', 'OpenAI API', 'Docker'],
    links: [{ label: 'GitHub Repo', href: 'https://github.com/brennan-carson/pdf-summarizer' }],
  },
  {
    slug: 'alfred',
    emoji: '🤖',
    name: 'Alfred',
    tagline: 'An AI assistant that summarizes GitHub pull requests.',
    description:
      'Built an event-driven GitHub integration that summarizes pull request descriptions and changed-file metadata, then posts AI summaries through the REST API. It validates signed webhooks, protects against duplicate events, and centralizes error handling.',
    status: 'completed',
    technologies: ['Node.js', 'Express', 'Octokit', 'OpenAI API'],
    links: [{ label: 'GitHub Repo', href: 'https://github.com/brennan-carson/alfred-bot' }],
  },
];

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const allProjects = projects;
