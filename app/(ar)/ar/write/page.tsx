import type { Metadata } from "next"
import MovedTo from "@/components/MovedTo"

export const metadata: Metadata = {
  title: "انتقلت الصفحة",
  robots: { index: false, follow: false },
}

/** The writing page is now a screen of the owner's panel. This address only sends old bookmarks there. */
export default function MovedPage() {
  return <MovedTo to="/admin/">الانتقال إلى الصفحة الجديدة</MovedTo>
}
