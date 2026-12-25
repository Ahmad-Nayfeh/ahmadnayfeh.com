"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Share2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { t, type Locale } from "@/i18n"

/** Opens the phone's share sheet; where there is none, copies the page's address. */
export default function ShareButton({ title, locale, look = "btn-text" }: { title: string; locale: Locale; look?: "btn-text" | "btn-secondary" }) {
  const d = t(locale).share
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function share() {
    const url = window.location.origin + window.location.pathname
    // Desktop share sheets are clumsy; copying is what people expect there.
    if (typeof navigator.share === "function" && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title, url })
        return
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return // closed by the visitor
        // The phone would not open the sheet: copy instead.
      }
    }
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      window.prompt(d.label, url)
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2500)
  }

  return (
    <button type="button" onClick={share} className={cn("btn", look)}>
      {copied ? <Check size={16} aria-hidden /> : <Share2 size={16} aria-hidden />}
      <span aria-live="polite">{copied ? d.copied : d.label}</span>
    </button>
  )
}
