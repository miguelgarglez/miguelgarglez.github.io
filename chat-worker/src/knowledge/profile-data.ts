// Canonical public profile blocks. The Vercel fallback gets a generated copy
// in chat-backup-vercel/shared/profile-agent/: run
// `node scripts/sync-backup-agent.mjs` after editing.

export type ProfileBlock = {
  id: string;
  title: string;
  content: string;
  tags: string[];
  type: 'fact' | 'story' | 'answer' | 'example';
  lang: 'es' | 'en';
};

export const profileSections: ProfileBlock[] = [
  {
    id: 'profile',
    title: 'Profile basics',
    content:
      'Miguel Garcia is a Software Engineer based in Madrid, Spain. He builds frontend systems, product-facing web experiences, and practical AI-enabled workflows. LinkedIn: https://www.linkedin.com/in/miguel-garciag. X (Twitter): https://x.com/miguel_garglez.',
    tags: ['contact', 'facts'],
    type: 'fact',
    lang: 'en',
  },
  {
    id: 'directory-page',
    title: 'Directory page overview',
    content:
      "Miguel's root page is the lightweight directory at https://miguelgarglez.com, titled 'An index of projects, people, and ideas.' It works as an entry point to the things he builds. Featured public projects include cv-chat (professional profile and grounded chat), video-digest (local-first CLI/TUI for YouTube transcripts and digests on macOS Apple Silicon and Linux x64), and wellstudio_platform (boutique-studio product demo).",
    tags: ['directorio', 'proyectos', 'cultura'],
    type: 'fact',
    lang: 'en',
  },
  {
    id: 'directory-cv-chat',
    title: 'What cv-chat is inside the directory',
    content:
      'Within the directory, cv-chat is Miguel’s main professional website at https://miguelgarglez.com/cv-chat/. It contains his profile, CV, experience, skills, and a grounded chat experience called profile_chat that answers questions based on curated profile data.',
    tags: ['directorio', 'proyectos', 'recruiting', 'contact'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'cv-chat-agent',
    title: 'How the CV chat agent works',
    content:
      'The cv-chat agent is a lightweight profile assistant opened from a drawer so it stays accessible without taking over the page. It answers from curated profile context: visible CV sections, current experience, work signals, skills, education, certifications, selected projects, and recent AI-related memories. Suggested prompts on the site are entry points into that same knowledge base, not separate content.',
    tags: ['agent', 'chat', 'directorio', 'proyectos', 'recruiting', 'skills'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'about',
    title: 'About Miguel',
    content:
      "I'm a product-minded software developer focused on delivering real business value through scalable, user-centered digital products. I use AI tools in practical ways to improve workflows, software quality, and team productivity, and I actively help others adopt what works. I try to keep a global view of the product, balancing engineering quality, maintainability, and cross-team collaboration. I'm also getting closer to Spain's technology and startup ecosystem through Exponential Community, using it as a way to learn how current builders think and meet people with similar curiosity.",
    tags: ['trayectoria', 'motivacion', 'valores', 'startup', 'aprendizaje', 'frontend', 'skills', 'recruiting'],
    type: 'story',
    lang: 'en',
  },
  {
    id: 'qualities',
    title: 'Personal qualities',
    content:
      'Team player with a long history in federated football teams since age seven. Resilient and motivated by failure to keep improving. Fast learner with attention to detail and a proactive approach. Global mindset with TOEIC C1 CEFR certification through Capman Testing Solutions and experience speaking in public.',
    tags: ['fortalezas', 'equipo', 'forma-de-trabajar'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'recruiter-value-proposition',
    title: 'Recruiter snapshot - Why Miguel',
    content:
      'Miguel combines a product mindset, frontend delivery across onboarding and design-systems work, and strong collaboration habits. He brings a generalist mentality: he is motivated by solving real problems, does not back away from unfamiliar challenges, and is comfortable moving across product, quality, delivery, and technical depth as needed. He is especially valuable in environments that need reliable product interfaces and maintainable systems without losing sight of adoption, delivery, and business value.',
    tags: ['recruiting', 'impacto', 'fortalezas', 'forma-de-trabajar', 'frontend', 'skills'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'work-style',
    title: 'Work style and collaboration',
    content:
      'He works with a pragmatic, quality-first approach: clarify the problem, understand the product goal, break work into maintainable increments, communicate tradeoffs early, and ship with documentation and release discipline. He collaborates comfortably with engineers, QA, designers, and product stakeholders, especially when expectations are explicit and ownership is clear.',
    tags: ['forma-de-trabajar', 'equipo', 'valores', 'stakeholders', 'ownership'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'preferred-environments',
    title: 'Best environments for Miguel',
    content:
      'Miguel progresses most in environments with ownership, growth, and healthy ambition. He does his best work when teams care about product impact, high engineering standards, accessibility, and maintainability, while still making pragmatic decisions and moving with purpose. He is a strong fit for places where collaboration is healthy, feedback is direct, and quality is a shared responsibility rather than an afterthought.',
    tags: ['cultura', 'forma-de-trabajar', 'ownership', 'impacto', 'recruiting'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'generalist-mindset',
    title: 'Generalist mindset and approach to challenges',
    content:
      'Miguel sees himself as a generalist engineer whose job is to solve meaningful problems, not to stay inside a narrow box. He is diligent, capable, and willing to step into unfamiliar territory when the situation requires it. New challenges do not push him back; they motivate him to learn fast, structure the problem, and move the work forward with ownership and discipline.',
    tags: ['fortalezas', 'aprendizaje', 'proyectos', 'forma-de-trabajar', 'recruiting'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'preferred-collaborators',
    title: 'People Miguel likes working with',
    content:
      'He enjoys working with people who combine high standards with kindness: low-ego teammates who care about the craft, give direct feedback, communicate clearly, and want to solve problems together. He values colleagues who are reliable, collaborative, and motivated by helping the team improve, not by protecting status.',
    tags: ['equipo', 'cultura', 'valores', 'forma-de-trabajar', 'recruiting'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'leadership-and-ownership',
    title: 'Leadership and ownership examples',
    content:
      'At Open Digital Services, he now works closer to final product delivery on business-account onboarding flows for Santander Mexico and the UK. Previously, he led implementation, maintenance, and refactoring of shared UI components used by web developers across Grupo Santander banks. At Jember, he co-led the recovery of a stalled test automation initiative and helped turn it into a practical regression asset with around 50% reduction in person-day cost. These examples reflect the type of ownership he wants to expand: technical direction that improves product delivery and raises the level of the team around him.',
    tags: ['liderazgo', 'impacto', 'proyectos', 'ownership', 'recruiting', 'onboarding', 'product'],
    type: 'example',
    lang: 'en',
  },
  {
    id: 'communication',
    title: 'Communication and stakeholder management',
    content:
      'He is used to explaining technical decisions to different audiences. Examples include remote client demos at Electric-Save, cross-team coordination in QA and frontend contexts, and public speaking experience supported by an English C1 certification.',
    tags: ['comunicacion', 'equipo', 'clientes', 'stakeholders', 'recruiting'],
    type: 'example',
    lang: 'en',
  },
  {
    id: 'problem-solving-example',
    title: 'Problem-solving example',
    content:
      'At Jember, the test automation project had been inactive for more than two years. He partnered with another QA engineer to refactor and relaunch it, improving regression efficiency and reducing manual regression cost by about 50% in person days.',
    tags: ['impacto', 'proyectos', 'calidad', 'qa', 'testing', 'jember', 'aprendizaje', 'recruiting'],
    type: 'example',
    lang: 'en',
  },
  {
    id: 'hackspain-xfold',
    title: 'HackSpain 2026 and XFOLD',
    content:
      'Miguel has participated in hackathons. In September 2026 he joined HackSpain, an in-person hackathon (hackatón) at UPM–ETSIT in Madrid around 18–20 September. He competed in the THEKER track, focused on industrial robotics and AI. With his team he built XFOLD, a platform to examine simulations of an industrial shirt process — press, then fold, then pack — through a control-room dashboard. The team reached a working demo. Miguel was a core contributor. This is a hackathon collaboration, not a company production system.',
    tags: ['proyectos', 'aprendizaje', 'impacto', 'hackathon'],
    type: 'example',
    lang: 'en',
  },
  {
    id: 'tdots-banana-bank',
    title: 't·Dots Banana Bank challenge (Oct 2026)',
    content:
      'On 10–11 October 2026 Miguel took part, alone and online, in the t·Dots Banana Bank technical challenge, with about 480 participants. The starter was an AI banking assistant that duplicated transfers and moved money without confirmation. He fixed it with stable idempotent references plus an unknown state and an approval gate for money movement, and added an operator copilot that reconciles against the bank ledger and shows transfer cards in chat. Tests went from 13 to 78. He reached the final (top ten) and defended the project in an interview with the organizers; the top five got prizes and he was not among them. Repo: https://github.com/miguelgarglez/banana-bank-tdots-challenge. Post: https://miguelgarglez.com/posts/two-days-fixing-a-bank-that-moved-money-twice/',
    tags: ['proyectos', 'aprendizaje', 'impacto', 'hackathon'],
    type: 'example',
    lang: 'en',
  },
  {
    id: 'doc-assistant-theker',
    title: 'Doc Assistant (THEKER technical interview exercise)',
    content:
      'Miguel built Doc Assistant as a local assistant for technical documents and invoices. It runs retrieval, OCR, and inference locally, cites the documents supporting each answer, and declines to answer without enough evidence. For invoices, it asks for clarification when several records match and uses code to look up records and calculate amounts. Public repository: https://github.com/miguelgarglez/doc-assistant',
    tags: ['doc-assistant', 'technical-interview', 'local-ai', 'rag', 'ocr'],
    type: 'example',
    lang: 'en',
  },
  {
    id: 'experience-ods',
    title: 'Experience - Open Digital Services (Santander Group)',
    content:
      "Frontend Engineer (Sep 2024 - Current). Builds the React and TypeScript flows businesses use to apply for a Santander account in Mexico and the UK. Represents the frontend team in conversations with Product, helping set priorities and decide how each market's requirements translate into the interface. Previously worked in the Kubit Web UI components platform team, building and maintaining the design system and component library used by web developers across Grupo Santander banks. Led implementation, maintenance, and refactoring of UI components, ensuring consistency, performance, and accessibility across the product ecosystem. Contributed to the open-source charting library with new features and continuous improvements. Managed releases with semantic versioning, branch strategy, and Storybook documentation; supported Kubit public presence through product landing pages. Built an unofficial MCP server to support consumers of the component library with contextual guidance, integration patterns, troubleshooting, and migration help; adoption is limited rather than a mandated production platform. Drives AI-enabled workflows with tools such as Windsurf and Devin at work, and Codex and GitHub Copilot personally. He uses MCP servers, context engineering, structured prompts, and reusable skills to accelerate recurring development tasks, standardize team workflows, improve code quality, and make AI-assisted development easier to adopt without losing human review and code ownership.",
    tags: ['experiencia', 'impacto', 'proyectos', 'frontend', 'product', 'onboarding', 'ai', 'skills', 'design-systems'],
    type: 'example',
    lang: 'en',
  },
  {
    id: 'experience-jember',
    title: 'Experience - Jember Engineering Solutions',
    content:
      'QA Software Engineer (Sep 2023 - Jul 2024). Coordinated with app frontend teams using agile methodologies. Reported hundreds of bugs, improving performance and UX. Co-led a refactor and relaunch of a test automation project, improving regression testing cost by about 50% in person days.',
    tags: ['experiencia', 'impacto', 'calidad', 'qa', 'testing', 'jember', 'proyectos'],
    type: 'example',
    lang: 'en',
  },
  {
    id: 'experience-electric-save',
    title: 'Experience - Electric-Save',
    content:
      'Software Developer (Jan 2022 - May 2022). Early-stage B2B work directly with clients, fixing issues and supporting customers. Built a web application proof of concept for a key client that advanced the proposal to the next selection stage. Led remote meetings to demo the product and drive growth.',
    tags: ['experiencia', 'impacto', 'proyectos', 'clientes', 'product', 'early'],
    type: 'example',
    lang: 'en',
  },
  {
    id: 'education',
    title: 'Education',
    content:
      'Masters Degree in Computer Science at Universidad Autonoma de Madrid (Sep 2022 - Feb 2024). Exchange program at Aalto University in Helsinki, Finland (Jan 2023 - Jun 2023). Bachelors Degree in Computer Science at Universidad Autonoma de Madrid (Sep 2018 - Jun 2022).',
    tags: ['educacion', 'trayectoria'],
    type: 'fact',
    lang: 'en',
  },
  {
    id: 'education-certifications',
    title: 'Courses and certifications',
    content:
      'Exponential Community — Exponential Fellowship (2026). Miguel joined this young technology community in Spain to get closer to current technology and startup thinking, learn from builders, and meet people with similar ambition and curiosity. Professional Scrum Master I (PSM I) — Scrum.org (Oct 2025). Credential: https://www.credly.com/badges/78c42e63-cb83-4914-8607-4073c40599a3/linked_in_profile. Animations on the Web — Emil Kowalski (Aug 2025). Credential: https://animations.dev/certificate/6372ea11-f38d-45be-9c2f-9817e68b90a6. Google GenAI Intensive — Kaggle (Apr 2025). Credential: https://www.kaggle.com/certification/badges/miguelgarglez/96. Responsible AI and Prompt Engineering (Online Course) — Founderz (Mar 2025). Credential: https://learn.founderz.com/certificate/curso-generacion-ia-comunidad-madrid/7ca969ab-1671-4608-9c40-8b87d3bbfddf. TOEIC - C1 CEFR Level — Capman Testing Solutions (Feb 2025). Credential: https://www.linkedin.com/in/miguel-garciag/details/certifications/. Full Stack Open — University of Helsinki (Apr 2024). Credential: https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/db1060c383cd09cd6ab128fb5f864156.',
    tags: ['educacion', 'certificaciones', 'cursos', 'startup', 'aprendizaje'],
    type: 'fact',
    lang: 'en',
  },
  {
    id: 'skills-frontend',
    title: 'Skills - Product-minded Frontend',
    content:
      "Miguel's strongest professional skill area is product-minded frontend engineering: React and TypeScript product UI, financial onboarding flows, and related design-system / component-library work for frontend teams (Kubit), including tokens and component APIs, Storybook documentation, accessibility-minded implementation, refactoring, semantic versioning, and adoption support.",
    tags: ['skills', 'frontend', 'product', 'onboarding', 'impacto', 'design-systems'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'skills-backend',
    title: 'Skills - Backend and Data Foundations',
    content:
      'Backend and data are academic and project foundations, not a professional backend specialty. From Computer Science coursework and personal projects he has used Python with Flask, Django, Pandas, NumPy, and Matplotlib; SQL with PostgreSQL and SQLite; MongoDB; Node.js through projects such as wellstudio_platform; REST/GraphQL exposure; and distributed-system basics. He does not present professional day-to-day Python/backend experience.',
    tags: ['skills', 'backend', 'datos', 'python'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'skills-exploratory',
    title: 'Skills - Exploratory Engineering',
    content:
      'Mobile and native work should be understood as exploratory tinkering rather than a primary professional specialty. Miguel has experimented with Flutter, React Native, cross-platform interface patterns, and light native iOS/macOS work with Swift and SwiftUI.',
    tags: ['skills', 'mobile', 'frontend', 'aprendizaje'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'skills-devops',
    title: 'Skills - AI and Developer Tooling',
    content:
      'AI and developer tooling are a practical work area, not just a tool list. Miguel uses Windsurf, Devin, Codex, GitHub Copilot, MCP servers, context engineering, structured prompts, and reusable skills to accelerate implementation, refactoring, debugging, documentation, and recurring team workflows while keeping human review and code ownership. In his current role, he built an unofficial MCP server to support component-library consumers with contextual guidance, integration patterns, troubleshooting, and migration help. Treat MCP enablement as limited/unofficial adoption, not a production platform specialty. He also has CI/CD and delivery exposure with GitHub Actions, Microsoft Azure pipelines, Vercel, Cloudflare Workers, Docker, and GraphQL.',
    tags: ['skills', 'devops', 'infra', 'ai', 'forma-de-trabajar'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'growth-areas',
    title: 'Growth areas and continuous improvement',
    content:
      'He is actively growing toward a more complete software-engineer profile: deeper backend and system design breadth, better leverage of AI workflows in day-to-day engineering, and a sharper understanding of technology/startup thinking through Exponential Community. His approach is iterative: test ideas in real tasks, document what works, share practices, and standardize successful patterns with the team.',
    tags: ['debilidades', 'aprendizaje', 'futuro', 'forma-de-trabajar', 'startup', 'recruiting'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'role-fit',
    title: 'Best fit roles and environments',
    content:
      'Best fit roles are product-minded frontend and product-engineer positions with strong React/TypeScript delivery, including onboarding/product UI and design-systems work where accessibility, performance, and maintainability matter. He is intentionally expanding toward fuller-stack ownership and technical leadership close to product and business, so T-shaped frontend roles that touch light fullstack or practical AI-assisted product work are a credible stretch when the core need is product delivery, ownership, and cross-functional execution. He is particularly aligned with environments that combine technical depth, cross-functional influence, and visible product or business impact—especially fintech, onboarding, or product teams that care about quality and user outcomes.',
    tags: ['recruiting', 'futuro', 'impacto', 'forma-de-trabajar', 'ownership', 'frontend', 'skills'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'career-direction',
    title: 'Career direction and leadership ambition',
    content:
      'Miguel wants to grow into a technical leadership role close to product and business. The direction he is aiming for is to help shape technical decisions, improve how teams deliver, contribute to product outcomes, and actively support other engineers as they grow. His interest in startup communities is not primarily about presenting himself as a founder, but about understanding how ambitious builders think, how technology opportunities emerge, and how that perspective can sharpen his engineering judgement.',
    tags: ['futuro', 'liderazgo', 'impacto', 'recruiting', 'ownership'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'availability',
    title: 'Availability and work setup',
    content:
      'Based in Madrid, Spain (CET/CEST). Authorized to work in Spain without visa sponsorship. Open to remote, hybrid, or onsite setups depending on the role, and open to relocation in principle when the opportunity fits; preferred base remains Spain unless a specific move is agreed. Open to discussing new opportunities and impactful collaborative engineering roles. Exact start timing and logistics should be confirmed with Miguel directly via email, LinkedIn, or X.',
    tags: ['contact', 'disponibilidad', 'recruiting', 'location'],
    type: 'fact',
    lang: 'en',
  },
  {
    id: 'philosophy',
    title: 'Development philosophy',
    content:
      'Strong knowledge fundamentals are the key. Technologies and frameworks come and go; they are tools that help engineers solve business problems. What matters most is understanding the challenge, learning what is needed, and being capable of moving across disciplines when the problem demands it.',
    tags: ['valores', 'filosofia', 'impacto'],
    type: 'answer',
    lang: 'en',
  },
  {
    id: 'contact',
    title: 'Contact and interests',
    content:
      'Open to discussing new opportunities, exciting projects, or conversations about technology and software engineering. Best public contacts: email miguel.garglez@gmail.com, LinkedIn https://www.linkedin.com/in/miguel-garciag, and X https://x.com/miguel_garglez. Outside of coding, he is a sports enthusiast who has played football since age seven, enjoys staying physically active, reads software engineering blogs, explores new technologies, and seeks activities that foster personal growth.',
    tags: ['contact', 'intereses', 'cultura'],
    type: 'answer',
    lang: 'en',
  },
];
