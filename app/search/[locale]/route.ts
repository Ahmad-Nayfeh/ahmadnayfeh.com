import { apps } from "@/content/apps"
import { appDetails } from "@/content/apps/details"
import { searchWords } from "@/content/search-words"
import { siteConfig } from "@/config/site"
import { getAllPosts, getAllProjects } from "@/lib/content"
import { hasDemo } from "@/lib/demos"
import { localePath, locales, t, type Locale } from "@/i18n"
import type { SearchEntry } from "@/lib/search"

/** What people type when they look for something to try. */
const DEMO_WORDS = "try demo experiment interactive تجربة تجريب تفاعلي تفاعلية"

/** /search/en.json and /search/ar.json: what the site search reads. Hidden items are never in it. */
export const dynamic = "force-static"
export const generateStaticParams = () => locales.map((l) => ({ locale: `${l}.json` }))

/** The text of an app's features and extra sections, its facts, and the questions it answers. */
function said(slug: string, locale: Locale): string[] {
  const detail = appDetails[slug]
  if (!detail) return []
  const { appPage } = t(locale)
  const items = [...detail.features, ...(detail.sections ?? []).flatMap((s) => s.items)]
  return [detail.tagline[locale], ...items.map((i) => `${i.title[locale]}: ${i.body[locale]}`), ...(detail.faq ?? []).map((f) => `${f.q[locale]} ${f.a[locale]}`), detail.facts.map((f) => f[locale]).join(" · "), ...(detail.downloads.some((x) => x.kind === "apk") ? [`${appPage.warning} ${appPage.warningText}`] : [])]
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
      // The name in the other language is searched but not shown.
      more: [a.name[other], a.slug, a.kind[locale], searchWords[a.slug]].join(" "),
      lines: said(a.slug, locale),
    })),
    ...projects.map((p) => ({ href: localePath(locale, `/projects/${p.slug}/`), kind: d.nav.projects, title: p.title, text: p.excerpt, more: [...p.tags, searchWords[p.slug], hasDemo(p.slug) ? DEMO_WORDS : ""].join(" "), lang: (p.lang === "ar" ? "ar" : "en") as Locale })),
    ...posts.map((p) => ({ href: localePath(locale, `/notebook/${p.slug}/`), kind: d.nav.notebook, title: p.title, text: p.excerpt, more: [...p.tags, searchWords[p.slug]].join(" "), lang: p.lang })),
    { href: localePath(locale, "/about/"), kind: siteConfig.contact.email, title: d.nav.about, more: searchWords.about },
    { href: siteConfig.resume, kind: "PDF", title: d.cv, more: searchWords.cv },
  ]
  return Response.json(entries)
}
