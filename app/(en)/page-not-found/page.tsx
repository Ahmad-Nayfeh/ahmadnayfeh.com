import type { Metadata } from "next"
import NotFoundView from "@/components/views/NotFoundView"

export const metadata: Metadata = { title: { absolute: "Page not found | Ahmad Nayfeh" }, robots: { index: false } }

/**
 * GitHub Pages shows 404.html for every unknown address. The build's own 404.html is a bare
 * unstyled page, so scripts/finish-404.mjs puts this one in its place.
 */
export default function PageNotFound() {
  return <NotFoundView locale="en" />
}
