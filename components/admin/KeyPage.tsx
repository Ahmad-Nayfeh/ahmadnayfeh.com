"use client"

import { useState } from "react"
import { ArrowUpRight, Check, Copy, LogOut } from "lucide-react"
import { hint, row, type Panel } from "./ui"

/** The key of this visit: copy it to a safe place, end the visit, or manage it on GitHub. */
export default function KeyPage({ keyValue, notify, onClose }: Panel & { onClose: () => void }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(keyValue)
      setCopied(true)
    } catch {
      notify({ tone: "error", text: "لم يسمح المتصفح بالنسخ." })
    }
  }
  return (
    <>
      <div className="card py-1">
        <div className={row}>
          <span className="flex-1">المفتاح المستخدم الآن</span>
          <bdi className="text-ds-ui text-ds-fg-secondary">...{keyValue.slice(-4)}</bdi>
        </div>
        <button type="button" onClick={() => void copy()} className={`row-link ${row} w-full text-start`}>
          <span className="flex-1">{copied ? "نُسخ" : "نسخ المفتاح"}</span>
          {copied ? <Check size={20} aria-hidden /> : <Copy size={20} aria-hidden className="text-ds-fg-tertiary" />}
        </button>
        <a href="https://github.com/settings/personal-access-tokens" target="_blank" rel="noreferrer" className={`row-link ${row}`}>
          <span className="flex-1">مدة المفتاح وإلغاؤه في GitHub</span>
          <ArrowUpRight size={20} aria-hidden className="text-ds-fg-tertiary rtl:-scale-x-100" />
        </a>
        <button type="button" onClick={onClose} className={`row-link ${row} w-full text-start`}>
          <span className="flex-1">إغلاق اللوحة</span>
          <LogOut size={20} aria-hidden className="text-ds-fg-tertiary rtl:-scale-x-100" />
        </button>
      </div>
      <p className={`${hint} px-4`}>لا يُحفظ المفتاح في الصفحة، ويُطلب عند كل زيارة. مكانه الآمن مدير كلمات المرور في المتصفح أو الجوال، فيملؤه بضغطة.</p>
    </>
  )
}
