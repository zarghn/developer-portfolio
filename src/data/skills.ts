import type { KnowledgeTrack, SkillDomain, SkillLevel } from '../types/portfolio';

export const skillDomains: SkillDomain[] = [
  {
    id: 'frontend',
    code: 'UI',
    name: 'Core Interface',
    evidence: [
      [
        'Strict TypeScript & App Router',
        'Architected KEYMODE Concept with Next.js App Router, strict TypeScript, four routes, and a typed useReducer store hydrated from localStorage.',
      ],
      [
        'Production React storefronts',
        'Delivered the live KEYMODE bookstore storefront in React and Tailwind CSS, balancing visual craft with responsive usability.',
      ],
      [
        'Component systems & state',
        'Built AXIS and this DELOS 3D portfolio with modular React 19 components, clean Context/reducer boundaries, and Tailwind CSS v4 tokens.',
      ],
      [
        'Design-to-code UX fluency',
        'A background in visual design and UX helps translate Figma files and visual direction directly into crisp, accessible front ends.',
      ],
    ],
    skills: [
      { name: 'React', level: 'Production' },
      { name: 'Next.js', level: 'Project experience' },
      { name: 'TypeScript', level: 'Project experience' },
      { name: 'Tailwind CSS', level: 'Production' },
      { name: 'JavaScript (ES6+)', level: 'Production' },
      { name: 'React Hooks & Context API', level: 'Project experience' },
      { name: 'useReducer State', level: 'Project experience' },
      { name: 'Responsive UI & Accessibility', level: 'Production' },
      { name: 'Design Systems & CSS Tokens', level: 'Production' },
      { name: 'HTML5 & CSS3', level: 'Production' },
      { name: 'Bootstrap', level: 'Project experience' },
      { name: 'jQuery', level: 'Project experience' },
    ],
    concepts: [
      'Component Architecture',
      'Strict Type Contracts',
      'State Management',
      'App Router & SSR / CSR',
      'Design Systems',
      'Accessibility & Keyboard UX',
      'Responsive Layouts',
      'Cross-Browser Reliability',
    ],
  },
  {
    id: 'creative',
    code: 'CX',
    name: 'Creative Experience',
    evidence: [
      [
        'Interactive Three.js & WebGL worlds',
        'Built a procedural DELOS robotics lab and a 36-volume 3D walnut bookcase with raycasting, studio lighting, soft shadows, and GPU cleanup.',
      ],
      [
        'Choreographed motion & micro-interactions',
        'Combined GSAP, Motion, and Lenis across storefronts and experimental web apps while respecting reduced-motion preferences.',
      ],
      [
        '3D modeling & interactive assets',
        'Prepared 3D objects, camera reels, and interactive assets in Blender alongside exploring Rive state-machine animations.',
      ],
      [
        'Procedural graphics & audio',
        'Generated Canvas 2D book textures, throttled film-grain layers, SVG filters, and Web Audio UI feedback without heavy asset bloat.',
      ],
    ],
    skills: [
      { name: 'Three.js', level: 'Production' },
      { name: 'GSAP', level: 'Production' },
      { name: 'Motion', level: 'Project experience' },
      { name: 'Rive', level: 'Learning' },
      { name: 'Blender', level: 'Production' },
      { name: 'Lenis', level: 'Production' },
      { name: 'React Three Fiber', level: 'Working knowledge' },
      { name: 'Raycasting & GPU Cleanup', level: 'Project experience' },
      { name: 'Canvas API & Procedural Textures', level: 'Project experience' },
      { name: 'Web Audio API', level: 'Project experience' },
    ],
    concepts: [
      'Real-Time 3D Rendering',
      'Camera & Lighting Direction',
      'State-Driven Motion',
      'Scroll-Driven Storytelling',
      'Interactive Raycasting',
      'GPU Memory Management',
      'Procedural Graphics',
      '3D Asset Optimization',
    ],
  },
  {
    id: 'engineering',
    code: 'EN',
    name: 'Engineering',
    evidence: [
      [
        'Modern build & CI/CD pipelines',
        'Configured Vite 6 chunk splitting and GitHub Actions workflows that run TypeScript checks, unit tests, and automated deployments.',
      ],
      [
        'Testing & performance discipline',
        'Writing Vitest unit suites, Playwright E2E flows, and auditing Core Web Vitals with Lighthouse alongside manual QA.',
      ],
      [
        'Full-stack backend & databases',
        'Built REST endpoints, PHP backend logic, MySQL integration and admin modules on KEYMODE.',
      ],
      [
        'Computer Engineering foundations',
        'Grounded in data structures, algorithms, SOLID principles, clean architecture, debugging, and ADR-style technical decisions.',
      ],
    ],
    skills: [
      { name: 'Vite', level: 'Production' },
      { name: 'GitHub Actions', level: 'Project experience' },
      { name: 'Playwright', level: 'In progress' },
      { name: 'Vitest', level: 'In progress' },
      { name: 'Lighthouse', level: 'Project experience' },
      { name: '.NET', level: 'Theory' },
      { name: 'Node.js', level: 'Project experience' },
      { name: 'PostgreSQL', level: 'Theory' },
      { name: 'MySQL', level: 'Project experience' },
      { name: 'Python', level: 'Working knowledge' },
      { name: 'Git', level: 'Production' },
      { name: 'cPanel Deployment', level: 'Production' },
      { name: 'Manual Testing & QA', level: 'Production' },
      { name: 'PHP', level: 'Production' },
      { name: 'REST APIs', level: 'Project experience' },
      { name: 'GraphQL', level: 'Theory' },
      { name: 'Docker', level: 'Theory' },
      { name: 'Clean Architecture & SOLID', level: 'Theory' },
      { name: 'Debugging & Root-Cause Analysis', level: 'Production' },
      { name: 'OWASP Security Basics', level: 'Theory' },
    ],
    concepts: [
      'CI/CD Automation',
      'Unit & E2E Testing Strategy',
      'Core Web Vitals & Performance',
      'API Reliability & Validation',
      'Relational Data Modeling',
      'Clean & Layered Architecture',
      'ADR-Style Technical Decisions',
      'Structured Error Handling',
    ],
  },
  {
    id: 'intelligence',
    code: 'AI',
    name: 'Intelligence',
    evidence: [
      [
        'AI Knowledge Workspace (In Progress)',
        'Building a document Q&A workspace supporting PDF ingestion, semantic search/RAG, source-cited answers, and chat history.',
      ],
      [
        'OpenAI API & Vercel AI SDK',
        'Integrating streaming LLM responses, structured prompts, and graceful fallbacks using the OpenAI API and Vercel AI SDK.',
      ],
      [
        'Grounded RAG & retrieval checks',
        'Combining pgvector embeddings with role-based access filtering and retrieval/answer evaluation checks before shipping.',
      ],
      [
        'Portfolio AI Companion',
        'Built the interactive bilingual assistant inside this portfolio with hybrid Vercel AI SDK streaming and local RAG fallback.',
      ],
    ],
    skills: [
      { name: 'OpenAI API', level: 'In progress' },
      { name: 'Vercel AI SDK', level: 'In progress' },
      { name: 'RAG', level: 'In progress' },
      { name: 'Embeddings & pgvector', level: 'In progress' },
      { name: 'PDF Ingestion & Chunking', level: 'In progress' },
      { name: 'Streaming Responses', level: 'Project experience' },
      { name: 'Source-Cited Grounded Answers', level: 'In progress' },
      { name: 'Retrieval & Answer Evaluation', level: 'In progress' },
      { name: 'Cost & Latency Awareness', level: 'Working knowledge' },
    ],
    concepts: [
      'Retrieval-Augmented Generation (RAG)',
      'Semantic Search & Embeddings',
      'Streaming LLM Interfaces',
      'Source Citation Grounding',
      'Retrieval & Answer Evaluation',
      'RBAC Pre-Filtering in RAG',
      'Token Cost & Latency Budgets',
      'Graceful Fallbacks & Guardrails',
    ],
  },
];

export const engineeringKnowledge: KnowledgeTrack[] = [
  {
    name: 'Collaboration & Ownership',
    items: [
      'Technical Decision-Making',
      'Architecture Notes (ADR-style)',
      'Code Review',
      'Cross-Functional Collaboration',
      'End-to-End Project Ownership',
    ],
  },
  {
    name: 'Testing & Quality',
    items: [
      'Vitest',
      'Playwright',
      'Lighthouse Audits',
      'Unit & Integration Testing',
      'API Testing (Postman)',
      'Manual QA & Edge Cases',
    ],
  },
  {
    name: 'Database & Backend',
    items: [
      'SQL & Relational Modeling',
      'MySQL',
      'Node.js & REST APIs',
      'PHP & Admin Tooling',
      'Indexing & Relationships',
    ],
  },
  {
    name: 'DevOps & Delivery',
    items: [
      'Git & GitHub Actions',
      'Vite & Production Bundling',
      'cPanel Hosting & Deployment',
      'Scrum-based Delivery',
    ],
  },
  {
    name: 'Theoretical Knowledge',
    items: ['.NET', 'PostgreSQL', 'GraphQL', 'Docker', 'Clean Architecture & SOLID', 'OWASP Security Basics', 'Express & NestJS'],
  },
  {
    name: 'Product, UX & Visual Craft',
    items: [
      'UI/UX Design & Review',
      'Figma to Production Code',
      'Motion & Interactive Design',
      'Digital & Traditional Painting',
      'Photography & Art Direction',
    ],
  },
  {
    name: 'Robotics (getting started)',
    items: ['Python', 'C++', 'Linux', 'Robotics Fundamentals'],
  },
];

export function levelToSegments(level: SkillLevel): number {
  switch (level) {
    case 'Production':
      return 5;
    case 'Core foundation':
    case 'Project experience':
      return 4;
    case 'Working knowledge':
      return 3;
    case 'Theory':
    case 'In progress':
    case 'Learning':
      return 2;
  }
}

const SKILL_NOTES: Record<string, { summary: string; tags: string[] }> = {
  react: {
    summary: 'Composing maintainable interfaces with modular React 19 components, hooks, and predictable state.',
    tags: ['React 19', 'Components', 'Production'],
  },
  'next.js': {
    summary: 'App Router layouts, route architecture, and full-stack TypeScript web applications.',
    tags: ['App Router', 'SSR / CSR', 'Routing'],
  },
  typescript: {
    summary: 'Strict static typing across state reducers, API payloads, and UI component contracts.',
    tags: ['Strict mode', 'Type safety', 'Maintainability'],
  },
  'tailwind css': {
    summary: 'Token-driven design systems and responsive layouts built cleanly with Tailwind CSS v4.',
    tags: ['Tailwind v4', 'Design tokens', 'Production'],
  },
  'three.js': {
    summary: 'Interactive real-time WebGL environments with studio lighting, raycasting, and explicit GPU cleanup.',
    tags: ['WebGL', 'Raycasting', 'GPU cleanup'],
  },
  gsap: {
    summary: 'Choreographed UI and scroll-linked timelines balanced with smooth usability.',
    tags: ['Timelines', 'Motion', 'Production'],
  },
  motion: {
    summary: 'Fluid, physics-driven React interface transitions and interactive micro-animations.',
    tags: ['React motion', 'Transitions', 'UX polish'],
  },
  rive: {
    summary: 'Exploring interactive vector state machines for lightweight, responsive product animations.',
    tags: ['State machines', 'Interactive vector', 'Creative UI'],
  },
  blender: {
    summary: '3D modeling, material look-dev, lighting studies, and animated camera reels for the web.',
    tags: ['3D modeling', 'Lighting', 'Production'],
  },
  vite: {
    summary: 'Fast local development, custom chunk splitting, and lean production bundles.',
    tags: ['Vite 6', 'Bundling', 'Production'],
  },
  'github actions': {
    summary: 'Automated CI/CD pipelines running TypeScript checks, tests, and GitHub Pages builds on every push.',
    tags: ['CI/CD', 'Automation', 'GitHub'],
  },
  playwright: {
    summary: 'End-to-end browser tests verifying critical user flows, navigation, and modal interactions.',
    tags: ['E2E testing', 'Reliability', 'In progress'],
  },
  vitest: {
    summary: 'Fast TypeScript unit tests validating core logic, reducers, and retrieval scoring.',
    tags: ['Unit tests', 'Vite-native', 'In progress'],
  },
  lighthouse: {
    summary: 'Auditing Core Web Vitals, accessibility, and frame-time budgets before release.',
    tags: ['Web Vitals', 'Accessibility', 'Performance'],
  },
  '.net': {
    summary: 'Theoretical knowledge of .NET backend concepts; not yet used in a shipped project.',
    tags: ['Theory', 'Backend'],
  },
  postgresql: {
    summary: 'Theoretical knowledge, being applied in the in-progress AI Knowledge Workspace.',
    tags: ['Theory', 'Databases'],
  },
  graphql: {
    summary: 'Theoretical knowledge of GraphQL schemas and queries.',
    tags: ['Theory', 'APIs'],
  },
  docker: {
    summary: 'Theoretical knowledge of containers and images.',
    tags: ['Theory', 'DevOps'],
  },
  'clean architecture & solid': {
    summary: 'Theoretical grounding from Computer Engineering studies.',
    tags: ['Theory', 'Design'],
  },
  'owasp security basics': {
    summary: 'Theoretical knowledge of common web security risks.',
    tags: ['Theory', 'Security'],
  },
  mysql: {
    summary: 'MySQL integration behind a client bookstore: storefront, admin panel and orders.',
    tags: ['SQL', 'Client work'],
  },
  'openai api': {
    summary: 'Integrating chat completions, embeddings, and streaming responses with structured prompts and guardrails.',
    tags: ['LLMs', 'Streaming', 'Intelligence'],
  },
  'vercel ai sdk': {
    summary: 'Building streaming AI chat routes and clean frontend hooks with provider-agnostic TypeScript abstractions.',
    tags: ['Streaming UX', 'TypeScript', 'AI SDK'],
  },
  rag: {
    summary: 'Retrieval-Augmented Generation pipelines pairing semantic vector search with source-cited answers.',
    tags: ['Semantic search', 'Citations', 'Grounding'],
  },
};

export function getSkillInsight(name: string, domainName: string) {
  const hit = SKILL_NOTES[name.toLowerCase()];
  if (hit) return hit;
  return {
    summary: `Applied across ${domainName.toLowerCase()} workflows in shipped web products and active builds.`,
    tags: [domainName, 'Hands-on'],
  };
}
