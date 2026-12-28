import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Bot, RotateCcw, Send, Sparkles, User } from 'lucide-react';
import {
  buildLocalRagResponse,
  detectLanguage,
  streamFromLiveApi,
} from '../../lib/aiAssistant';
import type { AssistantAction, AssistantMessage, ModuleId } from '../../types/portfolio';

const SUGGESTIONS_EN = [
  'Who is Zar & what kind of roles is she looking for?',
  "What's her hardest technical challenge so far?",
  "What's her personality, music taste & favorite series?",
  'Tell me about AI Knowledge Workspace, KEYMODE & her other projects',
  'Is she open to remote work & European/US time zones?',
];

const SUGGESTIONS_FA = [
  'زهرا (Zar) کیه و دنبال چه نقش و تیمیه؟',
  'سخت‌ترین چالش فنی و افتخارآمیزترین تجربه‌ش چی بوده؟',
  'شخصیتش، سلیقه موسیقی و دنیای بیرون کارش چطوره؟',
  'درباره پروژه‌هاش (AI Workspace، KEYMODE و بقیه) بگو',
  'شرایط همکاری ریموت، ساعت کاری و لینک‌هاش چیه؟',
];

function formatLine(line: string, keyPrefix: string) {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={`${keyPrefix}-${idx}`} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={`${keyPrefix}-${idx}`} className="text-[#c5d6de] italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={`${keyPrefix}-${idx}`}
          className="rounded border border-white/12 bg-white/6 px-1.5 py-0.5 font-mono text-[11.5px] text-[#bfe8f1]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={`${keyPrefix}-${idx}`}>{part}</span>;
  });
}

function FormattedMessage({ text }: { text: string }) {
  const faCount = (text.match(/[\u0600-\u06FF]/g) ?? []).length;
  const enCount = (text.match(/[A-Za-z]/g) ?? []).length;
  const isRtl = faCount > enCount;
  const blocks = text.split('\n');

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="space-y-1.5 text-[13.5px] leading-[1.72]">
      {blocks.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;
        if (trimmed === '---') {
          return <hr key={idx} className="my-2.5 border-white/12" />;
        }
        if (trimmed.startsWith('- ')) {
          return (
            <div key={idx} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7fc8d6]" />
              <span>{formatLine(trimmed.slice(2), `b-${idx}`)}</span>
            </div>
          );
        }
        return <p key={idx}>{formatLine(trimmed, `p-${idx}`)}</p>;
      })}
    </div>
  );
}

const INITIAL_MESSAGE: AssistantMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hey! I'm **Zar's Portfolio AI** ✨\n\"I build what doesn't exist yet.\" — Ask me anything in **English or فارسی**: her story as a Creative Full-Stack Engineer, her hardest 3D optimization challenges, her personality & music taste, her projects (**AI Knowledge Workspace**, **KEYMODE**, **AXIS**, **receD**, **iWallet** & **MOODIY**), or how to collaborate!",
  sources: ['DELOS AI · RAG Grounded'],
  actions: [
    { label: 'Explore Profile', moduleId: 'profile' },
    { label: 'Browse Projects', moduleId: 'projects' },
  ],
};

interface AssistantViewProps {
  onOpenModule: (id: ModuleId) => void;
  onOpenProject: (projectId: string) => void;
}

export function AssistantView({ onOpenModule, onOpenProject }: AssistantViewProps) {
  const [messages, setMessages] = useState<AssistantMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [modeLabel, setModeLabel] = useState<'RAG ENGINE · READY' | 'OPENAI LIVE · STREAMING'>(
    'RAG ENGINE · READY'
  );
  const [promptLang, setPromptLang] = useState<'en' | 'fa'>('en');

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleAction = (action: AssistantAction) => {
    if (action.projectId) {
      onOpenProject(action.projectId);
    } else {
      onOpenModule(action.moduleId);
    }
  };

  const sendQuery = async (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed || isBusy) return;

    const userMsg: AssistantMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const assistantId = `a-${Date.now() + 1}`;

    const nextHistory = [...messages, userMsg];
    setMessages([
      ...nextHistory,
      { id: assistantId, role: 'assistant', content: '', streaming: true },
    ]);
    setInput('');
    setIsBusy(true);
    setPromptLang(detectLanguage(trimmed));

    const controller = new AbortController();
    abortRef.current = controller;

    // 1. Try live OpenAI / Vercel AI SDK endpoint first when available
    let liveBuffer = '';
    const liveOk = await streamFromLiveApi(
      nextHistory.map(({ role, content }) => ({ role, content })),
      (chunk) => {
        liveBuffer += chunk;
        setModeLabel('OPENAI LIVE · STREAMING');
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: liveBuffer } : m))
        );
      },
      controller.signal
    );

    if (liveOk) {
      const localHints = buildLocalRagResponse(trimmed);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content: liveBuffer,
                sources: ['OpenAI API · Vercel AI SDK', ...localHints.sources],
                actions: localHints.actions,
                streaming: false,
              }
            : m
        )
      );
      setIsBusy(false);
      return;
    }

    // 2. Seamless grounded local RAG streaming fallback (works 100% on GitHub Pages)
    setModeLabel('RAG ENGINE · READY');
    const result = buildLocalRagResponse(trimmed);
    const words = result.content.split(' ');
    let shown = '';

    for (let i = 0; i < words.length; i += 3) {
      if (controller.signal.aborted) break;
      shown += (shown ? ' ' : '') + words.slice(i, i + 3).join(' ');
      const snapshot = shown;
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, content: snapshot } : m))
      );
      await new Promise((r) => setTimeout(r, 18));
    }

    setMessages((prev) =>
      prev.map((m) =>
        m.id === assistantId
          ? {
              ...m,
              content: result.content,
              sources: result.sources,
              actions: result.actions,
              streaming: false,
            }
          : m
      )
    );
    setIsBusy(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuery(input);
  };

  const resetChat = () => {
    abortRef.current?.abort();
    setIsBusy(false);
    setMessages([INITIAL_MESSAGE]);
  };

  const suggestions = promptLang === 'fa' ? SUGGESTIONS_FA : SUGGESTIONS_EN;

  return (
    <div className="flex flex-col space-y-5">
      {/* Header banner */}
      <section className="lab-surface flex flex-wrap items-center justify-between gap-4 rounded-xl p-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#96d1de] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>INTELLIGENCE MODULE</span>
            <span className="border-l border-white/15 pl-2.5 text-[#9eb0b9]">{modeLabel}</span>
          </div>
          <h1 className="mt-2 text-[clamp(26px,3.2vw,36px)] leading-[1.1] font-bold tracking-[-0.03em] text-[#eef3f5]">
            Ask Zahra&apos;s <span className="font-medium text-[#7fc8d6]">AI Companion.</span>
          </h1>
          <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-[#e2eaee]/82">
            Warm, honest, and grounded in Zahra&apos;s real projects, stack, and personality. Ask in{' '}
            <strong className="text-white">English</strong> or{' '}
            <strong className="text-white">فارسی</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex overflow-hidden rounded-lg border border-white/15 bg-white/[0.03] font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setPromptLang('en')}
              className={`px-2.5 py-1.5 transition-colors ${
                promptLang === 'en' ? 'bg-[#7fc8d6]/20 text-white' : 'text-[#9eb0b9] hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setPromptLang('fa')}
              className={`px-2.5 py-1.5 transition-colors ${
                promptLang === 'fa' ? 'bg-[#7fc8d6]/20 text-white' : 'text-[#9eb0b9] hover:text-white'
              }`}
            >
              فارسی
            </button>
          </div>
          <button
            type="button"
            onClick={resetChat}
            title="Reset conversation"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#c8d6dc] transition-colors hover:border-[#7fc8d6]/50 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            RESET
          </button>
        </div>
      </section>

      {/* Suggestion pills */}
      <div
        dir={promptLang === 'fa' ? 'rtl' : 'ltr'}
        className="flex flex-wrap gap-2"
        aria-label="Suggested questions"
      >
        {suggestions.map((q) => (
          <button
            key={q}
            type="button"
            disabled={isBusy}
            onClick={() => void sendQuery(q)}
            className="lab-subcard rounded-lg px-3 py-1.5 text-xs text-[#d6e4ea] transition-all hover:border-[#7fc8d6]/55 hover:bg-[#7fc8d6]/12 hover:text-white disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat transcript */}
      <section className="lab-surface flex min-h-[380px] flex-col justify-between overflow-hidden rounded-xl">
        <div className="space-y-4 p-4 sm:p-5">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                <span
                  className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${
                    isUser
                      ? 'border-white/20 bg-white/8 text-[#eef3f5]'
                      : 'border-[#7fc8d6]/40 bg-[#7fc8d6]/12 text-[#7fc8d6]'
                  }`}
                >
                  {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </span>

                <div
                  className={`max-w-[85%] rounded-xl border px-4 py-3 ${
                    isUser
                      ? 'border-[#7fc8d6]/35 bg-[#7fc8d6]/12 text-[#eef8fb]'
                      : 'border-white/10 bg-white/[0.03] text-[#e2eaee]'
                  }`}
                >
                  {msg.content ? (
                    <FormattedMessage text={msg.content} />
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#96d1de]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7fc8d6]" />
                      Thinking...
                    </span>
                  )}

                  {!isUser && !msg.streaming && (msg.sources?.length || msg.actions?.length) && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/10 pt-2.5">
                      {msg.sources?.map((src) => (
                        <span
                          key={src}
                          className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#9eb0b9]"
                        >
                          {src}
                        </span>
                      ))}
                      {msg.actions?.map((act) => (
                        <button
                          key={`${act.moduleId}:${act.projectId ?? ''}`}
                          type="button"
                          onClick={() => handleAction(act)}
                          className="inline-flex items-center gap-1 rounded-md border border-[#7fc8d6]/40 bg-[#7fc8d6]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#bfe8f1] transition-colors hover:border-[#7fc8d6]/80 hover:bg-[#7fc8d6]/20 hover:text-white"
                        >
                          {act.label}
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input bar */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/10 bg-[#0b1014]/90 p-3 sm:p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            dir={/[؀-ۿ]/.test(input) ? 'rtl' : 'ltr'}
            placeholder={
              promptLang === 'fa'
                ? 'هر سوالی درباره زهرا، پروژه‌ها یا شخصیتش داری بپرس...'
                : "Ask anything about Zahra, her projects, stack, or personality..."
            }
            className="min-h-[42px] flex-1 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 text-sm text-[#eef3f5] outline-none placeholder:text-[#8ea1ab] focus:border-[#7fc8d6]/60"
          />
          <button
            type="submit"
            disabled={isBusy || !input.trim()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#7fc8d6]/50 bg-[#7fc8d6]/16 px-4 font-mono text-xs font-semibold tracking-[0.06em] text-[#eef8fb] transition-colors hover:border-[#7fc8d6]/85 hover:bg-[#7fc8d6]/25 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Send className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">SEND</span>
          </button>
        </form>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] tracking-[0.08em] text-[#9eb0b9]/75">
        <span>OPENAI API · VERCEL AI SDK · GROUNDED RAG</span>
        <span>DELOS INTELLIGENCE MODULE</span>
      </footer>
    </div>
  );
}
