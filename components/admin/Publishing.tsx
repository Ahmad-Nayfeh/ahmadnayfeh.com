"use client"

import { useEffect } from "react"
import { ArrowUpRight } from "lucide-react"
import { ACTIONS_URL } from "@/lib/github"
import { hint, row, type Panel } from "./ui"

const STATE = {
  running: { word: "جارٍ", tone: "bg-ds-info-soft text-ds-info-text", text: "يُنشر الموقع الآن. يستغرق ذلك دقيقتين تقريباً." },
  done: { word: "تم", tone: "bg-ds-success-soft text-ds-success-text", text: "كل ما حُفظ ظاهر على الموقع." },
  failed: { word: "فشل", tone: "bg-ds-danger-soft text-ds-danger-text", text: "لم يكتمل آخر نشر. الموقع يعمل بنسخته السابقة، والتفاصيل في GitHub." },
}

/** How the last publish went, asked again every 20 seconds while it runs. */
export default function Publishing({ publish, refreshPublish }: Panel) {
  useEffect(() => {
    refreshPublish()
    const timer = setInterval(refreshPublish, 20_000)
    return () => clearInterval(timer)
  }, [refreshPublish])
  const s = publish && STATE[publish.state]
  return (
    <>
      <div className="card py-1">
        <div className={row}>
          <span className="flex-1">آخر نشر</span>
          {publish && <span className="text-ds-ui text-ds-fg-secondary">{new Date(publish.at).toLocaleString("ar-SA-u-nu-latn-ca-gregory", { dateStyle: "medium", timeStyle: "short" })}</span>}
          {s ? <span className={`chip ${s.tone}`}>{s.word}</span> : <span className="text-ds-ui text-ds-fg-secondary">جارٍ التحقق...</span>}
        </div>
        <a href={publish?.url ?? ACTIONS_URL} target="_blank" rel="noreferrer" className={`row-link ${row}`}>
          <span className="flex-1">التفاصيل في GitHub</span>
          <ArrowUpRight size={20} aria-hidden className="text-ds-fg-tertiary rtl:-scale-x-100" />
        </a>
      </div>
      {s && <p className={`${hint} px-4`}>{s.text}</p>}
    </>
  )
}
