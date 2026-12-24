import PageHeader from "@/components/PageHeader"
import BlogGrid from "@/components/BlogGrid"
import { getAllPosts } from "@/lib/content"
import { searchWords } from "@/content/search-words"
import { t, type Locale } from "@/i18n"

/** Everything written, in two groups: technical articles and essays. Each piece keeps its own language. */
export default async function NotebookIndexView({ locale }: { locale: Locale }) {
  const d = t(locale)
  const posts = await getAllPosts()
  return (
    <>
      <PageHeader title={d.nav.notebook} lead={`${d.notebook.description.split(". ")[0].replace(/\.$/, "")}. ${d.notebookPage.lead}`} />
      <div className="wrap">
        <BlogGrid posts={posts} locale={locale} words={Object.fromEntries(posts.map((p) => [p.slug, searchWords[p.slug] ?? ""]))} />
      </div>
    </>
  )
}
