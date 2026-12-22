import type { Metadata } from "next"
import HomeView from "@/components/views/HomeView"
import JsonLd from "@/components/JsonLd"
import { siteConfig } from "@/config/site"
import { ownerName } from "@/i18n"
import { pageMeta, personLd } from "@/lib/seo"

const title = siteConfig.title
const description = siteConfig.description

export const metadata: Metadata = pageMeta({ locale: "en", path: "/", title, absoluteTitle: true, description, og: "home" })

export default function HomePage() {
  return (
    <>
      <JsonLd
        graph={[
          { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, url: siteConfig.url, name: ownerName.en, alternateName: ownerName.ar, inLanguage: ["en", "ar"] },
          personLd("en", siteConfig.role, description),
        ]}
      />
      <HomeView locale="en" />
    </>
  )
}
