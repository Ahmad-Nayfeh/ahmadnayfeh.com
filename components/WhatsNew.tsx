"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { motion } from "@/app/ds/tokens"
import { whatsNew } from "@/content/whats-new"
import { t, type Locale } from "@/i18n"

const SEEN = "news.seen"

/**
 * Should this visitor see the news now? Marks the version as seen either way, so it is asked once.
 * Someone here for the first time has missed nothing, so they are not interrupted. Visitors from before
 * this window existed are known only by a choice they saved then (the theme, or the admin key).
 */
function isNews(): boolean {
  try {
    const seen = localStorage.getItem(SEEN)
    const returning = seen !== null || localStorage.getItem("theme") !== null || localStorage.getItem("write.key") !== null
    localStorage.setItem(SEEN, whatsNew.version)
    return returning && seen !== whatsNew.version
  } catch {
    return false // storage blocked: it would appear on every page
  }
}

/** The footer's "What's new" button and its window: a small card in the corner that blocks nothing. */
export default function WhatsNew({ locale }: { locale: Locale }) {
  const d = t(locale).news
  const pathname = usePathname()
  const [state, setState] = useState<"closed" | "open" | "leaving">("closed")
  const button = useRef<HTMLButtonElement>(null)
  const ok = useRef<HTMLButtonElement>(null)
  const byHand = useRef(false)

  useEffect(() => {
    if (pathname.startsWith("/admin")) return
    // After the page has settled, so the window does not compete with it.
    const timer = setTimeout(() => isNews() && setState("open"), 1000)
    return () => clearTimeout(timer)
  }, [pathname])

  useEffect(() => {
    if (state === "leaving") {
      const timer = setTimeout(() => setState("closed"), motion.duration.fast)
      return () => clearTimeout(timer)
    }
    if (state !== "open") return
    // Opened by itself it leaves the focus where the visitor is reading.
    if (byHand.current) ok.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !document.querySelector("dialog[open]") && close()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [state])

  function close() {
    setState("leaving")
    if (byHand.current) button.current?.focus()
    byHand.current = false
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => {
          byHand.current = true
          setState("open")
        }}
        className="link-quiet inline-flex min-h-10 items-center"
      >
        {d.title}
      </button>
      {state !== "closed" && (
        <div className={`no-print fixed inset-x-4 bottom-4 z-toast sm:start-auto sm:w-96 ${state === "leaving" ? "is-leaving pointer-events-none" : ""}`}>
          <div role="dialog" aria-labelledby="news-title" className="on-raised rise-in max-h-[70dvh] overflow-y-auto rounded-sheet bg-ds-raised p-4 text-ds-fg shadow-ds-overlay">
            <h2 id="news-title" className="title">
              {d.title}
            </h2>
            <ul className="mt-3 list-disc space-y-2 ps-4 text-ds-ui text-ds-fg-secondary marker:text-ds-fg-tertiary">
              {whatsNew.items[locale].map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="mt-4 flex justify-end">
              <button ref={ok} type="button" onClick={close} className="btn btn-secondary">
                {d.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
