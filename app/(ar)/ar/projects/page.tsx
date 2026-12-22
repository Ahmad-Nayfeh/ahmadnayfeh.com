import type { Metadata } from "next"
import ProjectsIndexView from "@/components/views/ProjectsIndexView"
import { t } from "@/i18n"
import { pageMeta } from "@/lib/seo"

const d = t("ar")

export const metadata: Metadata = pageMeta({ locale: "ar", path: "/projects/", title: d.nav.projects, description: d.projectsPage.lead, og: "projects" })

export default function Page() {
  return <ProjectsIndexView locale="ar" />
}
