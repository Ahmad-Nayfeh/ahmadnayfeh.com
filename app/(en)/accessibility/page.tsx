import type { Metadata } from "next"
import MovedTo from "@/components/MovedTo"

export const metadata: Metadata = {
  title: "Moved",
  robots: { index: false, follow: false },
}

/** The accessibility page was removed on 2026-12-24 (AGENTS.md). This address only sends old links to the home page. */
export default function MovedPage() {
  return <MovedTo to="/">Go to the home page</MovedTo>
}
