import type { Locale } from "@/i18n"

/**
 * The "What's new" window (components/WhatsNew.tsx). A returning visitor sees it once per version.
 * After an update that visitors will notice: change `version` (the date) and rewrite the items.
 * At most three short lines: what the visitor can do now, in their words. Leave it alone for small fixes.
 */
export const whatsNew: { version: string; items: Record<Locale, string[]> } = {
  version: "2026-12-23",
  items: {
    en: [
      "Search the whole site from the button at the top: apps, projects and articles.",
      "Share any app or article with one tap.",
      "A problem with an app? Its page now has a button to write to me.",
    ],
    ar: [
      "بحث في الموقع كله من الزر في الأعلى: التطبيقات والمشاريع والمقالات.",
      "شارك أي تطبيق أو مقال بضغطة واحدة.",
      "واجهت مشكلة في تطبيق؟ في صفحته الآن زر تراسلني منه.",
    ],
  },
}
