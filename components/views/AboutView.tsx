import { FileDown, Mail } from "lucide-react"
import PageHeader from "@/components/PageHeader"
import SectionTitle from "@/components/SectionTitle"
import MarkdownRenderer from "@/components/MarkdownRenderer"
import WorkSection from "@/components/home/WorkSection"
import { getAboutContent, getWorkContent } from "@/lib/content"
import { siteConfig } from "@/config/site"
import type { EducationItem, ExperienceItem } from "@/types"
import { ownerName, t, type Locale } from "@/i18n"

type Entry = { kind: "work" | "education"; title: string; org: string; location: string; start: string; end: string; description: string }

function toEntries(experience: ExperienceItem[], education: EducationItem[]): Entry[] {
  const work = experience.map((e) => ({ kind: "work" as const, title: e.title, org: e.company, location: e.location, start: String(e.startDate), end: String(e.endDate), description: e.description }))
  const edu = education.map((e) => ({ kind: "education" as const, title: e.degree, org: e.institution, location: e.location, start: String(e.startDate), end: String(e.endDate), description: e.description }))
  // Newest first; work before education within the same start year.
  return [...work, ...edu].sort((a, b) => {
    const diff = Number(b.start.slice(0, 4)) - Number(a.start.slice(0, 4))
    return diff !== 0 ? diff : a.kind === "work" ? -1 : 1
  })
}

function period(start: string, end: string, locale: Locale) {
  const fmt = (s: string) => {
    if (/^present$/i.test(s)) return t(locale).aboutPage.present
    if (/^\d{4}-\d{2}/.test(s)) {
      const d = new Date(`${s.slice(0, 7)}-01T00:00:00Z`)
      return new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en-US", { month: "short", year: "numeric", timeZone: "UTC" }).format(d)
    }
    return s
  }
  return start === end ? fmt(start) : `${fmt(start)} - ${fmt(end)}`
}

/** About: story, timeline and skills, in either language. */
export default async function AboutView({ locale }: { locale: Locale }) {
  const d = t(locale)
  const [about, work] = await Promise.all([getAboutContent(locale), getWorkContent(locale)])
  const entries = toEntries(about.experience, about.education)

  return (
    <>
      <PageHeader title={ownerName[locale]} lead={about.tagline}>
        <div className="flex flex-wrap gap-3">
          <a href={siteConfig.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <FileDown size={16} aria-hidden /> {d.cv}
          </a>
          <a href={`mailto:${siteConfig.contact.email}`} className="btn btn-secondary">
            <Mail size={16} aria-hidden /> {d.aboutPage.email}
          </a>
        </div>
      </PageHeader>

      <section className="wrap grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="max-w-[45rem]">
          <MarkdownRenderer content={about.bio} />
        </div>
        <dl className="card space-y-4 self-start p-4 md:p-6">
          <div>
            <dt className="label">{d.hero.basedIn}</dt>
            <dd className="mt-1 text-ds-body">{d.hero.location}</dd>
          </div>
          <div>
            <dt className="label">{d.aboutPage.languages}</dt>
            <dd className="mt-1 text-ds-body">{about.languages.join(" · ")}</dd>
          </div>
        </dl>
      </section>

      {/* The current job in full: products, the four steps and the automation note (the home page shows a short version). */}
      {work && <WorkSection work={work} locale={locale} />}

      <section className="wrap pt-16 md:pt-24">
        <SectionTitle title={d.aboutPage.timeline} />
        <ol className="space-y-8">
          {entries.map((e) => (
            <li key={`${e.kind}-${e.title}-${e.start}`} className="grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-[12rem_minmax(0,1fr)]">
              <div className="text-ds-ui text-ds-fg-secondary md:pt-1">
                <div className="font-medium text-ds-fg">{period(e.start, e.end, locale)}</div>
                {e.kind === "work" ? d.aboutPage.work : d.aboutPage.education}
              </div>
              <div>
                <h3 className="title">{e.title}</h3>
                <p className="mt-1 text-ds-body">
                  {e.org} · {e.location}
                </p>
                {e.description && <p className="mt-2 max-w-3xl text-ds-body text-ds-fg-secondary">{e.description}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {about.skillGroups.length > 0 && (
        <section className="wrap pt-16 md:pt-24">
          <SectionTitle title={d.aboutPage.skills} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {about.skillGroups.map((g) => (
              <section key={g.name} className="card p-4 md:p-6">
                <h3 className="text-ds-heading">{g.name}</h3>
                <ul className="mt-3 space-y-3 text-ds-body text-ds-fg-secondary">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
