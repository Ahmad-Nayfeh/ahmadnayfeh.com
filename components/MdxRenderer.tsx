// components/MdxRenderer.tsx
//
// MDX renderer for blog posts. Server component (App Router).
// Pipeline:
//   - remark-gfm        : GitHub-flavored markdown (tables, task lists, autolinks)
//   - remark-math       : recognize $...$ (inline) and $$...$$ (block) as math
//   - rehype-katex      : render math via KaTeX (CSS imported here, so only entries load it)
//   - rehype-pretty-code: syntax highlight via Shiki (server-rendered tokens)
//
// rehype-raw is intentionally NOT included: MDX already supports JSX, so raw
// HTML passthrough is unnecessary and would conflict with JSX parsing.

import { Children, isValidElement, type ReactNode } from "react"
import { compileMDX } from "next-mdx-remote/rsc"
import CodeBlock from "@/components/CodeBlock"
import type { Locale } from "@/i18n"
import ZoomLink from "@/components/ZoomLink"
import remarkGfm from "remark-gfm"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import "katex/dist/katex.min.css"
import { imageSize } from "@/lib/imageSize"
import { TableScroll, TableHead } from "@/components/ProseTable"
import type { Options as PrettyCodeOptions } from "rehype-pretty-code"

const prettyCodeOptions: PrettyCodeOptions = {
  // Pair of themes so light/dark mode both look intentional.
  // Tailwind's `prose-invert` swaps based on `.dark` ancestor.
  theme: {
    light: "github-light-high-contrast",
    dark: "github-dark-high-contrast",
  },
  keepBackground: false,
  defaultLang: "plaintext",
}

/** Wide formulas scroll sideways inside their own box; make that box reachable with the keyboard. */
type HastNode = { type: string; properties?: Record<string, unknown>; children?: HastNode[] }
function rehypeFocusableMath() {
  const walk = (node: HastNode) => {
    const cls = node.properties?.className
    if (Array.isArray(cls) && cls.includes("katex-display")) node.properties = { ...node.properties, tabIndex: 0 }
    node.children?.forEach(walk)
  }
  return (tree: HastNode) => walk(tree)
}

/** The lines of a block of code: rehype-pretty-code puts each in its own element. */
function lines(code: ReactNode): number {
  return isValidElement<{ children?: ReactNode }>(code) ? Children.toArray(code.props.children).filter((c) => isValidElement(c)).length : 0
}

interface MdxRendererProps {
  source: string
  /** The language of the page around the piece, for its buttons. */
  locale: Locale
}

export default async function MdxRenderer({ source, locale }: MdxRendererProps) {
  const render = (format: "mdx" | "md") =>
    compileMDX({
      source,
      options: {
        mdxOptions: {
          format,
          remarkPlugins: [remarkGfm, remarkMath],
          rehypePlugins: [rehypeSlug, rehypeKatex, rehypeFocusableMath, [rehypePrettyCode, prettyCodeOptions]],
        },
      },
      components: {
        img: ({ alt, ...props }) => (
          <ZoomLink src={props.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={alt ?? ""} loading="lazy" decoding="async" {...imageSize(props.src)} {...props} />
          </ZoomLink>
        ),
        pre: (props) => <CodeBlock locale={locale} long={lines(props.children) > 30} {...props} />,
        table: TableScroll,
        th: TableHead,
        a: (props) => {
          const href = props.href || ""
          if (href.startsWith("http") || href.startsWith("//")) {
            return <a {...props} target="_blank" rel="noopener noreferrer" />
          }
          return <a {...props} />
        },
      },
    })

  // One entry with a stray "{" or "<" must not stop the whole site from being published: read it as plain Markdown.
  const { content } = await render("mdx").catch((e: Error) => {
    console.warn(`An entry is not valid MDX and was read as plain Markdown: ${e.message.slice(0, 300)}`)
    return render("md")
  })
  return <div className="prose dark:prose-invert max-w-none prose-lg">{content}</div>
}
