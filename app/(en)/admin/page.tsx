import type { Metadata } from "next"
import AdminPanel from "@/components/admin/AdminPanel"
import { allApps } from "@/content/apps"
import { listProjectsForAdmin } from "@/lib/content"

export const metadata: Metadata = {
  title: "الدخول",
  robots: { index: false, follow: false },
}

/**
 * The owner's panel (docs: README, "The admin page"). Not linked from anywhere, and useless without
 * the owner's key. The lists of apps and projects are taken here, when the site is built.
 */
export default function AdminPage() {
  const apps = allApps.map((a) => ({ slug: a.slug, name: a.name.ar, flagship: !!a.flagship }))
  return (
    <div dir="rtl" lang="ar" className="wrap pb-24 pt-8 md:pt-12">
      <AdminPanel apps={apps} projects={listProjectsForAdmin()} />
    </div>
  )
}
