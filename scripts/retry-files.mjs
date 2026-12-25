// Runs after `next build`. In the seconds of a publish a visitor can receive the new page while GitHub's servers
// do not have its new scripts yet. They remember that "not found" for ten minutes, for everyone nearby, and the page
// stands there with dead buttons. Asking for the same address again is no help, nor is a "?" after it (measured on
// 2026-12-25). The same address with a doubled slash (/_next//static/) is a new question to them and gives the same
// file. So each page starts with a few lines that ask again in that way, four times over half a minute, one slash more
// each time. (A letter written as its code, %6C for l, works too, but WebKit turns it back into the letter.)
// They go in after the build because React puts the style sheets, which hold back every script, before its own.
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

function askAgain() {
  addEventListener(
    "error",
    function (event) {
      const old = event.target
      const script = old.tagName === "SCRIPT"
      if (!script && !(old.tagName === "LINK" && old.rel === "stylesheet")) return
      const from = old.dataset.from || old.src || old.href
      const n = +(old.dataset.n || 0)
      if (n > 3 || !/^\/_next\/static\//.test(new URL(from).pathname)) return
      // The loader of the scripts must not hear of it: it would give up. It goes on when the file arrives.
      if (script) event.stopImmediatePropagation()
      setTimeout(function () {
        const next = document.createElement(old.tagName)
        next.dataset.from = from
        next.dataset.n = n + 1
        const address = from.replace("/_next/", "/_next//" + "/".repeat(n))
        if (script) next.src = address
        else {
          next.rel = "stylesheet"
          next.href = address
        }
        // A style sheet keeps its place: the later one wins.
        if (!script && old.parentNode) old.after(next)
        else document.head.append(next)
      }, [300, 3000, 9000, 20000][n])
    },
    true,
  )
}

const code = `<script>(${askAgain.toString().replace(/^\s*\/\/.*$/gm, "").replace(/\n\s*/g, "\n")})()</script>`
let done = 0
for (const name of readdirSync("out", { recursive: true })) {
  if (!name.endsWith(".html")) continue
  const file = join("out", name)
  const html = readFileSync(file, "utf8")
  if (!html.includes('"/_next/static/')) continue
  if (html.split("<head>").length !== 2) throw new Error(`${file}: one <head> was expected`)
  writeFileSync(file, html.replace("<head>", () => `<head>${code}`))
  done++
}
if (!done) throw new Error("retry-files: no page was found")
console.log(`retry-files: ${done} pages ask again for a file that is missing`)
