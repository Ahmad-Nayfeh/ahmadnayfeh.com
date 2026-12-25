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

/** Words that say nothing about what is looked for, in their plain() form. */
const FILLER = new Set("a an the of for to in on with my app بلا بدون دون من في على عن الي مع او هل كيف تطبيق برنامج".split(" "))

/** "ورم" begins a word of "الورم" and "وورم", not of "محرّك يورمه"; "cv" is not in "opencv". */
function begins(text: string, word: string) {
  for (let i = text.indexOf(word); i >= 0; i = text.indexOf(word, i + 1)) {
    const before = text.slice(0, i).match(/[\p{L}\p{N}]*$/u)![0]
    if (/^(?:[وف]?[بكل]?(?:ال)?|[وف]?لل)$/.test(before)) return true
  }
  return false
}

/**
 * Every word must appear somewhere, filler aside; a match in the title comes first. Words are looked for at
 * the start of a word. Only when that finds nothing do letters inside a word count, and only then a word
 * with one letter wrong.
 */
export function search(entries: SearchEntry[], query: string): SearchEntry[] {
  const typed = queryWords(query)
  const telling = typed.filter((w) => !FILLER.has(w))
  const words = telling.length > 0 ? telling : typed
  if (words.length === 0) return []
  const strict = ranked(entries, words, begins)
  if (strict.length > 0) return strict
  const inside = ranked(entries, words, (text, word) => text.includes(word))
  return inside.length > 0 ? inside : ranked(entries, words, near)
}

/** The word with one letter wrong, missing, added or swapped with the next; its first letter has to be right. */
function near(text: string, word: string) {
  if (begins(text, word)) return true
  if (word.length < 5) return false
  return text.split(/[^\p{L}\p{N}]+/u).some((w) => {
    const other = queryWords(w)[0] ?? ""
    if (other[0] !== word[0] || Math.abs(other.length - word.length) > 1) return false
    let i = 0
    while (i < word.length && word[i] === other[i]) i++
    const a = word.slice(i)
    const b = other.slice(i)
    return a.slice(1) === b.slice(1) || a.slice(1) === b || a === b.slice(1) || (a[0] === b[1] && a[1] === b[0] && a.slice(2) === b.slice(2))
  })
}

function ranked(entries: SearchEntry[], words: string[], has: (text: string, word: string) => boolean): SearchEntry[] {
  return entries
    .map((entry) => {
      const title = plain(entry.title)
      const all = plain([entry.title, entry.text, entry.more, ...(entry.lines ?? [])].join(" "))
      if (!words.every((w) => has(all, w))) return { entry, score: 0 }
      const short = plain(`${entry.text ?? ""} ${entry.more}`)
      const inTitle = words.filter((w) => has(title, w)).length
      const inShort = words.filter((w) => has(short, w)).length
      return { entry, score: 1 + inTitle * 4 + inShort * 2 + (title.startsWith(words[0]) ? 1 : 0) }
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
