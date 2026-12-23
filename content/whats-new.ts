import type { Locale } from "@/i18n"

/**
 * The "What's new" window (components/WhatsNew.tsx). A returning visitor sees it once per version.
 * With every update a visitor can notice, fixes included: change `version` (the date, ".2" for a second one that day) and rewrite the items.
 * At most three short lines: what the visitor can do now, in their words.
 */
export const whatsNew: { version: string; items: Record<Locale, string[]> } = {
  version: "2026-12-23.2",
  items: {
    en: [
      "Browsing on a computer? Scan the code on an app's page to open it on your phone.",
      "Each app's page now shows when the app was last updated.",
      "Search has a clear button, and tells you when nothing matches.",
    ],
    ar: [
      "عند التصفّح من الحاسوب: رمز في صفحة كل تطبيق يفتحها على الجوال بالكاميرا.",
      "صفحة كل تطبيق تعرض الآن تاريخ آخر تحديث له.",
      "صياغة عربية أوضح في صفحات التطبيقات وخطوات التثبيت.",
    ],
  },
}
