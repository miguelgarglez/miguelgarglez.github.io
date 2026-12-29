export type ProjectBlock = {
  id: string;
  title: string;
  shortSummary: string;
  problem?: string;
  solution?: string;
  impact?: string;
  technologies: string[];
  links: {
    demo?: string;
    repo?: string;
    article?: string;
  };
  tags: string[];
  visibility: 'public' | 'private' | 'limited';
  priority: number;
};

export const projects: ProjectBlock[] = [
  {
    id: 'cv-chat',
    title: 'cv-chat',
    shortSummary:
      "Miguel's professional profile website with a fast AI chat assistant grounded in curated profile context.",
    problem:
      'A static CV does not let visitors explore experience interactively or ask role-specific questions.',
    solution:
      'Astro site with React AI SDK UI, Cloudflare Worker chat backend, opencode Zen provider, and curated profile context.',
    impact:
      'Acts as both a professional website and a live demo of practical AI and product engineering.',
    technologies: ['Astro', 'React', 'TypeScript', 'AI SDK UI', 'Cloudflare Workers', 'opencode Zen'],
    links: {
      demo: 'https://miguelgarglez.com/cv-chat/',
    },
    tags: ['ai', 'agents', 'portfolio', 'frontend', 'cloudflare', 'personal-site'],
    visibility: 'public',
    priority: 100,
  },
  {
    id: 'video-digest',
    title: 'video-digest',
    shortSummary:
      'Local-first CLI and TUI that turns a YouTube URL into reviewable transcripts and Markdown digests. Published on npm as 1.2.0 for macOS Apple Silicon and Linux x64, with an Artifact Library on disk and agent-friendly JSON contracts. Personal tooling for AI-assisted learning workflows, not a company production system.',
    problem:
      'Saved YouTube videos pile up unused; browser-based transcript automation is fragile, and raw model summaries are hard to inspect or reuse.',
    solution:
      'A Bun/TypeScript CLI with a Python transcript sidecar and a TUI. Writes a local Artifact Library of Markdown and JSON. Supports humans in the terminal and agents via stable JSON. Package 1.2.0 supports macOS on Apple Silicon and Linux x64; macOS Intel and Windows are not supported.',
    impact:
      'A public npm package and GitHub repo Miguel uses as personal CLI tooling in AI workflows. Do not overstate production or company-wide use.',
    technologies: ['Bun', 'TypeScript', 'Python', 'TUI'],
    links: {
      demo: 'https://www.npmjs.com/package/video-digest',
      repo: 'https://github.com/miguelgarglez/video-digest',
      article: 'https://miguelgarglez.com/projects/video-digest/',
    },
    tags: [
      'cli',
      'tui',
      'youtube',
      'transcript',
      'digest',
      'ai',
      'agents',
      'personal-tooling',
      'open-source',
      'bun',
      'linux',
      'macos',
    ],
    visibility: 'public',
    priority: 88,
  },
  {
    id: 'kubit-react-charts',
    title: 'Kubit React Charts',
    shortSummary:
      "Open-source charting work connected to Santander's Kubit UI ecosystem.",
    technologies: ['React', 'TypeScript', 'charts', 'design systems'],
    links: {
      repo: 'https://github.com/kubit-ui/kubit-react-charts',
    },
    tags: ['frontend', 'design-systems', 'charts', 'open-source', 'professional'],
    visibility: 'public',
    priority: 90,
  },
  {
    id: 'wellstudio-platform',
    title: 'wellstudio_platform',
    shortSummary:
      'A full-stack demo for a boutique fitness studio. It connects class bookings, member credit balances, and payments for credit packs in one application, with a public schedule and tools for staff. It uses synthetic data and supports simulated payments or Stripe test mode.',
    problem:
      'Studios often run a marketing site, a booking tool, and payments as separate pieces, so staff patch gaps instead of coaching.',
    solution:
      'Modular Next.js monolith with Supabase Auth, Prisma, Postgres, and Stripe Checkout. Public, member, and staff journeys share eligibility and capacity. Sales decks live on Preview only.',
    impact:
      'A working Preview demo plus a commercial showcase and a plain-language hybrid operating model for gym owners.',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'Stripe'],
    links: {
      demo: 'https://preview-wellstudio.miguelgarglez.com',
      repo: 'https://github.com/miguelgarglez/wellstudio-platform',
      article: 'https://miguelgarglez.com/projects/wellstudio-platform/',
    },
    tags: ['frontend', 'full-stack', 'nextjs', 'product', 'saas', 'professional'],
    visibility: 'public',
    priority: 85,
  },
  {
    id: 'frontend-dual-layout-showcase',
    title: 'frontend_dual_layout_showcase',
    shortSummary:
      'Frontend case study with two UI flows: desktop dashboard and mobile-first request form.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vitest'],
    links: {
      demo: 'https://miguelgarglez.com/frontend-dual-layout-showcase',
      repo: 'https://github.com/miguelgarglez/frontend-dual-layout-showcase',
    },
    tags: ['frontend', 'react', 'testing', 'case-study', 'ui'],
    visibility: 'public',
    priority: 78,
  },
  {
    id: 'momentum',
    title: 'momentum',
    shortSummary:
      'Archived native macOS menu-bar app for project time tracking. Miguel stopped using it; the source stays public as a case study.',
    problem:
      'Side projects needed visible progress, but automatic app/domain tracking was fragile and the daily loop did not stick.',
    solution:
      'Swift/SwiftUI, local-first, menu-bar first. The product landing was taken down; the repository remains as reference.',
    technologies: ['Swift', 'SwiftUI', 'macOS'],
    links: {
      article: 'https://miguelgarglez.com/projects/momentum/',
      repo: 'https://github.com/miguelgarglez/momentum',
    },
    tags: ['macos', 'swiftui', 'archived', 'native-app'],
    visibility: 'public',
    priority: 28,
  },
  {
    id: 'xfold',
    title: 'XFOLD (HackSpain 2026)',
    shortSummary:
      'HackSpain 2026 THEKER-track hackathon project: the team built XFOLD, a platform to examine simulations of an industrial shirt process (press → fold → pack) with a control-room dashboard. Reached a demo. Miguel was a core contributor. In-person hackathon at UPM–ETSIT, Madrid, around 18–20 Sep 2026. Not a company production system.',
    problem:
      'An industrial shirt line (press, fold, pack) is hard to examine as a whole without a shared view of the simulated process.',
    solution:
      'The team built XFOLD, a platform to examine those simulations from a control-room dashboard.',
    impact:
      'Reached a working demo during the hackathon. High-level collaboration in industrial robotics and AI; not a production deployment.',
    technologies: ['industrial robotics', 'AI', 'dashboard'],
    links: {
      repo: 'https://github.com/rogarmu8/hackspain_2026_xfold',
    },
    tags: [
      'hackathon',
      'hackathons',
      'hackaton',
      'hackatones',
      'hackspain',
      'xfold',
      'theker',
      'industrial-robotics',
      'ai',
      'dashboard',
      'team-project',
    ],
    visibility: 'public',
    priority: 86,
  },
  {
    id: 'banana-bank',
    title: 'Banana Bank (t·Dots challenge, Oct 2026)',
    shortSummary:
      'Solo entry to the online t·Dots Banana Bank technical challenge (10–11 Oct 2026, about 480 participants). Miguel reached the final (top ten) and defended the project in an interview with the organizers; he did not finish in the top five, which were the prize places. Hackathon challenge, not a production bank.',
    problem:
      'The Banana Bank starter, an AI banking assistant, duplicated transfers and moved money without asking for confirmation.',
    solution:
      'Stable idempotent transfer references plus an explicit unknown state, an approval gate before any money movement, and an operator copilot that reconciles against the bank ledger and shows transfer cards in chat.',
    impact:
      'Test suite grew from 13 to 78 tests. Finalist (top ten of about 480) with an interview with the organizers; not a prize winner.',
    technologies: ['AI agents', 'idempotency', 'testing', 'Playwright'],
    links: {
      repo: 'https://github.com/miguelgarglez/banana-bank-tdots-challenge',
      article: 'https://miguelgarglez.com/posts/two-days-fixing-a-bank-that-moved-money-twice/',
    },
    tags: [
      'hackathon',
      'hackathons',
      'hackaton',
      'hackatones',
      'tdots',
      't·dots',
      'banana-bank',
      'banana',
      'finalist',
      'ai',
      'fintech',
      'idempotency',
      'solo-project',
    ],
    visibility: 'public',
    priority: 86,
  },
  {
    id: 'doc-assistant',
    title: 'Doc Assistant',
    shortSummary:
      'Local assistant for technical documents and invoices from a THEKER interview challenge.',
    solution:
      'Checks citations and declines answers without evidence. Asks for clarification when multiple invoices match and calculates amounts in code.',
    technologies: ['Next.js', 'TypeScript', 'FastAPI', 'Python', 'llama.cpp'],
    links: {
      repo: 'https://github.com/miguelgarglez/doc-assistant',
      article: 'https://miguelgarglez.com/projects/doc-assistant/',
    },
    tags: ['doc-assistant', 'local-ai', 'rag', 'ocr'],
    visibility: 'public',
    priority: 65,
  },
  {
    id: 'genai-intensive-capstone',
    title: 'Google GenAI Intensive capstone',
    shortSummary:
      'Lightweight practical exposure to RAG and GenAI concepts during Google GenAI Intensive, a five-day program that ended with a capstone project.',
    problem:
      'The goal was learning and applying GenAI patterns in a focused course setting, not building a production RAG system.',
    solution:
      'Capstone-style work applying course concepts such as LLMs, retrieval-augmented generation, embeddings, and grounded answers.',
    impact:
      'Gave Miguel light hands-on familiarity with RAG concepts and helped connect GenAI theory with practical implementation tradeoffs.',
    technologies: ['LLM', 'RAG', 'embeddings', 'Google GenAI Intensive'],
    links: {},
    tags: ['ai', 'rag', 'genai', 'capstone', 'learning', 'course'],
    visibility: 'limited',
    priority: 80,
  },
];
