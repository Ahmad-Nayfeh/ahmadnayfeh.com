import type { Metadata } from "next"
import AboutView from "@/components/views/AboutView"
import JsonLd from "@/components/JsonLd"
import { t } from "@/i18n"
import { abs, pageMeta, personLd } from "@/lib/seo"

const d = t("ar")

export const metadata: Metadata = pageMeta({ locale: "ar", path: "/about/", title: d.nav.about, description: d.aboutPage.lead, og: "about" })

export default function Page() {
  return (
    <>
      <JsonLd graph={[{ "@type": "ProfilePage", url: abs("/ar/about/"), mainEntity: personLd("ar", "مهندس تصميم كهربائي", d.aboutPage.lead) }]} />
      <AboutView locale="ar" />
    </>
  )
}
