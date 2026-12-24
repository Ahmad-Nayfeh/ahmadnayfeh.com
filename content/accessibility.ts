import type { Locale } from "@/i18n"

/** The accessibility statement (/accessibility/). Change the date only after running every check it names. */
export const TESTED = "2026-12-24"

type Statement = { title: string; lead: string; parts: { title: string; lines: string[] }[]; report: string; reportText: string }

export const statement: Record<Locale, Statement> = {
  en: {
    title: "Accessibility statement",
    lead: "This site aims to be usable by everyone, following WCAG 2.2 at level AA. Status: partially conformant.",
    parts: [
      {
        title: "Known limitations",
        lines: [
          "No one who uses a screen reader every day has tested the site yet.",
          "The screen videos on the app pages have no sound and no spoken description. The text of the page covers the same features.",
          "Each app is a separate product. This statement covers the pages of this site only.",
        ],
      },
      {
        title: "How it was tested",
        lines: ["An automatic scan of every page, in the light and dark themes, repeated every day.", "Every page with the text at 200% and at a width of 320 pixels.", "The menu, the search and the theme buttons with the keyboard only."],
      },
    ],
    report: "Report a problem",
    reportText: "Something hard to read or use? Name the page and what happened.",
  },
  ar: {
    title: "بيان إمكانية الوصول",
    lead: "الهدف أن يكون الموقع قابلاً للاستخدام من الجميع، وفق معيار WCAG 2.2 بالمستوى AA. الحالة: مطابق جزئياً.",
    parts: [
      {
        title: "القيود المعروفة",
        lines: [
          "لم يختبر الموقع بعد أحد ممن يستخدمون قارئ الشاشة يومياً.",
          "مقاطع الشاشة في صفحات التطبيقات بلا صوت وبلا وصف منطوق. نص الصفحة يشرح المزايا نفسها.",
          "كل تطبيق منتج مستقل. هذا البيان عن صفحات الموقع فقط.",
        ],
      },
      {
        title: "طريقة الاختبار",
        lines: ["فحص آلي لكل صفحة، في المظهرين الفاتح والداكن، يتكرر كل يوم.", "كل صفحة بحجم نص 200% وبعرض 320 بكسل.", "القائمة والبحث وأزرار المظهر بلوحة المفاتيح وحدها."],
      },
    ],
    report: "الإبلاغ عن مشكلة",
    reportText: "شيء تصعب قراءته أو استخدامه؟ يكفي ذكر الصفحة وما حدث.",
  },
}
