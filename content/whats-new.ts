import type { Locale } from "@/i18n"

/**
 * The "What's new" window (components/WhatsNew.tsx). A returning visitor sees it once per version.
 * With every update a visitor can notice, fixes included: change `version` (the date, ".2" for a second one that day) and rewrite the items.
 * At most three short lines: what the visitor can do now, in their words.
 */
export const whatsNew: { version: string; items: Record<Locale, string[]> } = {
  version: "2026-12-23.5",
  items: {
    en: [
      "Browsing on a computer? Scan the code on an app's page to open it on your phone.",
      "Search now looks inside what each app does and the questions it answers.",
      "Pictures open large: press one to enlarge it and move through the rest.",
    ],
    ar: [
      "عند التصفّح من الحاسوب: رمز في صفحة كل تطبيق يفتحها على الجوال بالكاميرا.",
      "البحث يشمل الآن مزايا كل تطبيق وأسئلته الشائعة.",
      "الضغط على أي صورة يفتحها كبيرة، مع التنقّل بين بقية الصور.",
    ],
  },
}
