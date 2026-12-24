"use client"

import { useDeferredValue } from "react"
import ReactMarkdown from "react-markdown"
import rehypeKatex from "rehype-katex"
import remarkGfm from "remark-gfm"
import remarkMath from "remark-math"
import "katex/dist/katex.min.css"
import { TableHead, TableScroll } from "@/components/ProseTable"
import type { Draft } from "@/lib/notebook-file"
import { dataUrl } from "@/lib/picture"

/** The piece as the site will show it, while it is being written. Loaded only when it is opened. */
export default function Preview({ draft, pictures }: { draft: Draft; pictures: Record<string, string> }) {
  const body = useDeferredValue(draft.body)
  const math = draft.kind === "article"
  return (
    <article lang={draft.lang} dir={draft.lang === "ar" ? "rtl" : "ltr"} className="card p-4 md:p-6">
      <p className="title-lg">{draft.title}</p>
      {draft.summary && <p className="mt-2 text-ds-body text-ds-fg-secondary">{draft.summary}</p>}
      <div className="article-body mt-6">
        <div className="prose dark:prose-invert max-w-none prose-lg">
          <ReactMarkdown
            remarkPlugins={math ? [remarkGfm, remarkMath] : [remarkGfm]}
            rehypePlugins={math ? [rehypeKatex] : []}
            urlTransform={(url) => (pictures[url] ? dataUrl(url, pictures[url]) : /^(https?:|mailto:|\/|#)/.test(url) ? url : "")}
            components={{ table: ({ node, ...p }) => <TableScroll {...p} />, th: ({ node, ...p }) => <TableHead {...p} />, a: ({ node, ...p }) => <a {...p} target="_blank" rel="noopener noreferrer" /> }}
          >
            {body}
          </ReactMarkdown>
        </div>
      </div>
    </article>
  )
}
