import type { Metadata } from "next"
import NotebookIndexView from "@/components/views/NotebookIndexView"
import { t } from "@/i18n"
import { pageMeta } from "@/lib/seo"

const d = t("en")

export const metadata: Metadata = pageMeta({ locale: "en", path: "/notebook/", title: d.nav.notebook, description: d.notebook.description, og: "notebook" })

export default function Page() {
  return <NotebookIndexView locale="en" />
}
