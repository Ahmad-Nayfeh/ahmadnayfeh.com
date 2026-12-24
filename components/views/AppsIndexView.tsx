import PageHeader from "@/components/PageHeader"
import SectionTitle from "@/components/SectionTitle"
import { AppGrid, FlagshipRow } from "@/components/apps/AppRow"
import { flagshipApp, otherApps } from "@/content/apps"
import { t, type Locale } from "@/i18n"

/** The list of all apps, in either language. */
export default function AppsIndexView({ locale }: { locale: Locale }) {
  const d = t(locale)
  const groups = [
    { id: "sync", title: d.appPage.sync, note: d.appPage.syncNote, items: otherApps.filter((a) => a.group === "sync") },
    { id: "android", title: d.appPage.android, note: "", items: otherApps.filter((a) => a.group === "android") },
    { id: "browser", title: d.appPage.browser, note: "", items: otherApps.filter((a) => a.group === "browser") },
  ]
  return (
    <>
      <PageHeader title={d.nav.apps} lead={d.appPage.lead} />
      <div className="wrap space-y-16">
        {groups.map((g, i) => {
          // The flagship (Shadhra) opens the first group: it is the same kind of app, at another scale.
          const lead = i === 0 ? flagshipApp : undefined
          if (!lead && g.items.length === 0) return null
          return (
            <section key={g.id} id={g.id}>
              <SectionTitle title={g.title} note={g.note || undefined} />
              {lead && <FlagshipRow app={lead} locale={locale} first />}
              <AppGrid apps={g.items} locale={locale} />
            </section>
          )
        })}
      </div>
    </>
  )
}
