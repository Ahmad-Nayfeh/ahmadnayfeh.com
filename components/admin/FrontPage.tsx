"use client"

import { ArrowDown, ArrowUp, Minus, Plus, X } from "lucide-react"
import type { Step } from "@/lib/settings-saver"
import { HOME_SECTIONS, MAX_HOME_COUNT } from "@/lib/settings-shape"
import { groupTitle, hint, row, setHidden, smallBtn, type Panel } from "./ui"

const SECTION_LABEL: Record<(typeof HOME_SECTIONS)[number], string> = {
  apps: "التطبيقات",
  work: "العمل",
  projects: "المشاريع",
  notebook: "الدفتر",
  contact: "التواصل",
}

/** The site's front page: its sections, which apps it shows and in what order, and how many of the rest. */
export default function FrontPage({ apps, settings, change }: Panel) {
  const chosen = settings.home.apps
  const flagship = apps.find((a) => a.flagship)
  const rest = apps.filter((a) => !a.flagship && !chosen.includes(a.slug))
  const nameOf = (slug: string) => apps.find((a) => a.slug === slug)?.name ?? slug
  const setApps =
    (list: string[]): Step =>
    (s) => ({ ...s, home: { ...s.home, apps: list } })
  const order = (next: string[], text: string) => change(setApps(next), setApps(chosen), text)
  const move = (i: number, by: -1 | 1) => {
    const next = [...chosen]
    ;[next[i], next[i + by]] = [next[i + by], next[i]]
    order(next, `تغيّر مكان «${nameOf(chosen[i])}».`)
  }

  return (
    <div className="space-y-8">
      <section>
        <h2 className={groupTitle}>الأقسام</h2>
        <div className="card py-1">
          {HOME_SECTIONS.map((s) => {
            const shown = !settings.hidden.sections.includes(s)
            return (
              <label key={s} className={`row-link ${row} cursor-pointer`}>
                <span className="flex-1">{SECTION_LABEL[s]}</span>
                <input
                  type="checkbox"
                  role="switch"
                  className="switch"
                  data-slug={s}
                  checked={shown}
                  onChange={() => change(setHidden("sections", s, shown), setHidden("sections", s, !shown), shown ? `أُخفي قسم «${SECTION_LABEL[s]}».` : `عاد قسم «${SECTION_LABEL[s]}».`)}
                />
              </label>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className={groupTitle}>التطبيقات وترتيبها</h2>
        <ol className="card py-1" data-testid="home-apps">
          {flagship && (
            <li className={row}>
              <span className="flex-1">{flagship.name}</span>
              <span className="text-ds-ui text-ds-fg-secondary">أولاً دائماً</span>
            </li>
          )}
          {chosen.map((slug, i) => (
            <li key={slug} data-slug={slug} className={row}>
              <span dir="auto" className="words min-w-0 flex-1">
                {nameOf(slug)}
              </span>
              <span className="flex gap-2">
                <button type="button" aria-label={`رفع ${nameOf(slug)}`} disabled={i === 0} onClick={() => move(i, -1)} className="btn btn-icon">
                  <ArrowUp aria-hidden />
                </button>
                <button type="button" aria-label={`إنزال ${nameOf(slug)}`} disabled={i === chosen.length - 1} onClick={() => move(i, 1)} className="btn btn-icon">
                  <ArrowDown aria-hidden />
                </button>
                <button type="button" aria-label={`إزالة ${nameOf(slug)} من الصفحة الرئيسية`} onClick={() => order(chosen.filter((s) => s !== slug), `أُزيل «${nameOf(slug)}» من الصفحة الرئيسية.`)} className="btn btn-icon">
                  <X aria-hidden />
                </button>
              </span>
            </li>
          ))}
        </ol>
        {rest.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2 px-4">
            {rest.map((a) => (
              <button key={a.slug} type="button" data-add={a.slug} onClick={() => order([...chosen, a.slug], `أُضيف «${a.name}» إلى الصفحة الرئيسية.`)} className={smallBtn}>
                <Plus aria-hidden /> <span dir="auto">{a.name}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className={groupTitle}>كم يظهر من الباقي</h2>
        <div className="card py-1">
          {(
            [
              ["projects", "المشاريع"],
              ["posts", "نصوص الدفتر"],
            ] as const
          ).map(([name, label]) => {
            const now = settings.home[name]
            const set =
              (n: number): Step =>
              (s) => ({ ...s, home: { ...s.home, [name]: n } })
            const step = (by: number) => change(set(now + by), set(now), `${label} في الصفحة الرئيسية: ${now + by}`)
            return (
              <div key={name} role="group" aria-label={label} className={row}>
                <span className="flex-1">{label}</span>
                <button type="button" aria-label={`${label}: أقل`} disabled={now <= 0} onClick={() => step(-1)} className="btn btn-icon">
                  <Minus aria-hidden />
                </button>
                <span className="min-w-8 text-center font-medium tabular-nums">{now}</span>
                <button type="button" aria-label={`${label}: أكثر`} disabled={now >= MAX_HOME_COUNT} onClick={() => step(1)} className="btn btn-icon">
                  <Plus aria-hidden />
                </button>
              </div>
            )
          })}
        </div>
        <p className={`${hint} px-4`}>الأحدث أولاً. الباقي يبقى في صفحته.</p>
      </section>
    </div>
  )
}
