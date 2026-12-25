/**
 * The few GitHub calls the admin page (/admin/) makes, from the owner's browser, with the owner's
 * access key. The key is sent only to https://api.github.com and is never logged or shown.
 */
import { parseSettings, serializeSettings, type SiteSettings } from "./settings-shape.ts"

export const REPO = "Ahmad-Nayfeh/ahmadnayfeh.com"
export const BRANCH = "main"
export const ACTIONS_URL = `https://github.com/${REPO}/actions`
/** Where older versions kept the key in the browser. It is read once more and then removed (docs/DECISIONS.md, D-013). */
export const KEY_NAME = "write.key"
export const SETTINGS_PATH = "content/site-settings.json"
export const BLOG_DIR = "content/blog"

const API = `https://api.github.com/repos/${REPO}`

/** GitHub answered, but not with success. */
export class GitHubError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

/** The settings file changed on GitHub since it was read. `fresh` is what it holds now. */
export class SettingsConflict extends Error {
  fresh: RemoteSettings
  constructor(fresh: RemoteSettings) {
    super("settings changed")
    this.fresh = fresh
  }
}

export interface RemoteFile {
  path: string
  sha: string
  text: string
}

export interface RemoteSettings {
  sha: string
  /** The file as parsed JSON, kept so that unknown fields survive a save. */
  raw: unknown
  settings: SiteSettings
}

function toBase64(text: string) {
  const bytes = new TextEncoder().encode(text)
  let bin = ""
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return btoa(bin)
}

function fromBase64(b64: string) {
  const bin = atob(b64.replace(/\s/g, ""))
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return new TextDecoder().decode(bytes)
}

const encodePath = (path: string) => path.split("/").map(encodeURIComponent).join("/")

async function call(key: string, path: string, init: { method?: string; body?: unknown } = {}) {
  const res = await fetch(`${API}${path}`, {
    method: init.method ?? "GET",
    // Always the current state: a remembered answer could carry an old version of a file.
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${key}`,
      Accept: "application/vnd.github+json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  }).catch(() => {
    throw new GitHubError(0, "no answer")
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new GitHubError(res.status, typeof data?.message === "string" ? data.message : "")
  return data
}

/** Checks that the key reaches this repository and may write to it. Throws GitHubError when it may not. */
export async function checkKey(key: string): Promise<void> {
  const repo = await call(key, "")
  if (!repo?.permissions?.push) throw new GitHubError(403, "read-only")
}

export async function getFile(key: string, path: string): Promise<RemoteFile> {
  const data = await call(key, `/contents/${encodePath(path)}?ref=${BRANCH}`)
  if (data?.encoding !== "base64" || typeof data.content !== "string") throw new GitHubError(415, "unreadable")
  return { path, sha: data.sha, text: fromBase64(data.content) }
}

/** The .mdx files of content/blog/. */
export async function listPostFiles(key: string): Promise<{ name: string; path: string; sha: string }[]> {
  const data = await call(key, `/contents/${BLOG_DIR}?ref=${BRANCH}`)
  if (!Array.isArray(data)) return []
  return data
    .filter((f) => f?.type === "file" && typeof f.name === "string" && f.name.endsWith(".mdx"))
    .map((f) => ({ name: f.name as string, path: f.path as string, sha: f.sha as string }))
}

/** Creates the file, or replaces it when `sha` (the version being replaced) is given. Returns the new sha. */
export async function putFile(key: string, path: string, text: string, message: string, sha?: string): Promise<string> {
  return putBase64(key, path, toBase64(text), message, sha)
}

/** The same for a file that is not text; `content` is already in base64. */
export async function putBase64(key: string, path: string, content: string, message: string, sha?: string): Promise<string> {
  try {
    const data = await call(key, `/contents/${encodePath(path)}`, {
      method: "PUT",
      body: { message, content, branch: BRANCH, ...(sha ? { sha } : {}) },
    })
    return data?.content?.sha ?? ""
  } catch (e) {
    // Refused because the file is already there or has changed. When it holds exactly what is being
    // saved, an earlier try did arrive and only its answer was lost: that is a success.
    if (e instanceof GitHubError && (e.status === 409 || e.status === 422)) {
      const there = await call(key, `/contents/${encodePath(path)}?ref=${BRANCH}`).catch(() => null)
      if (there?.encoding === "base64" && typeof there.content === "string" && there.content.replace(/\s/g, "") === content) return there.sha
    }
    throw e
  }
}

export async function deleteFile(key: string, path: string, sha: string, message: string): Promise<void> {
  try {
    await call(key, `/contents/${encodePath(path)}`, { method: "DELETE", body: { message, sha, branch: BRANCH } })
  } catch (e) {
    // Already gone: an earlier try did arrive and only its answer was lost.
    if (!(e instanceof GitHubError && e.status === 404)) throw e
  }
}

/** The settings file as it is on GitHub now (not the copy the site was built with). */
export async function getSettings(key: string): Promise<RemoteSettings> {
  const file = await getFile(key, SETTINGS_PATH)
  let raw: unknown
  try {
    raw = JSON.parse(file.text)
  } catch {
    // Never read as empty: the next save would then show everything that is hidden.
    throw new GitHubError(415, "broken settings")
  }
  return { sha: file.sha, raw, settings: parseSettings(raw) }
}

/**
 * Changes the settings file in one commit: reads the current file, applies `change` to it, writes it.
 * With `baseSha`, refuses when the file is no longer the version the user was looking at.
 * Throws SettingsConflict (with the current file) when someone else changed it first.
 */
export async function saveSettings(key: string, change: (current: SiteSettings) => SiteSettings, message: string, baseSha?: string): Promise<RemoteSettings> {
  const current = await getSettings(key)
  if (baseSha && current.sha !== baseSha) throw new SettingsConflict(current)
  const text = serializeSettings(change(current.settings), current.raw)
  // Nothing to change (a tap and its undo): no commit, no new build.
  if (text === serializeSettings(current.settings, current.raw)) return current
  try {
    const sha = (await putFile(key, SETTINGS_PATH, text, message, current.sha)) || (await getSettings(key)).sha
    const raw = JSON.parse(text)
    return { sha, raw, settings: parseSettings(raw) }
  } catch (e) {
    if (e instanceof GitHubError && (e.status === 409 || e.status === 422)) throw new SettingsConflict(await getSettings(key))
    throw e
  }
}

export interface LastPublish {
  state: "running" | "done" | "failed"
  at: string
  url: string
}

/** The last publish of the site. The list is public, so the key is not sent. */
export async function lastPublish(): Promise<LastPublish | null> {
  const res = await fetch(`${API}/actions/workflows/deploy.yml/runs?branch=${BRANCH}&per_page=10`, { cache: "no-store" })
  if (!res.ok) throw new GitHubError(res.status, "")
  const { workflow_runs: runs = [] } = await res.json()
  // A cancelled run was replaced by a newer one.
  const run = runs.find((r: { conclusion: string | null }) => r.conclusion !== "cancelled" && r.conclusion !== "skipped")
  if (!run) return null
  return { state: run.status !== "completed" ? "running" : run.conclusion === "success" ? "done" : "failed", at: run.updated_at, url: run.html_url }
}

/** A plain Arabic sentence for a failed call. */
export function explain(e: unknown): string {
  if (e instanceof GitHubError) {
    if (e.status === 0) return "تعذّر الاتصال بـ GitHub. يلزم اتصال بالإنترنت، ثم إعادة المحاولة."
    if (e.status === 401) return "لم يقبل GitHub المفتاح. إمّا أنه غير صحيح أو أن مدته انتهت. الحل إنشاء مفتاح جديد ولصقه."
    if (e.status === 403 && e.message === "read-only") return "هذا المفتاح يقرأ المستودع ولا يستطيع الكتابة فيه. يجب أن تكون صلاحية Contents هي Read and write."
    if (e.status === 403) return "رفض GitHub الطلب. قد لا يملك المفتاح صلاحية الكتابة، أو كثرت الطلبات وتلزم إعادة المحاولة بعد دقائق."
    if (e.status === 404) return "لم يجد GitHub المطلوب. يجب أن يكون المفتاح منشأً للمستودع ahmadnayfeh.com."
    if (e.message === "broken settings") return "ملف الإعدادات على GitHub تالف، فلم يُقرأ ولم يُحفظ شيء حتى لا يظهر المخفي. الحل إرجاع نسخته السابقة من سجل الملف content/site-settings.json."
    if (e.status === 429) return "كثرت الطلبات على GitHub. تلزم إعادة المحاولة بعد دقائق."
    if (e.status >= 500) return "العطل عند GitHub نفسه، وليس في الاتصال ولا في المفتاح. تلزم إعادة المحاولة بعد دقائق."
    return `تعذّر إتمام الطلب (رمز GitHub ${e.status}).`
  }
  return "حدث خطأ في اللوحة نفسها، وليس في الاتصال. الحل إعادة تحميل الصفحة."
}
