export interface SearchEntry {
  href: string
  kind: string
  title: string
  text?: string
  /** Searched, never shown. */
  more: string
  /** Searched, and the one that matches is shown under the title. */
  lines?: string[]
  lang?: "en" | "ar"
}

/** One spelling for the forms people type: no marks, one alef, ه for ة, ي for ى, Western digits, lower case. */
export function plain(s: string) {
  return s
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[٠-٩]/g, (n) => String(n.charCodeAt(0) - 0x0660))
}

/**
 * The words of a query, ready to compare. "الصوت" also finds "صوت": the article is dropped when a word
 * of three letters or more is left.
 */
export function queryWords(query: string): string[] {
  return plain(query)
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.replace(/^(?:[وفبك]?ال|لل)(?=[\u0621-\u064A]{3,}$)/, ""))
}

/** Every word must appear somewhere; a match in the title comes first. */
export function search(entries: SearchEntry[], query: string): SearchEntry[] {
  const words = queryWords(query)
  if (words.length === 0) return []
  return entries
    .map((entry) => {
      const title = plain(entry.title)
      const all = plain([entry.title, entry.text, entry.more, ...(entry.lines ?? [])].join(" "))
      if (!words.every((w) => all.includes(w))) return { entry, score: 0 }
      return { entry, score: 1 + words.filter((w) => title.includes(w)).length * 2 + (title.startsWith(words[0]) ? 1 : 0) }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.entry)
}

/** The line that says why an entry was found: the one with most of the words, when the title does not have them. */
export function reason(entry: SearchEntry, query: string): string | null {
  const words = queryWords(query)
  const title = plain(`${entry.title} ${entry.more}`)
  if (words.every((w) => title.includes(w))) return null
  let best: string | null = null
  let most = 0
  for (const line of [entry.text ?? "", ...(entry.lines ?? [])]) {
    const text = plain(line)
    const n = words.filter((w) => text.includes(w)).length
    if (n > most) [best, most] = [line, n]
  }
  return best
}
