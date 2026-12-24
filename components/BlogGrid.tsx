"use client"

import { useEffect, useState } from "react"
import { Check } from "lucide-react"
import SearchField from "@/components/SearchField"
import SectionTitle from "@/components/SectionTitle"
import BlogCard from "@/components/BlogCard"
import { search } from "@/lib/search"
import type { Post } from "@/types"
import { entriesLabel, t, type Locale } from "@/i18n"

type Kind = Post["kind"]
const KIND_ORDER: Kind[] = ["article", "essay"]

/**
 * The notebook list. The two kinds of writing, technical articles and essays, are
 * shown as two groups, each with its own heading and count; a group with nothing
 * in it is not shown. Filters: kind (shown only when both kinds exist), topic, and
 * a text search. The chosen topic is kept in the address (?tag=) so a filtered
 * list can be shared. "words": other words people type for a piece, by slug.
 */
export default function BlogGrid({ posts, locale, words }: { posts: Post[]; locale: Locale; words: Record<string, string> }) {
  const d = t(locale).notebookPage
  const [query, setQuery] = useState("")
  const [tag, setTagState] = useState<string | null>(null)
  const [kind, setKind] = useState<Kind | null>(null)

  useEffect(() => {
    setTagState(new URLSearchParams(window.location.search).get("tag"))
  }, [])

  const setTag = (next: string | null) => {
    setTagState(next)
    const url = new URL(window.location.href)
    if (next) url.searchParams.set("tag", next)
    else url.searchParams.delete("tag")
    window.history.replaceState(null, "", url)
  }

  const kinds = KIND_ORDER.filter((k) => posts.some((p) => p.kind === k))
  const inKind = posts.filter((p) => (kind ? p.kind === kind : true))
  const allTags = Array.from(new Set(inKind.flatMap((p) => p.tags))).sort()
  const q = query.trim() !== ""
  const found = new Set(search(inKind.map((p) => ({ href: p.slug, kind: "", title: p.title, text: p.excerpt, more: [...p.tags, words[p.slug]].join(" ") })), query).map((e) => e.href))
  const filtered = inKind.filter((p) => (!q || found.has(p.slug)) && (tag ? p.tags.includes(tag) : true))

  const clear = () => {
    setTag(null)
    setKind(null)
    setQuery("")
  }

  return (
    <div>
      <div className="mb-12 space-y-4">
        <div className="max-w-xl">
          <SearchField aria-label={d.search} placeholder={d.searchHint} clearLabel={d.clearSearch} value={query} onValue={setQuery} />
        </div>
        {kinds.length > 1 && (
          <div role="group" aria-label={d.kindLabel} className="strip gap-2 sm:flex-wrap">
            <Filter active={kind === null} onClick={() => setKind(null)}>
              {d.all}
            </Filter>
            {kinds.map((k) => (
              <Filter key={k} active={kind === k} onClick={() => setKind(kind === k ? null : k)}>
                {d.kinds[k]}
              </Filter>
            ))}
          </div>
        )}
        {allTags.length > 0 && (
          <div role="group" aria-label={d.topics} className="needs-script">
            <p className="label mb-2">{d.topics}</p>
            <div className="strip gap-2 sm:flex-wrap">
              <Filter active={tag === null} onClick={() => setTag(null)}>
                {d.all}
              </Filter>
              {allTags.map((x) => (
                <Filter key={x} active={tag === x} onClick={() => setTag(tag === x ? null : x)}>
                  {x}
                </Filter>
              ))}
            </div>
          </div>
        )}
        <div aria-live="polite" className="text-ds-ui text-ds-fg-secondary">
          {(tag || query || kind) && filtered.length > 0 && (
            <span className="flex flex-wrap items-center gap-x-4">
              <span>{entriesLabel(locale, filtered.length)}</span>
              <button
                type="button"
                onClick={clear}
                className="btn btn-text mx-0"
              >
                {d.clear}
              </button>
            </span>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-16">
          {KIND_ORDER.map((k) => {
            const items = filtered.filter((p) => p.kind === k)
            if (items.length === 0) return null
            const whole = !tag && !q
            return (
              <section key={k} id={k === "article" ? "articles" : "essays"}>
                <SectionTitle title={d.kinds[k]} action={<span className="label">{entriesLabel(locale, items.length)}</span>} />
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {/* The newest entry of a group leads as a large card while the list is not filtered. */}
                  {items.map((post, i) => (
                    <BlogCard key={post.slug} post={post} locale={locale} featured={whole && i === 0 && (k === "article" || items.length % 2 === 1)} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      ) : (
        <div role="status" className="mx-auto max-w-80 space-y-3 pt-8 text-center">
          <p className="text-ds-heading [overflow-wrap:anywhere]">{q ? d.noneFor(query.trim()) : d.none}</p>
          <button type="button" onClick={clear} className="btn btn-secondary">
            {q ? d.clearSearch : d.clear}
          </button>
        </div>
      )}
    </div>
  )
}

function Filter({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className="chip-filter gap-1">
      {/* The words keep an element of their own: a browser's translation replaces bare text, and the
          mark could then not be put in front of it (the whole page fell). */}
      {active && <Check size={16} aria-hidden />}
      <span>{children}</span>
    </button>
  )
}
