import { ArrowRight, ArrowLeft, ArrowUpRight, MousePointerClick } from "lucide-react"
import Hero from "@/components/home/Hero"
import WorkSection from "@/components/home/WorkSection"
import SectionTitle from "@/components/SectionTitle"
import { FlagshipRow } from "@/components/apps/AppRow"
import { getAllPosts, getAllProjects, getHomeContent, getRecentPosts, getWorkContent } from "@/lib/content"
import { apps, flagshipApp, otherApps } from "@/content/apps"
import { siteConfig, tierOf } from "@/config/site"
import { hasDemo } from "@/lib/demos"
import { isHidden, settings } from "@/lib/settings"
import Words from "@/components/Words"
import { localePath, t, type Locale } from "@/i18n"

/** The home page, in either language. */
export default async function HomeView({ locale }: { locale: Locale }) {
  const d = t(locale)
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  const [home, work, projects, posts, allPosts] = await Promise.all([
    getHomeContent(locale),
    getWorkContent(locale),
    getAllProjects(locale),
    getRecentPosts(settings.home.posts),
    getAllPosts(),
  ])

  // Research work first, then the smaller projects.
  const selected = [...projects.filter((p) => tierOf(p.category) === "research"), ...projects.filter((p) => tierOf(p.category) !== "research")].slice(0, settings.home.projects)
  // The home page shows a selection; /apps/, /projects/ and /notebook/ hold the full lists.
  const homeApps = settings.home.apps.map((slug) => otherApps.find((a) => a.slug === slug)).filter((a): a is NonNullable<typeof a> => !!a)
  const show = (section: string) => !isHidden("sections", section)
  const lists = [
    show("apps") && {
      key: "apps",
      title: d.nav.apps,
      text: d.apps.description,
      all: d.apps.all,
      count: apps.length,
      items: homeApps.map((app) => ({ key: app.slug, href: localePath(locale, `/apps/${app.slug}/`), name: app.name[locale], icon: app.icon, lang: undefined, tryable: false })),
    },
    show("projects") && {
      key: "projects",
      title: d.nav.projects,
      text: d.projects.description,
      all: d.projects.all,
      count: projects.length,
      items: selected.map((p) => ({ key: p.slug, href: localePath(locale, `/projects/${p.slug}/`), name: p.title, icon: undefined, lang: p.lang === "ar" ? ("ar" as const) : ("en" as const), tryable: hasDemo(p.slug) })),
    },
    show("notebook") &&
      allPosts.length > 0 && {
        key: "notebook",
        title: d.nav.notebook,
        text: d.notebook.description,
        all: d.notebook.all,
        count: allPosts.length,
        // Writings keep their own language and direction.
        items: posts.map((p) => ({ key: p.slug, href: localePath(locale, `/notebook/${p.slug}/`), name: p.title, icon: undefined, lang: p.lang, tryable: false })),
      },
  ].filter((l): l is Exclude<typeof l, false> => !!l)

  return (
    <>
      <Hero content={home} locale={locale} />

      {/* The home page introduces and points the way: one feature card, then three short lists. */}
      {lists.length > 0 && (
        <section id="explore" className="wrap pt-16">
          <SectionTitle title={d.explore} />
          {show("apps") && flagshipApp && <FlagshipRow app={flagshipApp} locale={locale} />}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {lists.map((l) => (
              <section key={l.key} aria-labelledby={`home-${l.key}`} className="card flex flex-col p-4">
                <h3 id={`home-${l.key}`} className="title">
                  {l.title} <span className="font-normal text-ds-fg-tertiary">{l.count}</span>
                </h3>
                <p className="mt-2 text-ds-ui text-ds-fg-secondary">{l.text}</p>
                <ul className="my-4">
                  {l.items.map((item) => (
                    <li key={item.key}>
                      <a href={item.href} className="row-link -mx-3 flex min-h-12 items-center gap-3 px-3 py-2 text-ds-label">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {item.icon && <img src={item.icon} alt="" width={32} height={32} className="app-icon h-8 w-8" />}
                        <span className="min-w-0 flex-1">
                          <Words lang={item.lang} className="block">{item.name}</Words>
                          {item.tryable && (
                            <span className="needs-js mt-1 flex items-center gap-1 text-ds-caption font-normal text-ds-fg-secondary">
                              <MousePointerClick size={16} aria-hidden /> {d.projectsPage.tryable}
                            </span>
                          )}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <a href={localePath(locale, `/${l.key}/`)} className="btn btn-text mx-0 -ms-3 mt-auto self-start">
                  {l.all} <Arrow size={16} aria-hidden />
                </a>
              </section>
            ))}
          </div>
        </section>
      )}

      {show("work") && work && <WorkSection work={work} locale={locale} compact />}

      {show("contact") && (
        <section id="contact" className="wrap pt-16">
          <SectionTitle title={d.contact.title} note={d.contact.body} />
          <a href={`mailto:${siteConfig.contact.email}`} dir="ltr" className="inline-flex min-h-12 items-center text-ds-heading font-medium text-ds-link underline-offset-4 [overflow-wrap:anywhere] hover:underline">
            {siteConfig.contact.email}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { href: siteConfig.links.linkedin, label: "LinkedIn" },
              { href: siteConfig.links.github, label: "GitHub" },
              { href: siteConfig.resume, label: d.cv },
            ].map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                {l.label} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
              </a>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
