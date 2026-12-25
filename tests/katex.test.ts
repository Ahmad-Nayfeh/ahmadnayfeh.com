import assert from "node:assert/strict"
import { createRequire } from "node:module"
import { test } from "node:test"

test("the style sheet of the formulas and the code that draws them are the same KaTeX", () => {
  // rehype-katex brings its own copy. From another version the class names differ and formulas fall apart in silence.
  const ours = createRequire(import.meta.url)
  const theirs = createRequire(ours.resolve("rehype-katex"))
  assert.equal(ours("katex/package.json").version, theirs("katex/package.json").version)
})
