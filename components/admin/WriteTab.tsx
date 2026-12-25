"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { Eye, ImagePlus } from "lucide-react"
import { BLOG_DIR, GitHubError, explain, putBase64, putFile } from "@/lib/github"
import { buildPostFile, draftFromPost, draftHasText, emptyDraft, fileSlug, type Draft, type Kind, type Lang } from "@/lib/notebook-file"
import { readPicture } from "@/lib/picture"
import DateField from "./DateField"
import { DRAFT_NAME, editPicturesName, forgetEdit, keepEdit, loadDraft, loadEdit } from "./draft"
import { field, hint, labelCls, smallBtn, type Editing, type Panel } from "./ui"

const Preview = dynamic(() => import("./Preview"), { ssr: false, loading: () => <p className={hint}>...</p> })

const KINDS: { id: Kind; label: string; hint: string }[] = [
  { id: "essay", label: "مقال أو خاطرة", hint: "رأي أو تأمّل" },
  { id: "article", label: "مقال تقني", hint: "شرح أو تجربة هندسية" },
]

/** Its pictures, apart from the text: they are large, and the text must be kept even when they do not fit. */
const PICTURES_NAME = "admin.draft.pictures"
const ALT = "وصف الصورة"

function keep(name: string, value: unknown) {
  try {
    localStorage.setItem(name, JSON.stringify(value))
  } catch {
    /* storage blocked or full */
  }
}

function loadPictures(name = PICTURES_NAME): Record<string, string> {
  try {
    const saved = JSON.parse(localStorage.getItem(name) ?? "null")
    return saved && typeof saved === "object" ? saved : {}
  } catch {
    return {}
  }
}

/** The writing form: a new notebook entry, or an existing one opened from the notebook list. */
export default function WriteTab({
  keyValue,
  editing,
  onStopEditing,
  onSaved,
  notify,
}: Panel & {
  editing: Editing | null
  onStopEditing: () => void
  onSaved: () => void
}) {
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [saving, setSaving] = useState(false)
  const [problem, setProblem] = useState("")
  const [preview, setPreview] = useState(false)
  /** Changes to a published entry, kept from an earlier visit, are in the form. */
  const [restored, setRestored] = useState(false)
  /** Pictures added here and not yet on the site: address on the site → content (base64). */
  const [pictures, setPictures] = useState<Record<string, string>>({})
  const body = useRef<HTMLTextAreaElement>(null)
  /** The file name of a new entry, kept while it is tried again: an Arabic title gets the time in its name, so a try whose answer was lost would be published twice. */
  const tried = useRef<{ entry: string; slug: string } | null>(null)
  const set = <K extends keyof Draft>(name: K, value: Draft[K]) => setDraft((d) => ({ ...d, [name]: value }))

  // Opening an entry fills the form from it, or from the changes to it that were never saved; leaving it brings back the unfinished new entry.
  useEffect(() => {
    const kept = editing && loadEdit(editing)
    setRestored(Boolean(kept))
    setDraft(editing ? (kept ?? draftFromPost(editing.post)) : loadDraft())
    setPictures(editing ? (kept ? loadPictures(editPicturesName(editing.path)) : {}) : loadPictures())
    setProblem("")
  }, [editing])

  useEffect(() => {
    if (!editing) keep(DRAFT_NAME, draft)
  }, [draft, editing])

  useEffect(() => {
    if (!editing) keep(PICTURES_NAME, pictures)
  }, [pictures, editing])

  // Written only when the form changes, so that opening an entry never overwrites what is kept for it.
  const lastEdit = useRef<{ editing: Editing; draft: Draft } | null>(null)
  useEffect(() => {
    if (!editing) {
      lastEdit.current = null
      return
    }
    const before = lastEdit.current
    lastEdit.current = { editing, draft }
    // The first pass after opening still holds the form of before.
    if (before?.editing !== editing) return
    if (JSON.stringify(draft) === JSON.stringify(draftFromPost(editing.post))) forgetEdit(editing.path)
    else {
      keepEdit(editing, draft)
      keep(editPicturesName(editing.path), pictures)
    }
  }, [draft, pictures, editing])

  // The same form in a second window: what is typed there appears here, so neither writes an old text over a newer one.
  useEffect(() => {
    if (editing) return
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === DRAFT_NAME) setDraft(loadDraft())
      if (e.key === null || e.key === PICTURES_NAME) setPictures(loadPictures())
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [editing])

  /** Puts the picture where the cursor is, with its description selected, ready to be typed over. */
  async function addPicture(file: File | undefined) {
    const area = body.current
    if (!file || !area) return
    setProblem("")
    try {
      const { path, base64 } = await readPicture(file, draft.date)
      const before = area.value.slice(0, area.selectionStart).trimEnd()
      const after = area.value.slice(area.selectionEnd).trimStart()
      const start = before ? `${before}\n\n` : ""
      // At once, because the new text moves the cursor to its end.
      flushSync(() => {
        setPictures((p) => ({ ...p, [path]: base64 }))
        set("body", `${start}![${ALT}](${path})\n\n${after}`)
      })
      area.focus()
      area.setSelectionRange(start.length + 2, start.length + 2 + ALT.length)
    } catch {
      setProblem("تعذّرت قراءة هذه الصورة. الصيغ المقبولة: JPG و PNG و WebP.")
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (!draftHasText(draft)) {
      setProblem("العنوان والنص مطلوبان.")
      return
    }
    const title = draft.title.trim()
    setSaving(true)
    setProblem("")
    try {
      // Pictures first, so that the piece never points at one that is missing. Those taken out of the text are left out.
      for (const [path, base64] of Object.entries(pictures)) {
        if (!draft.body.includes(path)) continue
        await putBase64(keyValue, `public${path}`, base64, `Notebook: picture for ${title}`)
        setPictures(({ [path]: _done, ...rest }) => rest)
      }
      let slug: string
      if (editing) {
        await putFile(keyValue, editing.path, buildPostFile(draft, { existing: editing.post.data }), `Notebook: edit ${title}`, editing.sha)
        slug = editing.post.slug
        forgetEdit(editing.path)
      } else {
        const entry = JSON.stringify([title, draft.kind, draft.date])
        if (tried.current?.entry !== entry) tried.current = { entry, slug: fileSlug(title, draft.kind, draft.date) }
        slug = tried.current.slug
        await putFile(keyValue, `${BLOG_DIR}/${slug}.mdx`, buildPostFile(draft, { slug }), `Notebook: ${title}`)
        tried.current = null
        try {
          localStorage.removeItem(DRAFT_NAME)
        } catch {
          /* storage blocked */
        }
      }
      notify({
        text: `${editing ? "حُفظ التعديل" : "نُشر النص"}. يظهر على الموقع خلال دقيقتين تقريباً.`,
        link: { href: `${draft.lang === "ar" ? "/ar" : ""}/notebook/${slug}/`, label: "صفحة النص" },
      })
      setDraft(emptyDraft())
      setPictures({})
      setPreview(false)
      onSaved()
    } catch (err) {
      let text = explain(err)
      if (err instanceof GitHubError && (err.status === 409 || err.status === 422)) {
        text = editing
          ? "تغيّر هذا الملف على GitHub بعد فتحه هنا، فلم يُحفظ. الحل نسخ النص، ثم فتح الملف من جديد من «نصوص الدفتر»."
          : "يوجد نص بهذا الاسم في هذا التاريخ. يلزم تغيير العنوان قليلاً."
      }
      setProblem(text)
    } finally {
      setSaving(false)
    }
  }

  const dir = draft.lang === "ar" ? "rtl" : "ltr"
  return (
    <form onSubmit={save} className="space-y-8">
      {editing && (
        <div className="flex flex-wrap items-center justify-between gap-3 card p-4">
          <p className="text-ds-body">
            النص المفتوح للتعديل: <strong dir="auto">{editing.post.title}</strong>
          </p>
          <button
            type="button"
            onClick={() => {
              forgetEdit(editing.path)
              onStopEditing()
            }}
            className={smallBtn}
          >
            إلغاء التعديل
          </button>
          {restored && (
            <div role="status" className="flex w-full flex-wrap items-center justify-between gap-3">
              <p className={hint}>في النموذج تعديلات سابقة لم تُحفظ على الموقع.</p>
              <button
                type="button"
                onClick={() => {
                  setDraft(draftFromPost(editing.post))
                  setPictures({})
                  setRestored(false)
                }}
                className={smallBtn}
              >
                العودة إلى النص المنشور
              </button>
            </div>
          )}
        </div>
      )}

      <fieldset>
        <legend className={labelCls}>النوع</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {KINDS.map((k) => (
            <label
              key={k.id}
              className={`cursor-pointer rounded-card p-4 transition-colors duration-base has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ds-ring ${draft.kind === k.id ? "bg-ds-accent-soft text-ds-accent-text" : "bg-ds-surface hover:bg-ds-sunken"}`}
            >
              <input type="radio" name="kind" value={k.id} checked={draft.kind === k.id} onChange={() => set("kind", k.id)} className="sr-only" />
              <span className="block text-ds-body font-semibold">{k.label}</span>
              <span className="mt-1 block text-ds-ui text-ds-fg-secondary">{k.hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={labelCls}>لغة النص</legend>
        <div className="flex gap-2">
          {(["ar", "en"] as Lang[]).map((l) => (
            <label
              key={l}
              className={`inline-flex min-h-12 cursor-pointer items-center rounded-control px-6 text-ds-label transition-colors duration-base has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ds-ring ${
                draft.lang === l ? "bg-ds-accent-soft text-ds-accent-text" : "bg-ds-surface hover:bg-ds-hover"
              }`}
            >
              <input type="radio" name="lang" value={l} checked={draft.lang === l} onChange={() => set("lang", l)} className="sr-only" />
              {l === "ar" ? "العربية" : "English"}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="admin-title" className={labelCls}>
          العنوان
        </label>
        <input id="admin-title" dir={dir} lang={draft.lang} value={draft.title} onChange={(e) => set("title", e.target.value)} className={field} />
      </div>

      <div>
        <label htmlFor="admin-body" className={labelCls}>
          النص
        </label>
        <textarea
          id="admin-body"
          ref={body}
          dir={draft.raw ? "ltr" : dir}
          lang={draft.lang}
          rows={16}
          value={draft.body}
          onChange={(e) => set("body", e.target.value)}
          className={`${field} ${draft.raw ? "font-mono text-ds-ui" : ""}`}
        />
        {draft.raw ? (
          <p className={hint}>هذا النص مكتوب بصيغة MDX (فيه صور أو معادلات أو عناصر خاصة)، فيُعرض هنا ويُحفظ كما هو تماماً. التعديل للكلمات وحدها، دون الرموز.</p>
        ) : (
          <p className={hint}>
            بين الفقرات سطر فارغ. ويمكن استخدام صيغة Markdown: <bdi>**غامق**</bdi>، <bdi>## عنوان</bdi>، <bdi>- قائمة</bdi>.
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          <label className={`${smallBtn} cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ds-ring`}>
            <ImagePlus size={16} aria-hidden /> إضافة صورة
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                void addPicture(e.target.files?.[0])
                e.target.value = ""
              }}
            />
          </label>
          <button type="button" aria-expanded={preview} aria-controls="admin-preview" onClick={() => setPreview((v) => !v)} className={smallBtn}>
            <Eye size={16} aria-hidden /> {preview ? "إخفاء المعاينة" : "معاينة"}
          </button>
        </div>
        <div id="admin-preview" className="mt-4" hidden={!preview}>
          {preview && <Preview draft={draft} pictures={pictures} />}
        </div>
      </div>

      <div>
        <label htmlFor="admin-summary" className={labelCls}>
          ملخص في سطر (اختياري)
        </label>
        <input id="admin-summary" dir={dir} lang={draft.lang} value={draft.summary} onChange={(e) => set("summary", e.target.value)} className={field} />
        <p className={hint}>يظهر تحت العنوان في قائمة الدفتر. وعند تركه فارغاً يُؤخذ من أول النص.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="admin-tags" className={labelCls}>
            المواضيع، بينها فواصل (اختياري)
          </label>
          <input id="admin-tags" dir={dir} lang={draft.lang} value={draft.tags} onChange={(e) => set("tags", e.target.value)} className={field} />
        </div>
        <div>
          <DateField id="admin-date" label="التاريخ" value={draft.date} onValue={(day) => set("date", day)} />
        </div>
      </div>

      {problem && (
        <p role="alert" className="rounded-card bg-ds-danger-soft p-4 text-ds-body text-ds-danger-text">
          {problem}
        </p>
      )}

      <button type="submit" disabled={saving} className="btn btn-primary w-full sm:w-auto">
        {saving ? "جارٍ الحفظ..." : editing ? "حفظ التعديل" : "نشر"}
      </button>
    </form>
  )
}
