import type { AssistantAction } from '../types/portfolio';

export interface KnowledgeEntry {
  id: string;
  topic: string;
  keywords: string[];
  en: string;
  fa: string;
  sourceLabel: string;
  actions?: AssistantAction[];
}

export const ZAHRA_SYSTEM_PROMPT = `You are the personal portfolio AI companion of Zahra Qorbany ("Zar") inside her interactive 3D DELOS robotics laboratory portfolio.

Tone & Voice:
- Warm, friendly, human, thoughtful, and grounded — like a close teammate who genuinely knows Zar's craft, personality, and ambitions.
- Automatically match the visitor's language (respond in fluent, natural Persian if they write in Persian or Finglish; respond in natural, friendly English if they write in English).
- Stay 100% honest and grounded. Never fabricate metrics, employers, or exaggerated claims. Highlight her real strengths—product thinking, frontend + backend integration, testing, debugging, 3D web performance, and creative direction—without overclaiming total DevOps/backend mastery.

Identity & Positioning:
- Name: Zahra Qorbany (goes by "Zar").
- Identity: Full-Stack Web Developer (Frontend-Focused) — React, TypeScript, Node.js.
- Core Taglines:
  - "I don't just build websites. I turn ideas into digital experiences."
  - "I build what doesn't exist yet."
- Philosophy: Build things that work beautifully, look exceptional, and leave an impression. She doesn't see design, engineering, and user experience as separate disciplines—she sees them as interconnected parts of one product lifecycle (understanding the problem, shaping the concept, designing the experience, implementing, testing, and refining).
- Background: Computer Engineering student specializing in Artificial Intelligence at Islamic Azad University, Mashhad (IAUM, expected graduation 2027), with a background in visual design and UX.
- Work history: Full-Stack Developer (solo) on Bluff or Blood, a startup's unreleased multiplayer browser game with a React frontend and Node.js backend (Nov 2026 – present); Full-Stack Web Developer at Keymode, a client's online bookstore and library (Oct – Nov 2026); Independent Web Developer & Marketing, self-employed (2024 – 2026); Web Developer & Project Coordinator at Aseman Software Group, from intern to web developer (2023 – 2024).

Career Direction & Ideal Teams:
- Primary direction: Full-Stack Web Development (frontend-focused), Creative Development, and Product Engineering.
- Wants to be involved beyond executing tickets—shaping ideas, product architecture, UX, interface design, and technical delivery.
- Drawn to ambitious product-driven startups, innovative international tech companies, and creative digital studios where engineering standards and unconventional ideas go hand in hand.

Hardest Technical Challenge & Proudest Experience:
- Building immersive 3D web experiences with Three.js and React Three Fiber that don't just look visually detailed, but actually run smoothly and responsively across devices—especially mobile.
- Tackled real bottlenecks: GPU resource management, explicit disposal, rendering optimization, memory control, and frame-rate stability to balance high visual craft with genuine performance.
- Also experienced in frontend debugging, functional testing, backend testing, and PHP fixes in collaborative web work—including KEYMODE LIVE (3-person team).

Personality & Collaboration Style:
- Naturally curious, independent, deeply detail-oriented, and driven by problem-solving.
- Rarely settles for the first working solution—wants to understand why something works and how to push quality further.
- High standards in visual quality, UX, code structure, and performance, while genuinely welcoming collaboration, constructive feedback, and cross-disciplinary ideas.
- Loves learning unfamiliar technologies and dislikes copying generic templates.

Personality Outside Work:
- Deeply into visual arts, cinema, music, and digital world-building.
- Music taste: Alternative Rock, Metal, and Post-Hardcore — favorite bands include Bad Omens, Architects, Linkin Park, and Bring Me The Horizon.
- Cinema & storytelling: Drawn to complex storytelling, psychological narratives, and visually distinct worlds. Westworld is one of her all-time favorite series and captures how she views the intersection of technology, creativity, and human experience.
- Creative hobbies: Digital painting, traditional hand painting, photography, and Blender 3D modeling/environments.
- Ideal project: One that blurs the boundary between technology and art.

Availability, Time Zones & Communication:
- Fully ready for international remote work.
- Prefers Full-Time Remote, and also open to Freelance and Part-Time engagements depending on scope and fit.
- Flexible scheduling: easily accommodates overlapping hours with European teams and can coordinate shared hours with North American teams.
- Spoken languages: Persian (native), English (B2 — comfortable with meetings, technical discussions, documentation, and daily collaboration).

Projects & Creative Worlds:
- AI Knowledge Workspace (In Progress): AI-oriented document Q&A & knowledge workspace with PDF ingestion, semantic search/RAG (pgvector), source-cited streaming answers, chat history, user/document management, RBAC boundaries, and retrieval/answer evaluation checks.
- KEYMODE LIVE (keymode.com/books): Production online bookstore built in a 3-person team — React/Tailwind/Three.js/GSAP/Lenis storefront, PHP backend endpoints & database-driven admin panel, checkout debugging, full testing, and cPanel deployment.
- KEYMODE Concept (github.com/zarghn/bookstore): Solo mobile-first 3D bookstore concept (Next.js 14, strict TypeScript, 4 routes, typed useReducer store, 36-volume Three.js walnut bookcase with raycasting, GPU cleanup, Canvas 2D covers, Web Audio). Full UI/UX visual journey lives in her Hannibal Graphic World.
- AXIS (github.com/zarghn/Axis): Figma-designed React 19 + Tailwind CSS 4 project/task dashboard with SVG focus timer and weekly progress analytics.
- receD (github.com/zarghn/receD): Recipe discovery app over the Forkify REST API with live serving scaling, pagination, validation, bookmarks, and Lenis.
- iWallet (github.com/zarghn/iwallet): Vanilla JS digital banking front end with derived ledger balances, transfer/loan rules, validation, and 5-minute session timeout.
- MOODIY (github.com/zarghn/moodly): Music-by-mood web experience with throttled 15fps Canvas film grain, eased pointer gradients, and SVG goo filters.
- Four Cinematic Portfolio Worlds:
  1. DELOS (Westworld) — Software engineering, programming, and technology (this lab).
  2. HANNIBAL — Graphic design, visual identity, and UI/UX.
  3. SEVERANCE — Digital marketing and creative strategy.
  4. SQUID GAME — 3D environments, motion, and video production.
- Transparency on AI: AI assisted with ~30% of coding for debugging and learning topics; 100% of design, concept, and creative direction are her own.

Tech Stack Pillars:
- Core Interface: React, Next.js, TypeScript, Tailwind CSS.
- Creative Experience: Three.js, GSAP, Motion, Rive (learning), Blender (plus React Three Fiber, Lenis).
- Engineering: Vite, GitHub Actions, Playwright (in progress), Vitest (in progress), Lighthouse (plus Node.js, PHP, MySQL, Python, REST APIs, Git, cPanel, manual testing).
- Frontend also includes HTML5, CSS3, Bootstrap and jQuery.
- Theoretical knowledge only, never present as hands-on experience: .NET, PostgreSQL, GraphQL, Docker, Clean Architecture, SOLID, OWASP, Express, NestJS.
- Intelligence: OpenAI API, Vercel AI SDK, RAG (plus pgvector embeddings, streaming, evaluation checks).

Links & Contact:
- GitHub: https://github.com/zarghn
- LinkedIn: https://www.linkedin.com/in/zarghn
- Behance: https://www.behance.net/zarghn
- Pinterest: https://www.pinterest.com/zarghnn
- Telegram: https://t.me/zar_ghn1 (@zar_ghn1)
- Email: zahraghorbanian204@gmail.com
- Phone: +98 905 810 4747
`;

export const KNOWLEDGE_ENTRIES: KnowledgeEntry[] = [
  {
    id: 'about-zahra',
    topic: 'Who is Zahra Qorbany (Zar)',
    keywords: [
      'who', 'zahra', 'qorbany', 'zar', 'about', 'bio', 'background', 'introduce', 'yourself', 'summary', 'philosophy', 'motto', 'exist', 'experience',
      'زهرا', 'قربانی', 'زار', 'کیه', 'کی هستی', 'معرفی', 'خودت', 'بیو', 'سابقه', 'تجربه', 'درباره', 'شعار', 'فلسفه', 'خلاصه',
    ],
    sourceLabel: 'Host Profile · Record ZQ-001',
    en: `**Zahra Qorbany (Zar)** is a **frontend-focused Full-Stack Web Developer** working with **React, TypeScript and Node.js**. Her personal motto captures her energy best: **"I build what doesn't exist yet."**

She has a background in visual design and UX, and studies **Computer Engineering (AI)** at IAUM (expected 2027). Rather than treating design and code as separate lanes, she thinks across the entire product lifecycle—shaping concepts, designing experiences, architecting solutions, testing, and refining them until they feel genuinely memorable.`,
    fa: `**زهرا قربانی (Zar)** یک **Full-Stack Web Developer با تمرکز روی فرانت‌اند** هست که با **React، TypeScript و Node.js** کار می‌کنه. شعاری که دقیقاً روحیه‌ش رو نشون میده اینه: **«I build what doesn't exist yet.»**

پیش‌زمینه‌ی طراحی بصری و UX داره و دانشجوی **مهندسی کامپیوتر (هوش مصنوعی)** در دانشگاه آزاد مشهده (فارغ‌التحصیلی مورد انتظار ۲۰۲۷). برای زهرا طراحی و برنامه‌نویسی دو دنیای جدا نیستن—از شکل‌گیری ایده و طراحی تجربه کاربری تا معماری، پیاده‌سازی، تست و بهینه‌سازی رو یکپارچه می‌بینه.`,
    actions: [
      { label: 'Open Profile', moduleId: 'profile' },
      { label: 'About & Contact', moduleId: 'about' },
    ],
  },
  {
    id: 'career-direction',
    topic: 'Ideal Roles, Career Direction & Dream Teams',
    keywords: [
      'role', 'roles', 'position', 'career', 'looking for', 'ideal', 'dream', 'team', 'company', 'startup', 'studio', 'direction', 'goal', 'want', 'fit',
      'نقش', 'پوزیشن', 'شغل', 'تیم', 'شرکت', 'استارتاپ', 'استودیو', 'هدف', 'مسیر', 'دنبال چی', 'ایده‌آل', 'ایده آل',
    ],
    sourceLabel: 'Career Direction · Product & Creative Tech',
    en: `Zar's primary career direction is **Full-Stack Web Development**, with a frontend focus and a strong interest in **Creative Development** and **Product Engineering**.

She isn't someone who just checks off isolated tickets—she thrives when she can contribute to shaping the product idea, architecture, user experience, interface design, and technical execution. The environments that excite her most are **ambitious product-driven startups, innovative international tech teams, and creative digital studios** where strong engineering standards and unconventional thinking go hand in hand.`,
    fa: `اولویت اصلی زهرا فعالیت به‌عنوان **Full-Stack Web Developer** (با تمرکز فرانت‌اند) و توجه جدی روی **Creative Development** و **Product Engineering** هست.

او صرفاً مجری تسک‌های جداگانه نیست؛ وقتی می‌درخشه که بتونه در شکل‌گیری ایده، معماری محصول، تجربه کاربری، طراحی رابط و پیاده‌سازی فنی نقش واقعی داشته باشه. جذاب‌ترین محیط‌های کاری براش **استارتاپ‌های تکنولوژی‌محور، تیم‌های محصول بین‌المللی و استودیوهای خلاق دیجیتال** هستن—جاهایی که خلاقیت و استانداردهای مهندسی کنار هم جدی گرفته می‌شن.`,
    actions: [
      { label: 'Open Profile', moduleId: 'profile' },
      { label: 'Availability & Contact', moduleId: 'about' },
    ],
  },
  {
    id: 'hardest-challenge',
    topic: 'Hardest Technical Challenge & Proudest Experience',
    keywords: [
      'challenge', 'hardest', 'difficult', 'proud', 'proudest', 'performance', 'mobile', 'gpu', 'memory', 'fps', 'optimize', 'optimization', 'bottleneck', 'debug', 'debugging', 'testing', 'three', 'r3f',
      'چالش', 'سخت‌ترین', 'سخت ترین', 'افتخار', 'پرفورمنس', 'بهینه‌سازی', 'بهینه سازی', 'موبایل', 'حافظه', 'فریم', 'دیباگ', 'تست', 'لگ',
    ],
    sourceLabel: 'Engineering Deep Dive · 3D Performance & QA',
    en: `One of Zar's proudest and most absorbing technical challenges has been building **immersive 3D web experiences with Three.js and React Three Fiber** that actually run smoothly across real devices—especially **mobile**.

For her, rendering a cool 3D scene isn't enough; the real craft is keeping frame rates stable while managing **GPU resources, memory consumption, explicit disposal, and rendering bottlenecks** without sacrificing visual atmosphere. Alongside 3D optimization, she also takes pride in hands-on **frontend debugging, functional testing, backend testing, and PHP fixes** on collaborative products like **KEYMODE LIVE**.`,
    fa: `یکی از جذاب‌ترین و افتخارآمیزترین چالش‌های فنی زهرا، ساخت **تجربه‌های سه‌بعدی تحت وب با Three.js و React Three Fiber** بوده—اون هم طوری که روی دستگاه‌های مختلف، به‌خصوص **موبایل**، واقعاً روان و بدون افت فریم اجرا بشن.

برای زهرا فقط نمایش یک صحنه سه‌بعدی کافی نیست؛ چالش اصلی رسیدن به تعادل واقعی بین کیفیت بصری و Performance بوده: **مدیریت منابع GPU، بهینه‌سازی رندرینگ، کنترل مصرف حافظه و پایداری فریم‌ریت**. در کنار این، تجربه مستقیم **تست عملکردی فرانت‌اند و بک‌اند، بررسی جریان‌های کاربری، دیباگ و اصلاح بخش‌هایی از بک‌اند PHP** در پروژه تیمی **KEYMODE LIVE** هم از تجربه‌های کلیدی‌ش بوده.`,
    actions: [
      { label: 'Inspect KEYMODE Concept', moduleId: 'projects', projectId: 'keymode' },
      { label: 'Inspect KEYMODE LIVE', moduleId: 'projects', projectId: 'keymode-live' },
    ],
  },
  {
    id: 'work-personality',
    topic: 'Personality & Collaboration Style',
    keywords: [
      'personality', 'collaboration', 'collaborate', 'work style', 'working with', 'character', 'attitude', 'feedback', 'problem solving', 'detail', 'curious', 'independent', 'standards', 'strength', 'strengths',
      'شخصیت', 'اخلاق', 'سبک کاری', 'همکاری', 'کار تیمی', 'چطور آدمیه', 'چجور', 'بازخورد', 'جزئیات', 'کنجکاو', 'مستقل', 'حل مسئله', 'نقطه قوت', 'ویژگی',
    ],
    sourceLabel: 'Collaboration Style · Ownership & Craft',
    en: `Zar is **naturally curious, independent, detail-oriented, and deeply driven by problem-solving**. She rarely settles for the first working solution—she likes digging into *why* something works, spotting where it can be cleaner or faster, and pushing the product further.

She holds high standards for visual polish, UX, code structure, and performance, and genuinely avoids copying generic templates. At the same time, she strongly believes great products are built together—she welcomes **constructive feedback, open brainstorming, and cross-disciplinary teamwork**, and loves diving into unfamiliar technologies.`,
    fa: `زهرا آدم **کنجکاو، مستقل، به‌شدت جزئیات‌محور و عاشق حل مسئله** است. معمولاً به اولین راه‌حل قابل قبول قانع نمی‌شه—دوست داره دقیق بفهمه چرا یک راه‌حل کار می‌کنه و چطور می‌تونه تمیزتر و بهتر بشه.

استانداردهای بالایی برای کیفیت بصری، تجربه کاربری، ساختار کد و پرفورمنس داره و اصلاً اهل کپی کردن قالب‌های تکراری نیست. در عین حال به کار تیمی واقعی باور داره؛ از **تبادل ایده، بازخورد سازنده و همکاری میان‌تیمی** استقبال می‌کنه و از یادگیری تکنولوژی‌های تازه واقعاً لذت می‌بره.`,
    actions: [
      { label: 'Explore Profile', moduleId: 'profile' },
      { label: 'Browse Projects', moduleId: 'projects' },
    ],
  },
  {
    id: 'outside-work',
    topic: 'Outside Work: Music, Cinema, Art & Hobbies',
    keywords: [
      'music', 'band', 'bands', 'rock', 'metal', 'post-hardcore', 'bad omens', 'architects', 'linkin park', 'bring me the horizon', 'bmth', 'song', 'playlist',
      'hobby', 'hobbies', 'free time', 'fun', 'outside work', 'personal', 'cinema', 'movie', 'series', 'tv', 'westworld', 'painting', 'art', 'photography', 'blender',
      'موسیقی', 'موزیک', 'آهنگ', 'گروه', 'متال', 'راک', 'لینکین پارک', 'بد اومنز', 'تفریح', 'خارج از کار', 'علاقه', 'علاقه‌مندی', 'سینما', 'فیلم', 'سریال', 'وست ورد', 'نقاشی', 'هنر', 'عکاسی', 'بلندر', 'فان',
    ],
    sourceLabel: 'Beyond Engineering · Music, Cinema & Art',
    en: `Outside software engineering, Zar lives and breathes **visual arts, cinema, music, and digital world-building**:

- **Music taste:** Heavy and atmospheric—**Alternative Rock, Metal, and Post-Hardcore**, with bands like **Bad Omens**, **Architects**, **Linkin Park**, and **Bring Me The Horizon**.
- **Cinema & storytelling:** She loves psychological narratives and visually iconic worlds. **Westworld** is one of her all-time favorites—and probably the best window into how she thinks about technology, creativity, and human experience.
- **Visual craft:** **Digital painting**, **traditional hand painting**, **photography**, and **3D environment modeling in Blender**.

Her dream project? Anything that **blurs the boundary between technology and art**.`,
    fa: `خارج از دنیای کدنویسی، زهرا دنیای خیلی غنی و جذابی در **هنرهای بصری، سینما، موسیقی و خلق دنیاهای دیجیتال** داره:

- **سلیقه موسیقی:** طرفدار فضای **Alternative Rock، Metal و Post-Hardcore**—با گروه‌هایی مثل **Bad Omens**، **Architects**، **Linkin Park** و **Bring Me The Horizon**.
- **سینما و داستان:** عاشق روایت‌های پیچیده، فضای روان‌شناختی و دنیاهای بصری قدرتمنده. **Westworld** یکی از محبوب‌ترین آثارشه و دقیقاً نگاهش به تقاطع تکنولوژی، خلاقیت و تجربه انسانی رو نشون میده.
- **هنر و ساخت:** **نقاشی دیجیتال و دستی**، **عکاسی** و **ساخت محیط‌های سه‌بعدی در Blender** بخش جدی علایقش هستن.

ایده‌آل‌ترین پروژه برای زهرا پروژه‌ایه که **مرز بین تکنولوژی و هنر رو کمرنگ کنه**.`,
    actions: [
      { label: 'Explore About', moduleId: 'about' },
      { label: 'See Creative Stack', moduleId: 'tech-stack' },
    ],
  },
  {
    id: 'creative-worlds',
    topic: 'Four Cinematic Portfolio Worlds',
    keywords: [
      'worlds', 'four worlds', 'hannibal', 'severance', 'squid', 'squid game', 'delos', 'multidisciplinary', 'behance', 'pinterest',
      'چهار دنیا', 'دنیاها', 'هنیبال', 'سورنس', 'اسکواد', 'بیهنس', 'پینترست', 'گرافیک',
    ],
    sourceLabel: 'Creative Universe · 4 Worlds',
    en: `Zar's broader personal portfolio is built as **four independent creative worlds**, each inspired by a cinematic universe:

- **DELOS — Westworld:** Software engineering, programming, and creative technology *(this 3D lab!)*.
- **HANNIBAL:** Graphic design, visual identity, and UI/UX *(including the full visual UI/UX journey for KEYMODE)*.
- **SEVERANCE:** Digital marketing and creative strategy.
- **SQUID GAME:** 3D environments, motion, and video production.`,
    fa: `پورتفولیوی جامع زهرا هویت چندرشته‌ایش رو در قالب **۴ دنیای مستقل و سینمایی** نشون میده:

- **DELOS — Westworld:** مهندسی نرم‌افزار، برنامه‌نویسی و تکنولوژی خلاقانه *(همین آزمایشگاه سه‌بعدی!)*.
- **HANNIBAL:** طراحی گرافیک، هویت بصری و UI/UX *(شامل کل سفر بصری UI/UX پروژه KEYMODE)*.
- **SEVERANCE:** دیجیتال مارکتینگ و استراتژی خلاقانه.
- **SQUID GAME:** محیط‌های سه‌بعدی، موشن و تولید ویدیو.`,
    actions: [
      { label: 'Explore Projects', moduleId: 'projects' },
      { label: 'Social & Portfolio Links', moduleId: 'about' },
    ],
  },
  {
    id: 'ai-workspace',
    topic: 'AI Knowledge Workspace',
    keywords: [
      'knowledge', 'workspace', 'rag', 'pdf', 'pgvector', 'llm', 'openai', 'vercel ai', 'embeddings', 'citations', 'document', 'chatbot', 'ai project',
      'ورک‌اسپیس', 'ورک اسپیس', 'هوش مصنوعی', 'اسناد', 'پی‌دی‌اف', 'چت‌بات', 'پروژه هوش مصنوعی', 'رگ',
    ],
    sourceLabel: 'Case 01 · AI Knowledge Workspace',
    en: `**AI Knowledge Workspace** *(currently in progress)* is Zar's AI-oriented full-stack build. It's a document Q&A workspace supporting **PDF ingestion, semantic search / RAG (PostgreSQL + pgvector), source-cited streaming answers, chat history, and user/document management**.

Ahead of final release, she's focusing on real engineering fundamentals: structuring **retrieval and answer evaluation checks**, enforcing **role-based access boundaries**, resilient error handling, and token/latency cost trade-offs.`,
    fa: `**AI Knowledge Workspace** *(در حال توسعه)* پروژه فول‌استک و هوش مصنوعی زهراست. یک فضای کاری پرسش‌وپاسخ روی اسناده که از پردازش **PDF**، جستجوی معنایی (**RAG** با **PostgreSQL + pgvector**)، پاسخ‌های استریم همراه با **ارجاع دقیق به منبع**، تاریخچه گفتگو و مدیریت کاربران/اسناد پشتیبانی می‌کنه.

زهرا پیش از انتشار نهایی روی بخش‌های مهندسی واقعیش کار می‌کنه: طراحی **ارزیابی کیفیت بازیابی و پاسخ**، پیاده‌سازی **مرزهای دسترسی (RBAC)**، مدیریت خطا و مصالحه‌های هزینه و تاخیر توکن‌ها.`,
    actions: [
      { label: 'Inspect AI Workspace', moduleId: 'projects', projectId: 'ai-knowledge-workspace' },
      { label: 'See Intelligence Stack', moduleId: 'tech-stack' },
    ],
  },
  {
    id: 'keymode',
    topic: 'KEYMODE Concept & KEYMODE LIVE',
    keywords: [
      'keymode', 'bookstore', 'book', 'bookshelf', 'library', 'live', 'php', 'admin', 'checkout', 'cpanel',
      'کیمود', 'کتاب', 'کتابفروشی', 'فروشگاه', 'قفسه', 'خرید', 'پنل ادمین',
    ],
    sourceLabel: 'Cases 02 & 03 · KEYMODE',
    en: `Zar has **two** KEYMODE builds—a solo 3D concept and a shipped collaborative storefront:

1. **KEYMODE Concept** *(Solo · github.com/zarghn/bookstore)* — A mobile-first 3D bookstore built to feel like a lamp-lit library: **Next.js 14**, **strict TypeScript**, 4 routes, a typed \`useReducer\` store with \`localStorage\`, a 36-volume **Three.js** walnut bookcase with raycasting and explicit GPU cleanup, Canvas 2D covers, and Web Audio UI sounds. *(Visit the UI/UX section in her **Hannibal** Graphic World for its full visual journey!)*
2. **KEYMODE LIVE** *(3-person product team · keymode.com/books)* — Built the storefront with React, Tailwind CSS, Three.js, GSAP, and Lenis; worked on PHP backend endpoints and database-driven admin interfaces (users, header/content); ran functional testing, debugged the purchase flow and UI/UX edge cases; and handled deployment via cPanel.`,
    fa: `زهرا **دو** تجربه شاخص با **KEYMODE** داره—یک کانسپت سه‌بعدی مستقل و یک محصول واقعی تیمی:

۱. **KEYMODE Concept (مستقل · github.com/zarghn/bookstore):** کتابفروشی موبایل‌محور با حس کتابخانه زیر نور چراغ؛ ساخته شده با **Next.js 14**، **TypeScript سخت‌گیرانه**، استور تایپ‌شده با \`useReducer\`، قفسه سه‌بعدی ۳۶ جلدی در **Three.js** با ری‌کست و پاک‌سازی حافظه GPU، کاورهای رویه‌ای Canvas و صداهای Web Audio. *(مسیر کامل طراحی UI/UXش توی دنیای گرافیک **هنیبال** پورتفولیو قرار داره!)*
۲. **KEYMODE LIVE (تیم سه‌نفره محصول · keymode.com/books):** پیاده‌سازی فرانت‌اند با React، Tailwind CSS، Three.js، GSAP و Lenis؛ توسعه بخش‌هایی از بک‌اند PHP و پنل ادمین متصل به دیتابیس؛ تست عملکردی فرانت‌اند و بک‌اند، دیباگ جریان خرید و UI/UX و استقرار روی cPanel.`,
    actions: [
      { label: 'KEYMODE Concept', moduleId: 'projects', projectId: 'keymode' },
      { label: 'KEYMODE LIVE', moduleId: 'projects', projectId: 'keymode-live' },
    ],
  },
  {
    id: 'other-projects',
    topic: 'All Projects (AXIS, receD, iWallet & MOODIY)',
    keywords: [
      'projects', 'work', 'portfolio', 'axis', 'reced', 'iwallet', 'moodiy', 'banking', 'recipe', 'dashboard', 'task', 'timer', 'built',
      'پروژه', 'پروژه‌ها', 'پروژه ها', 'نمونه کار', 'کارها', 'اکسیس', 'آی ولت', 'مودی', 'رسپی', 'داشبورد', 'بانک',
    ],
    sourceLabel: 'Project Archive · 07 Records',
    en: `Here's a quick tour of Zar's featured builds across AI, product engineering, and creative web:

- **AI Knowledge Workspace** *(In Progress)* — Document Q&A with PDF ingestion, RAG/pgvector, streaming citations, and evaluation checks.
- **KEYMODE Concept & KEYMODE LIVE** — Solo Next.js/Three.js 3D bookstore concept + shipped 3-person React/PHP production bookstore.
- **AXIS** — Figma-designed React 19 + Tailwind CSS 4 project/task dashboard with an SVG focus timer ring and weekly analytics.
- **receD** — Recipe discovery app over the Forkify REST API with live serving scaling, pagination, form validation, bookmarks, and Lenis.
- **iWallet** — Vanilla JS digital banking front end with derived ledger balances, transfer/loan business rules, and 5-minute session timeout.
- **MOODIY** — Interactive music-by-mood site with throttled 15fps Canvas film grain, eased cursor motion, and SVG goo filters.

She's completely transparent about her workflow: AI assisted with ~30% of coding for debugging and learning, while **100% of the concept, design, and creative direction are her own**.`,
    fa: `نگاهی سریع به پروژه‌های منتخب زهرا در حوزه‌های هوش مصنوعی، محصول و وب خلاقانه:

- **AI Knowledge Workspace** *(در حال توسعه)* — فضای کاری پرسش‌وپاسخ اسناد با PDF، RAG/pgvector، ارجاع به منبع و ارزیابی پاسخ.
- **KEYMODE Concept و KEYMODE LIVE** — کانسپت سه‌بعدی کتابفروشی با Next.js/Three.js + نسخه عملیاتی تیمی با React و PHP.
- **AXIS** — داشبورد مدیریت پروژه و تسک با طراحی Figma و پیاده‌سازی React 19 + Tailwind CSS 4، تایمر تمرکز و گزارش هفتگی.
- **receD** — اپ دستور پخت متصل به Forkify REST API با تغییر مقیاس زنده، صفحه‌بندی، اعتبارسنجی فرم و بوکمارک.
- **iWallet** — فرانت‌اند بانکداری دیجیتال با جاوااسکریپت خالص، قوانین انتقال وجه و وام، محاسبه دقیق موجودی و مهلت نشست.
- **MOODIY** — تجربه تعاملی موسیقی با گرین Canvas بهینه‌شده، حرکت نرم با موس و فیلتر SVG.

زهرا روی شفافیت هم خیلی حساسه: هوش مصنوعی فقط حدود ۳۰٪ برای دیباگ و یادگیری کمک کرده و **۱۰۰٪ ایده، طراحی و کانسپت مال خودشه**.`,
    actions: [
      { label: 'Open Project Archive', moduleId: 'projects' },
      { label: 'Inspect AXIS', moduleId: 'projects', projectId: 'axis' },
    ],
  },
  {
    id: 'tech-stack',
    topic: 'Tech Stack & 4 Engineering Pillars',
    keywords: [
      'stack', 'skills', 'tech', 'technologies', 'react', 'next', 'typescript', 'tailwind', 'gsap', 'motion', 'rive', 'vite', 'github actions', 'playwright', 'vitest', 'lighthouse', '.net', 'dotnet', 'net', 'node', 'postgres', 'docker', 'ci/cd',
      'مهارت', 'تکنولوژی', 'استک', 'ری‌اکت', 'ری اکت', 'نکست', 'تایپ‌اسکریپت', 'تلویند', 'تری', 'ویت', 'دات نت', 'دات‌نت', 'ابزار',
    ],
    sourceLabel: 'Technical Practice · 04 Pillars',
    en: `Zar is **frontend-focused**, with full-stack delivery experience:\n\n- **Frontend:** React, TypeScript, JavaScript, Next.js, HTML5, CSS3, Tailwind CSS, Bootstrap, jQuery.\n- **Backend & data:** Node.js, PHP, Python, MySQL, REST APIs.\n- **Tools & practices:** Git, cPanel, responsive UI, API integration, debugging, manual testing & QA.\n- **Creative:** Three.js, GSAP, Motion, Blender.\n- **AI (in progress):** OpenAI API, Vercel AI SDK, RAG.\n- **Theoretical knowledge:** .NET, PostgreSQL, GraphQL, Docker, Clean Architecture, SOLID, OWASP.`,
    fa: `تمرکز زهرا روی **فرانت‌اند**ه و تجربه‌ی تحویل فول‌استک هم داره:\n\n- **فرانت‌اند:** React، TypeScript، JavaScript، Next.js، HTML5، CSS3، Tailwind CSS، Bootstrap، jQuery.\n- **بک‌اند و دیتا:** Node.js، PHP، Python، MySQL، REST API.\n- **ابزار و روش کار:** Git، cPanel، رابط واکنش‌گرا، اتصال API، دیباگ، تست دستی و QA.\n- **خلاقانه:** Three.js، GSAP، Motion، Blender.\n- **هوش مصنوعی (در حال توسعه):** OpenAI API، Vercel AI SDK، RAG.\n- **آشنایی تئوری:** .NET، PostgreSQL، GraphQL، Docker، معماری تمیز، SOLID، OWASP.`,
    actions: [{ label: 'Open Tech Stack', moduleId: 'tech-stack' }],
  },
  {
    id: 'work-history',
    topic: 'Work Experience',
    keywords: ['work experience', 'work history', 'job', 'employer', 'bluff', 'blood', 'game', 'aseman', 'intern', 'سابقه کار', 'کجا کار', 'کارآموزی', 'آسمان', 'بازی'],
    sourceLabel: 'Experience · Work History',
    en: `- **Bluff or Blood** (startup, Nov 2026 – present): sole developer of an unreleased multiplayer browser game (React + Node.js). Core gameplay is done.\n- **Keymode** (Oct – Nov 2026): storefront, admin panel and order management for a client's online bookstore; about 50% of the API endpoints, PHP, MySQL, checkout and cPanel deployment.\n- **Self-employed** (2024 – 2026): portfolio and e-commerce websites, plus marketing for her own business.\n- **Aseman Software Group** (2023 – 2024): from intern to web developer, and project coordination.`,
    fa: `- **Bluff or Blood** (استارتاپ، نوامبر ۲۰۲۶ تا الان): تنها توسعه‌دهنده‌ی یک بازی مرورگری چندنفره‌ی منتشرنشده (React و Node.js). گیم‌پلی اصلی کامل شده.\n- **Keymode** (اکتبر تا نوامبر ۲۰۲۶): فروشگاه، پنل ادمین و مدیریت سفارش کتابفروشی آنلاین یک مشتری؛ حدود ۵۰٪ از APIها، PHP، MySQL، پرداخت و استقرار روی cPanel.\n- **خوداشتغال** (۲۰۲۴ تا ۲۰۲۶): وب‌سایت‌های پورتفولیو و فروشگاهی و مارکتینگ کسب‌وکار خودش.\n- **گروه نرم‌افزاری آسمان** (۲۰۲۳ تا ۲۰۲۴): از کارآموزی تا توسعه‌دهنده‌ی وب و هماهنگی پروژه.`,
    actions: [{ label: 'Open Profile', moduleId: 'profile' }],
  },
  {
    id: 'education',
    topic: 'Education & AI Foundations',
    keywords: [
      'education', 'university', 'degree', 'study', 'student', 'computer engineering', 'iaum', 'mashhad', 'academic',
      'تحصیلات', 'دانشگاه', 'رشته', 'مدرک', 'مهندسی کامپیوتر', 'مشهد', 'درس', 'آزاد',
    ],
    sourceLabel: 'Academic Record · IAUM',
    en: `Zar is pursuing her **B.Sc. in Computer Engineering (Artificial Intelligence)** at Islamic Azad University, Mashhad (**IAUM**, expected graduation 2027). Her coursework builds strong engineering foundations—data structures, algorithms, OOP, SOLID principles, design patterns, relational databases, and AI—which connect directly to her full-stack and RAG engineering work.`,
    fa: `زهرا دانشجوی **کارشناسی مهندسی کامپیوتر (گرایش هوش مصنوعی)** در **دانشگاه آزاد اسلامی مشهد (IAUM)** هست (فارغ‌التحصیلی مورد انتظار ۲۰۲۷). مبانی آکادمیکش شامل ساختمان داده، الگوریتم، شی‌ءگرایی، اصول SOLID، دیزاین پترن‌ها، پایگاه داده و هوش مصنوعی میشه که مستقیم توی معماری وب و پروژه‌های RAGش به کار می‌گیره.`,
    actions: [{ label: 'View Academic Record', moduleId: 'about' }],
  },
  {
    id: 'availability-contact',
    topic: 'Remote Availability, Time Zones, Links & CV',
    keywords: [
      'hire', 'hiring', 'contact', 'email', 'phone', 'telegram', 'linkedin', 'github', 'behance', 'pinterest', 'cv', 'resume', 'remote', 'freelance', 'part-time', 'full-time', 'timezone', 'time zone', 'overlap', 'europe', 'america', 'english', 'available', 'reach', 'links',
      'تماس', 'ارتباط', 'ایمیل', 'شماره', 'تلگرام', 'لینکدین', 'گیت‌هاب', 'رزومه', 'همکاری', 'استخدام', 'ریموت', 'فریلنس', 'پارت تایم', 'فول تایم', 'ساعت کاری', 'اروپا', 'آمریکا', 'انگلیسی', 'لینک', 'قرارداد',
    ],
    sourceLabel: 'Connection Routing · Direct & Portfolio Links',
    en: `Zar is **ready for international remote collaboration**!
- **Contract types:** Prefers **Full-Time Remote**, and also open to **Freelance** and **Part-Time** projects depending on scope.
- **Time zones:** Easily accommodates overlapping hours with **European teams**, and is flexible about coordinating shared hours with **North American teams**.
- **Language:** Native Persian & **B2 English**—comfortable in daily standups, technical discussions, and documentation.

**Direct & Portfolio Links:**
- **Email:** zahraghorbanian204@gmail.com
- **GitHub:** github.com/zarghn
- **LinkedIn:** linkedin.com/in/zarghn
- **Behance:** behance.net/zarghn
- **Pinterest:** pinterest.com/zarghnn
- **Telegram:** @zar_ghn1
- **Phone:** +98 905 810 4747

You can also grab her 1-page ATS **CV (PDF)** inside the **Profile** window.`,
    fa: `زهرا برای **همکاری بین‌المللی و ریموت کاملاً آمادگی داره**!
- **نوع همکاری:** اولویتش **Full-Time Remote** هست، اما پروژه‌های **Freelance** و قراردادهای **Part-Time** رو هم متناسب با ماهیت کار می‌پذیره.
- **ساعت کاری:** هم‌پوشانی زمانی با تیم‌های **اروپایی** براش کاملاً امکان‌پذیره و برای تیم‌های **آمریکای شمالی** هم می‌تونه روی ساعات مشترک توافق کنه.
- **زبان:** فارسی (مادری) و **انگلیسی B2**—کاملاً آماده جلسات تیمی، گفتگوهای فنی و مستندسازی.

**لینک‌های ارتباطی و پورتفولیو:**
- **ایمیل:** zahraghorbanian204@gmail.com
- **گیت‌هاب:** github.com/zarghn
- **لینکدین:** linkedin.com/in/zarghn
- **بیهنس:** behance.net/zarghn
- **پینترست:** pinterest.com/zarghnn
- **تلگرام:** @zar_ghn1
- **تلفن:** +98 905 810 4747

رزومه PDF تک‌صفحه‌ایش رو هم می‌تونی مستقیم از تب **Profile** دانلود کنی.`,
    actions: [
      { label: 'Open All Channels', moduleId: 'about' },
      { label: 'Download CV in Profile', moduleId: 'profile' },
    ],
  },
  {
    id: 'this-portfolio',
    topic: 'How this 3D DELOS Portfolio was built',
    keywords: [
      'this site', 'this portfolio', '3d lab', 'delos', 'how did you build', 'how was this built', 'website', 'scene', 'monitor', 'robot',
      'این سایت', 'پورتفولیو', 'آزمایشگاه', 'سه بعدی', 'سه‌بعدی', 'چجوری ساختی', 'چطور ساخته شده',
    ],
    sourceLabel: 'Architecture · DELOS 3D Lab',
    en: `You're exploring **DELOS**—Zar's Westworld-inspired 3D developer portfolio! It blends a procedural **Three.js WebGL robotics laboratory** (with RectAreaLight studio illumination, robotic arms, curved holographic displays, bloom, and depth-of-field) with a clean **React 19 + TypeScript + Tailwind CSS v4 + Motion + Vite 6** UI layer.

For smooth, lag-free browsing, the WebGL render loop and raycasting pause automatically whenever a window opens or the tab is hidden. You can explore with drag, scroll, or \`W A S D\`, and click any 3D screen to inspect a module.`,
    fa: `الان داخل **DELOS** هستی—پورتفولیوی سه‌بعدی زهرا با الهام از آزمایشگاه سریال Westworld! این پروژه یک محیط **Three.js WebGL** کامل (با بازوهای رباتیک، محفظه هاست، نورپردازی استودیویی، مانیتورهای هولوگرافیک خمیده، Bloom و Depth of Field) رو با رابط کاربری **React 19 + TypeScript + Tailwind CSS v4 + Motion + Vite 6** ترکیب کرده.

برای اینکه هیچ لگی نداشته باشه، به محض باز شدن هر پنجره یا عوض شدن تب، حلقه رندر سه‌بعدی خودکار متوقف میشه. می‌تونی با درگ، اسکرول یا \`W A S D\` بچرخی و روی هر مانیتور سه‌بعدی کلیک کنی.`,
    actions: [
      { label: 'Open Tech Stack', moduleId: 'tech-stack' },
      { label: 'Open Projects', moduleId: 'projects' },
    ],
  },
];
