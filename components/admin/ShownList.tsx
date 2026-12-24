"use client"

import { groupTitle, hint, row, setHidden, type AdminItem, type Panel } from "./ui"

/** One switch per app or project: on the site, or not. */
export default function ShownList({ list, items, settings, change }: Panel & { list: "apps" | "projects"; items: AdminItem[] }) {
  return (
    <section>
      <h2 className={groupTitle}>ظاهر في الموقع</h2>
      <div className="card py-1">
        {items.map((a) => {
          const shown = !settings.hidden[list].includes(a.slug)
          return (
            <label key={a.slug} className={`row-link ${row} cursor-pointer`}>
              <span dir="auto" className="words min-w-0 flex-1">
                {a.name}
              </span>
              <input
                type="checkbox"
                role="switch"
                className="switch"
                data-slug={a.slug}
                checked={shown}
                onChange={() => change(setHidden(list, a.slug, shown), setHidden(list, a.slug, !shown), shown ? `أُخفي «${a.name}» من الموقع.` : `عاد «${a.name}» إلى الموقع.`)}
              />
            </label>
          )
        })}
      </div>
      <p className={`${hint} px-4`}>
        {list === "apps" ? "إخفاء تطبيق يزيل صفحته ونسخته العاملة في المتصفح، ويُبقي ملف التثبيت والتحديث لمن سبق له التثبيت. " : ""}
        الملفات تبقى في مستودع GitHub العام ويراها من يبحث عنها هناك، فالإخفاء ليس وسيلة لحفظ سرّ.
      </p>
    </section>
  )
}
