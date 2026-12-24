import type { Locale } from "@/i18n"

/**
 * The "What's new" window (components/WhatsNew.tsx). A returning visitor sees it once per version.
 * With every update a visitor can notice, fixes included: change `version` (the date, ".2" for a second one that day) and rewrite the items.
 * At most three short lines: what the visitor can do now, in their words.
 */
export const whatsNew: { version: string; items: Record<Locale, string[]> } = {
  version: "2026-12-24.5",
  items: {
    en: [
      "Two experiments in the article on learning paradigms were wrong. They were run again, and the text and charts are corrected.",
      "Long articles on a phone start with a list of their sections, and long code opens only when asked.",
      "Buttons and switches are clearer in the dark theme, and page titles are larger on a computer.",
    ],
    ar: [
      "تصحيح تجربتين في مقال أنماط التعلّم: أُعيد تشغيلهما، وصُحّح النص والرسوم.",
      "المقالات الطويلة على الجوال تبدأ بقائمة أقسامها، والشيفرة الطويلة تُفتح عند الطلب.",
      "الأزرار ومفاتيح التبديل أوضح في المظهر الداكن، وعناوين الصفحات أكبر على الحاسوب.",
    ],
  },
}
