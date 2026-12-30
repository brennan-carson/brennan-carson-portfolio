# Portfolio Content Plan

This document is the working specification for the portfolio’s written content. It is intentionally ignored by Git during planning. Content below is marked **Draft** until Brennan explicitly approves it; facts copied from existing files or the resume are evidence to review, not automatic approval to publish.

## Proposed Site Structure

### Recommended structure — Draft

1. **Home (`/`)** — Minimal landing page with name, professional title, and primary navigation.
2. **About (`/about`)** — Professional introduction, selected UPS contributions, focused skills, engineering interests, education, and contact links.
3. **Projects (`/projects`)** — Project cards grouped by **In Development** and **Completed**.
4. **Project detail (`/projects/:slug`)** — A concise, evidence-based case study for each project, with sections chosen for that project rather than one mandatory template.
5. **Engineering Notes / Blog** — Defer until there are several useful articles ready. If added, use Markdown and build static pages; no database or backend is needed.
6. **About This Website** — A short section on the About page or a later standalone page. Explain a few meaningful design and engineering decisions rather than repeating the technology list.

### Rationale — Draft

- Recruiters can identify Brennan and reach the main sections quickly, without landing on a resume-like page.
- The About page provides context and professional evidence in one place.
- The Projects index makes project status explicit and gives technical readers a path to deeper case studies.
- Articles and website-architecture notes are optional enhancements, not launch blockers.

### Finalized

- The landing page should be minimal, with the professional story on a separate About page.
- Projects have a separate listing page; individual project detail routes remain.
- Watchtower must be labeled **In Development**.
- Email and LinkedIn may be shown. Do not include a phone number or resume download.

### Information still needed

- Approve or revise the proposed page order and names.
- Decide whether Experience remains part of About or should later become a standalone page.
- Decide whether “About This Website” belongs on About or in a separate page.

### Decided not to include

- Phone number.
- Resume file or download.
- Blog page with no published articles.

## Homepage Content

### Finalized

- Keep the home page minimal: name, professional title, and navigation to the rest of the site.

### Draft copy

**Name:** Brennan Carson  
**Title:** Software Engineer

No additional introduction paragraph is currently proposed for the home page. The About page will carry the professional summary.

**Navigation draft:** Home · About · Projects · Contact (Contact links to the About page’s contact section.)

### Information still needed

- Confirm whether the title should stay “Software Engineer” or use a more specific target title.
- Confirm whether “Contact” should be a direct navigation item or available only within About.

### Decided not to include

- Long bio, resume-style skills inventory, experience bullets, project details, phone number, or resume download on the landing page.

## About Me Content

### Finalized

- The portfolio should include a separate professional About page.
- Email and LinkedIn are approved contact methods; phone and resume are excluded.

### Draft copy

> I’m a software engineer at UPS. My work has included backend and full-stack applications, data integrations, and tools that make information easier to work with. I’m especially interested in backend development, distributed systems, cloud infrastructure, and practical AI integrations.

This draft is based on the resume and existing site data. It is not final until Brennan confirms that it sounds natural and accurately reflects his role and interests.

### Suggested page content — Draft

1. Short professional introduction.
2. Selected UPS experience and engineering contributions.
3. Focused technical skills, grouped by area and evidence.
4. Engineering interests.
5. Education, if Brennan wants it included.
6. Email and LinkedIn contact links.

### Information still needed

- What should a reader remember about Brennan’s engineering approach after reading this page?
- Which interests are active areas of work/study, and which are longer-term interests?
- Should education include GPA, degree only, or be omitted?
- Is Jeffersonville, IN the right public location for both UPS roles?

### Decided not to include

- Phone number or résumé download.
- Generic personal claims (for example “passionate problem solver”) without a concrete example.

## Professional Experience Content

### Finalized

- The experience section belongs on About (not the minimal homepage).

### Draft content from existing sources

#### UPS — Software Engineer II | June 2025–Present

**Draft selected contribution 1:**  
Built a Python and LangChain natural-language data retrieval platform using SQL for internal users. The resume says the tool served 150+ users and reduced average retrieval time by 70%; Brennan’s contribution included SQL generation and validation, database connectivity, structured responses, and error recovery.

**Draft selected contribution 2:**  
Designed reusable APIs and services connecting internal applications with enterprise data sources, reducing duplicated database-access logic and simplifying downstream development.

**Draft selected contribution 3:**  
Supported modernization of a mission-critical application serving 5,000+ users across 50+ Linux servers. Configured Striim CDC pipelines that the resume says reduced synchronization latency from about 15 minutes to under 2 minutes, and supported a GCP migration.

#### UPS — Software Engineer Intern | June 2024–May 2025

**Draft selected contribution 1:**  
Shipped full-stack features using Java, Spring Boot, Angular, and Oracle SQL, including REST APIs, backend logic, database integrations, validation, and exception handling.

**Draft selected contribution 2:**  
Built reusable services and optimized SQL to reduce redundant database operations; wrote JUnit and Mockito tests to improve regression coverage and reduce test defects.

### Accuracy / attribution questions — Required before finalizing

- For each bullet, clarify what Brennan personally designed, implemented, co-developed, configured, or supported. Preserve those distinctions in the final verbs.
- Confirm whether all figures are approved and explainable: 150+ users, 70% retrieval-time reduction, 5,000+ users, 50+ servers, 15 minutes to under 2 minutes. The earlier resume also listed 45% less setup effort and 25% fewer recurring issues; these are not in the current draft bullets and should stay omitted unless Brennan confirms the evidence and attribution.
- For the 70% figure, identify the comparison method, baseline, sample or test context, and whether it is measured production impact or user testing.
- Confirm that internal user counts, server counts, system descriptions, migration details, and performance figures can be shared publicly without exposing confidential UPS information.
- Confirm current title, dates, and location.

### Decided not to include

- Routine day-to-day responsibilities unless they explain a meaningful engineering contribution.
- Unsupported claims of sole ownership or leadership.
- Internal system names, sensitive operational details, or metrics that cannot be defended.

## Project Content

### Project order and status — Draft recommendation

1. **Watchtower — In Development:** Give this the greatest space if it is the strongest current example of end-to-end engineering and Brennan can clearly explain what is implemented today. Make the status visible on both card and detail page.
2. **Alfred / GitHub AI Pull Request Assistant — Draft status: Completed, verify:** Resume describes an event-driven GitHub integration involving signed-webhook validation and duplicate-event protection. Strong signal for APIs, event handling, and safe integration design if those features are implemented and attributable as stated.
3. **PDF Summarizer API — Draft status: Completed, verify:** Resume describes PDF extraction, recursive chunking, multi-stage summarization, structured output, validation, and Docker packaging. Useful example of handling document-processing and model-input constraints.

The repository currently describes Watchtower as a learning platform. The earlier proposal also listed an “Engineering Learning Platform,” but current site data has only Watchtower. Confirm whether those names refer to one project; do not create duplicate entries unless Brennan says they are separate.

### Case-study content pattern — Draft

Use only the sections that provide real evidence for a particular project:

1. **Overview:** what it is, who it is for, status, and Brennan’s role.
2. **Problem / motivation:** the real need or learning goal.
3. **What is implemented:** concrete, demonstrable features. Put planned work in a separate “Next” note.
4. **Design decisions:** one or two meaningful architecture choices and the alternatives/trade-offs considered.
5. **Challenge and resolution:** a specific technical problem, the approach taken, and what was learned.
6. **Testing / reliability:** test types, validation, failure handling, or deployment actually present.
7. **Links:** public repository or demo only if accessible and safe to share.

Avoid a boilerplate section for every possible heading. “Goals,” “implementation details,” “future improvements,” and “stack” can be folded into the sections above when they do not add distinct value.

### Watchtower

**Finalized status:** **In Development**. Do not imply the project is complete.

**Draft overview:**  
Watchtower is a full-stack learning platform for structured lessons, interactive exercises, automated assessment, and progress tracking.

**Draft technical scope from current resume/site copy:**  
The described implementation includes FastAPI and PostgreSQL APIs, modular service layers, JWT/RBAC, migrations and validation; React/TypeScript exercises with feedback; Redis-backed asynchronous evaluation with retries; pytest coverage; GitHub Actions; Docker Compose; and architecture/API documentation.

**Separate as implemented only after Brennan verifies:** each feature above. The phrase “current implementation” in the site copy is a claim requiring a feature-by-feature check.

**Recommended case-study sections:** overview/status; implemented vs planned functionality; one API/service architecture decision; asynchronous exercise evaluation and retry behavior if implemented; testing and deployment; next milestone.

**Information still needed:** what is working today, project origin, Brennan’s individual role, strongest design decision/challenge, public repository/demo, and next planned milestone.

### Alfred / GitHub AI Pull Request Assistant

**Draft overview:**  
Alfred is a GitHub integration that creates AI-generated pull request summaries from PR descriptions and changed-file metadata.

**Draft features from resume/site copy, verify before publishing:** event-driven handling; posting summaries through the REST API; signed-webhook validation; duplicate-event protection; centralized error handling.

**Recommended case-study sections:** overview; event flow from webhook to summary comment; signature verification and duplicate-event handling if implemented; one challenge/trade-off; tests and deployment if present; repo/demo link.

**Information still needed:** preferred public name, exact implemented behavior, personal contribution, languages/frameworks verified from repository, tests and deployment state, repo/demo URL, and whether “Completed” remains accurate.

### PDF Summarizer API

**Draft overview:**  
A FastAPI service that accepts PDF uploads and returns structured summaries and key takeaways.

**Draft features from resume/site copy, verify before publishing:** text extraction; recursive chunking; multi-stage OpenAI summarization; input validation; error responses; Docker packaging.

**Recommended case-study sections:** overview; PDF and long-document problem; chunking/summarization pipeline; output and validation; one technical challenge; testing/deployment if available; repo/demo link.

**Information still needed:** exact API endpoints/output formats, personal contribution, package/deployment state, tests, repository/demo URL, and whether “Completed” remains accurate.

### Decided not to include

- A separate Engineering Learning Platform entry until Brennan confirms it is not Watchtower.
- Project functionality that is only planned, inferred, or copied from a draft without verification.
- Empty repository/demo links.

## Technical Skills

### Draft — organize by evidence, not self-rated proficiency

#### Professional experience explicitly described in UPS experience

- **Languages/data:** Java, Python, SQL, Oracle SQL.
- **Backend/full stack:** Spring Boot, Angular, REST APIs, backend logic, database integration.
- **Testing/delivery/platforms:** JUnit, Mockito, Git-based review, Jenkins, OpenShift.
- **Current-role work in resume:** Python, SQL, LangChain; API/service design; Bash; Linux; Striim CDC; GCP migration support.

The resume mentions or implies these in role descriptions. Confirm actual depth and whether each can be named publicly.

#### Personal-project technologies described in current resume/site content — verify project attribution

- **Watchtower:** Python, FastAPI, TypeScript, React, PostgreSQL, Redis, Docker/Docker Compose, pytest, GitHub Actions, JWT/RBAC.
- **Alfred:** Node.js, Express, Octokit, OpenAI.
- **PDF Summarizer:** Python, FastAPI, OpenAI, Docker.

#### Resume-listed skills whose context/depth needs confirmation

TypeScript, JavaScript, Kotlin, C#, PostgreSQL, Redis, AWS, Azure, Kubernetes, Terraform, Linux, GitHub Actions, Azure DevOps, React, HTML, CSS, retrieval-augmented generation, AI agents, and GitHub Copilot. Some also appear in project descriptions; classify them by where and how they were used before publishing.

### Presentation recommendation — Draft

Use a compact list grouped into Languages & Data, Backend & APIs, Platforms, and Testing/Delivery. Add small context labels such as “Professional” or “Personal projects” only where they clarify evidence. Avoid proficiency bars, unsupported rankings, and adding every item from the resume.

### Finalized

- Skills should be intentional and limited to topics Brennan can confidently discuss in an interview.

### Information still needed

- Which listed skills are interview-ready now?
- Which did Brennan use professionally, in personal projects, or only study/explore?
- Which should be omitted despite appearing in the resume?

### Decided not to include

- Unsupported proficiency scores or an exhaustive technology dump.

## Engineering Notes / Blog

### Recommendation — Draft

Do not make a blog a launch requirement. Add it when Brennan has several specific, useful notes he wants to maintain. A static Markdown workflow fits GitHub Pages and requires no database. Potential topics might include a project-specific design trade-off or a lesson learned, provided the details are public-safe and based on real work.

### Finalized

- Nothing yet.

### Information still needed

- Does Brennan want to publish technical writing regularly?
- Which work or learning experiences can be discussed publicly without revealing employer-sensitive details?

### Decided not to include

- An empty blog page or filler posts written only to populate the site.

## About This Website

### Recommendation — Draft outline

If included, keep it short and evidence-based:

- **Purpose:** a static portfolio built to present project and professional work.
- **Architecture:** React, TypeScript, Vite, client-side routes, typed local content data.
- **Quality:** accessibility considerations, responsive CSS/design tokens, theme support, unit/component tests, CI checks.
- **Deployment:** GitHub Actions builds and publishes the static output to GitHub Pages.
- **One or two decisions:** explain a real trade-off (for example, static data/no backend or the Pages route fallback), not just name tools.

### Finalized

- Nothing yet.

### Information still needed

- Does Brennan want this content on the public About page, a separate “About this site” page, or only in repository documentation?
- Which implementation decisions are worth explaining from personal experience?

### Decided not to include

- A long architecture essay that distracts from professional experience and projects.

## Contact Information

### Finalized

- Email is approved for public display: brennancarson3@gmail.com.
- LinkedIn: https://www.linkedin.com/in/robert-brennan-carson.
- Do not display a phone number or resume download.

### Draft copy

> For professional inquiries, email me or connect with me on LinkedIn.

### Information still needed

- Confirm whether GitHub should be listed in the contact section as well as site navigation/footer.

### Decided not to include

- Phone number.
- Resume download/file.

## Outstanding Questions

1. For the homepage, is “Brennan Carson — Software Engineer” the complete hero copy, or should it have one short positioning sentence?
2. Should Experience stay on About, or become its own page later?
3. Are Watchtower and the Engineering Learning Platform the same project? What is implemented in Watchtower today?
4. Which metrics are approved for publication, and can Brennan explain their attribution and measurement?
5. Which skills are confidently interview-ready, and what is their professional vs personal-project context?
6. Which project repositories or demos can be linked publicly?
7. Should the blog and About This Website remain deferred until there is content worth publishing?
