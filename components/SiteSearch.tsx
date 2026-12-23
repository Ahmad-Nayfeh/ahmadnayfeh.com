"use client"

import { useEffect, useRef, useState } from "react"
import { Search, X } from "lucide-react"
import { search, type SearchEntry } from "@/lib/search"
import { dirOf, resultsLabel, t, type Locale } from "@/i18n"

/**
 * Search across apps, projects and the notebook, in a dialog. Opens from the header, or with "/" or
 * Ctrl K. The list is one small file per language, fetched the first time the dialog opens; nothing
 * the visitor types leaves the browser.
 */
export default function SiteSearch({ locale }: { locale: Locale }) {
  const d = t(locale).search
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const loading = useRef(false)
  const [entries, setEntries] = useState<SearchEntry[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState("")

  const open = () => {
    if (!dialog.current || dialog.current.open) return
    dialog.current.showModal()
    input.current?.select()
    if (entries || loading.current) return
    loading.current = true
    setFailed(false)
    fetch(`/search/${locale}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setEntries)
      .catch(() => setFailed(true))
      .finally(() => (loading.current = false))
  }
  const openRef = useRef(open)
  openRef.current = open

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))
      if ((e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) || (e.code === "KeyK" && (e.ctrlKey || e.metaKey))) {
        e.preventDefault()
        openRef.current()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const results = entries ? search(entries, query) : []
  const asked = query.trim() !== ""

  return (
    <>
      <button type="button" onClick={open} className="btn btn-icon" aria-label={d.open} title={d.open}>
        <Search size={20} aria-hidden />
      </button>
      <dialog
        ref={dialog}
        aria-label={d.open}
        // A click on the dimmed page (the dialog's own backdrop) closes it.
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="on-raised mx-auto mt-4 w-[calc(100%-2rem)] max-w-[40rem] rounded-sheet bg-ds-raised p-0 text-ds-fg shadow-ds-overlay backdrop:bg-ds-scrim sm:mt-24"
      >
        <div className="flex max-h-[80dvh] flex-col p-4">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search size={20} aria-hidden className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ds-fg-tertiary" />
              <input
                ref={input}
                type="search"
                className="field ps-10"
                aria-label={d.open}
                placeholder={d.hint}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  // In a search box Escape first empties it; here it always closes.
                  if (e.key === "Escape") {
                    e.preventDefault()
                    dialog.current?.close()
                  }
                  if (e.key === "Enter" && results[0]) window.location.href = results[0].href
                }}
              />
            </div>
            <button type="button" onClick={() => dialog.current?.close()} className="btn btn-icon" aria-label={d.close}>
              <X size={20} aria-hidden />
            </button>
          </div>
          <p role="status" className="px-3 pt-3 text-ds-ui text-ds-fg-secondary">
            {failed ? d.failed : !asked ? d.start : !entries ? "" : results.length > 0 ? resultsLabel(locale, results.length) : d.none}
          </p>
          {results.length > 0 && (
            <ul className="mt-2 overflow-y-auto">
              {results.map((r) => (
                <li key={r.href}>
                  <a href={r.href} className="row-link block px-3 py-3 focus-visible:-outline-offset-2">
                    <span lang={r.lang} dir={r.lang ? dirOf(r.lang) : undefined} className="block text-ds-body font-medium">
                      {r.title}
                    </span>
                    <span className="block text-ds-ui text-ds-fg-secondary">{r.kind}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  )
}
