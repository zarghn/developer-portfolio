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
    "Frontend-focused full-stack developer building web applications with React, TypeScript, Next.js, Node.js, PHP and MySQL. Hands-on experience delivering a client e-commerce platform, from storefront and admin panel to API endpoints and deployment.",
  education: 'B.Sc. in Computer Engineering (AI) · IAUM · Expected 2027',
  portraitUrl: './images/portrait.webp',
  cvUrl: './resume/Zahra-Qorbany-CV.pdf',
  focusAreas: [
    'Frontend Engineering',
    'Full-Stack Delivery',
    'API & Database Integration',
    'Testing & Debugging',
    'Product & UX Craft',
    'Performance Optimization',
    'Practical AI (RAG)',
  ],
  interests: [
    { title: 'Software & Product Engineering', descriptor: 'ARCHITECTURE / OWNERSHIP' },
    { title: 'Frontend Performance', descriptor: 'REACT / TYPESCRIPT / RENDERING' },
    { title: 'Modern AI & RAG Systems', descriptor: 'OPENAI / VERCEL AI SDK / PGVECTOR' },
    { title: 'APIs & Data', descriptor: 'NODE.JS / PHP / MYSQL' },
    { title: 'Testing & Reliability', descriptor: 'VITEST / PLAYWRIGHT / QA' },
  ],
  experience: [
    {
      kicker: 'NOV 2026 — PRESENT · STARTUP',
      role: 'Sole Developer, Front to Back — Bluff or Blood',
      wide: true,
      bullets: [
        'Owning an unreleased online multiplayer bluffing game end to end: game server, web client and quality.',
        'Engineered a dependency-free, server-authoritative Node.js engine for 2–4 players, streaming live state over Server-Sent Events while keeping every hidden card hidden.',
        'Stress-proofed the rules with 36 automated tests and 3,000 simulated bot games per mode: no stuck matches, no lost coins.',
        'Delivered a fully playable 1v1 mode with a bilingual English/Persian experience and guided tutorial; now scaling the client to four players.',
      ],
    },
    {
      kicker: 'OCT 2026 — NOV 2026 · CLIENT E-COMMERCE',
      role: 'Full-Stack Web Developer — Keymode',
      wide: true,
      bullets: [
        'Turned a client’s bookstore and library into a working product, from React storefront flows to admin panel and order management.',
        'Built about half of the API endpoints and contributed to the PHP logic, MySQL integration and checkout and payment workflows behind them.',
        'Took it live: configured cPanel hosting and deployment, then tested, debugged and delivered.',
      ],
    },
    {
      kicker: '2024 — 2026 · SELF-EMPLOYED',
      role: 'Independent Web Developer & Marketing',
      summary:
        'Built portfolio and e-commerce websites and ran the marketing for my own business, so I see a product from both sides: how it is built and how it reaches people.',
    },
    {
      kicker: '2023 — 2024 · ASEMAN SOFTWARE GROUP',
      role: 'From Intern to Web Developer & Project Coordinator',
      summary:
        'Grew from intern into a web developer who also kept delivery on track: translated client needs into clear tasks, distributed the work, tracked progress in Scrum-based cycles and supported handover and QA.',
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
