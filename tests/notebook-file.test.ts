import test from "node:test"
import assert from "node:assert/strict"
import { buildPostFile, draftFromPost, draftHasText, emptyDraft, fileSlug, parsePostFile, type Kind } from "../lib/notebook-file.ts"

const HARD = `سعر النسخة $5 وسعر الأخرى $10 فقط.

import هذه كلمة عادية {قوس} و <وسم> و a < b و &amp;
export سطر

شرطة \\ و\`كود {x} $y$\` ثم \\{ و \\\\{ و \\$

\`\`\`js
const a = {b: "$1"} // <x>
\`\`\`

معادلة $x_{n} < \\frac{1}{2}$ هنا

$$
y_{k} < {3}
$$`

const draft = (kind: Kind) => ({ ...emptyDraft(), kind, title: `عنوان "مقتبس" \\ و: نقطتان #`, body: HARD, tags: "أ، ب, c" })
const file = (kind: Kind) => buildPostFile(draft(kind), { slug: "2026-01-01-x" })

for (const kind of ["essay", "article"] as const) {
  test(`${kind}: what was typed comes back, and saving it again changes nothing`, () => {
    const post = parsePostFile("2026-01-01-x.mdx", file(kind))
    assert.ok(post)
    const back = draftFromPost(post)
    assert.equal(back.raw, false)
    assert.equal(back.body.trim(), HARD)
    assert.equal(back.title, draft(kind).title)
    assert.deepEqual(post.tags, ["أ", "ب", "c"])
    assert.equal(buildPostFile(back, { existing: post.data }), file(kind))
  })
}

test("signs that start code are escaped, code is left alone", () => {
  const text = file("essay")
  assert.ok(text.includes("\\{قوس\\} و \\<وسم>"))
  assert.ok(text.includes("`كود {x} $y$`"))
  assert.ok(text.includes('const a = {b: "$1"} // <x>'))
  assert.ok(text.includes("&#105;mport"))
})

test('"$" is money in an essay and a formula in an article', () => {
  assert.ok(file("essay").includes("$x_\\{n\\}".replace("$", "\\$")))
  assert.ok(file("article").includes("$x_{n} < \\frac{1}{2}$"))
})

test("the automatic summary has no Markdown marks and ends at a word", () => {
  const body = "## عنوان\n\n![صورة](/a.webp)\n\n- **غامق** و[رابط](https://example.com)\n\n" + "كلمة ".repeat(80)
  const post = parsePostFile("x.mdx", buildPostFile({ ...emptyDraft(), title: "ع", body }, { slug: "x" }))
  assert.match(post!.excerpt, /^عنوان غامق ورابط كلمة/)
  assert.match(post!.excerpt, /كلمة…$/)
})

test("fields the form does not know are kept", () => {
  const post = parsePostFile("a.mdx", '---\ntitle: T\ndate: 2025-05-02\nfeatured: true\nslug: old\n---\nText\n')!
  assert.equal(post.date, "2025-05-02")
  assert.equal(post.slug, "old")
  assert.match(buildPostFile(draftFromPost(post), { existing: post.data }), /featured: true/)
})

test("a broken file is refused, not guessed", () => {
  for (const bad of ["no front", "---\ntitle: [\n---\nx", "---\ndate: 2025-01-01\n---\nx"]) assert.equal(parsePostFile("a.mdx", bad), null)
})

test("addresses are Latin; an Arabic title gets the kind and the time", () => {
  assert.equal(fileSlug("Hello, World!", "essay", "2026-01-02"), "2026-01-02-hello-world")
  assert.match(fileSlug("تجربة", "essay", "2026-01-02"), /^2026-01-02-essay-\d{4}$/)
  assert.equal(draftHasText({ ...emptyDraft(), title: " ", body: "x" }), false)
})
