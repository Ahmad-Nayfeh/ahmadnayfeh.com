/**
 * The apps shown on the site. One entry per app; the page for each lives at /apps/<slug>/.
 * `thumb` is optional: an app without one shows its icon on a plain tile.
 */
import type { L10n } from "./types"
import { isHidden } from "@/lib/settings"
export type { L10n } from "./types"

export interface AppEntry {
  slug: string
  /** "sync": has a web app and a phone app; some share one account, the games do not. */
  group: "sync" | "android" | "browser"
  name: L10n
  kind: L10n
  desc: L10n
  icon: string
  thumb?: string
  /** Shadhra only: it has its own site and store listing. */
  flagship?: boolean
  site?: string
  play?: string
}

const img = (f: string) => `/images/apps/${f}`

/** Every app, hidden ones included. Only the admin page reads this; the site uses `apps`. */
export const allApps: AppEntry[] = [
  {
    slug: "shadhra",
    group: "sync",
    flagship: true,
    site: "https://shadhra.app",
    play: "https://play.google.com/store/apps/details?id=app.shadhra",
    name: { en: "Shadhra", ar: "شذرة" },
    kind: { en: "Web app · Android", ar: "تطبيق ويب · أندرويد" },
    desc: {
      en: "Keep the quotes that stop you and your reflections in one library, link them, and write essays and books from them.",
      ar: "مكتبة واحدة لحفظ الاقتباسات والتأمّلات، والربط بينها، وكتابة المقالات والكتب منها.",
    },
    icon: img("icons/shadhra.png"),
    thumb: img("shadhra-card.webp"),
  },
  {
    slug: "khatwa",
    group: "android",
    name: { en: "Khatwa", ar: "خطوة" },
    kind: { en: "Android app", ar: "تطبيق أندرويد" },
    desc: {
      en: "Counts your steps, locks your phone until you walk, and turns walking into a game.",
      ar: "يعدّ الخطوات، ويقفل الجوال حتى يكتمل المشي، ويحوّله إلى لعبة.",
    },
    icon: img("icons/khatwa.png"),
    thumb: img("khatwa-card.webp"),
  },
  {
    slug: "marathon",
    group: "android",
    name: { en: "Reading Marathon", ar: "ماراثون القراءة" },
    kind: { en: "Android app", ar: "تطبيق أندرويد" },
    desc: {
      en: "Log your reading time in your own books with one tap, and read a shared book with your group, with points and a ranking.",
      ar: "تسجيل وقت القراءة بلمسة، وقراءة كتاب مشترك مع مجموعة، بنقاط وترتيب.",
    },
    icon: img("icons/marathon.svg"),
    thumb: img("marathon-card.webp"),
  },
  {
    slug: "shasha",
    group: "android",
    name: { en: "Shasha", ar: "شاشة" },
    kind: { en: "Android TV · Android", ar: "أندرويد TV · أندرويد" },
    desc: {
      en: "Calm YouTube for the family TV and phone: no ads, with child profiles and time limits on the TV.",
      ar: "يوتيوب هادئ لتلفاز البيت والجوال: بلا إعلانات، وعلى التلفاز ملفات للأطفال ووقت محدد.",
    },
    icon: img("icons/shasha.webp"),
    thumb: img("shasha-card.webp"),
  },
  {
    slug: "voxa",
    group: "sync",
    name: { en: "Voxa", ar: "Voxa" },
    kind: { en: "Web app · Android", ar: "تطبيق ويب · أندرويد" },
    desc: {
      en: "Turns voice notes, meetings, lectures and YouTube videos into text that shows who said what, with summary, translation and export.",
      ar: "يحوّل الملاحظات الصوتية والاجتماعات والمحاضرات ومقاطع يوتيوب إلى نص يبيّن من قال ماذا، مع تلخيص وترجمة وتصدير.",
    },
    icon: img("icons/voxa.svg"),
    thumb: img("voxa-card.webp"),
  },
  {
    slug: "munazara",
    group: "sync",
    name: { en: "Munazara", ar: "مناظرة" },
    kind: { en: "Web app · Android", ar: "تطبيق ويب · أندرويد" },
    desc: {
      en: "A debate between two people: every argument is premises and a conclusion, replies follow the classical rules, and every point gets decided.",
      ar: "مناظرة بين اثنين: كل حجة مقدماتٌ ونتيجة، والردود بآداب المناظرة، وكل نقطة تُحسم: إلزام أو إفحام.",
    },
    icon: img("icons/munazara.svg"),
    thumb: img("munazara-shot.webp"),
  },
  {
    slug: "grid-shift",
    group: "sync",
    name: { en: "Tayyar", ar: "تيّار" },
    kind: { en: "Web game · Android", ar: "لعبة ويب · أندرويد" },
    desc: {
      en: "Be the duty control engineer: locate the cable fault and restore power to customers safely.",
      ar: "لعبة في مقعد مهندس التحكم المناوب: تحديد عطل الكابل وإعادة الكهرباء للمشتركين بأمان.",
    },
    icon: img("icons/grid-shift.svg"),
    thumb: img("grid-shift-shot.webp"),
  },
  {
    slug: "reel",
    group: "android",
    name: { en: "Reel", ar: "Reel" },
    kind: { en: "Android app", ar: "تطبيق أندرويد" },
    desc: {
      en: "Ad-free video and music player that plays AC3 and DTS audio and remembers where you stopped.",
      ar: "مشغّل فيديو وموسيقى بلا إعلانات، يشغّل صوت AC3 و DTS ويتذكّر موضع التوقّف.",
    },
    icon: img("icons/reel.svg"),
    thumb: img("reel-card.webp"),
  },
  {
    slug: "aljazari",
    group: "sync",
    name: { en: "Al-Jazari", ar: "الجزري" },
    kind: { en: "Web game · Android", ar: "لعبة ويب · أندرويد" },
    desc: {
      en: "Rebuild al-Jazari's water machines of 1206 with real physics: a mechanical puzzle game.",
      ar: "إعادة بناء آلات الجزري المائية بفيزياء حقيقية: لعبة ألغاز ميكانيكية.",
    },
    icon: img("icons/aljazari.svg"),
    thumb: img("aljazari-shot.webp"),
  },
]

/** Apps the owner has not hidden (content/site-settings.json). A hidden app gets no row and no page. */
export const apps: AppEntry[] = allApps.filter((a) => !isHidden("apps", a.slug))
export const flagshipApp: AppEntry | undefined = apps.find((a) => a.flagship)
export const otherApps = apps.filter((a) => !a.flagship)
