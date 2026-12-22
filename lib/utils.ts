import { type ClassValue, clsx } from "clsx"
import GithubSlugger from "github-slugger"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Extract H2 and H3 headings from a raw MDX / Markdown string so they can
 * be passed to the TableOfContents component as server-rendered props.
 *
 * The IDs come from the same library rehype-slug uses, so a link always meets its heading.
 */
export function extractHeadings(
  mdx: string,
): Array<{ id: string; text: string; level: 2 | 3 }> {
  const headings: Array<{ id: string; text: string; level: 2 | 3 }> = []
  const slugger = new GithubSlugger()
  let fenced = false
  for (const line of mdx.split("\n")) {
    // A "## comment" inside a code block is not a heading.
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced
    if (fenced) continue
    const m = line.match(/^(#{2,3})\s+(.+)$/)
    if (!m) continue
    const level = m[1].length as 2 | 3
    const text = m[2]
      .replace(/`[^`]*`/g, (s) => s.slice(1, -1))
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .trim()
    const id = slugger.slug(text)
    headings.push({ id, text, level })
  }
  return headings
}
