import { Mail } from "lucide-react"
import PageHeader from "@/components/PageHeader"
import { siteConfig } from "@/config/site"
import { statement, TESTED } from "@/content/accessibility"
import { t, type Locale } from "@/i18n"

/** The accessibility statement, linked from the footer. */
export default function AccessibilityView({ locale }: { locale: Locale }) {
  const s = statement[locale]
  const date = new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(TESTED))
  return (
    <>
      <PageHeader title={s.title} lead={s.lead} />
      <div className="wrap space-y-8">
        {s.parts.map((p) => (
          <section key={p.title} className="max-w-[var(--ds-size-content-max)]">
            <h2 className="title-lg">{p.title}</h2>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-ds-body marker:text-ds-fg-tertiary">
              {p.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </section>
        ))}
        <section className="max-w-[var(--ds-size-content-max)]">
          <h2 className="title-lg">{s.report}</h2>
          <p className="mt-3 text-ds-body">{s.reportText}</p>
          <a href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(s.title)}`} className="btn btn-secondary mt-4">
            <Mail size={16} aria-hidden /> {t(locale).aboutPage.email}
          </a>
        </section>
        <p className="text-ds-ui text-ds-fg-secondary">
          {t(locale).footer.tested} <time dateTime={TESTED}>{date}</time>
        </p>
      </div>
    </>
  )
}
