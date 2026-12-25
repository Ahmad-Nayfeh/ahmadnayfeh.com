"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from "lucide-react"
import { dirOf, t, type Locale } from "@/i18n"

/**
 * Opens a page's pictures large, one after the other. It serves every link with `data-zoom`
 * (components/ZoomLink.tsx); without JavaScript those links open the picture file.
 */
export default function Zoom({ locale }: { locale: Locale }) {
  const d = t(locale).zoom
  const rtl = dirOf(locale) === "rtl"
  const dialog = useRef<HTMLDialogElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const [links, setLinks] = useState<HTMLAnchorElement[]>([])
  const [at, setAt] = useState(0)
  /** Width of the enlarged picture; null while it fits the window. */
  const [width, setWidth] = useState<number | null>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-zoom]")
      if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      const all = [...document.querySelectorAll<HTMLAnchorElement>("main a[data-zoom]")]
      setLinks(all)
      setAt(all.indexOf(link))
      setWidth(null)
      dialog.current?.showModal()
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  const go = (step: number) => {
    const next = at + step
    if (next < 0 || next >= links.length) return
    setAt(next)
    setWidth(null)
  }

  /** Enlarges around the point that was pressed, or around the middle. */
  const toggle = (x = 0.5, y = 0.5) => {
    const img = box.current?.querySelector("img")
    if (!img) return
    if (width) return setWidth(null)
    setWidth(Math.max(img.naturalWidth, img.clientWidth * 2))
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const b = box.current!.getBoundingClientRect()
        const i = img.getBoundingClientRect()
        box.current!.scrollBy({ left: i.left + i.width * x - (b.left + b.width / 2), top: i.top + i.height * y - (b.top + b.height / 2), behavior: "instant" })
      }),
    )
  }

  const link = links[at]
  // A chart with its own drawing for the phone opens large in that drawing (components/Picture.tsx).
  const src = link?.querySelector<HTMLImageElement>("picture img")?.currentSrc || link?.href
  const alt = link?.querySelector("img")?.alt ?? ""
  const Back = rtl ? ArrowRight : ArrowLeft
  const Next = rtl ? ArrowLeft : ArrowRight

  return (
    <dialog
      ref={dialog}
      aria-label={d.title}
      // The page stays where the visitor stopped looking.
      onClose={() => link?.focus()}
      onKeyDown={(e) => {
        if (width || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return
        e.preventDefault()
        go((e.key === "ArrowRight") === !rtl ? 1 : -1)
      }}
      className="on-raised no-print m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-ds-raised p-0 text-ds-fg"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-1 px-4 py-2">
          <button type="button" onClick={() => dialog.current?.close()} className="btn btn-icon -ms-2" aria-label={d.close} title={d.close}>
            <X size={20} aria-hidden />
          </button>
          {links.length > 1 && (
            <span dir="ltr" className="flex-1 text-center text-ds-ui text-ds-fg-secondary">
              {at + 1} / {links.length}
            </span>
          )}
          <button type="button" onClick={() => toggle()} className="btn btn-icon -me-2 ms-auto" aria-label={width ? d.fit : d.enlarge} title={width ? d.fit : d.enlarge}>
            {width ? <ZoomOut size={20} aria-hidden /> : <ZoomIn size={20} aria-hidden />}
          </button>
        </div>
        <div ref={box} {...(width ? { tabIndex: 0, role: "group", "aria-label": alt || d.title } : {})} className={`flex min-h-0 flex-1 px-4 ${width ? "overflow-auto" : "overflow-hidden"}`}>
          {link && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={alt}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                toggle((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
              }}
              style={width ? { width } : undefined}
              className={`fade-in m-auto rounded-control ${width ? "max-w-none shrink-0 cursor-zoom-out" : "max-h-full min-w-0 max-w-full cursor-zoom-in object-contain"}`}
            />
          )}
        </div>
        <div className="flex min-h-16 items-center justify-center gap-3 px-4 py-2">
          {links.length > 1 && (
            <button type="button" onClick={() => go(-1)} disabled={at === 0} className="btn btn-icon" aria-label={d.back} title={d.back}>
              <Back size={20} aria-hidden />
            </button>
          )}
          <p aria-live="polite" className="max-w-xl flex-1 text-center text-ds-ui text-ds-fg-secondary">
            {alt}
          </p>
          {links.length > 1 && (
            <button type="button" onClick={() => go(1)} disabled={at === links.length - 1} className="btn btn-icon" aria-label={d.next} title={d.next}>
              <Next size={20} aria-hidden />
            </button>
          )}
        </div>
      </div>
    </dialog>
  )
}
