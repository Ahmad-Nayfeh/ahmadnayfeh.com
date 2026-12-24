"use client"

import { useEffect, useRef, useState, type ComponentProps } from "react"
import { Check, Copy } from "lucide-react"
import { t, type Locale } from "@/i18n"

/** A block of code in an article, with a button that copies it. */
export default function CodeBlock({ locale, ...props }: ComponentProps<"pre"> & { locale: Locale }) {
  const d = t(locale).code
  const pre = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(pre.current!.innerText.replace(/\n$/, ""))
    } catch {
      // No permission: select the code, ready for the visitor's own copy.
      window.getSelection()?.selectAllChildren(pre.current!)
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div dir="ltr" className="code-block relative">
      <pre {...props} ref={pre} />
      <button type="button" onClick={copy} aria-label={d.copy} title={d.copy} className="btn btn-icon no-print !absolute end-1 top-1 bg-ds-surface">
        {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
      </button>
      <span role="status" className="sr-only">
        {copied ? d.copied : ""}
      </span>
    </div>
  )
}
