import { apps } from "@/content/apps"
import { appDetails } from "@/content/apps/details"
import { getAllPosts, getAllProjects } from "@/lib/content"
import { localePath, locales, t, type Locale } from "@/i18n"
import type { SearchEntry } from "@/lib/search"

/** /search/en.json and /search/ar.json: what the site search reads. Hidden items are never in it. */
export const dynamic = "force-static"
export const generateStaticParams = () => locales.map((l) => ({ locale: `${l}.json` }))

/** The text of an app's features and extra sections, and the questions it answers. */
function said(slug: string, locale: Locale): string[] {
  const detail = appDetails[slug]
  if (!detail) return []
  const items = [...detail.features, ...(detail.sections ?? []).flatMap((s) => s.items)]
  return [detail.tagline[locale], ...items.flatMap((i) => [i.title[locale], i.body[locale]]), ...(detail.faq ?? []).map((f) => f.q[locale])]
}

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
      // Searched but not shown: the name in the other language, what the app does, and its questions.
      more: [a.name[other], a.slug, a.kind[locale], ...said(a.slug, locale)].join(" "),
    })),
    ...projects.map((p) => ({ href: localePath(locale, `/projects/${p.slug}/`), kind: d.nav.projects, title: p.title, text: p.excerpt, more: p.tags.join(" "), lang: (p.lang === "ar" ? "ar" : "en") as Locale })),
    ...posts.map((p) => ({ href: localePath(locale, `/notebook/${p.slug}/`), kind: d.nav.notebook, title: p.title, text: p.excerpt, more: p.tags.join(" "), lang: p.lang })),
  ]
  return Response.json(entries)
}
