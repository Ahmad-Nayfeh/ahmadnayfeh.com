import type { Metadata } from "next"
import AppsIndexView from "@/components/views/AppsIndexView"
import { t } from "@/i18n"
import { pageMeta } from "@/lib/seo"

const d = t("en")

export const metadata: Metadata = pageMeta({ locale: "en", path: "/apps/", title: d.nav.apps, description: d.appPage.lead, og: "apps" })

export default function Page() {
  return <AppsIndexView locale="en" />
}
