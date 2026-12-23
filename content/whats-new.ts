import type { Locale } from "@/i18n"

/**
 * The "What's new" window (components/WhatsNew.tsx). A returning visitor sees it once per version.
 * After an update that visitors will notice: change `version` (the date) and rewrite the items.
 * Three to five short lines, in the words of someone who uses the site. Leave it alone for small fixes.
 */
export const whatsNew: { version: string; items: Record<Locale, string[]> } = {
  version: "2026-12-23",
  items: {
    en: [
      "A new, calmer look, in light and dark.",
      "Search the whole site from the button at the top: apps, projects and articles.",
      "Share any app or article with one tap.",
      "On a phone, swipe through an app's pictures instead of scrolling past them.",
      "A problem with an app? Its page now has a button to write to me.",
    ],
    ar: [
      "شكل جديد أهدأ، بمظهر فاتح وداكن.",
      "بحث في الموقع كله من الزر في الأعلى: التطبيقات والمشاريع والمقالات.",
      "شارك أي تطبيق أو مقال بضغطة واحدة.",
      "على الجوال، اسحب صور التطبيق جانبيًا بدل النزول الطويل.",
      "واجهت مشكلة في تطبيق؟ في صفحته الآن زر تراسلني منه.",
    ],
  },
}
