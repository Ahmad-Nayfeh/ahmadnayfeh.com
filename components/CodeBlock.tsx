"use client"

import { useEffect, useRef, useState, type ComponentProps } from "react"
import { Check, Copy } from "lucide-react"
import { t, type Locale } from "@/i18n"

/** A block of code in an article, with a button that copies it. A long one starts with its first lines. */
export default function CodeBlock({ locale, long, ...props }: ComponentProps<"pre"> & { locale: Locale; long?: boolean }) {
  const d = t(locale).code
  const pre = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const [open, setOpen] = useState(!long)
  const box = useRef<HTMLDivElement>(null)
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

  function toggle() {
    // Closing takes hundreds of lines away above the button: go back to the start of the code.
    if (open && box.current!.getBoundingClientRect().top < 0) box.current!.scrollIntoView({ block: "start" })
    setOpen(!open)
  }

  return (
    <div dir="ltr" ref={box} className="code-block relative scroll-mt-24" data-closed={open ? undefined : ""}>
      <pre {...props} ref={pre} />
      {long && (
        <button type="button" onClick={toggle} aria-expanded={open} lang={locale} className="btn btn-secondary code-more no-print mt-2">
          {open ? d.less : d.all}
        </button>
      )}
      <button type="button" onClick={copy} aria-label={d.copy} title={d.copy} className="btn btn-icon no-print !absolute end-1 top-1 bg-ds-surface">
        {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
      </button>
      <span role="status" className="sr-only">
        {copied ? d.copied : ""}
      </span>
    </div>
  )
}
