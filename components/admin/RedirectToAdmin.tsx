"use client"

import { useEffect } from "react"

/** The writing page moved into the admin page. Old bookmarks of /write/ land here and are sent on. */
export default function RedirectToAdmin() {
  useEffect(() => {
    window.location.replace("/admin/")
  }, [])
  return (
    <div className="mx-auto w-full max-w-[var(--ds-size-content-max)] px-4 py-16">
      {/* Works without JavaScript too. */}
      <meta httpEquiv="refresh" content="0; url=/admin/" />
      <p className="text-ds-body" dir="rtl" lang="ar">
        انتقلت صفحة الكتابة إلى{" "}
        <a className="font-semibold text-ds-link underline underline-offset-4" href="/admin/">
          صفحة الدخول
        </a>
        .
      </p>
      <p className="mt-2 text-ds-body text-ds-fg-secondary">
        The writing page moved to{" "}
        <a className="font-semibold text-ds-link underline underline-offset-4" href="/admin/">
          /admin/
        </a>
        .
      </p>
    </div>
  )
}
