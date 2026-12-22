import type { Metadata } from "next"
import AboutView from "@/components/views/AboutView"
import JsonLd from "@/components/JsonLd"
import { t } from "@/i18n"
import { abs, pageMeta, personLd } from "@/lib/seo"

const d = t("en")

export const metadata: Metadata = pageMeta({ locale: "en", path: "/about/", title: d.nav.about, description: d.aboutPage.lead, og: "about" })

export default function Page() {
  return (
    <>
      <JsonLd graph={[{ "@type": "ProfilePage", url: abs("/about/"), mainEntity: personLd("en", "Electrical Design Engineer", d.aboutPage.lead) }]} />
      <AboutView locale="en" />
    </>
  )
}
