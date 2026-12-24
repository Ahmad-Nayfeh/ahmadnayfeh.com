"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ArrowRight, ChevronLeft, FileText, House, Server, type LucideIcon } from "lucide-react"
import { explain, getFile, lastPublish, listPostFiles, saveSettings, type LastPublish, type RemoteSettings } from "@/lib/github"
import { parsePostFile } from "@/lib/notebook-file"
import { settingsSaver, type SaverState } from "@/lib/settings-saver"
import { ITEMS, SECTIONS, hashOf, placeOf, type SectionId } from "./map"
import FrontPage from "./FrontPage"
import Home from "./Home"
import KeyPage from "./KeyPage"
import NotebookTab from "./NotebookTab"
import Publishing from "./Publishing"
import ShownList from "./ShownList"
import WriteTab from "./WriteTab"
import { row, type AdminItem, type Editing, type Entry, type Notice, type Panel as PanelProps } from "./ui"

const ICONS: Record<SectionId, LucideIcon> = { home: House, content: FileText, system: Server }

/** The panel: sections at the side on a wide window, one screen at a time on a phone. */
export default function Panel({
  keyValue,
  remote,
  apps,
  projects,
  moved,
  onClose,
}: {
  keyValue: string
  remote: RemoteSettings
  apps: AdminItem[]
  projects: AdminItem[]
  moved: boolean
  onClose: () => void
}) {
  const [place, setPlace] = useState(() => placeOf(window.location.hash))
  const [state, setState] = useState<SaverState>({ settings: remote.settings, phase: "idle" })
  const [notice, setNotice] = useState<Notice | null>(null)
  const [entries, setEntries] = useState<Entry[] | null>(null)
  const [entriesProblem, setEntriesProblem] = useState("")
  const [publish, setPublish] = useState<LastPublish | null>(null)
  const [editing, setEditing] = useState<Editing | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  const saver = useMemo(
    () => settingsSaver(remote, (step) => saveSettings(keyValue, step, "Site settings: what is shown"), setState),
    // One saver for the life of the panel.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  // A place in the panel has an address, so the phone's back button goes back inside it.
  useEffect(() => {
    const onHash = () => {
      setPlace(placeOf(window.location.hash))
      // "Saved" belongs to the screen where it was done.
      setState((s) => (s.phase === "saved" ? { ...s, phase: "idle" } : s))
      window.scrollTo({ top: 0, behavior: "instant" })
      requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }))
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  // Nothing switched is lost when the page is left a second later.
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden" && saver.pending()) void saver.flush()
    }
    const onLeave = (e: BeforeUnloadEvent) => {
      if (saver.pending()) e.preventDefault()
    }
    document.addEventListener("visibilitychange", onHide)
    window.addEventListener("beforeunload", onLeave)
    return () => {
      document.removeEventListener("visibilitychange", onHide)
      window.removeEventListener("beforeunload", onLeave)
      if (saver.pending()) void saver.flush()
    }
  }, [saver])

  const reloadEntries = useCallback(async () => {
    setEntriesProblem("")
    try {
      const files = await listPostFiles(keyValue)
      const out: Entry[] = []
      // A few at a time, so a long notebook does not open dozens of connections at once.
      for (let i = 0; i < files.length; i += 6) {
        out.push(
          ...(await Promise.all(
            files.slice(i, i + 6).map(async (f) => {
              const file = await getFile(keyValue, f.path)
              return { name: f.name, path: f.path, sha: file.sha, post: parsePostFile(f.name, file.text) }
            }),
          )),
        )
      }
      out.sort((a, b) => (Date.parse(b.post?.date ?? "") || 0) - (Date.parse(a.post?.date ?? "") || 0) || a.name.localeCompare(b.name))
      setEntries(out)
    } catch (e) {
      setEntriesProblem(explain(e))
    }
  }, [keyValue])

  const refreshPublish = useCallback(() => {
    // Only a note about the site: the panel works without it.
    lastPublish()
      .then(setPublish)
      .catch(() => {})
  }, [])

  useEffect(() => {
    void reloadEntries()
    refreshPublish()
  }, [reloadEntries, refreshPublish])

  useEffect(() => {
    if (state.phase === "failed") setNotice({ tone: "error", text: `لم يُحفظ التغيير. ${explain(state.error)}` })
  }, [state])

  const props: PanelProps = {
    keyValue,
    apps,
    projects,
    settings: state.settings,
    change: (step, undo, text) => {
      saver.change(step)
      setNotice({
        text,
        undo: () => {
          saver.change(undo)
          setNotice(null)
        },
      })
    },
    notify: setNotice,
    entries,
    entriesProblem,
    reloadEntries: () => void reloadEntries(),
    publish,
    refreshPublish,
  }

  const { section, item } = place
  const sectionName = SECTIONS.find((s) => s.id === section)!.ar
  const title = item?.address === "admin/content/write" && editing ? "تعديل نص" : (item?.ar ?? (section === "home" ? "لوحة الإدارة" : sectionName))
  const saving = { idle: "", waiting: "جارٍ الحفظ...", saving: "جارٍ الحفظ...", saved: "حُفظ. يظهر على الموقع خلال دقيقتين تقريباً.", failed: "" }[state.phase]

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-[calc(var(--ds-space-12)*5)_minmax(0,var(--ds-size-content-max))]">
      <nav aria-label="أقسام لوحة الإدارة" className="hidden md:block">
        <ul className="sticky top-24 space-y-1">
          {SECTIONS.map((s) => {
            const Icon = ICONS[s.id]
            return (
              <li key={s.id}>
                <a href={hashOf(s.id)} aria-current={section === s.id ? "true" : undefined} className={`row-link ${row} ${section === s.id ? "bg-ds-selected font-medium" : ""}`}>
                  <Icon size={20} aria-hidden /> {s.ar}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="min-w-0">
        {(item || section !== "home") && (
          <a href={hashOf(item ? section : "home")} className={`link-quiet mb-2 inline-flex min-h-12 items-center gap-2 text-ds-ui ${item ? "" : "md:hidden"}`}>
            <ArrowRight size={16} aria-hidden /> {item ? sectionName : "لوحة الإدارة"}
          </a>
        )}
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 ref={heading} tabIndex={-1} className="title-page outline-none">
            {title}
          </h1>
          <p role="status" className="text-ds-ui text-ds-fg-secondary">
            {saving}
          </p>
        </div>

        {section === "home" && <Home {...props} moved={moved} />}
        {section === "home" && (
          <ul className="card mt-6 py-1 md:hidden">
            {SECTIONS.filter((s) => s.id !== "home").map((s) => (
              <LinkRow key={s.id} href={hashOf(s.id)} icon={ICONS[s.id]} title={s.ar} />
            ))}
          </ul>
        )}
        {section !== "home" && !item && (
          <ul className="card py-1">
            {ITEMS.filter((i) => i.section === section).map((i) => (
              <LinkRow key={i.address} href={hashOf(i.address)} title={i.ar} about={i.about} />
            ))}
          </ul>
        )}
        {/* The writing form stays alive, so that a look elsewhere does not lose what was typed. */}
        <div hidden={item?.address !== "admin/content/write"}>
          <WriteTab
            {...props}
            editing={editing}
            onStopEditing={() => setEditing(null)}
            onSaved={() => {
              setEditing(null)
              void reloadEntries()
            }}
          />
        </div>
        {item?.address === "admin/content/notebook" && (
          <NotebookTab
            {...props}
            onEdit={(entry) => {
              setEditing(entry)
              window.location.hash = hashOf("admin/content/write")
            }}
          />
        )}
        {item?.address === "admin/content/apps" && <ShownList {...props} list="apps" items={apps} />}
        {item?.address === "admin/content/projects" && <ShownList {...props} list="projects" items={projects} />}
        {item?.address === "admin/content/front" && <FrontPage {...props} />}
        {item?.address === "admin/system/publishing" && <Publishing {...props} />}
        {item?.address === "admin/system/key" && <KeyPage {...props} onClose={onClose} />}
      </div>

      <Snackbar notice={notice} onDone={() => setNotice(null)} />
    </div>
  )
}

function LinkRow({ href, icon: Icon, title, about }: { href: string; icon?: LucideIcon; title: string; about?: string }) {
  return (
    <li>
      <a href={href} className={`row-link ${row}`}>
        {Icon && <Icon size={20} aria-hidden />}
        <span className="min-w-0 flex-1">
          <span className="block">{title}</span>
          {about && <span className="block text-ds-ui text-ds-fg-secondary">{about}</span>}
        </span>
        <ChevronLeft size={20} aria-hidden className="shrink-0 text-ds-fg-tertiary" />
      </a>
    </li>
  )
}

/** One message at a time. It waits while a finger, a pointer or the keyboard is on it. */
function Snackbar({ notice, onDone }: { notice: Notice | null; onDone: () => void }) {
  const [held, setHeld] = useState(false)
  useEffect(() => {
    if (!notice || held || notice.tone === "error") return
    const timer = setTimeout(onDone, notice.undo || notice.link ? 10_000 : 4_000)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notice, held])
  const action = "min-h-10 shrink-0 px-2 font-semibold underline underline-offset-4"
  return (
    <div role="status" className="pointer-events-none fixed inset-x-3 bottom-2 z-toast flex justify-center">
      {notice && (
        <div
          id="admin-status"
          data-tone={notice.tone ?? "ok"}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
          className="snackbar pointer-events-auto"
        >
          <span className="min-w-0 flex-1 py-2">{notice.text}</span>
          {notice.undo && (
            <button type="button" onClick={notice.undo} className={action}>
              تراجع
            </button>
          )}
          {notice.link && (
            <a href={notice.link.href} onClick={onDone} className={`${action} inline-flex items-center`}>
              {notice.link.label}
            </a>
          )}
          {notice.tone === "error" && (
            <button type="button" onClick={onDone} className={action}>
              حسناً
            </button>
          )}
        </div>
      )}
    </div>
  )
}
