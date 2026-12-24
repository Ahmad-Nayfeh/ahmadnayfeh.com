"use client"

import { useEffect, type ReactNode } from "react"

/** What an old address shows for the moment before it sends the visitor on. */
export default function MovedTo({ to, children }: { to: string; children: ReactNode }) {
  useEffect(() => {
    window.location.replace(to)
  }, [to])
  return (
    <div className="wrap py-16">
      {/* Works without JavaScript too. */}
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <p className="text-ds-body">
        <a className="font-semibold text-ds-link underline underline-offset-4" href={to}>
          {children}
        </a>
      </p>
    </div>
  )
}
