import type { Metadata } from "next"
import HomeView from "@/components/views/HomeView"
import JsonLd from "@/components/JsonLd"
import { siteConfig } from "@/config/site"
import { ownerName } from "@/i18n"
import { pageMeta, personLd } from "@/lib/seo"

const title = "أحمد نايفه - مهندس تصميم كهربائي ومطوّر تطبيقات"
const description = "مهندس تصميم كهربائي في قواطع الجهد المتوسط، يبني أدوات مدعومة بالذكاء الاصطناعي ويُصدر تطبيقات كاملة."

export const metadata: Metadata = pageMeta({ locale: "ar", path: "/", title, absoluteTitle: true, description, og: "home" })

export default function HomePage() {
  return (
    <>
      <JsonLd
        graph={[
          { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, url: siteConfig.url, name: ownerName.en, alternateName: ownerName.ar, inLanguage: ["en", "ar"] },
          personLd("ar", "مهندس تصميم كهربائي", description),
        ]}
      />
      <HomeView locale="ar" />
    </>
  )
}
