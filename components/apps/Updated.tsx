import { releasedOn } from "@/lib/releases"
import { t, type Locale } from "@/i18n"

/** "Updated December 23, 2026": the day of the app's last release; nothing for an app that is not published here. */
export default function Updated({ slug, locale, className }: { slug: string; locale: Locale; className?: string }) {
  const date = releasedOn(slug)
  if (!date) return null
  const day = new Intl.DateTimeFormat(locale === "ar" ? "ar-u-ca-gregory-nu-latn" : "en-US", { dateStyle: "long", timeZone: "Asia/Riyadh" }).format(new Date(date))
  return (
    <p className={className}>
      {t(locale).appPage.updated} <time dateTime={date}>{day}</time>
    </p>
  )
}
