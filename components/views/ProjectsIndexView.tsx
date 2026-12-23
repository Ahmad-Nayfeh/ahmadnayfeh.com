import PageHeader from "@/components/PageHeader"
import SectionTitle from "@/components/SectionTitle"
import ProjectRow from "@/components/ProjectRow"
import { getAllProjects } from "@/lib/content"
import { tierOf } from "@/config/site"
import { t, type Locale } from "@/i18n"

/** Engineering and research projects, in either language. Apps are listed under /apps/. */
export default async function ProjectsIndexView({ locale }: { locale: Locale }) {
  const d = t(locale)
  const projects = await getAllProjects(locale)
  const groups = [
    { id: "research", title: d.projectsPage.research, items: projects.filter((p) => tierOf(p.category) === "research") },
    { id: "lab", title: d.projectsPage.lab, items: projects.filter((p) => tierOf(p.category) === "lab") },
  ]
  return (
    <>
      <PageHeader title={d.nav.projects} lead={d.projectsPage.lead} />
      <div className="wrap space-y-16">
        {groups.map((g) =>
          g.items.length === 0 ? null : (
            <section key={g.id} id={g.id}>
              <SectionTitle title={g.title} />
              <div className="space-y-4">
                {g.items.map((p) => (
                  <ProjectRow key={p.slug} project={p} locale={locale} showExcerpt />
                ))}
              </div>
            </section>
          ),
        )}
      </div>
    </>
  )
}
