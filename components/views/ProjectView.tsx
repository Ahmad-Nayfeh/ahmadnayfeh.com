import { notFound } from "next/navigation"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react"
import BearingDemo from "@/components/demos/BearingDemo"
import FiltersDemo from "@/components/demos/FiltersDemo"
import FrequencyDemo from "@/components/demos/FrequencyDemo"
import WindDemo from "@/components/demos/WindDemo"
import PageHeader from "@/components/PageHeader"
import SectionTitle from "@/components/SectionTitle"
import RelatedPosts from "@/components/RelatedPosts"
import ProjectRow from "@/components/ProjectRow"
import MarkdownRenderer from "@/components/MarkdownRenderer"
import { smallCover } from "@/lib/covers"
import { getAllPosts, getProjectBySlug, getAllProjects } from "@/lib/content"
import { hasLink, splitTitle } from "@/components/projects/projectName"
import { tierOf } from "@/config/site"
import { localePath, t, type Locale } from "@/i18n"
import { pairs } from "@/lib/pairs"
import { hasDemo, type DemoSlug } from "@/lib/demos"

const demos: Record<DemoSlug, React.ComponentType<{ locale: Locale }>> = {
  "ai-bearing-diagnosis": BearingDemo,
  "digital-image-processing-lib": FiltersDemo,
  "wind-power-forecasting": WindDemo,
  "frequency-decomposition-explorer": FrequencyDemo,
}

/** Project write-ups start with their own "# Title"; the page header already shows it. */
function stripLeadingH1(md: string) {
  return md.replace(/^\s*#\s+[^\n]+\n/, "")
}

function longDate(dateString: string, locale: Locale) {
  const d = new Date(dateString)
  if (Number.isNaN(d.getTime())) return ""
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en-US", { month: "long", year: "numeric" }).format(d)
}

/** One project's page, in either language. */
export default async function ProjectView({ slug, locale }: { slug: string; locale: Locale }) {
  const d = t(locale)
  const project = await getProjectBySlug(slug, locale)
  if (!project) notFound()

  const all = await getAllProjects(locale)
  const idx = all.findIndex((p) => p.slug === project.slug)
  const prev = idx > 0 ? all[idx - 1] : null
  const next = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null
  const related = all.filter((p) => p.slug !== project.slug && tierOf(p.category) === tierOf(project.category)).slice(0, 3)

  const own = pairs.filter((p) => p.project === slug).map((p) => p.post)
  const posts = own.length ? (await getAllPosts()).filter((p) => own.includes(p.slug)) : []
  const lang: Locale = project.lang === "ar" ? "ar" : "en"
  const { name, tagline } = splitTitle(project.title)
  const hasCover = project.coverImage && !project.coverImage.startsWith("/placeholder")
  const Back = locale === "ar" ? ArrowRight : ArrowLeft
  // The result first: it is what a visitor in a hurry looks for.
  const facts: { label: string; value: React.ReactNode }[] = []
  if (project.result) facts.push({ label: d.projectsPage.result, value: project.result })
  if (project.role) facts.push({ label: d.projectsPage.role, value: project.role })
  facts.push({ label: d.projectsPage.date, value: longDate(project.date, locale) })

  const contentDir = lang === "ar" ? "rtl" : "ltr"
  const demo = hasLink(project.liveDemoUrl)
  const Demo = hasDemo(slug) ? demos[slug] : null

  return (
    <>
      <PageHeader
        contentLang={lang}
        eyebrow={
          <a href={localePath(locale, "/projects/")} className="link-quiet inline-flex min-h-12 items-center md:min-h-8 gap-2">
            <Back size={16} aria-hidden /> {d.projectsPage.back}
          </a>
        }
        title={name}
        lead={
          <>
            {tagline && <span className="block font-semibold text-ds-fg">{tagline}</span>}
            {project.excerpt && <span className="mt-2 block">{project.excerpt}</span>}
          </>
        }
      >
        <div className="flex flex-wrap gap-3">
          {Demo && (
            <a href="#try" className="btn btn-primary needs-js">
              {d.projectsPage.tryHere} <ArrowDown size={16} aria-hidden />
            </a>
          )}
          {demo && (
            <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className={`btn ${Demo ? "btn-secondary" : "btn-primary"}`}>
              {project.linkLabel ?? d.projectsPage.live} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
            </a>
          )}
          {hasLink(project.githubLink) && (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className={`btn ${demo || Demo ? "btn-secondary" : "btn-primary"}`}>
              <Github size={16} aria-hidden /> {d.projectsPage.source}
            </a>
          )}
        </div>
        {demo && project.liveDemoUrl.includes(".streamlit.app") && <p className="mt-3 max-w-xl text-ds-ui text-ds-fg-secondary">{d.projectsPage.asleep}</p>}
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      </PageHeader>

      <div className="wrap">
        <div className="card p-4">
          <dl className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="label">{f.label}</dt>
                <dd className="mt-1 text-ds-body" lang={f.label === d.projectsPage.date ? undefined : lang}>
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
          {project.highlights.length > 0 && (
            <ul className="mt-6 grid list-disc grid-cols-1 gap-x-12 gap-y-2 ps-4 text-ds-body text-ds-fg-secondary marker:text-ds-fg-tertiary md:grid-cols-2" lang={lang} dir={contentDir}>
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </div>

        {Demo && (
          <div id="try">
            <Demo locale={locale} />
          </div>
        )}

        {hasCover && (
          <div className="media mt-8 aspect-[16/9] rounded-card">
            {/* 70vw: a dense phone takes the 960 copy (30 KB) and not the full one (up to 240 KB). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.coverImage} srcSet={`${smallCover(project.coverImage)} 960w, ${project.coverImage} 1536w`} sizes="(max-width: 599px) 70vw, (max-width: 1152px) 100vw, 1152px" alt="" {...(Demo ? { loading: "lazy" as const } : { fetchPriority: "high" as const })} className="absolute inset-0 h-full w-full object-cover" />
          </div>
        )}

        <article className="mt-12 max-w-[var(--ds-size-content-max)]" dir={contentDir} lang={lang}>
          {project.content && <MarkdownRenderer content={stripLeadingH1(project.content)} />}
        </article>

        {posts.length > 0 && (
          <section className="no-print mt-16">
            <SectionTitle title={d.projectsPage.posts} />
            <RelatedPosts posts={posts} locale={locale} />
          </section>
        )}

        {(prev || next) && (
          <nav aria-label={d.nav.projects} className="no-print mt-16 grid grid-cols-1 gap-3 md:grid-cols-2">
            {[prev && { p: prev, label: d.projectsPage.newer }, next && { p: next, label: d.projectsPage.older }].map(
              (x) =>
                x && (
                  <a key={x.p.slug} href={localePath(locale, `/projects/${x.p.slug}/`)} className="card card-link p-4">
                    <span className="label block">{x.label}</span>
                    <span className="mt-1 block text-ds-heading" lang={x.p.lang === "ar" ? "ar" : "en"}>
                      {splitTitle(x.p.title).name}
                    </span>
                  </a>
                ),
            )}
          </nav>
        )}

        {related.length > 0 && (
          <section className="no-print mt-16">
            <SectionTitle title={d.projectsPage.related} />
            <div className="space-y-4">
              {related.map((p) => (
                <ProjectRow key={p.slug} project={p} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
