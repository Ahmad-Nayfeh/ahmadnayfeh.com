// Munazara: page data for /apps/munazara/ (v3: premises → conclusion, closed replies, decisive endings).
import type { AppDetail } from "../types"

export const detail: AppDetail = {
  slug: "munazara",
  tagline: {
    en: "Arguments that get decided, not lost",
    ar: "حجةٌ تُحسم، لا جدالٌ يضيع",
  },
  intro: {
    en: "A debate between two people in which every argument is numbered premises and a conclusion. The other side can only reply with the classical moves of debate, and every argument ends in a decision: ilzam (your opponent granted everything) or ifham (you could not prove what was denied). The version here is a trial: it runs on your device alone, and you play both sides or practise against a bot. Debating another person opens when accounts do.",
    ar: "مناظرة بين اثنين، كل حجة فيها مقدماتٌ مرقّمة ونتيجة. لا يردّ الطرف الآخر إلا بالردود المعروفة في آداب المناظرة، وكل حجة تنتهي بحكم: إلزام (سلّم الخصم بكل شيء) أو إفحام (عجز صاحب الحجة عن إثبات ما مُنع). والنسخة المتاحة الآن تجريبية: تعمل على الجهاز وحده، بلعب دور الطرفين أو بالتدريب مع خصم آلي. أما مناظرة شخص آخر فتُفتح مع فتح الحسابات.",
  },
  facts: [
    { en: "Free", ar: "مجاني" },
    { en: "Arabic and English", ar: "عربي وإنجليزي" },
    { en: "Trial version: no accounts yet", ar: "نسخة تجريبية: الحسابات لم تُفتح بعد" },
    { en: "An assistant arranges your argument", ar: "مساعدٌ يرتّب الحجة" },
    { en: "Practise against a bot, beginner or advanced, no account needed", ar: "تدريب مع خصمٍ آلي، بمستويين، بلا حساب" },
  ],
  downloads: [
    {
      label: { en: "Download the app (APK)", ar: "تنزيل التطبيق (APK)" },
      href: "munazara.apk",
      release: ".",
      kind: "apk",
      primary: true,
      version: "1.0.2",
      size: "2.4 MB",
      note: { en: "Trial version. Android 7 or newer, with Chrome", ar: "نسخة تجريبية. أندرويد 7 فأحدث، مع متصفح Chrome" },
    },
    {
      label: { en: "Try it in the browser (no account)", ar: "تجربة في المتصفح بلا حساب" },
      href: "preview/",
      kind: "open",
    },
  ],
  features: [
    {
      title: { en: "Write freely; it becomes an argument", ar: "كتابة حرّة تصير حجة" },
      body: {
        en: "Write your reasoning as you would to a friend. The assistant proposes numbered premises in your own words; you edit them and send. The conclusion is never typed: it is exactly what you set out to prove, so nobody can quietly prove something weaker.",
        ar: "تُكتب الحجة كما في رسالة إلى صديق، فيقترح المساعد مقدماتٍ مرقّمة بالكلمات نفسها، ثم تُعدَّل وتُرسل. والنتيجة لا تُكتب: هي بالضبط المطلوب إثباته، فلا يستطيع أحد أن يثبت شيئاً أضعف ويوهم أنه أثبت دعواه.",
      },
    },
    {
      title: { en: "Only the known replies", ar: "لا ردّ إلا بالردود المعروفة" },
      body: {
        en: "On each premise: I grant it · What is your proof? · What do you mean? · I grant it with a restriction. On the step to the conclusion: it follows, or a counterexample. On the whole claim: a counter-argument. A grant is final.",
        ar: "على كل مقدمة: أسلّم · ما دليلك؟ · ما المقصود؟ · أسلّمها بقيد. وعلى لزوم النتيجة: تلزم، أو نقضٌ بمثال. وعلى الدعوى كلها: معارضة بحجة على نقيضها. والتسليم نهائي لا يُرجع عنه.",
      },
    },
    {
      title: { en: "Every argument is decided", ar: "كل حجة تُحسم" },
      body: {
        en: "Ilzam: your opponent granted every premise and that the conclusion follows. Ifham: a premise was denied and you did not prove it in time. Or it stops at a principle one side finds self-evident and the other rejects, and the real disagreement becomes clear.",
        ar: "إلزام: سلّم الخصم بكل المقدمات وبلزوم النتيجة. إفحام: مُنعت مقدمة فلم تَثبت في المهلة. أو تتوقف عند أصلٍ يراه أحد الطرفين بديهياً ويرفضه الآخر، فيتضح موضع الخلاف الحقيقي.",
      },
    },
    {
      title: { en: "No escaping by silence", ar: "لا هروب بالسكوت" },
      body: {
        en: "Each reply has a deadline (1, 3 or 7 days). What waits on your opponent and gets no reply stands; what waits on you and you don't do falls, and the result says it was decided by silence. You can also charge your opponent with a contradiction between two of their statements.",
        ar: "لكل ردّ مهلة (يوم أو ثلاثة أو سبعة). ما ينتظر الخصم بلا ردّ يثبت، وما ينتظر صاحب الحجة بلا ردّ يسقط، ويُكتب في النتيجة أنه حُسم بالسكوت. ويمكن اتهام الخصم بالتناقض بين قولين له.",
      },
    },
    {
      title: { en: "An argument, not an audience", ar: "الحجة لا الجمهور" },
      body: {
        en: "Once accounts open, others can read public debates, but cannot comment, vote or react, so nobody wins by mockery. Mocking phrases are left out of an argument before it is published.",
        ar: "مع فتح الحسابات يقرأ الناس المناظرات العامة، لكن لا تعليق ولا تصويت ولا إعجاب، فلا أحد يكسب بالسخرية. وتُبعَد العبارات الساخرة من الحجة قبل نشرها.",
      },
    },
    {
      title: { en: "Public or private", ar: "عامة أو خاصة" },
      body: {
        en: "Once accounts open: a public debate is shown to readers after review. A private one is seen only by its two sides.",
        ar: "مع فتح الحسابات: المناظرة العامة يقرؤها الناس بعد المراجعة، والخاصة لا يراها إلا طرفاها.",
      },
    },
    {
      title: { en: "See what the result hangs on", ar: "ما يتوقف عليه الحكم" },
      body: {
        en: "The balance shows how much of each argument stands and names the points that would change the outcome if they fell. It is worked out from the rules alone, with no opinion in it. The map draws every argument with its premises, and tapping one takes you to it.",
        ar: "يبيّن «ميزان المناظرة» كم ثبت من كل حجة، ويسمّي المسائل التي لو سقطت لتغيّرت النتيجة. وهو محسوب من القواعد وحدها، لا رأي فيه. وترسم الخريطة كل حجة بمقدماتها، وضغطةٌ عليها تنقل إلى موضعها.",
      },
    },
    {
      title: { en: "Review, keep and share", ar: "مراجعة وحفظ ومشاركة" },
      body: {
        en: "When a debate is decided you see why it ended that way, what you did well and what to do differently next time. Watch any debate step by step, as it stood after each move. Then start a second round from the very point where you still disagree. Copy the whole debate as text, print it, or share a link to a single premise. What you are writing is kept on your device until you send it. Your practice can be saved to a file and opened on another phone.",
        ar: "بعد الحسم يظهر لماذا انتهت المناظرة هكذا، وما كان جيداً وما يحسن تغييره في المرة القادمة. ثم يمكن بدء جولة ثانية من موضع الخلاف نفسه. ويمكن عرض أي مناظرة خطوة بخطوة، كما كانت بعد كل ردّ، ونسخها نصاً، وطباعتها، ومشاركة رابط إلى مقدمة بعينها. والمكتوب محفوظ على الجهاز حتى يُرسل. ويمكن حفظ التدريب في ملف وفتحه على جوال آخر.",
      },
    },
    {
      title: { en: "Learn as you debate", ar: "التعلّم أثناء المناظرة" },
      body: {
        en: "Start with three quick exercises, 52 questions in all: “Where is the flaw?”, “Which reply fits?” and “What is missing?”. Then practise against a bot on a topic you choose, at a beginner or advanced level; some of its arguments hide a weak premise for you to find. In your real debates a coach says what is waiting on you and what each reply means, until you hide it. Tap a term such as ilzam or ifham to read what it means, and open the timeline to follow a debate move by move.",
        ar: "البداية ثلاثة تمارين سريعة فيها 52 سؤالاً: «أين الخلل؟» و«ما الردّ الأنسب؟» و«ما المقدمة الناقصة؟»، ثم تدريب مع خصم آلي بمستويين وفي موضوع من اختيار المستخدم، وفي بعض حججه مقدمة ضعيفة يُطلب اكتشافها. وفي المناظرات الحقيقية يشرح المدرّب المطلوب ومعنى كل ردّ، ويمكن إخفاؤه. والضغط على مصطلح مثل «إلزام» أو «إفحام» يعرض معناه، و«المجرى» يعرض المناظرة ردّاً ردّاً.",
      },
    },
    {
      title: { en: "Build the strongest case", ar: "بناء أقوى حجة" },
      body: {
        en: "Before you open a debate, list the routes to your claim, pick the strongest and say why. The composer flags absolute words that one counterexample would defeat, warns when an argument repeats its conclusion or never reaches it, and marks a premise that several of your arguments rest on. At the end, the verdict also shows what still stands of each side, not only who won.",
        ar: "قبل فتح المناظرة تُكتب الطرق إلى الدعوى ويُختار أقواها مع السبب. وينبّه المحرّر إلى الألفاظ العامّة التي يسقطها مثال واحد، وإلى حجة تكرّر نتيجتها أو لا تصل إليها، وإلى مقدمة تقوم عليها أكثر من حجة. وفي النهاية يبيّن الحكم ما ثبت من كلام كل طرف، لا مَن فاز فقط.",
      },
    },
  ],
  screenshots: [
    {
      src: "/images/apps/munazara/inbox.webp",
      caption: { en: "What is waiting on you, across all your debates", ar: "المطلوب في كل المناظرات، في مكان واحد" },
      shape: "phone",
    },
    {
      src: "/images/apps/munazara/debate.webp",
      caption: { en: "A debate: the thesis, both sides, and each argument", ar: "مناظرة: الدعوى والطرفان وحجج الدعوى" },
      shape: "phone",
    },
    {
      src: "/images/apps/munazara/balance.webp",
      caption: { en: "The balance: what stands, and what the result hangs on", ar: "ميزان المناظرة: ما ثبت، وما يتوقف عليه الحكم" },
      shape: "phone",
    },
    {
      src: "/images/apps/munazara/map.webp",
      caption: { en: "The debate map: every argument, its premises and what answered it", ar: "خريطة المناظرة: كل حجة ومقدماتها وما أُقيم عليها" },
      shape: "phone",
    },
    {
      src: "/images/apps/munazara/practice.webp",
      caption: { en: "Practice against a bot, beginner or advanced, no account", ar: "تدريب مع خصم آلي بمستويين، بلا حساب" },
      shape: "phone",
    },
    {
      src: "/images/apps/munazara/won.webp",
      caption: { en: "A decided debate, and why it ended that way", ar: "مناظرة حُسمت، ولماذا انتهت هكذا" },
      shape: "phone",
    },
    {
      src: "/images/apps/munazara/profile.webp",
      caption: { en: "Settings: language, look, data and help", ar: "الإعدادات: اللغة والمظهر والبيانات والمساعدة" },
      shape: "phone",
    },
  ],
  sections: [
    {
      title: { en: "Fair-play charter", ar: "ميثاق المناظرة" },
      intro: {
        en: "Adapted from the classical etiquette of debate (adab al-munazara).",
        ar: "مقتبس بتصرّف من آداب البحث والمناظرة.",
      },
      items: [
        { title: { en: "1", ar: "الأول" }, body: { en: "We aim for the truth to appear, even through the other side.", ar: "قصدنا ظهور الحق ولو على يد صاحبي." } },
        { title: { en: "2", ar: "الثاني" }, body: { en: "Don't object before you understand: ask \"what do you mean?\" first.", ar: "لا أعترض على كلامٍ حتى أفهم مراده؛ «ما المقصود؟» أولاً." } },
        { title: { en: "3", ar: "الثالث" }, body: { en: "Whoever claims owes a proof; whoever quotes owes the source.", ar: "على من ادّعى الدليل، ومن نقل فعليه صحة النقل." } },
        { title: { en: "4", ar: "الرابع" }, body: { en: "No mockery or belittling.", ar: "لا سخرية ولا تحقير." } },
        { title: { en: "5", ar: "الخامس" }, body: { en: "No outside coaching during a debate.", ar: "لا يُستعان بأحد أثناء المناظرة." } },
      ],
    },
  ],
  faq: [
    {
      q: { en: "Can I debate a friend now?", ar: "هل يمكن مناظرة صديق الآن؟" },
      a: {
        en: "Not yet from two devices: that opens when accounts do. In the trial you can play both sides on one device, or practise against the bot.",
        ar: "ليس بعد من جهازين، فهذا يُفتح مع فتح الحسابات. وفي النسخة التجريبية يمكن لعب دور الطرفين على جهاز واحد، أو التدريب مع الخصم الآلي.",
      },
    },
    {
      q: { en: "Who sees what I write?", ar: "من يرى ما أكتبه؟" },
      a: {
        en: "In the trial, nobody: everything stays on your device and nothing is sent.",
        ar: "في النسخة التجريبية لا أحد: كل شيء يبقى على الجهاز، ولا يُرسل شيء.",
      },
    },
    {
      q: { en: "Do I need to know the rules of debate?", ar: "هل تلزم معرفة قواعد المناظرة؟" },
      a: {
        en: "No. The app shows only the replies that fit each moment and says what each one means, and three short exercises teach the idea.",
        ar: "لا. يعرض التطبيق الردود المناسبة لكل موضع ويشرح معنى كل منها، وفيه ثلاثة تمارين قصيرة تعلّم الفكرة.",
      },
    },
    {
      q: { en: "Does it work on iPhone, and without internet?", ar: "هل يعمل على آيفون؟ وبلا إنترنت؟" },
      a: {
        en: "On iPhone, open it in the browser; the file on this page is for Android. After the first visit the trial opens without internet too.",
        ar: "على آيفون يُفتح في المتصفح، أما الملف في هذه الصفحة فلأندرويد. وبعد أول زيارة تُفتح النسخة التجريبية بلا إنترنت أيضًا.",
      },
    },
  ],
}
