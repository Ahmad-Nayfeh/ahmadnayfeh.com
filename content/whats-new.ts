import type { Locale } from "@/i18n"

/**
 * The "What's new" window (components/WhatsNew.tsx). A returning visitor sees it once per version.
 * With every update a visitor can notice, fixes included: change `version` (the date, ".2" for a second one that day) and rewrite the items.
 * At most three short lines: what the visitor can do now, in their words.
 */
export const whatsNew: { version: string; items: Record<Locale, string[]> } = {
  version: "2026-12-24.3",
  items: {
    en: [
      "Two experiments in the article on learning paradigms were wrong. They were run again, and the text and charts are corrected.",
      "Pictures in the notebook are described for people who use a screen reader.",
      "A new accessibility page, linked at the bottom of every page.",
    ],
    ar: [
      "تصحيح تجربتين في مقال أنماط التعلّم: أُعيد تشغيلهما، وصُحّح النص والرسوم.",
      "صور الدفتر لها وصف لمن يستخدم قارئ الشاشة.",
      "صفحة جديدة عن إمكانية الوصول، رابطها أسفل كل صفحة.",
    ],
  },
}
