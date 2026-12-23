import { apps } from "@/content/apps"
import { appDetails } from "@/content/apps/details"
import { getAllPosts, getAllProjects } from "@/lib/content"
import { localePath, locales, t, type Locale } from "@/i18n"
import type { SearchEntry } from "@/lib/search"

/** /search/en.json and /search/ar.json: what the site search reads. Hidden items are never in it. */
export const dynamic = "force-static"
export const generateStaticParams = () => locales.map((l) => ({ locale: `${l}.json` }))

export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale.replace(".json", "") as Locale
  const d = t(locale)
  const other = locale === "ar" ? "en" : "ar"
  const [projects, posts] = await Promise.all([getAllProjects(locale), getAllPosts()])
  const entries: SearchEntry[] = [
    ...apps.map((a) => ({
      href: localePath(locale, `/apps/${a.slug}/`),
      kind: d.nav.apps,
      title: a.name[locale],
      text: a.desc[locale],
      // The name in the other language and the feature titles are searched but not shown.
      more: [a.name[other], a.slug, ...(appDetails[a.slug]?.features ?? []).map((f) => f.title[locale])].join(" "),
    })),
    ...projects.map((p) => ({ href: localePath(locale, `/projects/${p.slug}/`), kind: d.nav.projects, title: p.title, text: p.excerpt, more: p.tags.join(" "), lang: (p.lang === "ar" ? "ar" : "en") as Locale })),
    ...posts.map((p) => ({ href: localePath(locale, `/notebook/${p.slug}/`), kind: d.nav.notebook, title: p.title, text: p.excerpt, more: p.tags.join(" "), lang: p.lang })),
  ]
  return Response.json(entries)
}
