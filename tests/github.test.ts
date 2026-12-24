import test from "node:test"
import assert from "node:assert/strict"
import { GitHubError, getSettings, putFile } from "../lib/github.ts"

const b64 = (text: string) => Buffer.from(text).toString("base64")
/** GitHub as a list of answers, one per call. */
function answers(...list: [number, unknown][]) {
  globalThis.fetch = (async () => {
    const [status, body] = list.shift()!
    return new Response(JSON.stringify(body), { status })
  }) as typeof fetch
}

test("a save that arrived but whose answer was lost counts as saved", async () => {
  answers([422, { message: "sha wasn't supplied" }], [200, { encoding: "base64", content: `${b64("نص")}\n`, sha: "abc" }])
  assert.equal(await putFile("k", "content/blog/a.mdx", "نص", "m"), "abc")
})

test("a file changed by someone else is never written over", async () => {
  answers([409, {}], [200, { encoding: "base64", content: b64("other"), sha: "abc" }])
  await assert.rejects(putFile("k", "content/blog/a.mdx", "mine", "m", "old"), (e) => e instanceof GitHubError && e.status === 409)
})

test("a damaged settings file is refused, not read as empty", async () => {
  answers([200, { encoding: "base64", content: b64("{ broken"), sha: "abc" }])
  await assert.rejects(getSettings("k"), GitHubError)
})
