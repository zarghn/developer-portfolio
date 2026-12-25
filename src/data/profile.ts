import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  fullName: 'Zahra Qorbany',
  firstName: 'Zahra',
  lastName: 'Qorbany',
  title: 'Full-Stack Software Engineer',
  specialization: 'TypeScript · React · Next.js · Node.js · PostgreSQL · Practical AI (RAG)',
  introduction:
    'Full-stack software developer with 3+ years of experience building web applications, e-commerce platforms, and clean user interfaces, backed by a Computer Engineering (AI) degree and ~5 years around digital products and UX. Focused on maintainable architecture, API reliability, practical AI integration (RAG), and end-to-end delivery.',
  education: 'B.Sc. in Computer Engineering (AI) · IAUM',
  portraitUrl: './images/portrait.webp',
  cvUrl: './resume/Zahra-Qorbany-CV.pdf',
  focusAreas: [
    'Full-Stack Architecture',
    'API Reliability',
    'Practical AI & RAG',
    'Interactive & 3D Web',
    'UX-Driven Delivery',
  ],
  interests: [
    { title: 'Software Engineering', descriptor: 'SYSTEMS / ARCHITECTURE' },
    { title: 'Modern AI & RAG Systems', descriptor: 'LLMS / PGVECTOR / EVALS' },
    { title: 'Interactive Systems', descriptor: 'INPUT / RESPONSE' },
    { title: 'Digital Product Development', descriptor: 'PRODUCT / OWNERSHIP' },
    { title: '3D Web Experiences', descriptor: 'SPATIAL / REAL-TIME' },
  ],
  experience: [
    {
      kicker: 'ONLINE BOOKSTORE · 3-PERSON PRODUCT TEAM',
      role: 'Full-Stack Developer — KEYMODE',
      wide: true,
      bullets: [
        'Built the storefront in React and Tailwind CSS with Three.js, GSAP, and Lenis motion, balancing visual polish with usability.',
        'Developed PHP backend endpoints connected to the database and expanded admin management modules (users, header/content).',
        'Debugged checkout and purchase flows, verified UI/UX edge cases, and handled deployment and cross-functional iteration with product and design.',
      ],
    },
    {
      kicker: '3 YEARS',
      role: 'Web Developer — E-Commerce & Business Websites',
      wide: true,
      summary:
        'Delivered responsive storefronts and business sites from requirements to launch, owning implementation trade-offs and post-release fixes.',
    },
    {
      kicker: '~5 YEARS · PRODUCT & DESIGN',
      role: 'Digital Marketing, Graphic Design & UX',
      summary:
        'Collaborated across UX, visual design, and frontend/deployment tasks, shortening handoff friction between design and engineering.',
    },
    {
      kicker: 'INDEPENDENT ENGINEERING',
      role: 'Full-Stack, AI & Creative Web Projects',
      summary:
        'Building an AI Knowledge Workspace (RAG/pgvector) alongside shipped front-end and interactive builds including KEYMODE Concept, AXIS, receD, iWallet, and MOODIY.',
    },
    {
      kicker: 'EDUCATION',
      role: 'B.Sc. in Computer Engineering (Artificial Intelligence)',
      summary:
        'Islamic Azad University, Mashhad (IAUM). Coursework covering data structures, algorithms, OOP, SOLID principles, design patterns, databases, and clean architecture.',
    },
  ],
  channels: [
    {
      id: 'github',
      label: 'GitHub',
      kind: 'social',
      value: 'github.com/zarghn',
      href: 'https://github.com/zarghn',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      kind: 'social',
      value: 'linkedin.com/in/zarghn',
      href: 'https://www.linkedin.com/in/zarghn',
    },
    {
      id: 'telegram',
      label: 'Telegram',
      kind: 'social',
      value: '@zar_ghn1',
      href: 'https://t.me/zar_ghn1',
    },
    {
      id: 'email',
      label: 'Email',
      kind: 'direct',
      value: 'zahraqhorbanian204@gmail.com',
      href: 'mailto:zahraqhorbanian204@gmail.com',
    },
    {
      id: 'phone',
      label: 'Phone',
      kind: 'direct',
      value: '+989058104747',
      href: 'tel:+989058104747',
    },
  ],
};
