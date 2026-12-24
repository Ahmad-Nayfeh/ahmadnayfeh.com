"use client"

import PageHeader from "@/components/PageHeader"
import { localePath, t, type Locale } from "@/i18n"

/** Shown in place of a page whose script failed; without it the visitor gets an empty white page. */
export default function FailedView({ locale }: { locale: Locale }) {
  const d = t(locale)
  return (
    <PageHeader title={d.failed.title} lead={d.failed.body}>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => window.location.reload()} className="btn btn-primary">
          {d.failed.again}
        </button>
        <a href={localePath(locale, "/")} className="btn btn-secondary">
          {d.notFound.home}
        </a>
      </div>
    </PageHeader>
  )
}
