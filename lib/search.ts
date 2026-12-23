export interface SearchEntry {
  href: string
  kind: string
  title: string
  text?: string
  /** Searched, never shown. */
  more: string
  lang?: "en" | "ar"
}

/** One spelling for the forms people type: no marks, one alef, ه for ة, ي for ى, lower case. */
export function plain(s: string) {
  return s
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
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
      const all = `${title} ${plain(entry.text ?? "")} ${plain(entry.more)}`
      if (!words.every((w) => all.includes(w))) return { entry, score: 0 }
      return { entry, score: 1 + words.filter((w) => title.includes(w)).length * 2 + (title.startsWith(words[0]) ? 1 : 0) }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.entry)
}
