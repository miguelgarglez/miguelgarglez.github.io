import type { Intent } from './types';
import { matchesAny, normalizeText } from './text';

const technicalChallengesPrompt = 'What technical challenges has Miguel worked on?';

export type SuggestedPromptContract = {
  prompt: string;
  intent: Intent;
  factIds?: string[];
  blockIds: string[];
  projectIds?: string[];
  memoryIds?: string[];
  focusedExperience?: { company: string };
  answerGuidance?: string;
  followup?: string;
  showProjectCards?: false;
  /** Paraphrases (any language) that should pin the same context. */
  aliases?: string[];
};

/**
 * Exact visible CV Chat suggested prompts. Retrieval must pin this context
 * so a button click never produces an empty or "no information" answer.
 */
export const suggestedPromptContracts: SuggestedPromptContract[] = [
  {
    prompt: "Explain Miguel's design system experience",
    intent: 'skills',
    factIds: ['primary-stack'],
    blockIds: ['skills-frontend', 'experience-ods'],
    projectIds: ['kubit-react-charts'],
  },
  {
    prompt: 'How does Miguel use AI in engineering?',
    intent: 'skills',
    factIds: ['ai-tools-workflow'],
    blockIds: ['skills-devops', 'experience-ods'],
  },
  {
    prompt: "Summarize Miguel's work style",
    intent: 'work_style',
    blockIds: ['work-style', 'preferred-environments'],
  },
  {
    prompt: 'What makes Miguel a strong product-minded frontend engineer?',
    intent: 'skills',
    factIds: ['primary-stack'],
    blockIds: ['skills-frontend', 'experience-ods', 'recruiter-value-proposition'],
  },
  {
    prompt: 'What has Miguel built at Santander?',
    intent: 'experience',
    factIds: ['current-role'],
    blockIds: ['experience-ods'],
    memoryIds: ['santander-product-onboarding-team'],
    focusedExperience: {
      company: 'Open Digital Services (Santander Group)',
    },
    answerGuidance:
      'Open with what Miguel builds now: the React and TypeScript application flows for Santander business accounts in Mexico and the UK. Explain that he represents frontend with Product and helps set priorities and decide how market requirements translate into the interface. Then cover his earlier Kubit work and the unofficial MCP server in that order.',
  },
  {
    prompt: "Summarize Miguel's QA background",
    intent: 'experience',
    factIds: ['qa-experience'],
    blockIds: ['experience-jember', 'problem-solving-example'],
  },
  {
    prompt: "How did Miguel's early role shape his product mindset?",
    intent: 'experience',
    blockIds: ['experience-electric-save', 'about', 'work-style'],
  },
  {
    prompt: "What is Miguel's academic background?",
    intent: 'education',
    blockIds: ['education'],
  },
  {
    prompt: 'What has Miguel been learning recently?',
    intent: 'education',
    factIds: ['exponential-community'],
    blockIds: ['education-certifications'],
    memoryIds: ['exponential-community-joined', 'google-genai-intensive-capstone'],
  },
  {
    prompt: 'How does this CV chat work?',
    intent: 'summary',
    factIds: ['agent-context'],
    blockIds: ['cv-chat-agent'],
    projectIds: ['cv-chat'],
  },
  {
    prompt: 'What has Miguel built outside work?',
    intent: 'projects',
    factIds: ['hackspain-xfold'],
    blockIds: ['directory-page', 'hackspain-xfold'],
    projectIds: ['wellstudio-platform', 'video-digest', 'xfold'],
    answerGuidance:
      'For a broad overview of Miguel’s work outside his job, start the first sentence by naming WellStudio and describe how the demo brings together bookings, member credits, and payments. In a second sentence, briefly point to Video Digest for YouTube transcripts and digests, and to XFOLD for a team-built dashboard for a simulated industrial line. Use natural prose without project labels or colons. For this broad overview, the three projects shown in the cards are sufficient. If the visitor explicitly asks about a named project, answer that specific question.',

    followup: technicalChallengesPrompt,
    memoryIds: ['directory-and-wellstudio-maturity', 'video-digest-personal-cli'],
    aliases: [
      'outside work',
      'outside of work',
      'side project',
      'side projects',
      'personal project',
      'personal projects',
      'free time',
      'spare time',
      'fuera del trabajo',
      'fuera de su trabajo',
      'fuera de la oficina',
      'proyecto personal',
      'proyectos personales',
      'proyectos propios',
      'tiempo libre',
      'por su cuenta',
    ],
  },
  {
    prompt: technicalChallengesPrompt,
    intent: 'projects',
    factIds: ['tdots-banana-bank'],
    blockIds: ['tdots-banana-bank', 'doc-assistant-theker'],
    projectIds: ['banana-bank'],
    showProjectCards: false,
    answerGuidance:
      'Answer with two short paragraphs, one for Banana Bank and one for Doc Assistant, even if the previous message listed other projects. Start each paragraph with the project name as a Markdown link. Use these exact directory links: [Banana Bank](https://miguelgarglez.com/projects/banana-bank/) and [Doc Assistant](https://miguelgarglez.com/projects/doc-assistant/). Do not link directly to the article or repository in this answer. Identify Banana Bank as a solo t·Dots challenge and explain how stable transfer references and ledger checks prevent duplicate transfers after an uncertain bank response. Keep the optional operator copilot separate from those safeguards if you mention it. Identify Doc Assistant as a THEKER interview exercise and explain how it cites documentation and asks for clarification on ambiguous invoices.',
  },
  {
    prompt: 'What kind of engineer is Miguel?',
    intent: 'skills',
    factIds: ['current-role', 'primary-stack'],
    blockIds: ['about', 'recruiter-value-proposition', 'role-fit', 'skills-frontend'],
  },
];

export function matchSuggestedPrompt(question: string) {
  const normalized = normalizeText(question);
  return (
    suggestedPromptContracts.find(
      (entry) => normalizeText(entry.prompt) === normalized
    ) ??
    suggestedPromptContracts.find(
      (entry) => entry.aliases && matchesAny(question, entry.aliases)
    )
  );
}
