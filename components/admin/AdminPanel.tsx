"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { KEY_NAME, checkKey, explain, getSettings, type RemoteSettings } from "@/lib/github"
import { errorBox, field, hint, labelCls, type AdminItem } from "./ui"

/**
 * The door of the owner's panel.
 *
 * Everything the panel changes is a file in this site's repository, written through GitHub's own API
 * with the owner's key. GitHub checks the key at every single write; this page only asks first, so as
 * not to show a panel that cannot save. The key lives in the memory of this page and nowhere else:
 * the apps published under the same domain could read anything kept in the browser's storage. The
 * browser's own password manager may keep it, which is why this is an ordinary sign-in form.
 *
 * The panel itself is loaded only after GitHub accepted the key. Its wording is Arabic because the
 * owner is the only user.
 */
const Panel = dynamic(() => import("./Panel"), { ssr: false, loading: () => <Waiting /> })

const Waiting = () => (
  <p role="status" className="py-12 text-ds-body text-ds-fg-secondary">
    جارٍ الفتح...
  </p>
)

function oldKey() {
  try {
    return localStorage.getItem(KEY_NAME) ?? ""
  } catch {
    return ""
  }
}

export default function AdminPanel({ apps, projects }: { apps: AdminItem[]; projects: AdminItem[] }) {
  const [input, setInput] = useState("")
  const box = useRef<HTMLInputElement>(null)
  const [checking, setChecking] = useState(false)
  const [problem, setProblem] = useState("")
  /** The key was kept in the browser by an older version of this page. */
  const [moved, setMoved] = useState(false)
  const [open, setOpen] = useState<{ key: string; remote: RemoteSettings } | null>(null)

  useEffect(() => {
    // A password the browser keeps for this address is never handed to a script without a tap.
    void navigator.credentials?.preventSilentAccess?.().catch(() => {})
    const key = oldKey()
    if (key) {
      setInput(key)
      setMoved(true)
    } else if (box.current?.value) {
      // Typed, or filled in by a password manager, before this code had arrived: the button must know of it.
      setInput(box.current.value)
    }
  }, [])

  async function enter(e: React.FormEvent) {
    e.preventDefault()
    const key = input.trim()
    if (!key) return
    setChecking(true)
    setProblem("")
    try {
      await checkKey(key)
      const remote = await getSettings(key)
      setOpen({ key, remote })
      setInput("")
      try {
        localStorage.removeItem(KEY_NAME)
      } catch {
        /* storage blocked: nothing was kept */
      }
    } catch (err) {
      setProblem(explain(err))
    } finally {
      setChecking(false)
    }
  }

  if (open)
    return (
      <Panel
        keyValue={open.key}
        remote={open.remote}
        apps={apps}
        projects={projects}
        moved={moved}
        onClose={() => {
          setOpen(null)
          setMoved(false)
        }}
      />
    )

  return (
    <form onSubmit={enter} className="mx-auto max-w-[var(--ds-size-dialog-max)]">
      <h1 className="title-page">الدخول</h1>
      {/* Password managers file a password under a name. */}
      <input type="text" name="username" autoComplete="username" value="ahmadnayfeh.com" readOnly tabIndex={-1} aria-hidden="true" className="sr-only" />
      <label htmlFor="admin-key" className={`${labelCls} mt-6`}>
        المفتاح
      </label>
      <input ref={box} id="admin-key" name="password" type="password" autoComplete="current-password" dir="ltr" value={input} onChange={(e) => setInput(e.target.value)} className={field} />
      {moved && !problem && <p className={hint}>هذا هو المفتاح الذي كان محفوظاً في المتصفح. بعد الدخول لن يبقى محفوظاً هنا، فيُستحسن قبول عرض المتصفح حفظه مع كلمات المرور.</p>}
      {problem && (
        <p role="alert" className={`${errorBox} mt-4`}>
          {problem}
        </p>
      )}
      <button type="submit" disabled={checking || !input.trim()} className="btn btn-primary mt-4">
        {checking ? "جارٍ التحقق..." : "دخول"}
      </button>

      <details className="mt-8">
        <summary className="min-h-12 cursor-pointer py-3 text-ds-label">إنشاء مفتاح جديد</summary>
        <ol className="list-decimal space-y-2 ps-6 text-ds-body text-ds-fg-secondary">
          <li>
            <a className="font-semibold text-ds-link underline underline-offset-4" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">
              صفحة إنشاء المفتاح في GitHub
            </a>
          </li>
          <li>
            في <bdi>Expiration</bdi>: سنة على الأكثر.
          </li>
          <li>
            في <bdi>Repository access</bdi>: اختيار <bdi>Only select repositories</bdi> ثم المستودع <bdi>ahmadnayfeh.com</bdi> وحده.
          </li>
          <li>
            في <bdi>Repository permissions</bdi>: ضبط <bdi>Contents</bdi> على <bdi>Read and write</bdi>، والباقي كما هو.
          </li>
          <li>
            زر <bdi>Generate token</bdi>، ثم نسخ المفتاح ولصقه هنا. يعرضه GitHub مرة واحدة فقط.
          </li>
        </ol>
      </details>
    </form>
  )
}
