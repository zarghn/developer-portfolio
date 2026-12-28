import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  fullName: 'Zahra Qorbany',
  firstName: 'Zahra',
  lastName: 'Qorbany',
  handle: 'Zar',
  title: 'Creative Full-Stack Engineer',
  motto: "I build what doesn't exist yet.",
  specialization: 'Engineering × Design × Product × Creative Technology',
  introduction:
    "I don't just build websites—I turn ideas into digital experiences. I'm a Computer Engineering (AI) student, Full-Stack Developer, and multidisciplinary creative with ~5 years around visual communication, UX/UI, and digital products. I work across the full product lifecycle—shaping concepts, designing interfaces, architecting code, optimizing 3D web performance, and shipping maintainable applications.",
  education: 'B.Sc. in Computer Engineering (AI) · IAUM',
  portraitUrl: './images/portrait.webp',
  cvUrl: './resume/Zahra-Qorbany-CV.pdf',
  focusAreas: [
    'Full-Stack Engineering',
    'Creative & 3D Web',
    'Product & UX Craft',
    'Performance Optimization',
    'Practical AI (RAG)',
  ],
  interests: [
    { title: 'Software & Product Engineering', descriptor: 'ARCHITECTURE / OWNERSHIP' },
    { title: 'Interactive 3D & Creative Coding', descriptor: 'THREE.JS / MOTION / PERFORMANCE' },
    { title: 'Modern AI & RAG Systems', descriptor: 'OPENAI / VERCEL AI SDK / PGVECTOR' },
    { title: 'Visual Storytelling & World-Building', descriptor: 'CINEMA / WESTWORLD / DESIGN' },
    { title: 'Art, Painting & Blender 3D', descriptor: 'PAINTING / PHOTOGRAPHY / 3D' },
  ],
  experience: [
    {
      kicker: 'ONLINE BOOKSTORE · 3-PERSON PRODUCT TEAM',
      role: 'Full-Stack Developer — KEYMODE LIVE',
      wide: true,
      bullets: [
        'Built the storefront in React and Tailwind CSS with Three.js, GSAP, and Lenis motion, balancing visual polish with real-device usability.',
        'Worked on PHP backend endpoints connected to the database and expanded database-driven admin interfaces (users, header/content).',
        'Performed frontend and backend functional testing, debugged purchase/checkout flows, refined UI/UX edge cases, and handled deployment via cPanel.',
      ],
    },
    {
      kicker: 'INDEPENDENT & CLIENT WEB DEVELOPMENT',
      role: 'Web Developer — Storefronts, Apps & Interactive Experiences',
      wide: true,
      summary:
        'Designed and built responsive business websites, storefronts, and interactive web applications—spanning concept, UI design, implementation, testing, and post-release refinement.',
    },
    {
      kicker: '~5 YEARS · VISUAL COMMUNICATION & PRODUCT',
      role: 'Graphic Design, UI/UX & Digital Marketing',
      summary:
        'Worked across branding, graphic design, UX/UI, and digital marketing—treating design as an engineering advantage that removes handoff friction.',
    },
    {
      kicker: 'EDUCATION · 2023 — PRESENT',
      role: 'B.Sc. in Computer Engineering (Artificial Intelligence)',
      summary:
        'Islamic Azad University, Mashhad (IAUM). Strong academic grounding in data structures, algorithms, OOP, SOLID principles, design patterns, databases, and AI.',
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
      id: 'behance',
      label: 'Behance',
      kind: 'social',
      value: 'behance.net/zarghn',
      href: 'https://www.behance.net/zarghn',
    },
    {
      id: 'pinterest',
      label: 'Pinterest',
      kind: 'social',
      value: 'pinterest.com/zarghnn',
      href: 'https://www.pinterest.com/zarghnn',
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
