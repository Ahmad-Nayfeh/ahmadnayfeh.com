import type { Metadata } from "next"
import NotebookEntryView from "@/components/views/NotebookEntryView"
import JsonLd from "@/components/JsonLd"
import { getAllPosts, getPostBySlug } from "@/lib/content"
import { localePath } from "@/i18n"
import { abs, authorLd, ogImage, pageMeta } from "@/lib/seo"

const locale = "en" as const
type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  // A writing exists in one language only, so both addresses point at the same canonical page.
  return pageMeta({ locale, path: `/notebook/${slug}/`, title: post.title, absoluteTitle: post.title.length > 45, description: post.excerpt, og: `post-${slug}`, only: post.lang, publishedTime: post.date })
}

export default async function NotebookEntryPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  return (
    <>
      {post && (
        <JsonLd
          graph={[
            {
              "@type": post.kind === "essay" ? "Article" : "TechArticle",
              headline: post.title,
              description: post.excerpt,
              image: abs(ogImage(locale, `post-${slug}`)),
              datePublished: post.date,
              inLanguage: post.lang,
              mainEntityOfPage: abs(localePath(post.lang, `/notebook/${slug}/`)),
              keywords: post.tags.join(", "),
              author: authorLd,
            },
          ]}
        />
      )}
      <NotebookEntryView slug={slug} locale={locale} />
    </>
  )
}
