import type { Locale } from "@/i18n"

/**
 * The "What's new" window (components/WhatsNew.tsx). A returning visitor sees it once per version.
 * With every update a visitor can notice, fixes included: change `version` (the date, ".2" for a second one that day) and rewrite the items.
 * At most three short lines: what the visitor can do now, in their words.
 */
export const whatsNew: { version: string; items: Record<Locale, string[]> } = {
  version: "2026-12-24.2",
  items: {
    en: [
      "Code in the notebook's articles has a copy button.",
      "Search looks inside what each app does, and shows the line that matches.",
      "Pictures open large: press one to enlarge it and move through the rest.",
    ],
    ar: [
      "الشيفرات في مقالات الدفتر لها زر نسخ.",
      "البحث يشمل مزايا كل تطبيق، ويعرض العبارة المطابقة.",
      "الضغط على أي صورة يفتحها كبيرة، مع التنقّل بين بقية الصور.",
    ],
  },
}
