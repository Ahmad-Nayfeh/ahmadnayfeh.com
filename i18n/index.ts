/**
 * Two languages: English at the root, Arabic under /ar/.
 * Interface text lives here. Writings (notebook entries) are never translated.
 */
export const locales = ["en", "ar"] as const
export type Locale = (typeof locales)[number]

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr")

/** Site path for a locale. `path` starts and ends with "/" ("/", "/apps/"). */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path
  return path === "/" ? "/ar/" : `/ar${path}`
}

/** The same page in the other language. */
/** Sections that exist in both languages. Elsewhere (unknown address, admin page) the switch goes to the home page. */
const shared = ["", "apps", "projects", "notebook", "about"]

export function otherLocalePath(locale: Locale, pathname: string): string {
  const section = pathname.replace(/^\/ar(?=\/|$)/, "").split("/")[1] ?? ""
  if (!shared.includes(section)) return locale === "en" ? "/ar/" : "/"
  const clean = pathname.endsWith("/") ? pathname : `${pathname}/`
  if (locale === "en") return clean === "/" ? "/ar/" : `/ar${clean}`
  const stripped = clean.replace(/^\/ar/, "")
  return stripped === "" ? "/" : stripped
}

const en = {
  explore: "Explore",
  nav: { home: "Home", apps: "Apps", projects: "Projects", notebook: "Notebook", about: "About" },
  cv: "Download CV",
  switchLabel: "العربية",
  switchAria: "العربية: عرض الموقع بها",
  theme: { label: "Theme", system: "System", light: "Light", dark: "Dark" },
  search: { open: "Search the site", hint: "App, project or article", close: "Close", clear: "Clear search", none: (q: string) => `No results for “${q}”. Try a shorter word.`, failed: "Search could not load. Check your connection and try again.", start: "Search apps, projects and articles." },
  zoom: { title: "Picture", enlarge: "Enlarge", fit: "Fit to screen", back: "Previous picture", next: "Next picture", close: "Close" },
  code: { copy: "Copy the code", copied: "Code copied", all: "Show all the code", less: "Show less code" },
  share: { label: "Share", copied: "Link copied" },
  menuOpen: "Open menu",
  menuClose: "Close menu",
  skip: "Skip to content",
  hero: { primary: "See the apps", secondary: "About me", basedIn: "Based in", location: "Riyadh, Saudi Arabia" },
  flagship: {
    kicker: "Flagship · own site",
    status: "Live",
    where: "Own site · Google Play",
    openSite: "Open shadhra.app",
    play: "Google Play",
    more: "About Shadhra",
    facts: [
      { label: "Where it runs", value: "Web and Android" },
      { label: "Address", value: "shadhra.app" },
      { label: "Languages", value: "Arabic and English" },
    ],
  },
  apps: {
    kicker: "Apps",
    title: "Free apps, built end to end.",
    description: "Android apps and apps that run in the browser. Each one is designed, built and released by me.",
    all: "All apps",
    details: "Details",
  },
  appPage: {
    lead: "Free apps I designed, built and released: some run on both web and phone, the rest are for Android.",
    sync: "Web and phone",
    syncNote: "Each runs in the browser and as a phone app. Those with an account keep your work in sync between devices.",
    android: "Android",
    browser: "In the browser",
    version: "Version",
    updated: "Updated",
    code: "Scan to open on a phone",
    codeAlt: "QR code with this page's address",
    warning: "Android shows a warning when installing?",
    warningText: "That is normal for an app from outside Google Play. Allow the browser to install apps when the phone asks, then open the file again. If Play Protect appears, choose \"More details\", then \"Install anyway\". Install the file only if it came from this page.",
    video: "Watch",
    features: "What it does",
    screens: "Screens",
    install: "Getting started",
    faq: "Questions",
    build: "How it was built",
    more: "More",
    allApps: "All apps",
    help: "Found a problem or have an idea?",
    helpText: "Write to me. Say which phone or browser you use and what happened.",
    helpButton: "Email me",
  },
  bearingDemo: {
    title: "Try it here",
    lead: "Four real recordings from the test set, and the trained network itself, running in this page. Add noise and see when it starts to be wrong.",
    bearings: "The bearing",
    names: { normal: "Healthy", ball: "Ball fault", inner: "Inner-race fault", outer: "Outer-race fault" },
    signal: (name: string, noise: number) => `Vibration signal: ${name}, noise ${noise}%`,
    scale: "Vibration, 2,048 samples. All four are drawn to the same scale.",
    noise: "Added noise",
    shares: "What the network says",
    right: "Right.",
    wrong: "Wrong.",
    tries: (right: number, all: number) => `Right in ${right} of ${all} tries with new noise.`,
    failed: "The network could not be loaded. Reloading the page tries again.",
  },
  frequencyDemo: {
    title: "Try it here",
    lead: "Any picture is a sum of waves: slow ones make the shapes, fast ones make the edges and the texture. Choose which ones stay.",
    result: "The picture from what is kept",
    resultAlt: "The picture rebuilt from the kept waves only",
    map: "All waves: slow in the middle, fast outside",
    mapAlt: "The spectrum of the picture, with the kept ring bright and the rest dark",
    presets: "Ready choices",
    all: "Everything",
    shapes: "Shapes only",
    edges: "Edges only",
    middle: "In between",
    from: "From",
    to: "To",
    waves: (n: number) => `${n} ${n === 1 ? "wave" : "waves"} across`,
    numbers: (share: string, energy: string) => `Kept: ${share} of the waves, holding ${energy} of the picture's contrast.`,
  },
  windDemo: {
    title: "Try it here",
    lead: "Seven weeks of one real turbine, which the model never saw in training. Choose a forecast and how far ahead it looks, and see how much it misses by.",
    forecasts: "The forecast",
    names: { same: "Same as now", lstm: "The LSTM", average: "Always the average" },
    real: "What the turbine gave",
    chart: (name: string, days: string) => `Power of the turbine, ${days}, and the forecast "${name}"`,
    scale: "Power by the hour. The top of the drawing is the turbine's full power, 3,600 kW.",
    week: "Week",
    days: (from: string, to: string) => `${from} - ${to}`,
    ahead: "Made this long before",
    hours: (n: number) => `${n} ${n === 1 ? "hour" : "hours"}`,
    misses: "Typical miss over all 1,290 test hours (RMSE), shorter is better",
    oneHour: "trained for 1 hour only",
    verdict: {
      near: "One hour ahead, the wind has hardly changed: saying \"same as now\" is a little better than the trained model.",
      further: "The further ahead, the weaker \"same as now\" gets. This is the miss a model for this distance would have to beat.",
      useless: "This far ahead, \"same as now\" is worse than always saying the average. A model is worth having here only if it beats the average.",
    },
    failed: "The turbine's hours could not be loaded. Reloading the page tries again.",
  },
  ownPicture: {
    own: "Use my picture",
    stays: "It stays on this device.",
    failed: "This picture could not be read. JPG, PNG and WebP work.",
  },
  filtersDemo: {
    title: "Try it here",
    lead: "Spoil a picture with noise, clean it with a filter, and see what is left of its edges. The filter that suits one kind of noise is weaker on the other.",
    pictures: { original: "The original", noisy: "With noise", cleaned: "After the filter", edges: "Edges found in the result (Sobel)" },
    noise: "Noise",
    level: "Strength",
    filter: "Filter",
    window: "Size of its window",
    names: { salt: "Salt and pepper", gaussian: "Gaussian", none: "None", median: "Median", blur: "Gaussian blur" },
    verdict: (noisy: number, cleaned: number, filtered: boolean) => {
      const db = (v: number) => (v === Infinity ? "the same picture" : `${v.toFixed(1)}\u00a0dB`)
      const start = `Closeness to the original (PSNR, higher is closer): ${db(noisy)} before the filter`
      if (!filtered) return `${start}. Choose a filter to clean it.`
      return `${start}, ${db(cleaned)} after it. ${cleaned > noisy + 0.05 ? "The filter helped." : cleaned < noisy - 0.05 ? "The filter did more harm than the noise." : "The filter changed little."}`
    },
  },
  projectsPage: {
    posts: "From the notebook",
    related: "Similar projects",
    lead: "Engineering and research work: deep learning, signal processing and image processing, with measured results.",
    research: "Research and machine learning",
    lab: "Smaller projects",
    back: "All projects",
    date: "Date",
    role: "My role",
    result: "Result",
    tools: "Tools",
    links: "Links",
    live: "Live demo",
    tryHere: "Try it on this page",
    tryable: "Try it on its page",
    asleep: "The demo sleeps when nobody uses it. If you see \"This app has gone to sleep\", press the button there and wait about a minute.",
    source: "Source",
    newer: "Newer",
    older: "Older",
  },
  notebookPage: {
    project: "A project on this subject",
    kindLabel: "Kind",
    lead: "Each piece stays in the language it was written in.",
    back: "Notebook",
    search: "Search",
    searchHint: "Title or summary",
    topics: "Topics",
    all: "All",
    clear: "Clear",
    none: "Nothing matches that filter.",
    noneFor: (q: string) => `No results for “${q}”`,
    clearSearch: "Clear search",
    entry: "entry",
    entries: "entries",
    /** The two groups of the notebook, and the label of one entry of each. */
    kinds: { article: "Technical articles", essay: "Essays" },
    kindOne: { article: "Technical article", essay: "Essay" },
    langName: { en: "English", ar: "Arabic" },
    keep: "Keep reading",
    contents: "On this page",
  },
  aboutPage: {
    lead: "Electrical design engineer in medium-voltage switchgear who builds AI-assisted tools and ships software products.",
    email: "Email me",
    timeline: "Timeline",
    work: "Work",
    education: "Education",
    skills: "Skills",
    languages: "Languages",
    present: "Present",
  },
  failed: { title: "The page stopped", body: "Something went wrong while showing this page. Loading it again usually fixes it.", again: "Load again" },
  notFound: { title: "Page not found.", body: "This page doesn't exist. It may have been moved or removed.", home: "Back to home" },
  experience: { kicker: "Work", products: "Products", more: "More about my work" },
  projects: {
    kicker: "Projects",
    title: "Engineering and research work.",
    description: "Signal processing and machine learning work from my M.Sc. and independent study.",
    all: "All projects",
  },
  notebook: {
    kicker: "Notebook",
    title: "Experiments, written up.",
    description: "Articles with runnable code and measured results, on signals, images, and machine learning.",
    all: "All entries",
  },
  contact: {
    kicker: "Contact",
    title: "Let's talk.",
    body: "Open to conversations about switchgear engineering, design automation, and building software products. Email is the fastest way to reach me.",
  },
  footer: {
    blurb: "Electrical design engineer in medium-voltage switchgear. I build AI-assisted tools and ship software products.",
    contact: "Contact",
    location: "Location",
    links: "Links",
    updated: "Updated",
    pages: "Pages",
  },
}

export type Dict = typeof en

const ar: Dict = {
  explore: "محتوى الموقع",
  nav: { home: "الرئيسية", apps: "التطبيقات", projects: "المشاريع", notebook: "الدفتر", about: "نبذة" },
  cv: "السيرة الذاتية",
  switchLabel: "English",
  switchAria: "View the site in English",
  zoom: { title: "الصورة", enlarge: "تكبير", fit: "ملاءمة الشاشة", back: "الصورة السابقة", next: "الصورة التالية", close: "إغلاق" },
  code: { copy: "نسخ الشيفرة", copied: "نُسخت الشيفرة", all: "عرض الشيفرة كاملة", less: "عرض جزء من الشيفرة" },
  share: { label: "مشاركة", copied: "نُسخ الرابط" },
  search: { open: "البحث في الموقع", hint: "تطبيق أو مشروع أو مقال", close: "إغلاق", clear: "مسح البحث", none: (q: string) => `لا نتائج لـ «${q}». قد تفيد كلمة أقصر.`, failed: "تعذّر تحميل البحث. يُرجى التحقق من الاتصال ثم إعادة المحاولة.", start: "بحث في التطبيقات والمشاريع والمقالات." },
  theme: { label: "المظهر", system: "النظام", light: "فاتح", dark: "داكن" },
  menuOpen: "فتح القائمة",
  menuClose: "إغلاق القائمة",
  skip: "الانتقال إلى المحتوى",
  hero: { primary: "عرض التطبيقات", secondary: "نبذة عني", basedIn: "الإقامة", location: "الرياض، المملكة العربية السعودية" },
  flagship: {
    kicker: "المشروع الأبرز · موقع مستقل",
    status: "متاح الآن",
    where: "موقع مستقل · Google Play",
    openSite: "فتح shadhra.app",
    play: "Google Play",
    more: "عن شذرة",
    facts: [
      { label: "أين يعمل", value: "الويب وأندرويد" },
      { label: "العنوان", value: "shadhra.app" },
      { label: "اللغات", value: "العربية والإنجليزية" },
    ],
  },
  apps: {
    kicker: "التطبيقات",
    title: "تطبيقات مجانية، من الفكرة إلى الإصدار.",
    description: "تطبيقات أندرويد وتطبيقات تعمل في المتصفح. صمّمتُ كل واحد منها وبنيته وأصدرته بنفسي.",
    all: "كل التطبيقات",
    details: "التفاصيل",
  },
  appPage: {
    lead: "تطبيقات مجانية صمّمتها وبنيتها وأصدرتها: بعضها يعمل على الويب والجوال معًا، والباقي لأندرويد.",
    sync: "ويب وجوال",
    syncNote: "كلٌّ منها يعمل في المتصفح وتطبيقًا على الجوال. وما له حساب منها ينتقل العمل فيه من جهاز إلى آخر.",
    android: "أندرويد",
    browser: "في المتصفح",
    version: "الإصدار",
    updated: "آخر تحديث",
    code: "مسح الرمز يفتح الصفحة على الجوال",
    codeAlt: "رمز QR فيه عنوان هذه الصفحة",
    warning: "تحذير من أندرويد عند التثبيت؟",
    warningText: "هذا معتاد مع أي تطبيق من خارج Google Play. يلزم السماح للمتصفح بتثبيت التطبيقات حين يطلب الجوال ذلك، ثم فتح الملف مرة أخرى. وإن ظهر Play Protect فالخيار «مزيد من التفاصيل» ثم «التثبيت على أي حال». ولا يُثبَّت الملف إلا إن كان منزَّلًا من هذه الصفحة.",
    video: "فيديو",
    features: "ماذا يقدّم",
    screens: "الشاشات",
    install: "طريقة البدء",
    faq: "أسئلة شائعة",
    build: "كيف بُني",
    more: "المزيد",
    allApps: "كل التطبيقات",
    help: "مشكلة أو فكرة؟",
    helpText: "يفيد في الرسالة ذكر نوع الجوال أو المتصفح وما الذي حدث.",
    helpButton: "مراسلتي",
  },
  bearingDemo: {
    title: "تجربة في الصفحة",
    lead: "أربعة تسجيلات حقيقية من بيانات الاختبار، والشبكة المدرَّبة نفسها تعمل داخل هذه الصفحة. بزيادة الضجيج يظهر متى تبدأ بالخطأ.",
    bearings: "المحمل",
    names: { normal: "سليم", ball: "عطل كرة", inner: "عطل الحلقة الداخلية", outer: "عطل الحلقة الخارجية" },
    signal: (name: string, noise: number) => `إشارة الاهتزاز: ${name}، والضجيج ${noise}%`,
    scale: "الاهتزاز في 2,048 عيّنة. التسجيلات الأربعة مرسومة بالمقياس نفسه.",
    noise: "الضجيج المضاف",
    shares: "جواب الشبكة",
    right: "صحيح.",
    wrong: "خطأ.",
    tries: (right: number, all: number) => `الإجابات الصحيحة: ${right} من ${all} محاولة بضجيج جديد.`,
    failed: "تعذّر تحميل الشبكة. تُعاد المحاولة بتحديث الصفحة.",
  },
  frequencyDemo: {
    title: "التجربة هنا",
    lead: "كل صورة مجموع موجات: البطيئة تصنع الأشكال، والسريعة تصنع الحواف والملمس. يبقى منها ما يُختار هنا.",
    result: "الصورة مما بقي",
    resultAlt: "الصورة مبنية من الموجات الباقية وحدها",
    map: "كل الموجات: البطيئة في الوسط والسريعة حوله",
    mapAlt: "طيف الصورة، والحلقة الباقية فيه مضيئة وما عداها معتم",
    presets: "اختيارات جاهزة",
    all: "الكل",
    shapes: "الأشكال فقط",
    edges: "الحواف فقط",
    middle: "ما بينهما",
    from: "من",
    to: "إلى",
    waves: (n: number) => (n === 0 ? "صفر" : n === 1 ? "موجة واحدة بعرض الصورة" : n === 2 ? "موجتان بعرض الصورة" : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? "موجات" : "موجة"} بعرض الصورة`),
    numbers: (share: string, energy: string) => `الباقي: ${share} من الموجات، وفيها ${energy} من تباين الصورة.`,
  },
  windDemo: {
    title: "التجربة هنا",
    lead: "سبعة أسابيع من توربين حقيقي لم يرها النموذج في التدريب. باختيار التنبؤ والمدة التي يسبق بها يظهر مقدار خطئه.",
    forecasts: "التنبؤ",
    names: { same: "مثل الآن", lstm: "نموذج LSTM", average: "المتوسط دائمًا" },
    real: "ما أنتجه التوربين",
    chart: (name: string, days: string) => `قدرة التوربين، ${days}، ومعها تنبؤ «${name}»`,
    scale: "القدرة ساعة بساعة. أعلى الرسم هو القدرة الكاملة للتوربين: \u20663,600\u00a0kW\u2069.",
    week: "الأسبوع",
    days: (from: string, to: string) => `${from} - ${to}`,
    ahead: "التنبؤ قبل الموعد بمدة",
    hours: (n: number) => (n === 1 ? "ساعة واحدة" : n === 2 ? "ساعتين" : `${n} ${n <= 10 ? "ساعات" : "ساعة"}`),
    misses: "الخطأ المعتاد في ساعات الاختبار كلها، وعددها 1,290 (RMSE)، والأقصر أفضل",
    oneHour: "مدرَّب على ساعة واحدة فقط",
    verdict: {
      near: "قبل ساعة واحدة لا تكاد الريح تتغير: قول «مثل الآن» أفضل قليلًا من النموذج المدرَّب.",
      further: "كلما طالت المدة ضعف تنبؤ «مثل الآن». وهذا هو الخطأ الذي على أي نموذج لهذه المدة أن ينزل عنه.",
      useless: "عند هذه المدة يصير «مثل الآن» أسوأ من قول المتوسط دائمًا. والنموذج المفيد هنا هو الذي يتفوق على المتوسط.",
    },
    failed: "تعذّر تحميل ساعات التوربين. تُعاد المحاولة بتحديث الصفحة.",
  },
  ownPicture: {
    own: "صورة من الجهاز",
    stays: "تبقى الصورة على هذا الجهاز.",
    failed: "تعذّرت قراءة هذه الصورة. الصيغ المقبولة: JPG و PNG و WebP.",
  },
  filtersDemo: {
    title: "التجربة هنا",
    lead: "إفساد صورة بالضجيج، ثم تنظيفها بمرشّح، ثم رؤية ما بقي من حوافها. المرشّح الأنسب لنوع من الضجيج أضعف مع الآخر.",
    pictures: { original: "الأصل", noisy: "مع الضجيج", cleaned: "بعد المرشّح", edges: "الحواف في النتيجة (Sobel)" },
    noise: "الضجيج",
    level: "الشدة",
    filter: "المرشّح",
    window: "حجم نافذته",
    names: { salt: "ملح وفلفل", gaussian: "غاوسي", none: "بلا مرشّح", median: "الوسيط", blur: "التمويه الغاوسي" },
    verdict: (noisy: number, cleaned: number, filtered: boolean) => {
      const db = (v: number) => (v === Infinity ? "مطابقة تامة" : `\u2066${v.toFixed(1)}\u00a0dB\u2069`)
      const start = `القرب من الأصل (PSNR، والأعلى أقرب): ${db(noisy)} قبل المرشّح`
      if (!filtered) return `${start}. التنظيف باختيار مرشّح.`
      return `${start}، و${db(cleaned)} بعده. ${cleaned > noisy + 0.05 ? "المرشّح أفاد." : cleaned < noisy - 0.05 ? "المرشّح أضرّ أكثر من الضجيج." : "المرشّح لم يغيّر كثيرًا."}`
    },
  },
  projectsPage: {
    posts: "من الدفتر",
    related: "مشاريع مشابهة",
    lead: "أعمال هندسية وبحثية في التعلّم العميق ومعالجة الإشارات ومعالجة الصور، بنتائج مقيسة.",
    research: "البحث وتعلّم الآلة",
    lab: "مشاريع أصغر",
    back: "كل المشاريع",
    date: "التاريخ",
    role: "دوري",
    result: "النتيجة",
    tools: "الأدوات",
    links: "روابط",
    live: "تجربة مباشرة",
    tryHere: "التجربة في هذه الصفحة",
    tryable: "تجربة في صفحته",
    asleep: "تنام التجربة حين لا يستعملها أحد. إن ظهرت رسالة This app has gone to sleep فالزر الذي تحتها يوقظها خلال نحو دقيقة.",
    source: "الشيفرة المصدرية",
    newer: "الأحدث",
    older: "الأقدم",
  },
  notebookPage: {
    project: "مشروع في هذا الموضوع",
    kindLabel: "النوع",
    lead: "كل نص يبقى باللغة التي كُتب بها.",
    back: "الدفتر",
    search: "بحث",
    searchHint: "العنوان أو الملخّص",
    topics: "المواضيع",
    all: "الكل",
    clear: "مسح",
    none: "لا توجد نتائج مطابقة.",
    noneFor: (q: string) => `لا نتائج لـ «${q}»`,
    clearSearch: "مسح البحث",
    entry: "نص",
    entries: "نصوص",
    kinds: { article: "مقالات تقنية", essay: "مقالات وخواطر" },
    kindOne: { article: "مقال تقني", essay: "مقال" },
    langName: { en: "بالإنجليزية", ar: "بالعربية" },
    keep: "متابعة القراءة",
    contents: "في هذه الصفحة",
  },
  aboutPage: {
    lead: "مهندس تصميم كهربائي في قواطع الجهد المتوسط، يبني أدوات مدعومة بالذكاء الاصطناعي ويُصدر منتجات برمجية.",
    email: "مراسلتي",
    timeline: "المسيرة",
    work: "عمل",
    education: "تعليم",
    skills: "المهارات",
    languages: "اللغات",
    present: "حتى الآن",
  },
  failed: { title: "توقفت الصفحة", body: "حدث خطأ أثناء عرض هذه الصفحة. إعادة التحميل تحل المشكلة غالبًا.", again: "إعادة التحميل" },
  notFound: { title: "الصفحة غير موجودة.", body: "هذه الصفحة غير موجودة. ربما نُقلت أو حُذفت.", home: "العودة إلى الرئيسية" },
  experience: { kicker: "العمل", products: "المنتجات", more: "المزيد عن عملي" },
  projects: {
    kicker: "المشاريع",
    title: "أعمال هندسية وبحثية.",
    description: "أعمال في معالجة الإشارات وتعلّم الآلة، من دراسة الماجستير ومن تعلّمي الذاتي.",
    all: "كل المشاريع",
  },
  notebook: {
    kicker: "الدفتر",
    title: "تجارب موثّقة.",
    description: "مقالات فيها شيفرة قابلة للتشغيل ونتائج مقيسة، في الإشارات والصور وتعلّم الآلة.",
    all: "كل النصوص",
  },
  contact: {
    kicker: "تواصل",
    title: "لنتحدّث.",
    body: "أرحّب بالحديث عن هندسة القواطع الكهربائية، وأتمتة التصميم، وبناء المنتجات البرمجية. البريد الإلكتروني أسرع وسيلة للتواصل معي.",
  },
  footer: {
    blurb: "مهندس تصميم كهربائي في قواطع الجهد المتوسط. أبني أدوات مدعومة بالذكاء الاصطناعي وأُصدر منتجات برمجية.",
    contact: "تواصل",
    location: "الإقامة",
    links: "روابط",
    updated: "آخر تحديث",
    pages: "الصفحات",
  },
}

export const dict: Record<Locale, Dict> = { en, ar }
export const otherLocale = (locale: Locale): Locale => (locale === "en" ? "ar" : "en")
export const t = (locale: Locale) => dict[locale]

/** "Ahmad Nayfeh" in each language. */
export const ownerName: Record<Locale, string> = { en: "Ahmad Nayfeh", ar: "أحمد نايفه" }

/**
 * "3 entries" in the page's language. Arabic counts need their own forms: one (نص واحد), two (نصّان),
 * three to ten with the plural (5 نصوص), and eleven to ninety-nine with the singular accusative (11 نصًّا), and hundreds with the singular (100 نص).
 */
export function entriesLabel(locale: Locale, n: number): string {
  if (locale !== "ar") return `${n} ${n === 1 ? "entry" : "entries"}`
  if (n === 0) return "لا نصوص"
  if (n === 1) return "نص واحد"
  if (n === 2) return "نصّان"
  const last = n % 100
  if (last >= 3 && last <= 10) return `${n} نصوص`
  if (last >= 11) return `${n} نصًّا`
  return `${n} نص` // 100, 101, 102, 200 ...
}

export function resultsLabel(locale: Locale, n: number): string {
  if (locale !== "ar") return `${n} ${n === 1 ? "result" : "results"}`
  if (n === 1) return "نتيجة واحدة"
  if (n === 2) return "نتيجتان"
  const last = n % 100
  if (last >= 3 && last <= 10) return `${n} نتائج`
  return `${n} نتيجة`
}
