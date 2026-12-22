import type { Metadata } from "next"
import AppsIndexView from "@/components/views/AppsIndexView"
import { t } from "@/i18n"
import { pageMeta } from "@/lib/seo"

const d = t("ar")

export const metadata: Metadata = pageMeta({ locale: "ar", path: "/apps/", title: d.nav.apps, description: d.appPage.lead, og: "apps" })

export default function Page() {
  return <AppsIndexView locale="ar" />
}
