import type { Metadata } from "next"
import ProjectView from "@/components/views/ProjectView"
import JsonLd from "@/components/JsonLd"
import { getAllProjects, getProjectBySlug } from "@/lib/content"
import { splitTitle } from "@/components/projects/projectName"
import { localePath, t } from "@/i18n"
import { breadcrumbLd, pageMeta } from "@/lib/seo"

const locale = "ar" as const
type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getAllProjects()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug, locale)
  if (!project) return {}
  return pageMeta({ locale, path: `/projects/${slug}/`, title: splitTitle(project.title).name, description: project.excerpt, og: `project-${slug}` })
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getProjectBySlug(slug, locale)
  return (
    <>
      {project && (
        <JsonLd graph={[breadcrumbLd([[t(locale).nav.home, localePath(locale, "/")], [t(locale).nav.projects, localePath(locale, "/projects/")], [splitTitle(project.title).name, localePath(locale, `/projects/${slug}/`)]])]} />
      )}
      <ProjectView slug={slug} locale={locale} />
    </>
  )
}
