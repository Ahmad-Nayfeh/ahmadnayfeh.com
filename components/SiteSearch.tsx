"use client"

import { useEffect, useRef, useState } from "react"
import SearchField from "@/components/SearchField"
import { Search, X } from "lucide-react"
import { reason, search, type SearchEntry } from "@/lib/search"
import Words from "@/components/Words"
import { resultsLabel, t, type Locale } from "@/i18n"

/**
 * Search across apps, projects and the notebook, in a dialog. Opens from the header, or with Ctrl K
 * (no single-key shortcut: voice control would trip on it, WCAG 2.1.4). The list is one small file per
 * language, fetched the first time the dialog opens; nothing the visitor types leaves the browser.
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
    if (!dialog.current || document.querySelector("dialog[open]")) return
    dialog.current.showModal()
    input.current?.select()
    load()
  }

  /** Tried when the dialog opens and, if that failed, at each new letter: the connection may be back. */
  const load = () => {
    if (entries || loading.current) return
    loading.current = true
    fetch(`/search/${locale}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((list) => {
        setEntries(list)
        setFailed(false)
      })
      .catch(() => setFailed(true))
      .finally(() => (loading.current = false))
  }
  const openRef = useRef(open)
  openRef.current = open

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "KeyK" && (e.ctrlKey || e.metaKey)) {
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
        <Search size={24} aria-hidden />
      </button>
      <dialog
        ref={dialog}
        aria-label={d.open}
        // A click on the dimmed page (the dialog's own backdrop) closes it.
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        // The arrows walk from the box through the results and back.
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return
          const stops = [input.current!, ...e.currentTarget.querySelectorAll<HTMLElement>("li a")]
          const next = stops[stops.indexOf(document.activeElement as HTMLInputElement) + (e.key === "ArrowDown" ? 1 : -1)]
          e.preventDefault()
          next?.focus()
        }}
        className="dialog on-raised mt-4 sm:mt-16"
      >
        <div className="flex max-h-[80dvh] flex-col p-6">
          <div className="flex flex-wrap items-center gap-2">
            <div className="min-w-0 flex-[1_1_7rem]">
              <SearchField
                inputRef={input}
                aria-label={d.open}
                placeholder={d.hint}
                clearLabel={d.clear}
                value={query}
                onValue={(value) => {
                  setQuery(value)
                  load()
                }}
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
              <X size={24} aria-hidden />
            </button>
          </div>
          <p role="status" className="pt-3 text-ds-ui text-ds-fg-secondary">
            {failed ? d.failed : !asked ? d.start : !entries ? "" : results.length > 0 ? resultsLabel(locale, results.length) : d.none(query.trim())}
          </p>
          {results.length > 0 && (
            <ul className="-mx-3 mt-2 overflow-y-auto px-3">
              {results.map((r) => (
                <li key={r.href}>
                  <a href={r.href} className="row-link -mx-3 block px-3 py-2 focus-visible:-outline-offset-2">
                    <Words lang={r.lang} className="block text-ds-body font-medium">
                      {r.title}
                    </Words>
                    <span className="block text-ds-ui text-ds-fg-secondary">{r.kind}</span>
                    {reason(r, query) && (
                      <Words lang={r.lang} className="line-clamp-2 text-ds-ui text-ds-fg-secondary">
                        {reason(r, query)}
                      </Words>
                    )}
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
