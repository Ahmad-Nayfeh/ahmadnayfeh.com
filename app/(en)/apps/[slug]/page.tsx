import type { Metadata } from "next"
import { notFound } from "next/navigation"
import AppView from "@/components/views/AppView"
import JsonLd from "@/components/JsonLd"
import { apps } from "@/content/apps"
import { appDetails } from "@/content/apps/details"
import { localePath, t } from "@/i18n"
import { abs, authorLd, breadcrumbLd, ogImage, pageMeta } from "@/lib/seo"
import { readRelease } from "@/lib/releases"

const locale = "en" as const
type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const app = apps.find((a) => a.slug === slug)
  if (!app || !appDetails[slug]) return {}
  return pageMeta({ locale, path: `/apps/${slug}/`, title: `${app.name[locale]} - ${app.kind[locale].replace(" · ", " and ")}`, description: app.desc[locale], og: `app-${slug}` })
}

export default async function AppPage({ params }: Props) {
  const { slug } = await params
  const app = apps.find((a) => a.slug === slug)
  if (!app || !appDetails[slug]) notFound()
  const url = localePath(locale, `/apps/${slug}/`)
  const game = /game/i.test(app.kind.en)
  const web = /web|browser/i.test(app.kind.en)
  const version = readRelease(slug, ".")?.versionName
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": game ? ["VideoGame", "MobileApplication"] : "SoftwareApplication",
            name: app.name[locale],
            description: app.desc[locale],
            url: abs(app.site ?? url),
            image: abs(ogImage(locale, `app-${slug}`)),
            applicationCategory: game ? "GameApplication" : "UtilitiesApplication",
            operatingSystem: [web && "Web", /android/i.test(app.kind.en) && "Android"].filter(Boolean).join(", "),
            inLanguage: ["ar", "en"],
            ...(version ? { softwareVersion: version } : {}),
            offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
            author: authorLd,
          },
          breadcrumbLd([[t(locale).nav.home, localePath(locale, "/")], [t(locale).nav.apps, localePath(locale, "/apps/")], [app.name[locale], url]]),
        ]}
      />
      <AppView slug={slug} locale={locale} />
    </>
  )
}
