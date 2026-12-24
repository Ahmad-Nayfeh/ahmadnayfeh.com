// Page data for Shadhra (/apps/shadhra/).
import type { AppDetail } from "../types"

export const detail: AppDetail = {
  slug: "shadhra",
  tagline: {
    en: "What stops you while you read will not get lost again",
    ar: "ما يستوقف القارئ لا يضيع بعد اليوم",
  },
  intro: {
    en: "Shadhra is one library for your quotes and your reflections: photograph the page or type the text, and save it with its book, its author and what it made you think. Then group what is similar, link ideas together, and write your essays and books from them.",
    ar: "شذرة مكتبة واحدة للاقتباسات والتأمّلات: تصوير الصفحة أو كتابة النص، وحفظه مع كتابه ومؤلفه وما خطر للقارئ فيه. ثم جمع المتشابه، والربط بين الأفكار، وكتابة المقالات والكتب منها.",
  },
  facts: [
    { en: "Free", ar: "مجاني" },
    { en: "Android and the web", ar: "أندرويد والويب" },
    { en: "Arabic and English", ar: "عربي وإنجليزي" },
    { en: "Needs an account to keep your library", ar: "يلزم حساب لحفظ المكتبة" },
  ],
  downloads: [
    {
      label: { en: "Open shadhra.app", ar: "فتح shadhra.app" },
      href: "https://shadhra.app",
      kind: "external",
      primary: true,
    },
    {
      label: { en: "Get it on Google Play", ar: "تنزيله من Google Play" },
      href: "https://play.google.com/store/apps/details?id=app.shadhra",
      kind: "external",
    },
  ],
  features: [
    {
      title: { en: "Capture it in the moment", ar: "التقاط في لحظتها" },
      body: {
        en: "Photograph the book page and the Arabic or English text is extracted, or type it yourself, and write your reflection with it in the same step.",
        ar: "تصوير صفحة الكتاب يستخرج النص العربي أو الإنجليزي، والكتابة باليد متاحة أيضًا، ومعها التأمّل في الخطوة نفسها.",
      },
    },
    {
      title: { en: "One place", ar: "مكان واحد" },
      body: {
        en: "All your quotes with their books, their authors and your reflections, sorted and grouped by book, author, tag, language or period.",
        ar: "كل الاقتباسات مع كتبها ومؤلفيها وتأمّلاتها، مرتّبة ومجمّعة حسب الكتاب أو المؤلف أو الوسم أو اللغة أو الفترة.",
      },
    },
    {
      title: { en: "Links and patterns", ar: "الصلات والأنساق" },
      body: {
        en: "Link two quotes and name the connection between them, and let Shadhra gather quotes that are close in meaning into patterns.",
        ar: "الربط بين اقتباسين مع تسمية الصلة بينهما، وتجمع شذرة ما تقارب في المعنى في أنساق.",
      },
    },
    {
      title: { en: "Search by meaning", ar: "بحث بالمعنى" },
      body: {
        en: "Find a quote even if you have forgotten its wording, and ask your library a question: it answers only from your own quotes, reflections and essays, and shows its sources.",
        ar: "العثور على الاقتباس وإن نُسي لفظه، وسؤال المكتبة فتجيب من اقتباسات صاحبها وتأمّلاته ومقالاته فقط، مع ذكر المصادر.",
      },
    },
    {
      title: { en: "Write from them", ar: "الكتابة منها" },
      body: {
        en: "Build your essay from your quotes, writing it yourself or starting from an AI draft, export it as a PDF, then collect your essays into a print-ready book.",
        ar: "بناء المقال من الاقتباسات، كتابةً كاملة أو بدءًا من مسودة يقترحها الذكاء الاصطناعي، وتصديره PDF، ثم جمع المقالات في كتاب جاهز للطباعة.",
      },
    },
    {
      title: { en: "Today's Shadhra", ar: "شذرة اليوم" },
      body: {
        en: "Every day a quote from your library comes back to you: on the home page, in the Android home-screen widget, or in a morning notification at the time you choose.",
        ar: "كل يوم يعود اقتباس من المكتبة: في الصفحة الرئيسية، أو في أداة الشاشة الرئيسية على أندرويد، أو في إشعار صباحي في الوقت المختار.",
      },
    },
  ],
  screenshots: [
    {
      src: "/images/apps/shadhra/home.webp",
      caption: { en: "Home and Today's Shadhra", ar: "الرئيسية وشذرة اليوم" },
      shape: "phone",
    },
    {
      src: "/images/apps/shadhra/capture.webp",
      caption: {
        en: "Adding a quote by typing or with a photo",
        ar: "إضافة اقتباس بالكتابة أو بالصورة",
      },
      shape: "phone",
    },
    {
      src: "/images/apps/shadhra/library.webp",
      caption: { en: "The library with the reflections", ar: "المكتبة مع التأمّلات" },
      shape: "phone",
    },
    {
      src: "/images/apps/shadhra/groups.webp",
      caption: { en: "Quotes grouped by book", ar: "الاقتباسات مجمّعة حسب الكتاب" },
      shape: "phone",
    },
    {
      src: "/images/apps/shadhra/essays.webp",
      caption: { en: "Essays", ar: "المقالات" },
      shape: "phone",
    },
    {
      src: "/images/apps/shadhra/talk-to-library.webp",
      caption: {
        en: "Further down the home page: Talk to your library, your counts and On this day",
        ar: "أسفل الصفحة الرئيسية: محاورة المكتبة، والأعداد، وفي مثل هذا اليوم",
      },
      shape: "phone",
    },
  ],
  faq: [
    {
      q: { en: "Is the app free?", ar: "هل التطبيق مجاني؟" },
      a: {
        en: "Yes. Saving, organising and searching are free, and every account gets a monthly allowance for the AI features such as photo to text and talking to your library. The current plans are shown on shadhra.app.",
        ar: "نعم. الحفظ والتنظيم والبحث مجانية، ولكل حساب رصيد شهري لمزايا الذكاء الاصطناعي مثل استخراج النص من الصورة ومحاورة المكتبة. والباقات الحالية معروضة في shadhra.app.",
      },
    },
    {
      q: { en: "Can other people see my quotes?", ar: "هل اقتباساتي ظاهرة للناس؟" },
      a: {
        en: "You decide. A new account is private until you choose, and every quote and reflection has its own setting: public, anonymous, or only for you. An essay stays private until you publish it.",
        ar: "القرار لصاحب الحساب. الحساب الجديد خاص ما لم يُغيَّر ذلك، ولكل اقتباس وتأمّل إعداده: عام، أو بلا اسم، أو خاص. والمقال يبقى خاصًا إلى أن يُنشر.",
      },
    },
    {
      q: { en: "Where is my library kept, and what do the AI features receive?", ar: "أين تُحفظ مكتبتي، وماذا يصل إلى مزايا الذكاء الاصطناعي؟" },
      a: {
        en: "Your library is kept in your account on Shadhra's servers, and on Android also on your device. When an AI feature runs, the content it needs, such as the text, the photo or your question, goes to outside AI providers. Shadhra deletes the photo once its text is read. The automatic AI features can be turned off in the settings. You can delete your account at any time; deletion becomes final after 7 days.",
        ar: "تُحفظ المكتبة في الحساب على خوادم شذرة، وعلى أندرويد في الجهاز أيضًا. وعند عمل ميزة ذكاء اصطناعي يُرسَل ما تحتاج إليه، كالنص أو الصورة أو السؤال، إلى مزوّدي ذكاء اصطناعي خارجيين. وتحذف شذرة الصورة بعد قراءة نصّها. ويمكن إيقاف مزايا الذكاء الاصطناعي التلقائية من الإعدادات. وحذف الحساب متاح في أي وقت، ويصير نهائيًا بعد 7 أيام.",
      },
    },
    {
      q: { en: "Does it work without internet?", ar: "هل يعمل بلا إنترنت؟" },
      a: {
        en: "Yes, on Android: your whole library is on your device to read and search, and the quotes you add, edit or delete are synced when the connection comes back. Features that need the server, such as photo to text and the AI features, need a connection.",
        ar: "نعم على أندرويد: المكتبة كاملة على الجهاز للقراءة والبحث، وما يُضاف أو يُعدَّل أو يُحذف من الاقتباسات يُزامَن حين يعود الاتصال. أما ما يحتاج إلى الخادم، كاستخراج النص من الصورة ومزايا الذكاء الاصطناعي، فيلزمه اتصال.",
      },
    },
    {
      q: { en: "Can I export my library?", ar: "هل أستطيع تصدير مكتبتي؟" },
      a: {
        en: "Yes, at any time: the whole library as an Excel sheet or as a full backup in one JSON file, and quotes you select as a PDF or Markdown. You can also import quotes from Kindle, Excel or JSON files.",
        ar: "نعم، في أي وقت: المكتبة كاملة في جدول Excel أو نسخة احتياطية كاملة في ملف JSON واحد، والاقتباسات المحددة في ملف PDF أو Markdown. ويمكن أيضًا استيراد الاقتباسات من ملفات Kindle أو Excel أو JSON.",
      },
    },
  ],
  notes: [{ en: "Made by Ahmad Nayfeh.", ar: "صنعه أحمد نايفه." }],
  build: {
    stack: [
      "FastAPI",
      "Python 3.12",
      "PostgreSQL",
      "pgvector",
      "Alembic",
      "Redis",
      "arq",
      "TypeScript",
      "React",
      "Vite",
      "Tailwind",
      "Expo",
      "React Native",
      "SQLite",
    ],
    body: {
      en: "One FastAPI backend serves both a React web app and an Expo / React Native Android app. The data is in PostgreSQL with Alembic migrations, with pgvector holding the embeddings behind search by meaning and patterns, and an arq worker on Redis runs the OCR and other background jobs. On Android the library is also kept in SQLite on the device, so it works offline and syncs later. The AI layer is one router that every AI feature calls: it walks an ordered chain of providers and falls back when one fails, enforces per-user daily caps, and records every call in a usage ledger. An admin console has feature flags, kill switches and usage dashboards.",
      ar: "خادم واحد مبني بـ FastAPI يخدم تطبيق ويب بـ React وتطبيق أندرويد بـ Expo / React Native. البيانات في PostgreSQL مع ترحيلات Alembic، وفيها pgvector لتمثيلات المعنى التي يقوم عليها البحث بالمعنى والأنساق، وعامل arq على Redis ينفّذ استخراج النص (OCR) وسائر مهام الخلفية. وعلى أندرويد تُحفظ المكتبة أيضًا في SQLite على الجهاز، فتعمل بلا اتصال ثم تُزامَن. طبقة الذكاء الاصطناعي موجِّه واحد تمرّ به كل المزايا: يجرّب سلسلة مرتّبة من المزوّدين وينتقل إلى التالي عند التعطل، ويطبّق حدًّا يوميًا لكل مستخدم، ويسجّل كل استدعاء في سجل للاستخدام. وللإدارة لوحة فيها مفاتيح لتشغيل المزايا وإيقافها فورًا ولوحات للاستخدام.",
    },
    highlights: [
      {
        en: "Live on the web (shadhra.app) and on Google Play",
        ar: "يعمل على الويب (shadhra.app) وعلى Google Play",
      },
      {
        en: "Photo-to-text capture for Arabic and English book pages",
        ar: "استخراج النص من صور صفحات الكتب العربية والإنجليزية",
      },
      {
        en: "FastAPI backend shared by a React web app and an Expo Android app",
        ar: "خادم FastAPI واحد لتطبيق ويب بـ React وتطبيق أندرويد بـ Expo",
      },
      {
        en: "CI runs linting, type checks, more than 300 backend and web test files, a web build, Docker image builds and a database migration round trip. An OCR accuracy script scores the character error rate against human transcriptions with a 5% ceiling; it runs on a private set of page images, not on every push",
        ar: "الفحص الآلي (CI) يشغّل فحص الصياغة والأنواع وأكثر من 300 ملف اختبار للخادم والويب، وبناء الويب، وبناء صور Docker، وتجربة ترحيلات قاعدة البيانات ذهابًا وإيابًا. ولدقة استخراج النص سكربت يقيس نسبة الخطأ في الأحرف مقابل نصوص منسوخة يدويًا بحدّ أقصى 5%، ويُشغَّل على مجموعة خاصة من صور الصفحات لا عند كل دفع",
      },
    ],
  },
}
