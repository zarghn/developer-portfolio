import type { KnowledgeTrack, SkillDomain, SkillLevel } from '../types/portfolio';

export const skillDomains: SkillDomain[] = [
  {
    id: 'core',
    code: 'CE',
    name: 'Core Engineering',
    evidence: [
      [
        'Computer Engineering (AI) foundation',
        'Data structures, algorithms, relational modeling, and system design fundamentals underpin how I architect and debug.',
      ],
      [
        'Typed state & separation of concerns',
        'KEYMODE Concept uses a strict TypeScript reducer store separating persisted data from transient UI state.',
      ],
      [
        'Deterministic business rules',
        'iWallet derives balances from a single transaction ledger and validates transfers, loans, and session timeouts.',
      ],
      [
        'Debugging & root-cause analysis',
        'Traced end-to-end checkout, database, and UI/UX edge cases on KEYMODE in production.',
      ],
    ],
    skills: [
      { name: 'TypeScript', level: 'Project experience' },
      { name: 'JavaScript (ES6+)', level: 'Production' },
      { name: 'Python', level: 'Working knowledge' },
      { name: 'PHP', level: 'Production' },
      { name: 'SQL', level: 'Core foundation' },
      { name: 'Data Structures & Algorithms', level: 'Core foundation' },
      { name: 'OOP & SOLID Principles', level: 'Core foundation' },
      { name: 'Design Patterns', level: 'Core foundation' },
      { name: 'Frontend & Backend Architecture', level: 'Core foundation' },
      { name: 'Relational Data Modeling', level: 'Core foundation' },
      { name: 'System Design Fundamentals', level: 'Core foundation' },
      { name: 'Debugging & Root-Cause Analysis', level: 'Production' },
      { name: 'Clean Code & Code Review', level: 'Core foundation' },
      { name: 'Architecture Notes (ADR-style)', level: 'Working knowledge' },
    ],
    concepts: [
      'Complexity Analysis (Big-O)',
      'Clean Architecture',
      'Layered & MVC Architecture',
      'Technical Decision-Making',
      'ADR-Style Architecture Notes',
      'Code Review',
      'End-to-End Ownership',
      'Requirements Analysis',
      'Testing Strategy',
    ],
  },
  {
    id: 'frontend',
    code: 'FE',
    name: 'Frontend & 3D Web',
    evidence: [
      [
        'Production storefront & motion',
        'Built the KEYMODE storefront with React, Tailwind CSS, Three.js, GSAP, and Lenis while keeping navigation smooth.',
      ],
      [
        'Typed Next.js architecture',
        'KEYMODE Concept runs on the Next.js App Router with strict TypeScript, four routes, and localStorage hydration.',
      ],
      [
        'Real-time WebGL discipline',
        'Capped pixel ratios, visibility-aware render loops, raycast selection, and explicit GPU resource cleanup.',
      ],
      [
        'Design-to-code UX fluency',
        '~5 years across UX and graphic design shorten handoff friction from Figma to responsive React components.',
      ],
    ],
    skills: [
      { name: 'React', level: 'Production' },
      { name: 'Next.js', level: 'Project experience' },
      { name: 'Tailwind CSS', level: 'Production' },
      { name: 'React Hooks & Context API', level: 'Project experience' },
      { name: 'useReducer State', level: 'Project experience' },
      { name: 'Responsive UI & Accessibility', level: 'Production' },
      { name: 'Three.js', level: 'Production' },
      { name: 'GSAP', level: 'Production' },
      { name: 'Lenis', level: 'Production' },
      { name: 'React Three Fiber', level: 'Working knowledge' },
      { name: 'Canvas API & Procedural Textures', level: 'Project experience' },
      { name: 'Raycasting & GPU Cleanup', level: 'Project experience' },
      { name: 'Web Audio API', level: 'Project experience' },
      { name: 'Performance & Rendering Optimization', level: 'Production' },
      { name: 'Blender', level: 'Production' },
    ],
    concepts: [
      'Component Architecture',
      'State Management',
      'App Router & SSR / CSR',
      'Design Systems',
      'Performance & Rendering Optimization',
      'Real-time 3D Scene Architecture',
      'Scroll-Driven Motion',
      'Accessibility',
      'Cross-Browser Reliability',
    ],
  },
  {
    id: 'backend',
    code: 'BP',
    name: 'Backend & Production',
    evidence: [
      [
        'Production PHP & database endpoints',
        'Developed backend endpoints for KEYMODE connected to its relational database and expanded admin modules.',
      ],
      [
        'REST & GraphQL API engineering',
        'Built reliable client-server flows with status checks, validation, pagination, and structured error handling.',
      ],
      [
        'Deployment & CI/CD workflows',
        'Managed production releases on cPanel and automated Git/GitHub CI/CD pipelines with Docker container readiness.',
      ],
      [
        'Security & reliability awareness',
        'Applying OWASP-aware security fundamentals, role-based access boundaries, and structured logging.',
      ],
    ],
    skills: [
      { name: 'Node.js', level: 'Working knowledge' },
      { name: 'Express.js', level: 'Working knowledge' },
      { name: 'NestJS', level: 'Working knowledge' },
      { name: 'PostgreSQL', level: 'Working knowledge' },
      { name: 'REST API Design', level: 'Project experience' },
      { name: 'GraphQL', level: 'Working knowledge' },
      { name: 'Database Integration & Admin Modules', level: 'Production' },
      { name: 'Docker', level: 'Working knowledge' },
      { name: 'Git / GitHub CI/CD Workflows', level: 'Project experience' },
      { name: 'Automated Testing', level: 'In progress' },
      { name: 'OWASP-Aware Security Basics', level: 'Working knowledge' },
      { name: 'Structured Logging & Error Handling', level: 'Working knowledge' },
      { name: 'Cloud & cPanel Deployment', level: 'Production' },
    ],
    concepts: [
      'API Reliability & Contracts',
      'Authentication & Role-Based Access',
      'OWASP Security Fundamentals',
      'Validation & Error Handling',
      'Structured Logging',
      'Containerization (Docker)',
      'CI/CD Automation',
      'Database Indexing & Relationships',
      'Automated Testing Strategy',
    ],
  },
  {
    id: 'ai',
    code: 'AI',
    name: 'Modern AI Engineering',
    evidence: [
      [
        'AI Knowledge Workspace (In Progress)',
        'Building a document Q&A workspace with PDF ingestion, semantic search/RAG, source citations, and chat history.',
      ],
      [
        'Vector retrieval with pgvector',
        'Combining relational access boundaries with PostgreSQL pgvector embeddings so retrieval stays scoped per user.',
      ],
      [
        'Evaluation & grounding checks',
        'Structuring retrieval and answer evaluation checks alongside streaming responses and fallback handling.',
      ],
      [
        'Cost & latency trade-offs',
        'Measuring chunk sizes, top-k retrieval budgets, and token usage to balance answer quality with response speed.',
      ],
    ],
    skills: [
      { name: 'LLM API Integration', level: 'In progress' },
      { name: 'RAG & Embeddings (pgvector)', level: 'In progress' },
      { name: 'PDF Ingestion & Chunking', level: 'In progress' },
      { name: 'Source-Cited Grounded Answers', level: 'In progress' },
      { name: 'Streaming Responses', level: 'In progress' },
      { name: 'Retrieval & Answer Evaluation', level: 'In progress' },
      { name: 'Cost & Latency Awareness', level: 'Working knowledge' },
      { name: 'AI-Assisted Development', level: 'Production' },
      { name: 'Role-Based Access in AI Apps', level: 'In progress' },
    ],
    concepts: [
      'Retrieval-Augmented Generation (RAG)',
      'Vector Embeddings & pgvector',
      'Chunking & Citation Grounding',
      'Retrieval & Answer Evaluation',
      'Streaming UX & Backpressure',
      'Token Cost & Latency Budgets',
      'RBAC Filtering Before Retrieval',
      'Structured Outputs & Fallbacks',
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
    name: 'Database Engineering',
    items: [
      'SQL Fundamentals',
      'PostgreSQL & pgvector',
      'Relational Database Design',
      'Database Relationships',
      'Indexing',
      'ORM Fundamentals',
    ],
  },
  {
    name: 'Testing & Quality',
    items: [
      'Unit Testing',
      'Integration Testing',
      'API Testing',
      'Vitest',
      'Postman',
      'Playwright',
      'Manual QA & Edge Cases',
    ],
  },
  {
    name: 'DevOps & Security',
    items: [
      'Git & GitHub Actions',
      'Docker',
      'Linux',
      'OWASP Security Basics',
      'Structured Logging',
      'cPanel & Cloud Readiness',
    ],
  },
  {
    name: 'Product & UX',
    items: [
      'UX Design',
      'UI Review',
      'Figma',
      'Graphic Design',
      'Digital Marketing',
      'Design-to-Engineering Handoff',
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
    case 'In progress':
    case 'Learning':
      return 2;
  }
}

const SKILL_NOTES: Record<string, { summary: string; tags: string[] }> = {
  typescript: {
    summary: 'Strict static typing across state reducers, API contracts, and UI components.',
    tags: ['Type safety', 'Contracts', 'Maintainability'],
  },
  'javascript (es6+)': {
    summary: 'Core browser and server runtime language across production storefronts and standalone apps.',
    tags: ['Async/Await', 'Browser APIs', 'Production'],
  },
  react: {
    summary: 'Modular component systems with predictable state management and clean UX polish.',
    tags: ['Components', 'Hooks', 'Production'],
  },
  'next.js': {
    summary: 'App Router layouts, routing, and full-stack TypeScript application architecture.',
    tags: ['App Router', 'SSR / CSR', 'Routing'],
  },
  'tailwind css': {
    summary: 'Consistent dark/light design tokens and responsive layouts without stylesheet bloat.',
    tags: ['Design tokens', 'Responsive UI', 'Production'],
  },
  'three.js': {
    summary: 'Interactive real-time WebGL scenes with raycasting, lighting, and explicit GPU cleanup.',
    tags: ['WebGL', 'Raycasting', 'GPU cleanup'],
  },
  gsap: {
    summary: 'Choreographed motion and scroll-linked transitions balanced with usability.',
    tags: ['Motion', 'Timelines', 'Production'],
  },
  lenis: {
    summary: 'Smooth inertia scrolling tuned for responsive storefronts and web apps.',
    tags: ['Scroll UX', 'Motion', 'Production'],
  },
  'node.js': {
    summary: 'JavaScript/TypeScript backend services, REST endpoints, and streaming API handlers.',
    tags: ['Backend', 'APIs', 'Runtime'],
  },
  postgresql: {
    summary: 'Relational schema design, querying, and vector storage with pgvector for RAG.',
    tags: ['Relational DB', 'SQL', 'pgvector'],
  },
  php: {
    summary: 'Production backend endpoints, database integration, and admin modules on KEYMODE.',
    tags: ['Production', 'Database', 'Admin panel'],
  },
  docker: {
    summary: 'Reproducible local and cloud-ready container setups for full-stack applications.',
    tags: ['Containers', 'Reproducibility', 'DevOps'],
  },
  'llm api integration': {
    summary: 'Connecting language model APIs with streaming responses, retries, and structured outputs.',
    tags: ['Modern AI', 'Streaming', 'In progress'],
  },
  'rag & embeddings (pgvector)': {
    summary: 'Semantic document indexing and vector retrieval scoped to workspace permissions.',
    tags: ['RAG', 'pgvector', 'Semantic search'],
  },
  'retrieval & answer evaluation': {
    summary: 'Checking context relevance, citation grounding, and edge cases before shipping AI features.',
    tags: ['Evals', 'Grounding', 'Quality'],
  },
  'cost & latency awareness': {
    summary: 'Managing token budgets, chunk sizes, and response latency in practical AI workflows.',
    tags: ['Latency', 'Token budget', 'Trade-offs'],
  },
  'ai-assisted development': {
    summary: 'Using AI purposefully for debugging, exploration, and velocity while owning architecture and code quality.',
    tags: ['Workflow', 'Code review', 'Ownership'],
  },
  'automated testing': {
    summary: 'Expanding unit, integration, and end-to-end test coverage alongside manual QA.',
    tags: ['Vitest', 'Playwright', 'In progress'],
  },
  'architecture notes (adr-style)': {
    summary: 'Documenting key technical trade-offs and design decisions clearly for future maintainers.',
    tags: ['ADR', 'Ownership', 'Clarity'],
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
