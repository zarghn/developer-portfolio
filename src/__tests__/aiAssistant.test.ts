import { describe, expect, it } from 'vitest';
import {
  buildLocalRagResponse,
  detectLanguage,
  retrieveKnowledge,
} from '../lib/aiAssistant';
import { projectsData } from '../data/projects';

describe('Zar portfolio AI companion memory', () => {
  it('detects English, Persian, and Finglish queries accurately', () => {
    expect(detectLanguage('Tell me about KEYMODE')).toBe('en');
    expect(detectLanguage('Tell me about her four creative worlds and projects')).toBe('en');
    expect(detectLanguage('زهرا کیه و پروژه‌هاش چیه؟')).toBe('fa');
    expect(detectLanguage('salam zahra kiye?')).toBe('fa');
  });

  it('retrieves grounded project context for AI Knowledge Workspace & KEYMODE', () => {
    const ragHits = retrieveKnowledge('Tell me about AI Knowledge Workspace RAG pgvector');
    expect(ragHits.some((h) => h.id === 'ai-workspace')).toBe(true);

    const keymodeHits = retrieveKnowledge('How was KEYMODE built?');
    expect(keymodeHits.some((h) => h.id === 'keymode')).toBe(true);
  });

  it('knows Zar music taste, Westworld, four worlds, hardest challenge & career direction', () => {
    const musicRes = buildLocalRagResponse('What music bands does Zar listen to?');
    expect(musicRes.content).toContain('Bad Omens');
    expect(musicRes.content).toContain('Westworld');

    const challengeRes = buildLocalRagResponse('سخت‌ترین چالش فنی زهرا چی بوده؟');
    expect(challengeRes.content).toContain('Three.js');
    expect(challengeRes.content).toContain('موبایل');

    const worldsRes = buildLocalRagResponse('Tell me about the four creative worlds');
    expect(worldsRes.content).toContain('HANNIBAL');
    expect(worldsRes.content).not.toMatch(/baala/i);

    const remoteRes = buildLocalRagResponse('Is she available for remote European time zones?');
    expect(remoteRes.content).toContain('European');
    expect(remoteRes.content).toContain('linkedin.com/in/zarghn');
  });

  it('only emits valid project IDs in assistant quick actions', () => {
    const validIds = new Set(projectsData.map((p) => p.id));
    for (const q of [
      'Tell me about AI Knowledge Workspace',
      'Tell me about KEYMODE',
      'What projects has Zar built?',
    ]) {
      const res = buildLocalRagResponse(q);
      for (const action of res.actions) {
        if (action.projectId) {
          expect(validIds.has(action.projectId)).toBe(true);
        }
      }
    }
  });
});
