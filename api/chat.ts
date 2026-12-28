import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { KNOWLEDGE_ENTRIES, ZAHRA_SYSTEM_PROMPT } from '../src/data/zahraKnowledge';

export const config = {
  runtime: 'edge',
};

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

function selectRelevantContext(query: string): string {
  const lower = query.toLowerCase();
  const matches = KNOWLEDGE_ENTRIES.filter((entry) =>
    entry.keywords.some((kw) => lower.includes(kw.toLowerCase()))
  ).slice(0, 3);

  const chosen = matches.length > 0 ? matches : KNOWLEDGE_ENTRIES.slice(0, 3);
  return chosen
    .map((item) => `[Source: ${item.sourceLabel}]\n${item.en}`)
    .join('\n\n');
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  if (!process.env.OPENAI_API_KEY) {
    return new Response(
      JSON.stringify({ error: 'OPENAI_API_KEY not configured' }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = (await req.json()) as { messages?: IncomingMessage[] };
    const messages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
    const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')?.content ?? '';
    const ragContext = selectRelevantContext(lastUserMessage);

    const result = streamText({
      model: openai('gpt-4o-mini'),
      system: `${ZAHRA_SYSTEM_PROMPT}\n\nRetrieved Portfolio Context:\n${ragContext}`,
      messages,
      temperature: 0.55,
      maxTokens: 450,
    });

    return result.toTextStreamResponse();
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to process chat request' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
