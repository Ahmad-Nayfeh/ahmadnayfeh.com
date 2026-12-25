/**
 * Fetches one of the site's own files, asking up to three times.
 * While a new version is being published a file can be missing for a moment, and the servers and the browser remember
 * that for minutes under its address. So each new try spells the address with one slash more ("/search//ar.json"): the
 * same file, asked for afresh (docs/DECISIONS.md, D-018).
 */
export async function fetchFile(path: string): Promise<Response> {
  const cut = path.lastIndexOf("/")
  for (let extra = 0; ; extra++) {
    try {
      const answer = await fetch(path.slice(0, cut) + "/".repeat(extra) + path.slice(cut), extra ? { cache: "reload" } : undefined)
      if (answer.ok) return answer
      throw new Error(`${path}: ${answer.status}`)
    } catch (e) {
      if (extra === 2) throw e
      await new Promise((next) => setTimeout(next, 400 * (extra + 1)))
    }
  }
}
