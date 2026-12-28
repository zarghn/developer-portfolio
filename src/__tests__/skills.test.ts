import { describe, expect, it } from 'vitest';
import { levelToSegments, skillDomains } from '../data/skills';

describe('Technical practice matrix', () => {
  it('includes all four core pillars and flagship technologies', () => {
    const allNames = skillDomains.flatMap((d) => d.skills.map((s) => s.name));
    for (const expected of [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Three.js',
      'GSAP',
      'Motion',
      'Rive',
      'Blender',
      '.NET',
      'Vite',
      'GitHub Actions',
      'Playwright',
      'Vitest',
      'Lighthouse',
      'OpenAI API',
      'Vercel AI SDK',
      'RAG',
    ]) {
      expect(allNames).toContain(expected);
    }
  });

  it('maps skill proficiency levels to valid 1..5 segments', () => {
    expect(levelToSegments('Production')).toBe(5);
    expect(levelToSegments('Core foundation')).toBe(4);
    expect(levelToSegments('Working knowledge')).toBe(3);
    expect(levelToSegments('In progress')).toBe(2);
    expect(levelToSegments('Learning')).toBe(2);
  });
});
