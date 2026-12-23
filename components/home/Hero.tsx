import type { HomeContent } from "@/types"
import { dirOf, localePath, otherLocale, ownerName, t, type Locale } from "@/i18n"

/** The opening of the home page: the name in both scripts, one sentence, two buttons, three facts. */
export default function Hero({ content, locale }: { content: HomeContent; locale: Locale }) {
  const d = t(locale)
  const o = otherLocale(locale)
  return (
    <section className="wrap pt-12 md:pt-16">
      <h1 className="font-ds-display text-ds-display">{ownerName[locale]}</h1>
      <p lang={o} dir={dirOf(o)} aria-hidden className="mt-2 w-fit font-ds-display text-ds-title-lg text-ds-fg-tertiary">
        {ownerName[o]}
      </p>
      <p className="mt-8 max-w-2xl text-ds-heading font-normal text-ds-fg-secondary">{content.description}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={localePath(locale, "/apps/")} className="btn btn-primary">
          {d.hero.primary}
        </a>
        <a href={localePath(locale, "/about/")} className="btn btn-secondary">
          {d.hero.secondary}
        </a>
      </div>
      <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-3">
        {content.now.map((item) => (
          <div key={item.label}>
            <dt className="label">{item.label}</dt>
            <dd className="mt-1 text-ds-body">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
