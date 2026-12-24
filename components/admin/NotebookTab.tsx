"use client"

import { useState } from "react"
import { GitHubError, deleteFile, explain } from "@/lib/github"
import ConfirmDelete from "./ConfirmDelete"
import { errorBox, setHidden, smallBtn, type Editing, type Entry, type Panel } from "./ui"

const KIND_LABEL = { essay: "مقال أو خاطرة", article: "مقال تقني" } as const

/** Every file of content/blog/, newest first: edit, hide or show, delete. */
export default function NotebookTab({ keyValue, settings, change, notify, entries, entriesProblem, reloadEntries, onEdit }: Panel & { onEdit: (entry: Editing) => void }) {
  const [busy, setBusy] = useState("")
  const [asking, setAsking] = useState<Entry | null>(null)

  async function remove(entry: Entry) {
    setBusy(entry.path)
    try {
      await deleteFile(keyValue, entry.path, entry.sha, `Notebook: delete ${entry.post?.title ?? entry.name}`)
      notify({ text: "حُذف النص. يختفي من الموقع خلال دقيقتين تقريباً." })
    } catch (e) {
      const changed = e instanceof GitHubError && (e.status === 409 || e.status === 422 || e.status === 404)
      notify({ tone: "error", text: changed ? "تغيّر هذا الملف على GitHub، فلم يُحذف. قُرئت القائمة من جديد." : explain(e) })
    } finally {
      setBusy("")
      reloadEntries()
    }
  }

  if (entriesProblem)
    return (
      <div role="alert" className={errorBox}>
        <p>{entriesProblem}</p>
        <button type="button" onClick={reloadEntries} className={`${smallBtn} mt-3`}>
          إعادة المحاولة
        </button>
      </div>
    )
  if (!entries) return <p className="text-ds-body text-ds-fg-secondary">جارٍ قراءة النصوص...</p>
  if (entries.length === 0) return <p className="text-ds-body text-ds-fg-secondary">لا توجد نصوص بعد.</p>

  return (
    <>
      <ul className="space-y-3" data-testid="post-list">
        {entries.map((entry) => {
          const post = entry.post
          const shown = !post || !settings.hidden.posts.includes(post.slug)
          const working = busy === entry.path
          return (
            <li key={entry.path} data-file={entry.name} className="card p-4">
              <h2 dir="auto" lang={post?.lang} className="words text-ds-heading">
                {post?.title ?? entry.name}
              </h2>
              {post ? (
                <p className="mt-1 flex flex-wrap items-center gap-2 text-ds-ui text-ds-fg-secondary">
                  <bdi>{post.date}</bdi>
                  <span>{KIND_LABEL[post.kind]}</span>
                  {!shown && <span className="chip">مخفي</span>}
                </p>
              ) : (
                <p className="mt-1 text-ds-ui text-ds-danger-text">تعذّرت قراءة رأس هذا الملف. تعديله من GitHub مباشرة.</p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                {post && (
                  <>
                    <button type="button" disabled={working} onClick={() => onEdit({ ...entry, post })} className={smallBtn}>
                      تعديل
                    </button>
                    <button
                      type="button"
                      disabled={working}
                      onClick={() => change(setHidden("posts", post.slug, shown), setHidden("posts", post.slug, !shown), shown ? "أُخفي النص من الموقع." : "عاد النص إلى الموقع.")}
                      className={smallBtn}
                    >
                      {shown ? "إخفاء" : "إظهار"}
                    </button>
                  </>
                )}
                <button type="button" disabled={working} onClick={() => setAsking(entry)} className={`${smallBtn} text-ds-danger-text`}>
                  {working ? "جارٍ الحذف..." : "حذف"}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
      {asking && (
        <ConfirmDelete
          title={`حذف «${asking.post?.title ?? asking.name}»؟`}
          body="يُحذف النص من الموقع، ولا يمكن التراجع من هنا. الإخفاء يبقيه."
          onAnswer={(yes) => {
            setAsking(null)
            if (yes) void remove(asking)
          }}
        />
      )}
    </>
  )
}
