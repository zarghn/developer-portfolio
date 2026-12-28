import { KNOWLEDGE_ENTRIES, type KnowledgeEntry } from '../data/zahraKnowledge';
import type { AssistantAction, AssistantMessage } from '../types/portfolio';

export type AssistantLanguage = 'en' | 'fa';

const FINGLISH_PATTERN =
  /\b(salam|salaam|dorood|khoobi|khobi|chetori|kiye|projeha|chiye|chist|shakhsiat|mersi|mamnoon|rezome|tamas|ahang|musiqi|chalesh|hamkari|honar|kheili|bego)\b/i;

export function detectLanguage(text: string): AssistantLanguage {
  if (/[\u0600-\u06FF]/.test(text)) return 'fa';
  if (FINGLISH_PATTERN.test(text)) return 'fa';
  return 'en';
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[؟?!.,،؛:()[\]{}"'`~_/-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function retrieveKnowledge(query: string, topK = 2): KnowledgeEntry[] {
  const clean = normalize(query);
  if (!clean) return [];

  const tokens = clean.split(' ').filter((w) => w.length > 1);

  const scored = KNOWLEDGE_ENTRIES.map((entry) => {
    let score = 0;
    const topicLower = entry.topic.toLowerCase();

    for (const kw of entry.keywords) {
      const k = kw.toLowerCase();
      if (clean.includes(k)) {
        score += k.includes(' ') ? 7.5 : 4.5;
      } else if (tokens.some((tok) => tok === k || (tok.length > 3 && k.startsWith(tok)))) {
        score += 2.2;
      }
    }

    if (tokens.some((tok) => tok.length > 3 && topicLower.includes(tok))) {
      score += 2;
    }

    return { entry, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!scored.length) return [];

  const best = scored[0].score;
  return scored
    .filter((item, idx) => idx === 0 || (idx < topK && item.score >= best * 0.58))
    .map((item) => item.entry);
}

export interface LocalRagResult {
  content: string;
  sources: string[];
  actions: AssistantAction[];
}

export function buildLocalRagResponse(query: string): LocalRagResult {
  const lang = detectLanguage(query);
  const clean = normalize(query);

  // Warm greetings
  const isGreeting =
    /^(hi|hello|hey|yo|sup|good morning|good evening|greetings|salam|salaam|dorood|سلام|درود|چطوری|خوبی|صلام)(\s|$)/i.test(
      clean
    ) && clean.split(' ').length <= 5;

  if (isGreeting) {
    return lang === 'fa'
      ? {
          content:
            'سلام! خیلی خوش اومدی به آزمایشگاه سه‌بعدی **زهرا (Zar)** ✨\nمن دستیار هوشمند پورتفولیوش هستم. هر سوالی درباره **خودش، شخصیت و روحیه کاریش، سلیقه موسیقی و فیلمش، سخت‌ترین چالش‌های فنی‌ش، پروژه‌هاش (از AI Knowledge Workspace و KEYMODE تا AXIS و iWallet)** یا **شرایط همکاری ریموت** داری، راحت و صمیمی بپرس!',
          sources: ['DELOS AI Companion'],
          actions: [
            { label: 'پروفایل زهرا', moduleId: 'profile' },
            { label: 'مشاهده پروژه‌ها', moduleId: 'projects' },
          ],
        }
      : {
          content:
            "Hey! Welcome to **Zar's (Zahra Qorbany's)** 3D lab ✨\nI'm her portfolio AI companion. Ask me anything—about **who she is, her personality and music/cinema taste, her hardest 3D performance challenges, her projects (AI Knowledge Workspace, KEYMODE, AXIS, receD, iWallet & MOODIY), her tech stack, or remote collaboration**!",
          sources: ['DELOS AI Companion'],
          actions: [
            { label: 'Explore Profile', moduleId: 'profile' },
            { label: 'Browse Projects', moduleId: 'projects' },
          ],
        };
  }

  // Gratitude / farewell
  if (
    /^(thanks|thank you|thx|awesome|cool|nice|bye|mersi|mamnoon|مرسی|ممنون|ممنونم|دمت گرم|عالی|خداحافظ)/i.test(
      clean
    )
  ) {
    return lang === 'fa'
      ? {
          content:
            'خواهش می‌کنم، خیلی خوشحالم که کمکت کرد! 😊 هر وقت سوال دیگه‌ای درباره پروژه‌ها، شخصیت، مهارت‌ها یا ارتباط مستقیم با زهرا داشتی همین‌جام.',
          sources: ['DELOS AI Companion'],
          actions: [{ label: 'راه‌های ارتباطی', moduleId: 'about' }],
        }
      : {
          content:
            "You're so welcome! 😊 Anytime you want to dig deeper into a project, check her stack, or grab her CV and portfolio links, just ask.",
          sources: ['DELOS AI Companion'],
          actions: [{ label: 'Open Contact Channels', moduleId: 'about' }],
        };
  }

  // "Who are you?"
  if (/(who are you|what are you|how do you work|تو کی هستی|چی هستی|چجوری کار میکنی)/i.test(clean)) {
    return lang === 'fa'
      ? {
          content:
            'من دستیار هوشمند پورتفولیوی **زهرا قربانی (Zar)** هستم! با یک معماری ترکیبی **RAG + Vercel AI SDK / OpenAI API** ساخته شدم تا هم روی هاست استاتیک سریع و دقیق جواب بدم و هم وقتی به سرور متصل می‌شم، استریم زنده LLM ارائه بدم.\nتمام جواب‌هام بر پایه اطلاعات واقعی زهراست—از پروژه‌ها و چالش‌های فنی‌ش تا شخصیت، موسیقی موردعلاقه و شرایط همکاریش.',
          sources: ['Intelligence · RAG Architecture'],
          actions: [{ label: 'See Intelligence Stack', moduleId: 'tech-stack' }],
        }
      : {
          content:
            "I'm **Zar's (Zahra Qorbany's)** portfolio AI companion! I run on a hybrid **RAG + Vercel AI SDK / OpenAI API** architecture—streaming live LLM responses when connected to a backend and falling back seamlessly to a grounded local RAG index on static hosting.\nEverything I share is grounded in Zar's real projects, personality, creative worlds, and career direction.",
          sources: ['Intelligence · RAG Architecture'],
          actions: [{ label: 'Inspect Tech Stack', moduleId: 'tech-stack' }],
        };
  }

  // "Why hire / what makes Zar unique?"
  if (
    /(why hire|why should we|special|unique|stand out|چرا استخدام|مزیت|فرقش|متمایز)/i.test(clean)
  ) {
    return lang === 'fa'
      ? {
          content:
            'سه ویژگی واقعی که کار کردن با **زهرا (Zar)** رو متمایز می‌کنه:\n\n- **تبدیل ایده به تجربه کامل محصول:** طراحی گرافیک، UX و مهندسی نرم‌افزار رو جدا نمی‌بینه؛ از شکل‌گیری کانسپت و طراحی تا پیاده‌سازی، تست و بهبود کنار تیم جلو میره.\n- **وسواس واقعی روی پرفورمنس در کنار زیبایی:** توی تجربه‌های سه‌بعدی Three.js و React Three Fiber، کیفیت بصری بالا رو همراه با مدیریت حافظه GPU و اجرای روان روی موبایل جلو می‌بره.\n- **شخصیت پیگیر، مستقل و اهل همکاری:** به اولین راه‌حل راضی نمی‌شه، از قالب‌های تکراری دوری می‌کنه، با انگلیسی B2 برای تیم‌های بین‌المللی آماده‌ست و با روحیه تیمی بازخورد رو جدی می‌گیره.',
          sources: ['Host Profile · Record ZQ-001', 'Engineering Deep Dive'],
          actions: [
            { label: 'Open Profile & CV', moduleId: 'profile' },
            { label: 'Contact Channels', moduleId: 'about' },
          ],
        }
      : {
          content:
            'Three real things that make working with **Zar** stand out:\n\n- **Full product-lifecycle thinking:** She treats design, UX, and engineering as one craft—taking ideas from concept and interface design through architecture, testing, and polish.\n- **Visual ambition paired with real performance:** Whether building Three.js / React Three Fiber 3D worlds or debugging production flows like KEYMODE LIVE, she cares deeply about GPU memory, mobile smoothness, and maintainability.\n- **Curious, independent, and collaborative:** She never settles for the first working solution, avoids generic templates, communicates comfortably in B2 English, and genuinely loves cross-disciplinary teamwork.',
          sources: ['Host Profile · Record ZQ-001', 'Engineering Deep Dive'],
          actions: [
            { label: 'Open Profile & CV', moduleId: 'profile' },
            { label: 'Open Contact Channels', moduleId: 'about' },
          ],
        };
  }

  const hits = retrieveKnowledge(query, 2);

  if (hits.length > 0) {
    const content = hits.map((h) => (lang === 'fa' ? h.fa : h.en)).join('\n\n---\n\n');
    const sources = Array.from(new Set(hits.map((h) => h.sourceLabel)));
    const actionMap = new Map<string, AssistantAction>();
    for (const h of hits) {
      for (const act of h.actions ?? []) {
        actionMap.set(`${act.moduleId}:${act.projectId ?? ''}`, act);
      }
    }
    return {
      content,
      sources,
      actions: Array.from(actionMap.values()).slice(0, 3),
    };
  }

  // Honest, warm fallback
  return lang === 'fa'
    ? {
        content:
          'سوال جالبی پرسیدی! توی حافظه محلی این صفحه جواب دقیق این مورد رو ندارم و ترجیح میدم حدس نزنم—ولی خیلی صمیمی و دقیق می‌تونم درباره **شخصیت و سبک کاری زهرا، موسیقی و علایقش (مثل Bad Omens و Westworld)، سخت‌ترین چالش فنی‌ش، پروژه‌هاش (AI Knowledge Workspace، KEYMODE، AXIS، receD، iWallet و MOODIY)، استک فنی و شرایط همکاری ریموت** باهات صحبت کنم.\n\nاگر سوال اختصاصی داری، از بخش **About & Contact** مستقیم به خودش پیام بده!',
        sources: ['DELOS Knowledge Index'],
        actions: [
          { label: 'پروژه‌ها', moduleId: 'projects' },
          { label: 'راه‌های ارتباطی', moduleId: 'about' },
        ],
      }
    : {
        content:
          "That's an interesting question! I don't have a specific local record for that detail and I'd rather be honest than guess—but I'd love to tell you about **Zar's personality, music & cinema taste (Bad Omens, Westworld), her hardest 3D optimization challenges, her projects (AI Knowledge Workspace, KEYMODE, AXIS, receD, iWallet & MOODIY), her tech stack, or her remote availability**.\n\nFor anything specific, you can message her directly from **About & Contact**!",
        sources: ['DELOS Knowledge Index'],
        actions: [
          { label: 'Browse Projects', moduleId: 'projects' },
          { label: 'Contact Zar', moduleId: 'about' },
        ],
      };
}

/**
 * Attempts live streaming via the Vercel AI SDK endpoint (`/api/chat` or `VITE_AI_API_URL`).
 * Returns `true` if a live LLM response succeeded, or `false` to fall back seamlessly to local RAG.
 */
export async function streamFromLiveApi(
  history: Pick<AssistantMessage, 'role' | 'content'>[],
  onDelta: (chunk: string) => void,
  signal?: AbortSignal
): Promise<boolean> {
  const endpoint = import.meta.env.VITE_AI_API_URL || '/api/chat';

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history }),
      signal,
    });

    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !res.body || contentType.includes('text/html')) {
      return false;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let receivedAny = false;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      if (chunk) {
        receivedAny = true;
        onDelta(chunk);
      }
    }

    return receivedAny;
  } catch {
    return false;
  }
}
