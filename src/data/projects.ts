import type { ProjectRecord } from '../types/portfolio';

export const projectsData: ProjectRecord[] = [
  {
    id: 'ai-knowledge-workspace',
    title: 'AI Knowledge Workspace',
    category: 'AI / RAG · Full-Stack Application',
    filterKey: 'ai',
    status: 'IN PROGRESS',
    description:
      'Document Q&A workspace supporting PDF ingestion, semantic search/RAG, source-cited answers, chat history, and user/document management.',
    contribution:
      'Solo full-stack build: designing the PDF ingestion and pgvector retrieval pipeline, role-based access boundaries, streaming UI, and retrieval/answer evaluation checks ahead of final release.',
    technologies: [
      'TypeScript',
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'pgvector',
      'LLM APIs',
      'RAG',
    ],
    coverImage: './images/projects/ai-knowledge-cover.jpg',
    gallery: [],
    highlights: [
      [
        'PDF Ingestion & Semantic Search',
        'Parsing uploaded PDFs into overlapping chunks, generating embeddings, and indexing them in PostgreSQL with pgvector for semantic retrieval.',
      ],
      [
        'Source-Cited Streaming Answers',
        'Streaming LLM responses grounded in retrieved chunks with inline document and page citations plus persistent conversation history.',
      ],
      [
        'Evaluation & Quality Checks',
        'Implementing retrieval and answer evaluation checks to monitor grounding accuracy, citation coverage, and failure modes before release.',
      ],
      [
        'Access Control & Reliability',
        'Enforcing role-based access boundaries across users and documents, structured error handling, and token/latency cost awareness.',
      ],
    ],
    links: {
      sourceComingSoon: true,
    },
  },
  {
    id: 'keymode',
    title: 'KEYMODE',
    category: 'E-commerce / Concept Build',
    filterKey: 'creative',
    description:
      'My own concept for a mobile-first bookstore that feels like a lamp-lit library: a 3D book of the month, a walk-up bookcase of 36 volumes, curated discovery, a sample reader and a personal reading shelf. Front-end build; checkout is a preview.',
    contribution:
      'Solo project: concept, UI design and front-end engineering, including the 3D scenes.',
    technologies: [
      'Next.js 14',
      'TypeScript',
      'Three.js',
      'GSAP',
      'Tailwind CSS',
      'React 18',
      'Web Audio API',
    ],
    coverImage: './images/projects/keymode-cover.jpg',
    gallery: [
      './images/projects/keymode-1.jpg',
      './images/projects/keymode-2.jpg',
    ],
    highlights: [
      [
        'Architecture',
        'Next.js App Router with four routes (home, explore, shelf, profile), strict TypeScript, and a typed useReducer store that separates persisted data from transient UI state and hydrates from localStorage.',
      ],
      [
        'Real-time 3D',
        'Imperative Three.js scenes wrapped in React: walnut bookcase, pendant lamp, soft shadows, dust particles, and raycasting for hover and tap on each hardcover.',
      ],
      [
        'Performance',
        'Capped device pixel ratio, render loops that respect on-screen visibility through IntersectionObserver, ResizeObserver-driven sizing, and explicit disposal of geometries, materials and textures.',
      ],
      [
        'Procedural assets',
        'Book covers, spines and backs are drawn with the Canvas 2D API, and UI sounds are synthesized with Web Audio, so neither needs image or audio files.',
      ],
      [
        'Mobile interaction',
        'Bottom navigation, swipe-to-dismiss sheets, and history integration so the browser and Android back buttons close the open sheet instead of leaving the app.',
      ],
      [
        'Reader preferences',
        'Font size, serif or sans, three reading themes, reduced motion, film grain and lamp lighting.',
      ],
    ],
    links: {
      source: 'https://github.com/zarghn/bookstore',
    },
  },
  {
    id: 'keymode-live',
    title: 'KEYMODE LIVE',
    category: 'E-commerce / Production · Team Project',
    filterKey: 'product',
    description:
      'The production version of the KEYMODE bookstore, delivered by a three-person team: a React and Tailwind CSS storefront with Three.js, GSAP, and Lenis motion on a PHP backend with a database and admin panel. The live site has since been redesigned; these screenshots show the version I worked on.',
    contribution:
      'Three-person product team. Built the storefront, implemented about 50% of the API endpoints, contributed to PHP backend logic and MySQL integration, built order management, expanded admin management modules (users, header/content), debugged checkout/purchase flows and UI/UX edge cases, and handled deployment.',
    technologies: ['React', 'PHP', 'Three.js', 'GSAP', 'Lenis', 'Tailwind CSS', 'MySQL', 'cPanel'],
    coverImage: './images/projects/keymode-live-cover.jpg',
    gallery: [
      './images/projects/keymode-live-1.jpg',
      './images/projects/keymode-live-2.jpg',
      './images/projects/keymode-live-3.jpg',
    ],
    highlights: [
      [
        '3D and motion',
        'The shipped storefront used Three.js, GSAP and Lenis for its interactive presentation and motion.',
      ],
      ['Front end', 'Built the storefront interface with React and Tailwind CSS, balancing visual polish with usability.'],
      ['Back end', 'Developed PHP backend endpoints connected directly to the site database.'],
      [
        'Admin panel',
        'Expanded database-driven admin modules—including user information and header content—for direct operational management.',
      ],
      ['Purchase flow', 'Debugged the checkout and buying process end to end and verified UI/UX edge cases.'],
      ['Operations', 'Handled server deployment via cPanel and cross-functional iteration with product and design.'],
    ],
    links: {
      live: 'https://keymode.com/books',
    },
  },
  {
    id: 'axis',
    title: 'AXIS',
    category: 'Productivity Dashboard / React',
    filterKey: 'product',
    description:
      'A project and task management dashboard designed in Figma and built in React: projects, per-project tasks, a focus timer and weekly progress analytics.',
    contribution: 'Solo project: Figma design and React implementation.',
    technologies: ['React 19', 'Vite', 'Tailwind CSS 4', 'Context API', 'localStorage'],
    coverImage: './images/projects/axis-cover.jpg',
    gallery: [
      './images/projects/axis-1.jpg',
      './images/projects/axis-2.jpg',
      './images/projects/axis-3.jpg',
    ],
    highlights: [
      [
        'Component design',
        'Header, project list, task list, timer, calendar and analytics are separate components, with shared state lifted to the dashboard page.',
      ],
      [
        'State and persistence',
        'Projects and completed work sessions are persisted to localStorage; authentication state is shared through the Context API.',
      ],
      [
        'Task workflow',
        'Full create, edit and delete for projects and tasks, three task states cycled in place, project search and a custom date picker.',
      ],
      [
        'Focus timer',
        'An SVG progress ring with start, pause and reset, linked to a selected task, recording the time worked.',
      ],
      [
        'Analytics',
        'Weekly chart computed from recorded sessions, with a Saturday week start and a comparison with the previous week.',
      ],
      ['Scope', 'Front end only; the login is a demo account.'],
    ],
    links: {
      source: 'https://github.com/zarghn/Axis',
    },
  },
  {
    id: 'reced',
    title: 'receD',
    category: 'Web Application / REST API',
    filterKey: 'web',
    description:
      'A recipe discovery app over the Forkify REST API: search, detailed recipes with live serving scaling, bookmarks and recipe upload.',
    contribution: 'Solo project: UI design and implementation.',
    technologies: ['JavaScript', 'Forkify REST API', 'HTML', 'CSS', 'Lenis'],
    coverImage: './images/projects/reced-cover.jpg',
    gallery: [
      './images/projects/reced-1.jpg',
      './images/projects/reced-2.jpg',
    ],
    highlights: [
      [
        'API integration',
        'GET and POST requests with fetch and async/await, response status checks, error handling and a loading state.',
      ],
      [
        'Data handling',
        'Client-side pagination of search results and ingredient quantities recalculated as servings change.',
      ],
      ['Persistence', 'Bookmarks saved in localStorage and restored on the next visit.'],
      [
        'Forms',
        'The add-recipe form validates every field and ingredient before sending it to the API.',
      ],
      ['Motion', 'Lenis smooth scrolling and IntersectionObserver section reveals.'],
    ],
    links: {
      source: 'https://github.com/zarghn/receD',
    },
  },
  {
    id: 'iwallet',
    title: 'iWallet',
    category: 'Fintech / Front-End Application',
    filterKey: 'product',
    description:
      'A digital-banking front end in vanilla JavaScript: marketing landing page, login and an account dashboard with transfers, loans, derived balances, validation, and session timeout.',
    contribution: 'Solo project: UI design and implementation.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'sessionStorage', 'IntersectionObserver'],
    coverImage: './images/projects/iwallet-cover.jpg',
    gallery: [
      './images/projects/iwallet-1.jpg',
      './images/projects/iwallet-2.jpg',
      './images/projects/iwallet-3.jpg',
    ],
    highlights: [
      [
        'Ledger logic',
        'Balance, income, spending and interest are all derived from one list of movements with map, filter and reduce, so the summary stays consistent after every operation.',
      ],
      [
        'Business rules',
        'Transfers check amount, recipient, self-transfer and available balance; loans need a qualifying deposit of at least 10%; closing an account requires re-entering credentials.',
      ],
      [
        'Session handling',
        'The logged-in account is kept in sessionStorage, the dashboard redirects visitors who are not logged in, and a five-minute timer ends the session.',
      ],
      [
        'Landing page',
        'Sticky navigation, scroll reveal and lazy images with IntersectionObserver, tabbed operations and a keyboard-controllable testimonial slider.',
      ],
      [
        'Scope',
        'Front-end demonstration with mock data; authentication is simulated and there is no server.',
      ],
    ],
    links: {
      source: 'https://github.com/zarghn/iwallet',
    },
  },
  {
    id: 'moodiy',
    title: 'MOODIY',
    category: 'Web Experience / Music',
    filterKey: 'creative',
    description:
      'MOODIY, a music-themed website built around choosing a mood by melody: instrument gallery, genre selector, animated statistics and a category page.',
    contribution: 'Solo project: UI design and implementation.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Canvas API'],
    coverImage: './images/projects/moodiy-cover.jpg',
    gallery: [
      './images/projects/moodiy-1.jpg',
      './images/projects/moodiy-2.jpg',
    ],
    highlights: [
      [
        'Interactive showcases',
        'Instrument and genre selectors kept in sync with their pagination dots.',
      ],
      [
        'Canvas effects',
        'A film-grain layer generated pixel by pixel on canvas, throttled to about 15 frames per second to limit cost.',
      ],
      [
        'Cursor motion',
        'Gradient shapes follow the pointer with eased interpolation on requestAnimationFrame, combined with an SVG goo filter.',
      ],
      ['Scroll behaviour', 'Statistic counters animate once, when their section comes into view.'],
    ],
    links: {
      source: 'https://github.com/zarghn/moodly',
    },
  },
];
