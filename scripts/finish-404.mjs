// Runs after `next build`: GitHub Pages serves out/404.html for unknown addresses. Next writes a bare
// page there (the site has two root layouts), so the designed page /page-not-found/ replaces it.
import { copyFileSync, rmSync } from "node:fs"

copyFileSync("out/page-not-found/index.html", "out/404.html")
rmSync("out/page-not-found", { recursive: true, force: true })
rmSync("out/404", { recursive: true, force: true })
console.log("finish-404: out/404.html is the designed page")
