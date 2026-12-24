import { execFileSync } from "child_process"
import fs from "fs"
import path from "path"

export interface Release {
  versionName?: string
  versionCode?: number
  url?: string
  size?: number
  sha256?: string
}

/**
 * Reads public/apps/<slug>/latest.json, the file each app's publish script writes
 * and the installed apps read to find updates. `key` is "." when the file describes
 * one release, or the name of an entry ("tv", "mobile", "kit") when it holds several.
 */
export function readRelease(slug: string, key: string): Release | null {
  const file = path.join(process.cwd(), "public", "apps", slug, "latest.json")
  if (!fs.existsSync(file)) return null
  try {
    const data = JSON.parse(fs.readFileSync(file, "utf8"))
    const entry = key === "." ? data : data?.[key]
    return entry && typeof entry === "object" ? (entry as Release) : null
  } catch {
    return null
  }
}

/** File size the way the pages show it, e.g. "4.2 MB". */
export function formatSize(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/**
 * The day an app was last published (its release file, or the version that runs in the browser), from the git history ("2026-12-23T10:00:00+03:00").
 * Null in a copy without history, where every file would seem to be from the last commit.
 */
export function releasedOn(slug: string): string | null {
  if (!dates.has(slug)) dates.set(slug, fromHistory(`public/apps/${slug}/latest.json`, `public/apps/${slug}/app`))
  return dates.get(slug) ?? null
}
const dates = new Map<string, string | null>()

function fromHistory(...paths: string[]): string | null {
  const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim()
  try {
    return git("rev-parse", "--is-shallow-repository") === "false" ? git("log", "-1", "--format=%cI", "--", ...paths) || null : null
  } catch {
    return null
  }
}
