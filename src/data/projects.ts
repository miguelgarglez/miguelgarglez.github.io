export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProjectSubLink = {
  before: string;
  label: string;
  href: string;
  after: string;
};

export type ProjectCategory =
  | "personal-site"
  | "product-platform"
  | "frontend-case-study"
  | "open-source"
  | "native-app"
  | "hackathon"
  | "technical-challenge";

export type ProjectStage = "active" | "maintained" | "archived";

export type ProjectSection = {
  title: string;
  body?: string;
  items?: string[];
};

export type ProjectImage = {
  src: string;
  alt: string;
  /** Optional higher-res source for the lightbox. Falls back to `src`. */
  fullSrc?: string;
  /** CSS object-position for wide crops, e.g. to keep faces in frame. Defaults to top. */
  position?: string;
};

export type Project = {
  slug: string;
  title: string;
  displayName: string;
  href: string;
  external?: boolean;
  description: string;
  sub?: string | ProjectSubLink;
  links?: ProjectLink[];
  stack: string[];
  status: string;
  year: number;
  category: ProjectCategory;
  stage: ProjectStage;
  featured: boolean;
  role: string;
  summary: string;
  capabilities: string[];
  sections?: ProjectSection[];
  images?: ProjectImage[];
  showcaseUrl?: string;
  showcaseLabel?: string;
  repositoryUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  caseStudyUrl?: string;
  /** Optional visual theme for the project detail page. */
  theme?: "hackspain" | "bananabank" | "theker";
};

const projectDetailPath = (slug: string) => `/projects/${slug}`;

export const projects: Project[] = [
  {
    slug: "cv-chat",
    title: "cv-chat",
    displayName: "cv-chat",
    href: "/cv-chat",
    description:
      "My CV with a chat for questions about my work. Try asking about Santander’s business onboarding or the decisions behind a side project.",
    sub: {
      before: "",
      label: "Try the chat",
      href: "/cv-chat/#agent",
      after: "",
    },
    stack: ["Astro", "TypeScript", "GSAP", "Cloudflare Worker"],
    status: "Active",
    year: 2026,
    category: "personal-site",
    stage: "active",
    featured: true,
    role: "Full-stack engineer",
    summary:
      "A personal profile experience that pairs a polished CV with a grounded AI chat over curated profile data.",
    capabilities: [
      "Professional profile and experience overview",
      "Grounded profile Q&A",
      "Animated content-focused CV",
      "Cloudflare Worker chat endpoint",
    ],
    images: [
      {
        src: "/projects/cv-chat/hero.webp",
        alt: "cv-chat hero with ASCII portrait and profile intro",
      },
      {
        src: "/projects/cv-chat/chat-drawer.webp",
        alt: "Chat drawer freshly opened with suggested CV questions",
      },
      {
        src: "/projects/cv-chat/chat-reply.webp",
        alt: "Chat reply answering what kind of engineer Miguel is",
      },
    ],
    liveUrl: "/cv-chat",
    liveLabel: "Open CV",
    caseStudyUrl: projectDetailPath("cv-chat"),
  },
  {
    slug: "video-digest",
    title: "video-digest",
    displayName: "Video Digest",
    href: "https://github.com/miguelgarglez/video-digest",
    external: true,
    description:
      "Turn a YouTube link into a transcript and a Markdown digest you can check against it. Runs on Apple Silicon Macs and Linux x64.",
    sub: "Published on npm as a small local-first tool with agent-friendly JSON contracts and an Artifact Library on disk.",
    stack: ["Bun", "TypeScript", "Python", "TUI"],
    status: "Active",
    year: 2026,
    category: "open-source",
    stage: "active",
    featured: true,
    role: "Full-stack engineer",
    summary:
      "A local-first CLI that turns a YouTube URL into reviewable transcripts and Markdown digests, with a TUI for humans and stable JSON for agents. Package 1.2.0 supports macOS Apple Silicon and Linux x64.",
    capabilities: [
      "YouTube transcript extraction with quality checks",
      "Structured digest generation via OpenCode",
      "Terminal UI and scriptable commands",
      "Local Artifact Library with Markdown and JSON outputs",
      "macOS Apple Silicon and Linux x64 support",
    ],
    images: [
      {
        src: "/projects/video-digest/help.webp",
        alt: "Installing video-digest and viewing CLI help",
      },
      {
        src: "/projects/video-digest/transcript.webp",
        alt: "Transcript command writing Artifact Library files, then listing entries",
      },
      {
        src: "/projects/video-digest/digest.webp",
        alt: "Opening a structured Markdown digest from the Artifact Library",
      },
    ],
    repositoryUrl: "https://github.com/miguelgarglez/video-digest",
    liveUrl: "https://www.npmjs.com/package/video-digest",
    caseStudyUrl: projectDetailPath("video-digest"),
  },
  {
    slug: "banana-bank",
    title: "banana-bank",
    displayName: "Banana Bank",
    href: "/projects/banana-bank/",
    description:
      "A retry could send the same transfer twice. I fixed that failure in an AI banking challenge and added a confirmation step before money could move.",
    sub: {
      before: "Two days, solo. ",
      label: "Read the writeup",
      href: "/posts/two-days-fixing-a-bank-that-moved-money-twice/",
      after: ", with the demo video.",
    },
    stack: ["Next.js", "TypeScript", "SQLite", "OpenAI", "Playwright"],
    status: "Challenge",
    year: 2026,
    category: "hackathon",
    stage: "archived",
    featured: true,
    role: "Everything, with three coding agents reviewing each other",
    summary:
      "A fictional bank launches its AI assistant on Monday. Part 1 found and fixed three failures: a lost bank response duplicated transfers (stable reference per intent, verification against the ledger, an explicit unknown state), the agent moved money without the account holder's confirmation (one authorization gate with a server-verified six-character code), and the agent answered outside banking and mixed document versions (scoped prompt with citations, paragraph chunker, validity filter, corpus rewritten from 80 to 46 documents). Part 2 added an operator copilot that cross-checks app intents with the bank's ledger, drafts a brief anchored to verified facts and reconciles with an audit trail, plus editable transfer cards the agent opens inside the conversation.",
    capabilities: [
      "Idempotent transfers with a stable bank reference and ledger verification",
      "Single authorization gate: proposal, six-character code, one-time atomic approval",
      "Operator copilot: ledger reconciliation, strict-JSON brief, audited actions",
      "Transfer drafts in the chat that go through the same authorization path",
      "78 automated tests (starter had 13), Playwright flows, pixel-parity refactor",
      "Full AI session export with an offline viewer: 14 sessions across three agents",
    ],
    sections: [
      {
        title: "How I worked",
        body: "Every bug reproduced before the fix, with before/after evidence. Every fix with a test that failed first. Devin as the main agent with an implementation subagent; Codex and Cursor as read-only reviewers in two rounds, whose findings are all fixed and covered by tests. The complete sessions were exported verbatim from each tool's local database and shipped with a static viewer.",
      },
    ],
    images: [
      {
        src: "/projects/banana-bank/chat-review.webp",
        alt: "Transfer card inside the chat in review state, with confirmation code and expiry countdown",
      },
      {
        src: "/projects/banana-bank/case-detail.webp",
        alt: "Operator case view with the Money check card flagging a discrepancy between the app and the bank ledger",
      },
      {
        src: "/projects/banana-bank/case-brief.webp",
        alt: "Copilot brief with verified facts, discrepancies and an editable customer reply",
      },
    ],
    repositoryUrl: "https://github.com/miguelgarglez/banana-bank-tdots-challenge",
    liveUrl: "https://www.youtube.com/watch?v=PDGUyNVtR-8",
    caseStudyUrl: projectDetailPath("banana-bank"),
    theme: "bananabank",
  },
  {
    slug: "xfold",
    title: "xfold",
    displayName: "XFOLD",
    href: "/projects/xfold/",
    description:
      "Watch a simulated line press, fold, and bag a shirt. At HackSpain, I built the control room that lets you follow each run live or replay it.",
    sub: {
      before: "Built in 36 hours with three teammates. ",
      label: "Read the writeup",
      href: "/posts/folding-shirts-at-hackspain-2026/",
      after: ", with the demo video.",
    },
    stack: ["Python", "MuJoCo", "Isaac Sim", "Next.js", "TypeScript"],
    status: "Hackathon",
    year: 2026,
    category: "hackathon",
    stage: "archived",
    featured: true,
    role: "Dashboard and sim-to-UI bridge",
    summary:
      "A team project from HackSpain 2026 in Madrid. A shirt rides a belt through a press, a flap folder, a bagger and a seal station, all in simulated physics, and every run streams to a control room you can watch live or replay.",
    capabilities: [
      "Deformable cloth simulation on MuJoCo and Isaac Sim / PhysX",
      "Control-room dashboard with live view, replay and measurements",
      "Run journal over REST and SSE, with per-run video",
      "Camera-based fold-quality score for every cycle",
    ],
    sections: [
      {
        title: "What I focused on",
        body: "Within a team that worked closely all weekend, I built the Next.js control room and the Python bridge between it and the simulation: an append-only run journal, REST for commands, SSE for live events, and the integration contract that let the physics and UI sides work in parallel. Also experiment persistence in SQLite, the live console and the XFOLD branding.",
      },
    ],
    images: [
      {
        src: "/projects/xfold/team.webp",
        alt: "The XFOLD team at HackSpain '26, in front of the event's mosaic wall",
        position: "50% 55%",
      },
      {
        src: "/projects/xfold/brand.webp",
        alt: "XFOLD brand sheet with the folded-sleeve shirt mark and wordmark",
      },
    ],
    repositoryUrl: "https://github.com/rogarmu8/hackspain_2026_xfold",
    liveUrl: "https://www.youtube.com/watch?v=arIuPMPokuY",
    caseStudyUrl: projectDetailPath("xfold"),
    theme: "hackspain",
  },
  {
    slug: "doc-assistant",
    title: "doc-assistant",
    displayName: "Doc Assistant",
    href: "/projects/doc-assistant/",
    description:
      "A local assistant built for a THEKER interview challenge. It shows the passage behind each answer and asks which invoice you mean when several match.",
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "llama.cpp"],
    status: "Technical challenge",
    year: 2026,
    category: "technical-challenge",
    stage: "archived",
    featured: false,
    role: "Full-stack engineer",
    summary:
      "I built a local assistant for technical documents and invoices. Ask a question in plain language and check the passage behind the answer.",
    capabilities: [],
    sections: [
      {
        title: "Citations you can check",
        body: "Each answer points to the document, page or section, and passage it relies on. The app checks those citations before showing the answer. When it cannot find enough evidence, it says so.",
      },
      {
        title: "When invoices are ambiguous",
        body: "If several invoices match, the assistant asks which one you mean. It uses the model to interpret the question and code to look up the records and calculate amounts.",
      },
    ],
    images: [
      {
        src: "/projects/doc-assistant/citations.png",
        alt: "Doc Assistant answering a question about a demo sensor and citing its source document",
      },
      {
        src: "/projects/doc-assistant/invoice-clarification.png",
        alt: "Doc Assistant asking which invoice the user means when several records match",
      },
    ],
    repositoryUrl: "https://github.com/miguelgarglez/doc-assistant",
    caseStudyUrl: projectDetailPath("doc-assistant"),
    theme: "theker",
  },
  {
    slug: "wellstudio-platform",
    title: "wellstudio_platform",
    displayName: "WellStudio Platform",
    href: "https://preview-wellstudio.miguelgarglez.com",
    external: true,
    description:
      "A fitness studio demo with class bookings, member credits, and test payments. See what happens when two people try to book the last spot.",
    sub: "Next.js and PostgreSQL, with Supabase Auth and Stripe test payments.",
    stack: ["Next.js", "TypeScript", "Prisma", "Supabase", "Stripe"],
    status: "Portfolio demo",
    year: 2026,
    category: "product-platform",
    stage: "active",
    featured: true,
    role: "Full-stack engineer",
    summary:
      "I built WellStudio to work through booking capacity, credit accounting, and payment retries in one application. It covers the public site, member accounts, and staff tools. The demo uses synthetic data and has no live studio users.",
    capabilities: [
      "Public schedule, plans, and demo lead capture",
      "Member portal with bookings, cancellations, and credit balances",
      "Staff tools for assisted bookings under the same capacity rules",
      "Credit-pack checkout using either the application simulator or Stripe test mode",
    ],
    sections: [
      {
        title: "Using the demo",
        items: [
          "Visitors can browse sample classes and plans, or leave an enquiry.",
          "Members can book or cancel a class and check their entitlements and credit balance.",
          "Staff can manage the day's classes, open sessions, and book for members within the same capacity limits.",
        ],
      },
      {
        title: "How it's built",
        body: "WellStudio is a modular Next.js monolith. Routes call domain services; PostgreSQL and Prisma store bookings, entitlements, and the credit ledger. Supabase Auth handles identity. Before granting credits, the payment service checks provider events against the purchase recorded locally.",
      },
      {
        title: "Engineering decisions",
        items: [
          "Bookings check capacity and spend credits in a serializable transaction, including when members compete for the last place.",
          "Database migrations keep active bookings unique while preserving repeated cancellations and waitlist history.",
          "Payment, provider-event, and notification keys identify work already processed, so a repeated confirmation does not grant credits again.",
        ],
      },
    ],
    repositoryUrl: "https://github.com/miguelgarglez/wellstudio-platform/tree/preview",
    liveUrl: "https://preview-wellstudio.miguelgarglez.com",
    liveLabel: "Studio website demo",
    showcaseUrl: "https://preview-wellstudio.miguelgarglez.com/showcase",
    showcaseLabel: "Product walkthrough",
    images: [
      {
        src: "/projects/wellstudio-platform/public-classes.webp",
        alt: "Public class schedule on WellStudio",
      },
      {
        src: "/projects/wellstudio-platform/member-home.webp",
        alt: "Member home with upcoming bookings",
      },
      {
        src: "/projects/wellstudio-platform/staff-overview.webp",
        alt: "Staff desk overview for the day",
      },
    ],
    caseStudyUrl: projectDetailPath("wellstudio-platform"),
  },
  {
    slug: "frontend-dual-layout-showcase",
    title: "frontend_dual_layout_showcase",
    displayName: "Frontend Dual Layout Showcase",
    href: "https://miguelgarglez.com/frontend-dual-layout-showcase",
    external: true,
    description:
      "Compare a desktop dashboard built for scanning dense information with a mobile request form that breaks the task into steps.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vitest"],
    status: "Active",
    year: 2025,
    category: "frontend-case-study",
    stage: "active",
    featured: false,
    role: "Frontend engineer",
    summary:
      "A compact frontend case study exploring two contrasting interface flows: an information-dense dashboard and a mobile-first request journey.",
    capabilities: [
      "Responsive desktop dashboard",
      "Mobile-first form flow",
      "Reusable UI states",
      "Validation and interaction patterns",
    ],
    repositoryUrl: "https://github.com/miguelgarglez/frontend-dual-layout-showcase",
    liveUrl: "https://miguelgarglez.com/frontend-dual-layout-showcase",
    caseStudyUrl: projectDetailPath("frontend-dual-layout-showcase"),
  },
  {
    slug: "kubit-react-charts",
    title: "kubit_react_charts",
    displayName: "Kubit React Charts",
    href: "https://github.com/kubit-ui/kubit-react-charts",
    external: true,
    description:
      "I contributed to Santander’s open-source React chart library. One change lets teams choose how numbers appear on bar chart axes.",
    stack: ["React", "TypeScript", "Charts", "Open Source"],
    status: "Active",
    year: 2025,
    category: "open-source",
    stage: "active",
    featured: false,
    role: "Contributor",
    summary:
      "A React chart components library contributed to as part of real product work and shared design-system needs.",
    capabilities: [
      "Reusable chart components",
      "Product interface charting patterns",
      "Design-system-aligned composition",
      "Shared component maintenance",
    ],
    repositoryUrl: "https://github.com/kubit-ui/kubit-react-charts",
    caseStudyUrl: projectDetailPath("kubit-react-charts"),
  },
  {
    slug: "momentum",
    title: "momentum",
    displayName: "Momentum",
    href: "/projects/momentum/",
    description:
      "A macOS menu bar app that tracks project time from the apps and sites you use. When a session matches two projects, you can pick where it belongs.",
    sub: "Source remains public as a case study. The product landing is down.",
    stack: ["Swift", "SwiftUI", "macOS"],
    status: "Archived",
    year: 2026,
    category: "native-app",
    stage: "archived",
    featured: false,
    role: "Native app engineer",
    summary:
      "A local-first macOS app that turned project time into visible progress. Archived after dogfooding: the daily loop did not earn a place in my week.",
    capabilities: [
      "Menu-bar first native macOS UI",
      "Local-first project time tracking",
      "SwiftUI and SwiftData",
      "macOS release packaging",
    ],
    sections: [
      {
        title: "Status",
        body: "Paused. I built this to use it, then stopped. The screenshots below are from the last product landing. The repository stays public as a reference, not as something I am shipping.",
      },
    ],
    images: [
      {
        src: "/projects/momentum/dashboard.webp",
        alt: "Momentum dashboard with project sidebar, summary cards, and monthly chart",
      },
      {
        src: "/projects/momentum/project-detail.webp",
        alt: "Project detail with cumulative stats, streak, and monthly bar chart",
      },
      {
        src: "/projects/momentum/project-editor.webp",
        alt: "Project editor modal for identity, apps, and domains",
      },
      {
        src: "/projects/momentum/status-menu.webp",
        alt: "macOS menu bar status menu for Momentum",
      },
    ],
    repositoryUrl: "https://github.com/miguelgarglez/momentum",
    caseStudyUrl: projectDetailPath("momentum"),
  },
];
