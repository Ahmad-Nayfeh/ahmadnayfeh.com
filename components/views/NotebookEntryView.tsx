import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import PageHeader from "@/components/PageHeader"
import SectionTitle from "@/components/SectionTitle"
import ShareButton from "@/components/ShareButton"
import RelatedPosts from "@/components/RelatedPosts"
import TableOfContents from "@/components/TableOfContents"
import { firstWords, unescapeForMdx } from "@/lib/notebook-file"
import { readTimeIn } from "@/components/BlogCard"
import ContentsMenu from "@/components/ContentsMenu"
import MdxRenderer from "@/components/MdxRenderer"
import ProjectRow from "@/components/ProjectRow"
import { getAllProjects, getPostBySlug, getRelatedPosts } from "@/lib/content"
import { pairs } from "@/lib/pairs"
import { extractHeadings } from "@/lib/utils"
import { dirOf, localePath, ownerName, t, type Locale } from "@/i18n"

/** Hand-written posts start with their own "# Title"; the page header already shows it. */
function stripLeadingH1(md: string) {
  return md.replace(/^\s*#\s+[^\n]+\n/, "")
}

function longDate(dateString: string, lang: Locale) {
  const d = new Date(dateString)
  if (Number.isNaN(d.getTime())) return ""
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-u-nu-latn" : "en-US", { day: "numeric", month: "long", year: "numeric" }).format(d)
}


/** One notebook entry. The page frame follows the site language; the piece keeps its own. */
export default async function NotebookEntryView({ slug, locale }: { slug: string; locale: Locale }) {
  const d = t(locale)
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const related = await getRelatedPosts(post, 3)
  const own = pairs.filter((p) => p.post === post.slug).map((p) => p.project)
  const projects = own.length ? (await getAllProjects(locale)).filter((p) => own.includes(p.slug)) : []
  const toc = post.content ? extractHeadings(post.content) : []
  const hasCover = post.coverImage && !post.coverImage.startsWith("/placeholder")
  const Back = locale === "ar" ? ArrowRight : ArrowLeft
  const dir = post.lang === "ar" ? "rtl" : "ltr"

  // A summary made from the first words of the piece (lib/notebook-file.ts) is for the lists; here the piece itself follows.
  const lead = post.excerpt && !firstWords(unescapeForMdx(post.content ?? "", post.kind), Infinity).startsWith(post.excerpt.replace(/…$/, "")) ? post.excerpt : undefined

  const facts = [d.notebookPage.kindOne[post.kind], longDate(post.date, locale), readTimeIn(post.readTime, locale)].filter(Boolean)

  return (
    <>
      <PageHeader
        contentLang={post.lang}
        eyebrow={
          <a href={localePath(locale, "/notebook/")} className="link-quiet inline-flex min-h-12 items-center md:min-h-8 gap-2">
            <Back size={16} aria-hidden /> {d.notebookPage.back}
          </a>
        }
        title={post.title}
        lead={lead}
      >
        <p className="text-ds-ui text-ds-fg-secondary">
          <bdi lang={locale} dir={dirOf(locale)}>
            {facts.join(" · ")}
          </bdi>
        </p>
        {post.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag}>
                <a href={`${localePath(locale, "/notebook/")}?tag=${encodeURIComponent(tag)}`} className="chip">
                  {tag}
                </a>
              </li>
            ))}
          </ul>
        )}
      </PageHeader>

      <div className="wrap">
        <article lang={post.lang} dir={dir}>
          {hasCover && (
            // Covers are charts on white paper, in both themes.
            <div className="media mb-12 aspect-[16/9] max-w-4xl rounded-card !bg-white">
              <Image src={post.coverImage} alt="" fill className="object-contain p-2" priority sizes="(max-width: 896px) 100vw, 896px" />
            </div>
          )}
          <ContentsMenu headings={toc} label={t(post.lang).notebookPage.contents} />
          <div className="grid grid-cols-1 gap-x-16 lg:grid-cols-[minmax(0,var(--ds-size-content-max))_15rem]">
            <div className="article-body min-w-0 max-w-[var(--ds-size-content-max)]">{post.content && <MdxRenderer locale={locale} source={stripLeadingH1(post.content)} />}</div>
            <div className="no-print hidden lg:block">
              <TableOfContents headings={toc} label={t(post.lang).notebookPage.contents} />
            </div>
          </div>
          <p className="label mt-12">
            {ownerName[post.lang]} · {longDate(post.date, post.lang)}
          </p>
        </article>
        <div className="no-print mt-4" dir={dir}>
          <ShareButton title={post.title} locale={locale} />
        </div>

        {projects.length > 0 && (
          <section className="no-print mt-16">
            <SectionTitle title={d.notebookPage.project} />
            {projects.map((p) => (
              <ProjectRow key={p.slug} project={p} locale={locale} />
            ))}
          </section>
        )}

        {related.length > 0 && (
          <section className="no-print mt-16">
            <SectionTitle title={d.notebookPage.keep} />
            <RelatedPosts posts={related} locale={locale} />
          </section>
        )}
      </div>
    </>
  )
}
