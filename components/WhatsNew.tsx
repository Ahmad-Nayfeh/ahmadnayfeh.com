"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { whatsNew } from "@/content/whats-new"
import { t, type Locale } from "@/i18n"

const SEEN = "news.seen"

/**
 * Is there news for this visitor? Someone here for the first time has missed nothing: they are marked as
 * up to date and not interrupted. Visitors from before this window existed are known only by a choice they
 * saved then (the theme, or the admin key), so this must run as the page opens, before they can choose.
 */
function isNews(): boolean {
  try {
    const seen = localStorage.getItem(SEEN)
    if (seen === whatsNew.version) return false
    if (seen !== null || localStorage.getItem("theme") !== null || localStorage.getItem("write.key") !== null) return true
    localStorage.setItem(SEEN, whatsNew.version)
  } catch {
    // storage blocked: it would appear on every page
  }
  return false
}

/** The footer's "What's new" button and its dialog (the design system's, section 21). */
export default function WhatsNew({ locale }: { locale: Locale }) {
  const d = t(locale).news
  const pathname = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const open = () => !dialog.current?.open && dialog.current?.showModal()

  useEffect(() => {
    if (pathname.startsWith("/admin") || !isNews()) return
    // After the page has settled; not on top of the search box or the menu, then the next page shows it.
    const timer = setTimeout(() => {
      if (document.querySelector("dialog[open], #mobile-nav")) return
      localStorage.setItem(SEEN, whatsNew.version)
      dialog.current?.showModal()
    }, 1000)
    return () => clearTimeout(timer)
  }, [pathname])

  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog" className="link-quiet inline-flex min-h-8 items-center">
        {d.title}
      </button>
      <dialog ref={dialog} aria-labelledby="news-title" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="dialog on-raised no-print m-auto">
        <div className="space-y-3 p-6">
          <h2 id="news-title" className="title">
            {d.title}
          </h2>
          <ul className="list-disc space-y-2 ps-4 text-ds-body text-ds-fg-secondary">
            {whatsNew.items[locale].map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="flex justify-end pt-3">
            <button type="button" onClick={() => dialog.current?.close()} className="btn btn-secondary">
              {d.close}
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
