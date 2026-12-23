import SectionTitle from "@/components/SectionTitle"
import type { WorkContent } from "@/types"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { localePath, t, type Locale } from "@/i18n"

/**
 * The current job: role, products, what the work involves, and the automation side.
 * `compact` (home page): the role and the products only, with a link to the About page for the rest.
 */
export default function WorkSection({ work, locale, compact = false }: { work: WorkContent; locale: Locale; compact?: boolean }) {
  const d = t(locale)
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  return (
    <section id="work" className="wrap pt-16 md:pt-24">
      <SectionTitle title={d.experience.kicker} />
      <div className="grid grid-cols-1 gap-x-12 gap-y-4 md:grid-cols-2">
        <h3 className="title">{work.title}</h3>
        <div>
          <p className="text-ds-body text-ds-fg-secondary">{work.intro}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {work.products.map((p) => (
              <li key={p} className="chip">
                {p}
              </li>
            ))}
          </ul>
          {compact && (
            <a href={localePath(locale, "/about/")} className="btn btn-text mt-4">
              {d.experience.more} <Arrow size={16} aria-hidden />
            </a>
          )}
        </div>
      </div>

      {!compact && (
        <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {work.steps.map((step, i) => (
            <li key={step.title}>
              <h4 className="text-ds-heading">
                <span className="text-ds-fg-tertiary">{i + 1}.</span> {step.title}
              </h4>
              <p className="mt-2 text-ds-body text-ds-fg-secondary">{step.detail}</p>
            </li>
          ))}
        </ol>
      )}
      {!compact && work.automation && <p className="card mt-12 max-w-4xl p-4 text-ds-body md:p-6">{work.automation}</p>}
    </section>
  )
}
