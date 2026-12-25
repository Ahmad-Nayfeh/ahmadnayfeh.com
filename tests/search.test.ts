import test from "node:test"
import assert from "node:assert/strict"
import { plain, queryWords, reason, search, type SearchEntry } from "../lib/search.ts"

const entries: SearchEntry[] = [
  { href: "/a/", kind: "التطبيقات", title: "مناظرة", text: "نقاش بين اثنين", more: "Munazara", lines: ["بلا إنترنت: يعمل دون اتصال"] },
  { href: "/b/", kind: "Apps", title: "Shasha", text: "TV player", more: "شاشة", lines: ["Sleep timer: turns the picture off", "Subtitles: two at once"] },
]
const found = (q: string) => search(entries, q).map((e) => e.href)

test("Arabic is matched however it is typed", () => {
  assert.equal(plain("مُناظَرة أُخرى"), "مناظره اخري")
  assert.equal(plain("دائمًا ٢٠٢٦"), plain("دائماً 2026"))
  for (const q of ["مناظره", "المناظرة", "مناظرة", "munazara", "انترنت"]) assert.deepEqual(found(q), ["/a/"], q)
  assert.deepEqual(queryWords("والصوت الى"), ["صوت", "الي"])
})

test("every word has to be there", () => {
  assert.deepEqual(found("sleep timer"), ["/b/"])
  assert.deepEqual(found("sleep zebra"), [])
  assert.deepEqual(found("  "), [])
})

test("the line that matches is given, unless the title says it already", () => {
  assert.equal(reason(entries[1], "sleep timer"), "Sleep timer: turns the picture off")
  assert.equal(reason(entries[1], "shasha"), null)
})

test("a word is looked for at the start of a word, and filler does not count", () => {
  const list: SearchEntry[] = [
    { href: "/tool/", kind: "", title: "Edges", more: "OpenCV window" },
    { href: "/cv/", kind: "", title: "CV", more: "resume السيرة" },
    { href: "/wind/", kind: "", title: "Wind power", more: "الورم" },
  ]
  const hits = (q: string) => search(list, q).map((e) => e.href)
  assert.deepEqual(hits("cv"), ["/cv/"])
  assert.deepEqual(hits("ورم"), ["/wind/"])
  assert.deepEqual(hits("wind"), ["/wind/", "/tool/"])
  assert.deepEqual(hits("penc"), ["/tool/"]) // nothing begins with it: letters inside a word count then
  assert.deepEqual(hits("the resume"), ["/cv/"])
})

test("one wrong letter still finds, when nothing is written that way", () => {
  for (const q of ["munazra", "munaazara", "munazaar", "manazara", "مناظره", "منظارة", "المناضرة", "انترنيت"]) assert.deepEqual(found(q), ["/a/"], q)
  for (const q of ["zebra", "sleeping bag", "timr", "monazira", "شاحنة"]) assert.deepEqual(found(q), [], q)
})
