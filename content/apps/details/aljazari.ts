// Al-Jazari (الجزري): page data for /apps/aljazari/. The game itself is built in the aljazari repository
// and copied into public/apps/aljazari/app/.
import type { AppDetail } from "../types"

export const detail: AppDetail = {
  slug: "aljazari",
  tagline: {
    en: "Rebuild al-Jazari's machines with real physics",
    ar: "إعادة بناء آلات الجزري بفيزياء حقيقية",
  },
  intro: {
    en: "A mechanical puzzle game about twelve machines from al-Jazari's book of 1206: the whistling boat, the tipping bucket with the wine servant, the Elephant Clock, the alternating fountain, the two-cylinder pump, the peacock basin, the scribe's beaker clock, the water train of the castle clock, the perpetual flute with two buckets, the swordsman's candle clock, the animal-driven ladle machines and the pitcher of hot, cold and mixed water. You set a hole, an axle, a gear or a weight, then watch the water do what the calculation says.",
    ar: "لعبة ألغاز ميكانيكية عن اثنتي عشرة آلة من كتاب الجزري (602هـ / 1206م): الزورق الصافر، والكفّة وجارية الشراب، وساعة الفيل، والفوّارة المتبدّلة، والمضخّة ذات الأسطوانتين، وطاووس الوضوء، وساعة الكأس والكاتب، وقطار الماء في ساعة القلعة، والزمر الدائم بكفّتين، وفنكان السيّاف (ساعة الشمعة)، والمغرفة التي تديرها دابّة، وإبريق الماء الحار والبارد والممتزج. يُضبط ثقب أو محور أو ترس أو ثقل، فيفعل الماء ما تقوله الحسابات.",
  },
  facts: [
    { en: "Free game", ar: "لعبة مجانية" },
    { en: "Arabic and English", ar: "عربي وإنجليزي" },
    { en: "Works offline after the first visit", ar: "تعمل بلا إنترنت بعد أول زيارة" },
    { en: "No sign-up, no ads, no tracking", ar: "بلا تسجيل، بلا إعلانات، بلا تتبّع" },
  ],
  downloads: [
    {
      label: { en: "Play in the browser", ar: "اللعب في المتصفح" },
      href: "app/",
      kind: "open",
      primary: true,
      note: { en: "Made for a phone held upright; works on a computer too.", ar: "مصمّمة للجوال بالوضع الرأسي، وتعمل على الحاسوب أيضًا." },
    },
    {
      label: { en: "Download the app (APK)", ar: "تنزيل التطبيق (APK)" },
      href: "aljazari.apk",
      release: ".",
      kind: "apk",
      version: "0.8.0",
      size: "4.0 MB",
      note: {
        en: "Android 7 or newer. Works offline. This build has not yet been tried on a real phone; the browser version is the tested one.",
        ar: "أندرويد 7 فأحدث. يعمل بلا إنترنت. هذه النسخة لم تُجرَّب بعد على جوال حقيقي؛ نسخة المتصفح هي المختبَرة.",
      },
    },
  ],
  features: [
    {
      title: { en: "Twelve machines, forty-nine levels", ar: "اثنتا عشرة آلة وتسع وأربعون مرحلة" },
      body: {
        en: "Make a boat sink exactly on the hour, make a bucket tip at one hundred dirhams, balance a serpent so the Elephant Clock resets itself, choose the crank and gear that lift water twenty cubits, shape a beaker so the water falls evenly every hour; then take a commission for each machine and design it yourself.",
        ar: "زورق يغوص عند تمام الساعة، وكفّة تنقلب عند مئة درهم، وثعبان يُوازَن حتى تعيد ساعة الفيل نفسها بنفسها، وذراع وترس يرفعان الماء عشرين ذراعًا، وكأس ينزل ماؤها بالتساوي كل ساعة؛ ثم تكليف لكل آلة بتصميم حر.",
      },
    },
    {
      title: { en: "Physics you can check", ar: "فيزياء يمكن التحقق منها" },
      body: {
        en: "The simulation is tested against hand calculations (124 automated checks) and gives the same result on every run.",
        ar: "المحاكاة مختبَرة مقابل حسابات يدوية (124 فحصًا آليًا) وتعطي النتيجة نفسها في كل مرة.",
      },
    },
    {
      title: { en: "Honest about history", ar: "صادقة في التاريخ" },
      body: {
        en: "Each machine has a library page that says what comes from al-Jazari's text and what is our own reconstruction. The drawings are new, in the spirit of the manuscripts, not copies.",
        ar: "لكل آلة صفحة في الخزانة تبيّن ما هو من نص الجزري وما هو تقديرٌ منّا. والرسوم جديدة بروح المخطوطات لا منقولة عنها.",
      },
    },
  ],
  screenshots: [
    { src: "/images/apps/aljazari/boat.webp", caption: { en: "The whistling boat: set the hole so it sinks on the hour", ar: "الزورق الصافر: ضبط الثقب ليغوص عند تمام الساعة" }, shape: "phone" },
    { src: "/images/apps/aljazari/elephant.webp", caption: { en: "The Elephant Clock", ar: "ساعة الفيل" }, shape: "phone" },
    { src: "/images/apps/aljazari/fountain.webp", caption: { en: "The alternating fountain", ar: "الفوّارة المتبدّلة" }, shape: "phone" },
    { src: "/images/apps/aljazari/pump.webp", caption: { en: "The two-cylinder pump driven by a water wheel", ar: "المضخّة ذات الأسطوانتين يديرها دولاب الماء" }, shape: "phone" },
    { src: "/images/apps/aljazari/peacock.webp", caption: { en: "The peacock basin with its two servants", ar: "طاووس الوضوء وغلاماه" }, shape: "phone" },
    { src: "/images/apps/aljazari/beaker.webp", caption: { en: "The scribe's beaker clock", ar: "ساعة الكأس والكاتب" }, shape: "phone" },
    { src: "/images/apps/aljazari/castle.webp", caption: { en: "The castle clock: reservoir, float chamber and flow regulator", ar: "ساعة القلعة: الخزانة والرُّبع والدستور" }, shape: "phone" },
    { src: "/images/apps/aljazari/flute.webp", caption: { en: "The perpetual flute: two buckets, two sealed tanks, two siphons", ar: "الزمر الدائم: كفّتان وخزانتان مسدودتان وسيفونان" }, shape: "phone" },
    { src: "/images/apps/aljazari/candle.webp", caption: { en: "The swordsman's candle clock: candle, weight, balls, falcon and swordsman", ar: "فنكان السيّاف: الشمعة والثقّالة والبنادق والبازي والغلام" }, shape: "phone" },
    { src: "/images/apps/aljazari/ladle.webp", caption: { en: "The ladle machine: a donkey, a quarter-wheel and four ladles", ar: "المغرفة: حمارٌ وربع دولاب وأربع مغارف" }, shape: "phone" },
    { src: "/images/apps/aljazari/pitcher.webp", caption: { en: "The pitcher of hot and cold: two chambers, two plates, a finger on the air hole", ar: "إبريق الحار والبارد: بيتان وصفيحتان وإصبعٌ على ثقب العروة" }, shape: "phone" },
  ],
  faq: [
    {
      q: { en: "Do I need to know physics?", ar: "هل تلزم معرفة بالفيزياء؟" },
      a: {
        en: "No. You change one thing, watch what the water does and try again. The calculation is there for those who want it.",
        ar: "لا. يُغيَّر شيء واحد ويُراقَب ما يفعله الماء ثم تُعاد المحاولة. والحساب موجود لمن يريده.",
      },
    },
    {
      q: { en: "Where is my progress kept?", ar: "أين يُحفظ التقدّم؟" },
      a: {
        en: "On your device, separately in the browser and in the app. Clearing the browser's data clears it.",
        ar: "على الجهاز نفسه، ومنفصلًا بين المتصفح والتطبيق. ومسح بيانات المتصفح يمسحه.",
      },
    },
    {
      q: { en: "Does it work on iPhone?", ar: "هل تعمل على آيفون؟" },
      a: {
        en: "Yes, in the browser. The app file is for Android only.",
        ar: "نعم، في المتصفح. أما ملف التطبيق فلأندرويد فقط.",
      },
    },
    {
      q: { en: "How do I update the app?", ar: "كيف يُحدَّث التطبيق؟" },
      a: {
        en: "It does not look for updates by itself: download the new version from this page and install it over the old one. In the browser you always get the latest.",
        ar: "لا يبحث عن التحديثات بنفسه: يُنزَّل الإصدار الجديد من هذه الصفحة ويُثبَّت فوق القديم. وفي المتصفح تظهر أحدث نسخة دائمًا.",
      },
    },
  ],
  notes: [
    {
      en: "Fonts: Amiri and Noto Naskh Arabic (SIL Open Font License). All drawings and sounds are generated by the game's own code.",
      ar: "الخطوط: Amiri و Noto Naskh Arabic (رخصة SIL المفتوحة). كل الرسوم والأصوات يولّدها كود اللعبة.",
    },
  ],
  build: {
    stack: ["TypeScript", "PixiJS", "Vite", "PWA"],
    body: {
      en: "A deterministic fixed-step simulation of lumped hydraulics (orifice flow, floating bodies, a tipping vessel, a balance, a siphon, a piston pump, a float valve) with procedural manuscript-style drawing on WebGL and a DOM interface.",
      ar: "محاكاة حتمية بخطوة ثابتة لهيدروليكا مبسّطة (جريان الثقوب، الأجسام الطافية، وعاء ينقلب، ميزان، سيفون، مضخّة مكبسية، صمام بعوّامة) مع رسم إجرائي بروح المخطوطات على WebGL وواجهة DOM.",
    },
  },
}
