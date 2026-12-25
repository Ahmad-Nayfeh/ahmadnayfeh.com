import fs from "fs"
import path from "path"
import type { Metadata } from "next"
import { siteConfig } from "@/config/site"
import { ownerName, type Locale } from "@/i18n"

/**
 * Page metadata and structured data in one place: canonical address, language
 * alternates, the sharing picture, and the JSON-LD that search engines read.
 */

export const abs = (p: string) => (/^https?:/.test(p) ? p : `${siteConfig.url}${p}`)

/** Search results show about 160 characters; cut at a word so nothing ends mid-way. */
export function clip(text: string, max = 158): string {
  const s = text.replace(/\s+/g, " ").trim()
  if (s.length <= max) return s
  return `${s.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s,;:.،؛-]+$/, "")}…`
}

/** public/og/<locale>/<key>.jpg, made by scripts/og.mjs; pages without their own card use the home card. */
export function ogImage(locale: Locale, key: string): string {
  const file = `/og/${locale}/${key}.jpg`
  return fs.existsSync(path.join(process.cwd(), "public", file)) ? file : `/og/${locale}/home.jpg`
}

export function pageMeta(o: {
  locale: Locale
  /** Address without the language prefix, e.g. "/apps/voxa/". */
  path: string
  title: string
  /** Use the title as it is, without "| Ahmad Nayfeh" (home page and long titles). */
  absoluteTitle?: boolean
  description: string
  og: string
  /** A writing exists in one language: only that address is canonical and there are no alternates. */
  only?: Locale
  publishedTime?: string
}): Metadata {
  const at = (l: Locale) => (l === "ar" ? `/ar${o.path}` : o.path)
  const canonical = at(o.only ?? o.locale)
  const description = clip(o.description)
  // What a chat shows above the picture. "About" or "Voxa" alone would not say whose page it is.
  const shared = o.absoluteTitle ? o.title : `${o.title} | ${ownerName[o.locale]}`
  const image = { url: ogImage(o.locale, o.og), width: 1200, height: 630, alt: o.title }
  return {
    title: o.absoluteTitle ? { absolute: o.title } : o.title,
    description,
    alternates: { canonical, ...(o.only ? {} : { languages: { en: at("en"), ar: at("ar"), "x-default": at("en") } }) },
    openGraph: {
      title: shared,
      description,
      url: canonical,
      siteName: ownerName[o.locale],
      locale: o.locale === "ar" ? "ar_SA" : "en_US",
      images: [image],
      ...(o.publishedTime ? { type: "article" as const, publishedTime: o.publishedTime, authors: [siteConfig.url] } : { type: "website" as const }),
    },
    twitter: { card: "summary_large_image", title: shared, description, images: [image.url] },
  }
}

const personId = `${siteConfig.url}/#person`

export function personLd(locale: Locale, jobTitle: string, description: string) {
  return {
    "@type": "Person",
    "@id": personId,
    name: ownerName[locale],
    alternateName: ownerName[locale === "ar" ? "en" : "ar"],
    url: siteConfig.url,
    jobTitle,
    description,
    worksFor: { "@type": "Organization", name: "Alfanar" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "King Fahd University of Petroleum and Minerals" },
    address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" },
    knowsLanguage: ["ar", "en"],
    knowsAbout: ["Medium-voltage switchgear", "Electrical design", "Engineering automation", "Machine learning", "Android development", "Web development"],
    sameAs: [siteConfig.links.linkedin, siteConfig.links.github],
  }
}

export const authorLd = { "@type": "Person", "@id": personId, name: ownerName.en, url: siteConfig.url }

export function breadcrumbLd(items: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(p) })),
  }
}
