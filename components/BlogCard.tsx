import Image from "next/image"
import Words from "@/components/Words"
import type { Post } from "@/types"
import { cn } from "@/lib/utils"
import { localePath, t, type Locale } from "@/i18n"

function shortDate(dateString: string, lang: "en" | "ar") {
  const d = new Date(dateString)
  if (Number.isNaN(d.getTime())) return ""
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-u-nu-latn" : "en-US", { month: "short", year: "numeric" }).format(d)
}

/** The reading time in the page's language ("7 min read"). */
export function readTimeIn(readTime: string, locale: Locale) {
  const n = readTime.match(/\d+/)?.[0]
  return n ? (locale === "ar" ? `${n} د للقراءة` : `${n} min read`) : readTime
}

/**
 * One notebook entry as a card that is one link: kind, date and reading time, the title, a short
 * summary and the topics. "featured" is the large card of the newest entry; an article then shows its cover.
 * The card is laid out like the page; the piece's own words keep their language (Words).
 */
export default function BlogCard({ post, locale = "en", featured = false }: { post: Post; locale?: Locale; featured?: boolean }) {
  const d = t(locale).notebookPage
  const cover = featured && post.kind !== "essay" && post.coverImage && !post.coverImage.startsWith("/placeholder") ? post.coverImage : null
  return (
    <a
      href={localePath(locale, `/notebook/${post.slug}/`)}
      className={cn("card card-link flex flex-col", featured && "md:col-span-2", cover && "md:grid md:grid-cols-2")}
    >
      {cover && (
        // Covers are charts on white paper, in both themes.
        <div className="media aspect-[16/9] !bg-white md:order-last md:aspect-auto md:min-h-72">
          <Image src={cover} alt="" fill priority sizes="(max-width: 840px) 100vw, 576px" className="object-contain p-4" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-ds-ui text-ds-fg-secondary">
          <span className="font-medium text-ds-fg">{d.kindOne[post.kind]}</span>
          <span aria-hidden>·</span>
          <time dateTime={post.date}>{shortDate(post.date, locale)}</time>
          {post.readTime && (
            <>
              <span aria-hidden>·</span>
              <span>{readTimeIn(post.readTime, locale)}</span>
            </>
          )}
          {post.lang !== locale && (
            <>
              <span aria-hidden>·</span>
              <span>{d.langName[post.lang]}</span>
            </>
          )}
        </div>
        <Words as="h3" lang={post.lang} className={cn("mt-3 text-balance", featured ? "title-lg" : "title")}>
          {post.title}
        </Words>
        {post.excerpt && (
          <Words as="p" lang={post.lang} className={cn("mt-2 text-ds-body text-ds-fg-secondary", featured ? "line-clamp-4" : "line-clamp-3")}>
            {post.excerpt}
          </Words>
        )}
        {post.tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  )
}
