// Tayyar (تيّار, formerly Grid Shift; the URL keeps the old slug): page data for /apps/grid-shift/, carried over from the game's original Arabic information page.
import type { AppDetail } from "../types"

export const detail: AppDetail = {
  slug: "grid-shift",
  tagline: {
    en: "Be the control engineer on shift",
    ar: "في مقعد مهندس التحكم المناوب",
  },
  intro: {
    en: "A fault in a cable under the street has cut the power to a whole neighbourhood. Find the faulted cable, isolate it at both ends, and bring power back to the homes as quickly and safely as you can, the way control rooms on distribution networks do. Around the game: a path of 3D lessons from the power plant to the home, 12 labs that explain the engineering behind each step, a 3D workshop where you take the equipment apart, and field procedures.",
    ar: "عطل في كابل تحت الشارع قطع الكهرباء عن حيّ كامل. المهمة: تحديد الكابل المعطوب، وعزله من طرفيه، وإعادة الكهرباء إلى المنازل بأسرع وقت وبأمان، كما تفعل غرف التحكم في شبكات التوزيع. وحول اللعبة: مسار من الدروس ثلاثية الأبعاد يبدأ من محطة التوليد وينتهي في المنزل، و 12 مختبرًا تشرح الهندسة وراء كل خطوة، وورشة ثلاثية الأبعاد لتفكيك المعدّات وتركيبها، وإجراءات ميدانية.",
  },
  facts: [
    { en: "Free game", ar: "لعبة مجانية" },
    { en: "21 lessons in 3D", ar: "21 درسًا ثلاثي الأبعاد" },
    { en: "12 interactive labs", ar: "12 مختبرًا تفاعليًا" },
    { en: "Arabic and English", ar: "عربي وإنجليزي" },
    { en: "In the browser, or as an Android app that works offline", ar: "في المتصفح، أو تطبيق أندرويد يعمل بلا إنترنت" },
    { en: "No sign-up, no ads", ar: "بلا تسجيل، بلا إعلانات" },
  ],
  downloads: [
    {
      label: { en: "Play in the browser", ar: "اللعب في المتصفح" },
      href: "app/",
      kind: "open",
      primary: true,
      note: { en: "Your progress moves between the site and the app with a transfer code in Settings.", ar: "ينتقل التقدّم بين الموقع والتطبيق برمز نقل من الإعدادات." },
    },
    {
      label: { en: "Download the app (APK)", ar: "تنزيل التطبيق (APK)" },
      href: "tayyar.apk",
      release: ".",
      kind: "apk",
      version: "1.22.0",
      size: "6.5 MB",
      note: { en: "Android 8 or newer. Works offline.", ar: "أندرويد 8 فأحدث. يعمل بلا إنترنت." },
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
        en: "The home screen, \"Path\", shows one next step at a time, in six units: the big picture, the basics, the parts up close, when things go wrong, operating the network, and planning and growth. Each unit starts with short lessons in a 3D scene, then moves to the labs, the exhibits and a check. Nothing is locked, and the path picks up from the progress you already have.",
        ar: "الشاشة الرئيسية «المسار» تعرض خطوة تالية واحدة في كل مرة، في ست وحدات: الصورة الكبيرة، ثم الأساسيات، ثم القطع عن قرب، ثم حين يحدث خلل، ثم تشغيل الشبكة، ثم التخطيط والنمو. تبدأ كل وحدة بدروس قصيرة داخل مشهد ثلاثي الأبعاد، ثم المختبرات والمعروضات والتحقّق. لا شيء مقفل، ويبدأ المسار من التقدّم المحفوظ.",
      },
    },
    {
      title: { en: "12 labs: predict, understand, check", ar: "12 مختبرًا: توقّعٌ ففهمٌ فتحقّق" },
      body: {
        en: "Short-circuit current; IDMT protection and grading (IDMT: inverse definite minimum time, relays whose operating time falls as the current rises); transformer protection from the fuse to the relay; interlocking; earthing and earth potential rise; sizing a medium-voltage (MV) cable; reliability and restoration; the distribution transformer; loading in summer heat and electric-vehicle charging; rooftop solar on low-voltage (LV) feeders; three-phase systems; AC power and power factor. Each lab asks you to predict first, then explains: an overview, a table of every symbol with its unit and where its value comes from (nameplate, datasheet, standard, network study or an assumption), formulas you can build one term at a time, worked examples that list their inputs before the calculation, and a summary of how to use it. Then it checks you with new questions.",
        ar: "تيار القصر؛ والحماية الزمنية العكسية والتنسيق (IDMT: زمن عكسي بحدّ أدنى محدّد، مرحّلات زمنها يقصر كلما كبر التيار)؛ وحماية المحوّل من المصهر إلى المرحّل؛ والتعشيق؛ والتأريض وارتفاع جهد الأرض؛ وتحجيم كابل الجهد المتوسط؛ والموثوقية واستعادة التغذية؛ ومحوّل التوزيع؛ والتحميل في الحرّ وشحن السيارات الكهربائية؛ والألواح الشمسية على مغذّيات الجهد المنخفض؛ والأنظمة ثلاثية الأطوار؛ والقدرة ومعامل القدرة. كل مختبر يبدأ بالتوقّع، ثم يشرح: نظرة عامة، وجدول بكل رمز ووحدته ومن أين تأتي قيمته (لوحة البيانات، أو ورقة بيانات المصنّع، أو المعيار، أو دراسة الشبكة، أو افتراض)، ومعادلات تُبنى حدًّا بعد حدّ، وأمثلة محلولة تبدأ بمدخلاتها قبل الحساب، وملخّص لطريقة الاستعمال. ثم يختم بأسئلة جديدة.",
      },
    },
    {
      title: { en: "3D exhibits and field procedures", ar: "معروضات ثلاثية الأبعاد وإجراءات ميدانية" },
      body: {
        en: "Turn and open four exhibits: a ring main unit (RMU, the compact switchgear at each street substation), a distribution transformer cut open, a medium-voltage cable layer by layer, and a package substation. Guided tours stop at each part, animated sequences show the switches, interlocks and shutters move, and exploded views take the transformer and the RMU apart into their main parts. In the short-circuit lab, a drawing walks the fault current step by step from the source to the fault and back. In the field procedures you isolate a cable section for work and restore it afterwards, one operation at a time, under five safety rules.",
        ar: "أربع معروضات قابلة للتدوير والفتح: وحدة الحلقة الرئيسية (RMU، لوحة المفاتيح المدمجة في كل محطة توزيع في الشارع)، ومحوّل توزيع مفتوح، وكابل جهد متوسط طبقة طبقة، ومحطة توزيع مدمجة. الجولات الموجَّهة تقف عند كل جزء، والتسلسلات المتحرّكة تعرض المفاتيح والأقفال والحواجز وهي تتحرّك، والمنظر المفكوك يباعد بين الأجزاء الرئيسية للمحوّل ووحدة الحلقة. وفي مختبر تيار القصر يتتبّع رسمٌ تيارَ العطل خطوةً خطوة من المصدر إلى العطل ثم في طريق عودته. وفي الإجراءات الميدانية يُعزل قسم كابل للعمل ثم يُعاد إلى الخدمة، عملية بعد عملية، وفق خمس قواعد للسلامة.",
      },
    },
    {
      title: { en: "The Workshop", ar: "الورشة" },
      body: {
        en: "Take a ring main unit apart piece by piece and put it back, then operate it and see what its interlocks refuse. Build a small network and feed it, or choose the protection of a transformer and test it with faults. Eight missions set the goal for you. seventeen cases explain what engineers talk about: where the current transformer goes, the way of a command through the low-voltage box, where there is current and where there is voltage, whether the meter of a metering unit tells the truth, what changes when three single cables replace one, what a compact unit saves and what it asks for, what the rating plate promises, how long the unit lives on its battery, how a line on a drawing becomes a part in the panel, which factory test finds which fault, why a reading does not reach the control room, who transfers the load when a line is lost, whether a falling gas gauge means a leak, why a breaker refuses to close, and why a recloser on a pole tries again before it gives up.",
        ar: "تفكيك وحدة الحلقة الرئيسية قطعة قطعة وإعادة تركيبها، ثم تشغيلها ورؤية ما تمنعه أقفالها. وبناء شبكة صغيرة وتغذيتها، أو اختيار حماية محوّل واختبارها بالأعطال. وثماني مهمّات تحدّد الهدف. وسبع عشرة حالة تشرح ما يتحدّث عنه المهندسون: مكان محوّل التيار، وطريق الأمر داخل صندوق الجهد المنخفض، وأين التيار وأين الجهد، وهل يصدق عدّاد وحدة القياس، وما الذي يتغيّر حين تحلّ ثلاثة كابلات محلّ كابل واحد، وماذا توفّر الوحدة المدمجة وماذا تطلب، وبماذا تَعِد لوحة البيانات، وكم تعيش الوحدة على بطاريتها، وكيف يصير الخط في الرسم جزءًا في اللوحة، وأي فحص في المصنع يكشف أي عيب، ولماذا لا تصل القراءة إلى غرفة التحكّم، ومن يحوّل الحمل حين ينقطع خط، وهل يعني نزول مقياس الغاز تسرّبًا، ولماذا يرفض القاطع الإغلاق، ولماذا يعيد قاطع العمود المحاولة قبل أن يستسلم.",
      },
    },
    {
      title: { en: "Search", ar: "البحث" },
      body: {
        en: "One field finds any term, lesson step, lab, part or card, in Arabic or English, and opens it in its place. It works offline. A link to any lesson, lab or exhibit can be sent with one button.",
        ar: "خانة واحدة تجد أي مصطلح أو خطوة درس أو مختبر أو قطعة أو بطاقة، بالعربية أو الإنجليزية، وتفتحها في مكانها. ويعمل البحث بلا إنترنت. ويمكن إرسال رابط أي درس أو مختبر أو معروض بزر واحد.",
      },
    },
    {
      title: { en: "Designed for phones", ar: "مصمَّم للجوال" },
      body: {
        en: "The web app is laid out for a phone first: a navigation bar at the bottom, sheets that slide up, text of at least 14 px and touch targets of at least 48 px, checked automatically at phone widths from 360 px. It follows the device's light or dark theme and reduced-motion setting, and works offline once loaded.",
        ar: "تطبيق الويب مصمَّم للجوال أولًا: شريط تنقّل في الأسفل، وصفحات تنزلق من الأسفل، ونص لا يقل عن 14 px، وأهداف لمس لا تقل عن 48 px، تُفحص آليًا على عروض الجوال من 360 px. ويتبع الوضع الفاتح أو الداكن في الجهاز وإعداد تقليل الحركة، ويعمل بلا إنترنت بعد تحميله.",
      },
    },
    {
      title: { en: "A realistic 3D city at night", ar: "مدينة ثلاثية الأبعاد واقعية ليلًا" },
      body: {
        en: "Riyadh-style streets, villas and apartment blocks, mosques, traffic and street lights. When a cable fails, the windows and lamps of the affected homes really go dark, and come back when you restore supply.",
        ar: "شوارع وفلل وعمائر ومساجد بطابع الرياض، وسيارات وإنارة. عند تعطل كابل تنطفئ فعلًا نوافذ وأعمدة إنارة المنازل المتأثرة، وتعود بعودة التغذية.",
      },
    },
    {
      title: { en: "One career, one control room", ar: "مسيرة واحدة وغرفة تحكم واحدة" },
      body: {
        en: "A work-order inbox in the same city: lessons, fault shifts, reviews of customers' single-line diagrams (SLD), RMU inspections and protection settings. Certifications and an encyclopedia of cards, each with its source, unlock as you work.",
        ar: "صندوق أوامر عمل في نفس المدينة: دروس، ومناوبات أعطال، ومراجعة المخططات أحادية الخط (SLD) للعملاء، وتفتيش وحدات RMU، وإعدادات الحماية. الشهادات وموسوعة البطاقات، لكل بطاقة مصدرها، تُفتح مع التقدّم.",
      },
    },
    {
      title: { en: "Review the customer SLD", ar: "مراجعة مخطط العميل (SLD)" },
      body: {
        en: "Spot a relay drawn on a load-break switch, a fuse where a breaker is required, a breaker in the wrong position or settings below inrush. Each mistake shows its rule, its source and what it would do to the network; a wrong approval comes back later as an incident.",
        ar: "اكتشاف مرحّل مرسوم على مفتاح فصل حمل، أو فيوز حيث يلزم قاطع، أو قاطع في غير مكانه، أو إعدادات أقل من تيار الاندفاع. لكل خطأ قاعدته ومصدره وأثره على الشبكة، والموافقة الخاطئة تعود لاحقًا حادثة.",
      },
    },
    {
      title: { en: "Inside the RMU, RTU and SCADA", ar: "داخل الـRMU والـRTU وسكادا" },
      body: {
        en: "Inspect a ring main unit up close (dimensions from the published specifications of the Saudi Electricity Company, SEC; position flags; plates), read the point list of its remote terminal unit (RTU) with the object addresses of the specification, see the same points from the RMU side (digital input/output) and from the side of the control system (SCADA), and operate with select-before-execute.",
        ar: "فحص وحدة الحلقة من قريب (أبعاد من المواصفات المنشورة للشركة السعودية للكهرباء SEC، وأعلام الوضع، واللوحات)، وقراءة نقاط وحدة التحكم الطرفية (RTU) بعناوين المواصفة، ومشاهدة النقاط نفسها من جهة الـRMU (دخل/خرج رقمي) ومن جهة نظام التحكم (سكادا SCADA)، وتشغيل الأوامر بأسلوب «اختر ثم نفّذ».",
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
        ar: "فتح طرفي الكابل المعطوب، ثم إعادة إغلاق القاطع، وتغذية الباقي من المحطة الأخرى، دون ربط المحطتين أبدًا.",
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
        ar: "ضبط مرحّلات التيار الزائد حتى يفصل الأقرب إلى العطل أولًا، بمنحنيات الزمن العكسي في IEC 60255-151 وجدول لقواعد التنسيق، لكل قاعدة قيمتها ومصدرها أو علامة أنها افتراض.",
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
    { src: "/images/apps/grid-shift/lesson.webp", caption: { en: "A 3D lesson: the journey from the plant to the homes", ar: "درس ثلاثي الأبعاد: الرحلة من محطة التوليد إلى المنازل" }, shape: "wide" },
    { src: "/images/apps/grid-shift/phone-path.webp", caption: { en: "The path: one next step at a time", ar: "المسار: خطوة تالية واحدة في كل مرة" }, shape: "phone" },
    { src: "/images/apps/grid-shift/phone-lab.webp", caption: { en: "A lab: predict first, then see why", ar: "مختبر: توقّع أولًا ثم اعرف السبب" }, shape: "phone" },
    { src: "/images/apps/grid-shift/workshop.webp", caption: { en: "The Workshop: take the unit apart, piece by piece", ar: "الورشة: تفكيك الوحدة قطعة قطعة" }, shape: "wide" },
    { src: "/images/apps/grid-shift/phone-home.webp", caption: { en: "The control room and your work orders", ar: "غرفة التحكم وأوامر العمل" }, shape: "phone" },
    { src: "/images/apps/grid-shift/shift.webp", caption: { en: "A shift: read the fault indicators to find the faulted cable", ar: "مناوبة: قراءة مؤشرات العطل لتحديد الكابل المعطوب" }, shape: "wide" },
  ],
  install: [
    {
      title: { en: "Open the app and start the journey", ar: "فتح التطبيق وبدء الرحلة" },
      body: {
        en: "A new player starts with \"The journey of electricity\": a 3D lesson that follows the power from the plant to the lights of a street.",
        ar: "يبدأ اللاعب الجديد بـ«رحلة الكهرباء»: درس ثلاثي الأبعاد يتتبّع القدرة من محطة التوليد إلى أنوار الشارع.",
      },
    },
    {
      title: { en: "Follow the path", ar: "متابعة المسار" },
      body: {
        en: "The path then offers one step at a time: lessons, labs, exhibits, and the shifts in the control room where you find a fault, isolate it and restore supply.",
        ar: "بعدها يعرض المسار خطوة في كل مرة: دروسًا ومختبرات ومعروضات، ومناوبات في غرفة التحكم يُحدَّد فيها العطل ثم يُعزل ثم تعود التغذية.",
      },
    },
    {
      title: { en: "Play the daily challenge", ar: "لعب تحدّي اليوم" },
      body: {
        en: "A new fault every day with a different condition, and the stars compare your result with a reference plan.",
        ar: "عطل جديد كل يوم بشرط مختلف، والنجوم تقارن النتيجة بخطة مرجعية.",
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
      q: { en: "Where is my progress kept?", ar: "أين يُحفظ التقدّم؟" },
      a: {
        en: "On your device only, in the browser or in the app; the game does not send it anywhere. The Android app asks ahmadnayfeh.com whether a newer version is out, and shows a notice with a download link if there is one.",
        ar: "على الجهاز نفسه فقط، في المتصفح أو في التطبيق، ولا ترسله اللعبة إلى أي مكان. ويسأل تطبيق أندرويد موقع ahmadnayfeh.com عن وجود إصدار أحدث، ويعرض تنبيهًا فيه رابط التنزيل إن وُجد.",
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
        ar: "عدد المشتركين المنقطعين مضروبًا في عدد دقائق انقطاع كل منهم، ولا تُحسب إلا الانقطاعات التي تبلغ 3 دقائق فأكثر (قاعدة المنظّم البريطاني Ofgem). هي نتيجة اللاعب: كلما قلّت كان الأداء أفضل.",
      },
    },
    {
      q: { en: "Does using a hint affect my rating?", ar: "هل يؤثر التلميح على تقييمي؟" },
      a: {
        en: "\"Where to look\" and \"Why\" are free. \"The exact step\" caps the rating at two stars, and watching the solution caps it at one star.",
        ar: "«أين تنظر» و«لماذا» مجانيان. «الخطوة بالضبط» تجعل أعلى تقييم نجمتين، ومشاهدة الحل نجمة واحدة.",
      },
    },
    {
      q: { en: "Android refuses to install over an old version?", ar: "يرفض أندرويد التثبيت فوق نسخة قديمة؟" },
      a: {
        en: "Version 1.5.1 and older were signed with another key. Export your progress in Settings, uninstall the old app, install the new one, then import.",
        ar: "الإصدار 1.5.1 وما قبله موقَّع بمفتاح آخر. يلزم تصدير التقدّم من الإعدادات، وحذف التطبيق القديم، ثم تثبيت الجديد واستيراد التقدّم.",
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
