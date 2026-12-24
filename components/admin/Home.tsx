"use client"

import { ChevronLeft } from "lucide-react"
import { hashOf } from "./map"
import { groupTitle, type Panel } from "./ui"
import { keptDraft } from "./draft"

/** What needs the owner now. Each row opens the place where it is handled, and leaves when it is. */
export default function Home({ entries, entriesProblem, publish, moved }: Panel & { moved: boolean }) {
  const broken = entries?.filter((e) => !e.post) ?? []
  const draft = keptDraft()
  const rows = [
    publish?.state === "failed" && { tone: "bg-ds-danger-soft text-ds-danger-text", word: "فشل", text: "لم يكتمل آخر نشر للموقع. الموقع يعمل بنسخته السابقة.", href: hashOf("admin/system/publishing") },
    moved && { tone: "bg-ds-warning-soft text-ds-warning-text", word: "المفتاح", text: "لم يعد محفوظاً في هذه الصفحة. يلزم حفظه في مدير كلمات المرور قبل إغلاقها.", href: hashOf("admin/system/key") },
    entriesProblem && { tone: "bg-ds-warning-soft text-ds-warning-text", word: "الدفتر", text: "تعذّرت قراءة نصوص الدفتر.", href: hashOf("admin/content/notebook") },
    broken.length > 0 && { tone: "bg-ds-warning-soft text-ds-warning-text", word: "الدفتر", text: `ملف لا يُقرأ: ${broken.map((e) => e.name).join("، ")}`, href: hashOf("admin/content/notebook") },
    draft && { tone: "bg-ds-info-soft text-ds-info-text", word: "مسودة", text: `نص لم يُنشر بعد: ${draft}`, href: hashOf("admin/content/write") },
  ].filter((x) => !!x)
  return (
    <section aria-labelledby="needs">
      <h2 id="needs" className={groupTitle}>
        يحتاج إلى متابعة
      </h2>
      {rows.length === 0 ? (
        <p className="card p-4 text-ds-body text-ds-fg-secondary">{entries ? "لا شيء يحتاج إلى متابعة" : "جارٍ التحقق..."}</p>
      ) : (
        <ul className="card py-1">
          {rows.map((r) => (
            <li key={r.text}>
              <a href={r.href} className="row-link flex items-center gap-3 px-4 py-3">
                <span className="min-w-0 flex-1">
                  <span className={`chip ${r.tone}`}>{r.word}</span>
                  <span className="mt-1 block text-ds-body">{r.text}</span>
                </span>
                <ChevronLeft size={20} aria-hidden className="shrink-0 text-ds-fg-tertiary" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
