import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  fullName: 'Zahra Qorbany',
  firstName: 'Zahra',
  lastName: 'Qorbany',
  handle: 'Zar',
  title: 'Full-Stack Web Developer',
  motto: "I build what doesn't exist yet.",
  specialization: 'Frontend-Focused · React, TypeScript, Node.js',
  introduction:
    "Frontend-focused full-stack developer building web applications with React, TypeScript, Next.js, Node.js, PHP and MySQL. Hands-on experience delivering a client e-commerce platform, from storefront and admin panel to API endpoints and deployment, with a background in visual design and UX.",
  education: 'B.Sc. in Computer Engineering (AI) · IAUM · Expected 2027',
  portraitUrl: './images/portrait.webp',
  cvUrl: './resume/Zahra-Qorbany-CV.pdf',
  focusAreas: [
    'Frontend Engineering',
    'Full-Stack Delivery',
    'UX & Visual Design',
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
      kicker: 'NOV 2026 — PRESENT · STARTUP',
      role: 'Full-Stack Developer (Solo) — Bluff or Blood',
      wide: true,
      bullets: [
        'Sole developer of an unreleased multiplayer browser game, covering the React frontend and Node.js backend.',
        'Completed the core gameplay; now working on final rules, in-game economy and release preparation.',
      ],
    },
    {
      kicker: 'OCT 2026 — NOV 2026 · ONLINE BOOKSTORE',
      role: 'Full-Stack Web Developer — Keymode',
      wide: true,
      bullets: [
        'Built React storefront flows, admin panel features and order management for a client’s online bookstore and library.',
        'Implemented about 50% of the API endpoints; contributed to PHP backend logic, MySQL integration and checkout/payment workflows.',
        'Configured cPanel hosting and deployment; handled testing, debugging and delivery.',
      ],
    },
    {
      kicker: '2024 — 2026 · SELF-EMPLOYED',
      role: 'Independent Web Developer & Marketing',
      summary: 'Built portfolio and e-commerce websites, and handled marketing for my own business.',
    },
    {
      kicker: '2023 — 2024 · ASEMAN SOFTWARE GROUP',
      role: 'Web Developer & Project Coordinator',
      summary:
        'Progressed from intern to web developer (JavaScript, HTML5, CSS3, Bootstrap, jQuery). Turned client requirements into tasks, tracked progress, supported Scrum-based delivery, client handover and manual QA.',
    },
    {
      kicker: 'EDUCATION · EXPECTED 2027',
      role: 'B.Sc. in Computer Engineering (Artificial Intelligence)',
      summary: 'Islamic Azad University, Mashhad (IAUM). Languages: Persian (native), English (B2).',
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
      value: 'zahraghorbanian204@gmail.com',
      href: 'mailto:zahraghorbanian204@gmail.com',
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
