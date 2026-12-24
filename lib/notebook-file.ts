/**
 * How a notebook entry is turned into a file and read back, for the admin page (/admin/).
 *
 * The site itself reads the files in lib/content.ts (gray-matter, then the PostFrontmatter schema in
 * lib/schemas.ts). Everything here must stay compatible with that: the same field names, the same
 * defaults, and the same rule for the slug.
 */
import yaml from "js-yaml"

/** A technical article, or one of the owner's own essays. (The old "reading" kind was removed.) */
export type Kind = "article" | "essay"
export type Lang = "ar" | "en"

/** What the writing form holds. */
export interface Draft {
  kind: Kind
  lang: Lang
  title: string
  body: string
  summary: string
  /** Separated by commas. */
  tags: string
  date: string
  /**
   * True when the file was written by hand as MDX (components, HTML, math). Its text is then shown
   * and saved exactly as it is, without the escaping that plain writing gets.
   */
  raw: boolean
}

/** A file from content/blog/ as the admin page understands it. */
export interface PostFile {
  /** The address part: /notebook/<slug>/. */
  slug: string
  title: string
  date: string
  kind: Kind
  lang: Lang
  tags: string[]
  excerpt: string
  /** The frontmatter as written, including fields the form does not edit. */
  data: Record<string, unknown>
  /** Everything after the frontmatter. */
  body: string
}

export function today() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export function emptyDraft(): Draft {
  return { kind: "essay", lang: "ar", title: "", body: "", summary: "", tags: "", date: today(), raw: false }
}

/** A file name made of Latin letters and digits; Arabic titles get the kind and the time instead. */
export function fileSlug(title: string, kind: Kind, date: string) {
  const latin = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50)
  const d = new Date()
  const time = `${String(d.getHours()).padStart(2, "0")}${String(d.getMinutes()).padStart(2, "0")}`
  return `${date}-${latin.length >= 3 ? latin : `${kind}-${time}`}`
}

/**
 * The slug of an entry, exactly as lib/content.ts derives it: the `slug` field of the frontmatter
 * when it has one, otherwise the file name without ".mdx". This is the value that goes in
 * hidden.posts of content/site-settings.json.
 */
export function postSlug(fileName: string, frontmatterSlug?: unknown): string {
  return typeof frontmatterSlug === "string" && frontmatterSlug.length > 0 ? frontmatterSlug : fileName.replace(/\.mdx$/, "")
}

/**
 * Applies a change to the text outside code blocks and inline code, line by line.
 * In an article, formulas ($...$ and $$...$$) are left alone too; in an essay "$" is money.
 */
function outsideCode(text: string, kind: Kind, change: (part: string) => string, line: (l: string) => string): string {
  let fence = ""
  const kept = kind === "article" ? /(`[^`]*`|\$\$[^$]+\$\$|\$[^$]+\$)/ : /(`[^`]*`)/
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => {
      const mark = /^\s*(```|~~~)/.exec(l)?.[1] ?? (kind === "article" && l.trim() === "$$" ? "$$" : "")
      if (mark && (!fence || fence === mark)) {
        fence = fence ? "" : mark
        return l
      }
      if (fence) return l
      return line(
        l
          .split(kept)
          .map((part, i) => (i % 2 === 1 ? part : change(part)))
          .join(""),
      )
    })
    .join("\n")
}

const special = (kind: Kind) => (kind === "essay" ? /(\\*)([{}<$])/g : /(\\*)([{}<])/g)

/**
 * The site reads entries as MDX, where "{", "}" and "<" start code. Plain writing
 * must not be read as code, so they are escaped outside code blocks and inline code.
 * Backslashes typed right before one of them are doubled, or they would undo the escape.
 */
export function escapeForMdx(text: string, kind: Kind): string {
  return outsideCode(
    text,
    kind,
    (part) => part.replace(special(kind), (_m, slashes, c) => `${slashes}${slashes}\\${c}`),
    // A line that starts with these words would be read as a program statement.
    (l) => l.replace(/^(\s*)(import|export)(\s)/, (_m, a, w, b) => `${a}&#${w.charCodeAt(0)};${w.slice(1)}${b}`),
  )
}

/** The reverse of escapeForMdx, to show a saved entry in the form the way it was typed. */
export function unescapeForMdx(text: string, kind: Kind): string {
  return outsideCode(
    text,
    kind,
    (part) => part.replace(special(kind), (m, slashes, c) => (slashes.length % 2 ? `${"\\".repeat((slashes.length - 1) / 2)}${c}` : m)),
    (l) => l.replace(/^(\s*)&#(105|101);(mport|xport)(\s)/, (_m, a, code, rest, b) => `${a}${String.fromCharCode(Number(code))}${rest}${b}`),
  )
}

/** The text of the entry as typed. */
function plainBody(d: Draft): string {
  return d.body.trim()
}

/** True when the form has enough to save. */
export function draftHasText(d: Draft): boolean {
  return d.title.trim().length > 0 && (d.raw ? d.body.trim().length > 0 : plainBody(d).length > 0)
}

/** The start of the text for the lists, without the Markdown marks. */
export function firstWords(body: string, max = 180): string {
  const text = body
    .replace(/^\s*(```|~~~)[\s\S]*?^\s*\1.*$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*(#{1,6}|[-*+]|>|\d+\.)\s+/gm, "")
    .replace(/\*\*|__|`/g, "")
    .replace(/\s+/g, " ")
    .trim()
  return text.length <= max ? text : `${text.slice(0, max).replace(/\s+\S*$/, "")}…`
}

function tagList(tags: string): string[] {
  return tags
    .split(/[,،]/)
    .map((x) => x.trim())
    .filter(Boolean)
}

/** The fields the form writes; any other field of an edited file is kept after them. */
const FORM_FIELDS = ["title", "slug", "date", "tags", "excerpt", "language", "kind"]

/**
 * The whole file for a draft.
 * `slug` is written for a new entry (it equals the file name). When an existing file is edited,
 * `existing` is its frontmatter: its slug is kept as it was and its other fields are kept too.
 */
export function buildPostFile(d: Draft, opts: { slug?: string; existing?: Record<string, unknown> }): string {
  const existing = opts.existing ?? {}
  const slug = opts.slug ?? (typeof existing.slug === "string" && existing.slug ? existing.slug : undefined)
  const excerpt = d.summary.trim() || (d.raw ? "" : firstWords(d.body))
  const rest: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(existing)) if (!FORM_FIELDS.includes(k)) rest[k] = v
  const front = [
    "---",
    `title: ${JSON.stringify(d.title.trim())}`,
    ...(slug ? [`slug: ${JSON.stringify(slug)}`] : []),
    `date: ${JSON.stringify(d.date)}`,
    `tags: ${JSON.stringify(tagList(d.tags))}`,
    `excerpt: ${JSON.stringify(excerpt)}`,
    `language: ${JSON.stringify(d.lang)}`,
    `kind: ${JSON.stringify(d.kind)}`,
    ...(Object.keys(rest).length ? [yaml.dump(rest, { lineWidth: -1 }).trimEnd()] : []),
    "---",
    "",
  ].join("\n")
  const body = d.raw ? d.body.replace(/\r\n/g, "\n").trimEnd() : escapeForMdx(plainBody(d), d.kind)
  return `${front}${body}\n`
}

const str = (v: unknown, fallback = "") => (typeof v === "string" ? v : fallback)

/** Reads a file from content/blog/. Returns null when it has no usable frontmatter. */
export function parsePostFile(fileName: string, text: string): PostFile | null {
  const m = /^﻿?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text)
  if (!m) return null
  let data: unknown
  try {
    data = yaml.load(m[1])
  } catch {
    return null
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) return null
  const fm = data as Record<string, unknown>
  const title = str(fm.title)
  if (!title) return null
  // An unquoted date is read by YAML as a date, not as text.
  const date = fm.date instanceof Date ? fm.date.toISOString().slice(0, 10) : str(fm.date)
  return {
    slug: postSlug(fileName, fm.slug),
    title,
    date,
    // The same defaults as PostFrontmatter in lib/schemas.ts.
    // A file that still carries the removed kind "reading" is an essay, as in the schema.
    kind: fm.kind === "essay" || fm.kind === "reading" ? "essay" : "article",
    lang: fm.language === "ar" ? "ar" : "en",
    tags: Array.isArray(fm.tags) ? fm.tags.filter((x): x is string => typeof x === "string") : [],
    excerpt: str(fm.excerpt),
    data: fm,
    body: text.slice(m[0].length),
  }
}

/**
 * Fills the form from a saved file. When the text cannot be brought back to "as typed" and saved
 * again as exactly the same text, the draft is marked raw and the text is edited as it is.
 */
export function draftFromPost(post: PostFile): Draft {
  const saved = post.body.replace(/\r\n/g, "\n").trim()
  const base: Draft = {
    kind: post.kind,
    lang: post.lang,
    title: post.title,
    body: "",
    summary: post.excerpt,
    tags: post.tags.join(post.lang === "ar" ? "، " : ", "),
    date: /^\d{4}-\d{2}-\d{2}$/.test(post.date) ? post.date : post.date.slice(0, 10),
    raw: false,
  }
  const typed = unescapeForMdx(saved, post.kind)
  const draft: Draft = { ...base, body: typed }
  if (escapeForMdx(plainBody(draft), draft.kind) === saved) return draft
  return { ...base, body: post.body, raw: true }
}
