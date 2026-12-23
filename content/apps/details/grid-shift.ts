// Tayyar (تيّار, formerly Grid Shift; the URL keeps the old slug): page data for /apps/grid-shift/, carried over from the game's original Arabic information page.
import type { AppDetail } from "../types"

export const detail: AppDetail = {
  slug: "grid-shift",
  theme: "app-theme-tayyar",
  tagline: {
    en: "Be the control engineer on shift",
    ar: "كن مهندس التحكم المناوب",
  },
  intro: {
    en: "A fault in a cable under the street has cut the power to a whole neighbourhood. Find the faulted cable, isolate it at both ends, and bring power back to the homes as quickly and safely as you can, the way control rooms on distribution networks do. Around the game: a guided path, 12 labs that explain the engineering behind each step, 3D exhibits of the equipment, and field procedures.",
    ar: "عطل في كابل تحت الشارع قطع الكهرباء عن حيّ كامل. حدّد الكابل المعطوب، واعزله من طرفيه، وأعِد الكهرباء إلى المنازل بأسرع وقت وبأمان، كما تفعل غرف التحكم في شبكات التوزيع. وحول اللعبة: مسار موجَّه، و 12 مختبرًا تشرح الهندسة وراء كل خطوة، ومعروضات ثلاثية الأبعاد للمعدّات، وإجراءات ميدانية.",
  },
  facts: [
    { en: "Free game", ar: "لعبة مجانية" },
    { en: "12 interactive labs", ar: "12 مختبرًا تفاعليًا" },
    { en: "Arabic and English", ar: "عربي وإنجليزي" },
    { en: "In the browser, or as an Android app that works offline", ar: "في المتصفح، أو تطبيق أندرويد يعمل بلا إنترنت" },
    { en: "No sign-up, no ads", ar: "بلا تسجيل، بلا إعلانات" },
  ],
  downloads: [
    {
      label: { en: "Download the app (APK)", ar: "نزّل التطبيق (APK)" },
      href: "tayyar.apk",
      release: ".",
      kind: "apk",
      primary: true,
      version: "1.17.1",
      size: "9.0 MB",
      note: { en: "Android 8 or newer. Works offline. Since version 1.6.0 the app is signed with a new key: if you have version 1.5.1 or older, export your progress in Settings, uninstall the old app, install the new one, then import.", ar: "أندرويد 8 فأحدث. يعمل بلا إنترنت. منذ الإصدار 1.6.0 صار التطبيق موقَّعًا بمفتاح جديد: إن كان عندك الإصدار 1.5.1 أو أقدم فصدِّر تقدّمك من الإعدادات، واحذف التطبيق القديم، ثم ثبّت الإصدار الجديد واستورد تقدّمك." },
    },
    {
      label: { en: "Play in the browser", ar: "العب في المتصفح" },
      href: "app/",
      kind: "open",
      note: { en: "Your progress moves between the site and the app with a transfer code in Settings.", ar: "تنقل تقدّمك بين الموقع والتطبيق برمز نقل من الإعدادات." },
    },
  ],
  video: {
    src: "/apps/grid-shift/media/grid-shift-explainer-ar.mp4",
    poster: "/apps/grid-shift/media/poster.jpg",
    title: {
      en: "Tayyar in three minutes: the control room, the labs, the 3D gallery and the field (silent, with Arabic on-screen text)",
      ar: "تيّار في ثلاث دقائق: غرفة التحكم والمختبر والمعرض والميدان (بلا صوت، بنصوص عربية على الشاشة)",
    },
  },
  features: [
    {
      title: { en: "A guided path", ar: "مسار موجَّه" },
      body: {
        en: "The home screen, \"Path\", shows one next step at a time, in seven units: First shift, Fault current, Protection, Safety and earthing, Cables and reliability, Transformers and loads, and Under the hood (three-phase systems and AC power). The units mix lessons, labs, 3D exhibits, field procedures and short checks; nothing is locked, and the path picks up from the progress you already have.",
        ar: "الشاشة الرئيسية «المسار» تعرض خطوة تالية واحدة في كل مرة، في سبع وحدات: «أول مناوبة»، و«تيار العطل»، و«الحماية»، و«السلامة والتأريض»، و«الكابل والموثوقية»، و«المحوّل والأحمال»، و«ما تحت الغطاء» (الأنظمة ثلاثية الأطوار والقدرة). وتجمع الوحدات دروسًا ومختبرات ومعروضات ثلاثية الأبعاد وإجراءات ميدانية واختبارات قصيرة؛ لا شيء مقفل، ويبدأ المسار من التقدّم الذي عندك.",
      },
    },
    {
      title: { en: "12 labs: predict, understand, check", ar: "12 مختبرًا: توقّع، افهم، تحقّق" },
      body: {
        en: "Short-circuit current; IDMT protection and grading (IDMT: inverse definite minimum time, relays whose operating time falls as the current rises); transformer protection from the fuse to the relay; interlocking; earthing and earth potential rise; sizing a medium-voltage (MV) cable; reliability and restoration; the distribution transformer; loading in summer heat and electric-vehicle charging; rooftop solar on low-voltage (LV) feeders; three-phase systems; AC power and power factor. Each lab asks you to predict first, then explains: an overview, a table of every symbol with its unit and where its value comes from (nameplate, datasheet, standard, network study or an assumption), formulas you can build one term at a time, worked examples that list their inputs before the calculation, and a summary of how to use it. Then it checks you with new questions.",
        ar: "تيار القصر؛ والحماية الزمنية العكسية والتنسيق (IDMT: زمن عكسي بحدّ أدنى محدّد، مرحّلات زمنها يقصر كلما كبر التيار)؛ وحماية المحوّل من المصهر إلى المرحّل؛ والتعشيق؛ والتأريض وارتفاع جهد الأرض؛ وتحجيم كابل الجهد المتوسط؛ والموثوقية واستعادة التغذية؛ ومحوّل التوزيع؛ والتحميل في الحرّ وشحن السيارات الكهربائية؛ والألواح الشمسية على مغذّيات الجهد المنخفض؛ والأنظمة ثلاثية الأطوار؛ والقدرة ومعامل القدرة. كل مختبر يطلب منك أن تتوقّع أولًا، ثم يشرح: نظرة عامة، وجدول بكل رمز ووحدته ومن أين تأتي قيمته (لوحة البيانات، أو ورقة بيانات المصنّع، أو المعيار، أو دراسة الشبكة، أو افتراض)، ومعادلات تبنيها حدًّا بعد حدّ، وأمثلة محلولة تبدأ بمدخلاتها قبل الحساب، وملخّص لطريقة الاستعمال. ثم يختبرك بأسئلة جديدة.",
      },
    },
    {
      title: { en: "3D exhibits and field procedures", ar: "معروضات ثلاثية الأبعاد وإجراءات ميدانية" },
      body: {
        en: "Turn and open four exhibits: a ring main unit (RMU, the compact switchgear at each street substation), a distribution transformer cut open, a medium-voltage cable layer by layer, and a package substation. Guided tours stop at each part, animated sequences show the switches, interlocks and shutters move, and exploded views take the transformer and the RMU apart into their main parts. In the short-circuit lab, a drawing walks the fault current step by step from the source to the fault and back. In the field procedures you isolate a cable section for work and restore it afterwards, one operation at a time, under five safety rules.",
        ar: "أدِر وافتح أربع معروضات: وحدة الحلقة الرئيسية (RMU، لوحة المفاتيح المدمجة في كل محطة توزيع في الشارع)، ومحوّل توزيع مفتوح، وكابل جهد متوسط طبقة طبقة، ومحطة توزيع مدمجة. الجولات الموجَّهة تقف عند كل جزء، والتسلسلات المتحرّكة تُريك المفاتيح والأقفال والحواجز وهي تتحرّك، والمنظر المفكوك يباعد بين الأجزاء الرئيسية للمحوّل ووحدة الحلقة. وفي مختبر تيار القصر يتتبّع رسمٌ تيارَ العطل خطوةً خطوة من المصدر إلى العطل ثم في طريق عودته. وفي الإجراءات الميدانية تعزل قسم كابل للعمل ثم تعيده إلى الخدمة، عملية بعد عملية، وفق خمس قواعد للسلامة.",
      },
    },
    {
      title: { en: "Designed for phones", ar: "مصمَّم للجوال" },
      body: {
        en: "The web app is laid out for a phone first: a navigation bar at the bottom, sheets that slide up, text of at least 14 px and touch targets of at least 44 px, checked automatically at phone widths from 360 px. It follows the device's light or dark theme and reduced-motion setting, and works offline once loaded.",
        ar: "تطبيق الويب مصمَّم للجوال أولًا: شريط تنقّل في الأسفل، وصفحات تنزلق من الأسفل، ونص لا يقل عن 14 px، وأهداف لمس لا تقل عن 44 px، تُفحص آليًا على عروض الجوال من 360 px. ويتبع الوضع الفاتح أو الداكن في الجهاز وإعداد تقليل الحركة، ويعمل بلا إنترنت بعد تحميله.",
      },
    },
    {
      title: { en: "A realistic 3D city at night", ar: "مدينة ثلاثية الأبعاد واقعية ليلًا" },
      body: {
        en: "Riyadh-style streets, villas and apartment blocks, mosques, traffic and street lights. When a cable fails, the windows and lamps of the affected homes really go dark, and come back when you restore supply.",
        ar: "شوارع وفلل وعمائر ومساجد بطابع الرياض، وسيارات وإنارة. عند تعطل كابل تنطفئ فعلًا نوافذ وأعمدة إنارة المنازل المتأثرة، وتعود عندما تعيد التغذية.",
      },
    },
    {
      title: { en: "One career, one control room", ar: "مسيرة واحدة وغرفة تحكم واحدة" },
      body: {
        en: "A work-order inbox in the same city: lessons, fault shifts, reviews of customers' single-line diagrams (SLD), RMU inspections and protection settings. Certifications and an encyclopedia of cards, each with its source, unlock as you work.",
        ar: "صندوق أوامر عمل في نفس المدينة: دروس، ومناوبات أعطال، ومراجعة المخططات أحادية الخط (SLD) للعملاء، وتفتيش وحدات RMU، وإعدادات الحماية. الشهادات وموسوعة البطاقات، لكل بطاقة مصدرها، تُفتح كلما عملت.",
      },
    },
    {
      title: { en: "Review the customer SLD", ar: "راجع مخطط العميل (SLD)" },
      body: {
        en: "Spot a relay drawn on a load-break switch, a fuse where a breaker is required, a breaker in the wrong position or settings below inrush. Each mistake shows its rule, its source and what it would do to the network; a wrong approval comes back later as an incident.",
        ar: "اكتشف مرحّلًا مرسومًا على مفتاح فصل حمل، أو فيوزًا حيث يلزم قاطع، أو قاطعًا في غير مكانه، أو إعدادات أقل من تيار الاندفاع. لكل خطأ قاعدته ومصدره وأثره على الشبكة، والموافقة الخاطئة تعود لاحقًا حادثة.",
      },
    },
    {
      title: { en: "Inside the RMU, RTU and SCADA", ar: "داخل الـRMU والـRTU وسكادا" },
      body: {
        en: "Inspect a ring main unit up close (dimensions from the published specifications of the Saudi Electricity Company, SEC; position flags; plates), read the point list of its remote terminal unit (RTU) with the object addresses of the specification, see the same points from the RMU side (digital input/output) and from the side of the control system (SCADA), and operate with select-before-execute.",
        ar: "افحص وحدة الحلقة من قريب (أبعاد من المواصفات المنشورة للشركة السعودية للكهرباء SEC، وأعلام الوضع، واللوحات)، واقرأ نقاط وحدة التحكم الطرفية (RTU) بعناوين المواصفة، وشاهد نفس النقاط من جهة الـRMU (دخل/خرج رقمي) ومن جهة نظام التحكم (سكادا SCADA)، وشغّل الأوامر بأسلوب «اختر ثم نفّذ».",
      },
    },
    {
      title: { en: "Ring networks", ar: "الشبكات الحلقية" },
      body: {
        en: "A ring between two grid stations, split by a normally open point (NOP), so each half is fed from one station.",
        ar: "حلقة بين محطتي تحويل، مقسومة بنقطة فتح طبيعية (NOP)، فكل نصف يتغذّى من محطة.",
      },
    },
    {
      title: { en: "Fault passage indicators", ar: "مؤشرات مرور العطل" },
      body: {
        en: "A fault passage indicator (FPI) raises a flag if the fault current passed through it; the fault lies between the last raised flag and the first lowered one.",
        ar: "يرفع مؤشر مرور العطل (FPI) علمًا إذا مرّ به تيار العطل؛ العطل بين آخر علم مرفوع وأول علم منخفض.",
      },
    },
    {
      title: { en: "Isolation and restoring supply", ar: "العزل وإعادة التغذية" },
      body: {
        en: "Open both ends of the faulted cable, then reclose the breaker, and feed the rest from the other station. Never tie the two stations together.",
        ar: "افتح طرفي الكابل المعطوب، ثم أعِد إغلاق القاطع، وغذِّ الباقي من المحطة الأخرى، ولا تربط المحطتين أبدًا.",
      },
    },
    {
      title: { en: "Safety before repair", ar: "السلامة قبل الإصلاح" },
      body: {
        en: "Lock and tag, test that there is no voltage, earth both ends, then the permit to work. The game teaches safe practice only.",
        ar: "قفل وبطاقة، اختبار انعدام الجهد، تأريض الطرفين، ثم تصريح العمل. اللعبة تعلّم الممارسة الآمنة فقط.",
      },
    },
    {
      title: { en: "Protection coordination", ar: "تنسيق الحماية" },
      body: {
        en: "Set the overcurrent relays so that the one nearest the fault trips first, with the inverse-time curves of IEC 60255-151 and a table of the grading rules, each with its value and its source or marked as an assumption.",
        ar: "اضبط مرحّلات التيار الزائد حتى يفصل الأقرب إلى العطل أولًا، بمنحنيات الزمن العكسي في IEC 60255-151 وجدول لقواعد التنسيق، لكل قاعدة قيمتها ومصدرها أو علامة أنها افتراض.",
      },
    },
    {
      title: { en: "Who is it for?", ar: "لمن هي؟" },
      body: {
        en: "Engineering students, new engineers, and anyone who asks: how does the power come back after an outage?",
        ar: "طلاب الهندسة، والمهندسون الجدد، وكل من يسأل: كيف تعود الكهرباء بعد انقطاعها؟",
      },
    },
  ],
  screenshots: [
    { src: "/images/apps/grid-shift/city3d.webp", caption: { en: "The 3D city at night: every RMU, kiosk and street", ar: "المدينة ليلًا: كل وحدة RMU وكشك وشارع" }, shape: "wide" },
    { src: "/images/apps/grid-shift/phone-home.webp", caption: { en: "The control room and your work orders", ar: "غرفة التحكم وأوامر العمل" }, shape: "phone" },
    { src: "/images/apps/grid-shift/inspect.webp", caption: { en: "Inspection: the RMU up close, its flags and nameplate", ar: "التفتيش: الـRMU من قريب بأعلامها ولوحتها" }, shape: "phone" },
    { src: "/images/apps/grid-shift/review.webp", caption: { en: "Design review: find the mistake in the customer SLD", ar: "مراجعة التصميم: اكتشف الخطأ في مخطط العميل" }, shape: "wide" },
    { src: "/images/apps/grid-shift/phone-settings.webp", caption: { en: "Settings: language, sound, 3D quality and the progress transfer code", ar: "الإعدادات: اللغة والصوت وجودة الصورة ورمز نقل التقدّم" }, shape: "phone" },
  ],
  install: [
    {
      title: { en: "Open the app and start lesson one", ar: "افتح التطبيق وابدأ الدرس الأول" },
      body: {
        en: "The \"Path\" screen offers one next step; for a new player it is \"Start lesson 1\". In three minutes you bring power back to 265 homes.",
        ar: "شاشة «المسار» تعرض خطوة تالية واحدة؛ للاعب الجديد هي «ابدأ الدرس 1». ثلاث دقائق تعيد فيها الكهرباء إلى 265 منزلًا.",
      },
    },
    {
      title: { en: "Follow the path", ar: "تابع المسار" },
      body: {
        en: "Lessons 2 to 4 teach dispatching crews, earthing, permits to work, and returning to the normal arrangement; the labs and exhibits between them explain why each step is done that way.",
        ar: "الدروس 2 إلى 4 تعلّمك إرسال الفرق، والتأريض، وتصاريح العمل، والعودة إلى الوضع الطبيعي؛ والمختبرات والمعروضات بينها تشرح لماذا تُنفَّذ كل خطوة هكذا.",
      },
    },
    {
      title: { en: "Play the daily challenge", ar: "العب تحدّي اليوم" },
      body: {
        en: "A new fault every day with a different condition, and the stars compare your result with a reference plan.",
        ar: "عطل جديد كل يوم بشرط مختلف، والنجوم تقارن نتيجتك بخطة مرجعية.",
      },
    },
  ],
  faq: [
    {
      q: { en: "Do I need experience with electricity?", ar: "هل أحتاج خبرة في الكهرباء؟" },
      a: {
        en: "No. Lesson one explains each step when you reach it, hints are available in every shift, and in the lab catalogue the choice \"Engineering student\" puts the basics (AC power, three-phase systems, the transformer) first.",
        ar: "لا. الدرس الأول يشرح كل خطوة في وقتها، والتلميحات متاحة في كل مناوبة، وفي قائمة المختبرات يضع اختيار «طالب هندسة» الأساسيات (القدرة، والأنظمة ثلاثية الأطوار، والمحوّل) أولًا.",
      },
    },
    {
      q: { en: "Is it free?", ar: "هل هي مجانية؟" },
      a: {
        en: "Yes, completely: no sign-up and no ads, and it runs in the browser on phones and computers.",
        ar: "نعم، بالكامل: بلا تسجيل وبلا إعلانات، وتعمل في المتصفح على الجوال والكمبيوتر.",
      },
    },
    {
      q: { en: "Are these the electricity company's operating rules?", ar: "هل هي قواعد تشغيل شركة الكهرباء؟" },
      a: {
        en: "No. The switching logic in the game is a general safe sequence built on published references. It is not any company's operating rules, not an authorisation, and not a substitute for training.",
        ar: "لا. منطق التحويل في اللعبة تسلسل آمن عام مبني على مراجع منشورة، وليس قواعد تشغيل أي شركة، ولا تفويضًا، ولا بديلًا عن التدريب.",
      },
    },
    {
      q: { en: "What does \"customer-minutes\" mean?", ar: "ماذا تعني «دقائق انقطاع المشتركين»؟" },
      a: {
        en: "The number of customers without power multiplied by how many minutes each was off, counting only interruptions of 3 minutes or more (the rule of the UK regulator Ofgem). It is your score: the lower it is, the better you did.",
        ar: "عدد المشتركين المنقطعين مضروبًا في عدد دقائق انقطاع كل منهم، ولا تُحسب إلا الانقطاعات التي تبلغ 3 دقائق فأكثر (قاعدة المنظّم البريطاني Ofgem). هي نتيجتك: كلما قلّت كان أداؤك أفضل.",
      },
    },
    {
      q: { en: "Does using a hint affect my rating?", ar: "هل يؤثر التلميح على تقييمي؟" },
      a: {
        en: "\"Where to look\" and \"Why\" are free. \"The exact step\" caps the rating at two stars, and watching the solution caps it at one star.",
        ar: "«أين تنظر» و«لماذا» مجانيان. «الخطوة بالضبط» تجعل أعلى تقييم نجمتين، ومشاهدة الحل نجمة واحدة.",
      },
    },
  ],
  notes: [
    {
      en: "The game is built on published standards and references (short-circuit calculations to IEC 60909, protection curves to IEC 60255 and IEEE), and every simplification is written down inside the game under \"Model notes\", each marked as an assumption or a note.",
      ar: "اللعبة مبنية على مواصفات ومراجع منشورة (حسابات قصر الدائرة IEC 60909، ومنحنيات الحماية IEC 60255 و IEEE)، وكل تبسيط مكتوب داخل اللعبة في «ملاحظات النموذج»، وكلٌّ منها معلَّم بأنه افتراض أو ملاحظة.",
    },
    {
      en: "The video has no voice-over: the on-screen Arabic text explains each step. Everything in it is recorded from the real app (version 1.5.1).",
      ar: "الفيديو بلا تعليق صوتي: النصوص العربية على الشاشة تشرح كل خطوة. كل ما فيه مسجَّل من التطبيق الحقيقي (الإصدار 1.5.1).",
    },
  ],
}
