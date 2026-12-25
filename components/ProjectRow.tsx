import Image from "next/image"
import { MousePointerClick } from "lucide-react"
import Words from "@/components/Words"
import type { Project } from "@/types"
import { splitTitle } from "@/components/projects/projectName"
import { smallCover } from "@/lib/covers"
import { cn } from "@/lib/utils"
import { hasDemo } from "@/lib/demos"
import { localePath, t, type Locale } from "@/i18n"

/**
 * One project as a row that is a link: the field, the name and a line of text. The projects page
 * (showExcerpt) adds the summary, the measured result and, from 840 px, the cover.
 */
export default function ProjectRow({ project, locale, showExcerpt = false }: { project: Project; locale: Locale; showExcerpt?: boolean }) {
  const { name, tagline } = splitTitle(project.title)
  const lang = project.lang === "ar" ? "ar" : "en"
  const line = tagline || (showExcerpt ? "" : project.excerpt)
  const cover = showExcerpt && project.coverImage && !project.coverImage.startsWith("/placeholder") ? project.coverImage : ""
  return (
    <a
      href={localePath(locale, `/projects/${project.slug}/`)}
      className={cn("card card-link grid grid-cols-1 gap-x-8 gap-y-4 p-4", cover && "md:grid-cols-[minmax(0,1fr)_16rem]")}
    >
      <div>
        <Words as="h3" lang={lang} className="title">
          {name}
        </Words>
        {line && <Words as="p" lang={lang} className="mt-1 max-w-3xl text-ds-body">{line}</Words>}
        {showExcerpt && project.excerpt && <Words as="p" lang={lang} className="mt-2 line-clamp-3 max-w-3xl text-ds-body text-ds-fg-secondary">{project.excerpt}</Words>}
        {showExcerpt && project.result && <Words as="p" lang={lang} className="mt-3 max-w-3xl text-ds-body font-medium">{project.result}</Words>}
        <span className="mt-4 flex flex-wrap gap-2">
          {hasDemo(project.slug) && (
            <span className="chip needs-js">
              <MousePointerClick size={16} aria-hidden /> {t(locale).projectsPage.tryable}
            </span>
          )}
          {project.tags.slice(0, 3).map((tag) => (
            <bdi key={tag} className="chip">
              {tag}
            </bdi>
          ))}
        </span>
      </div>
      {cover && (
        <span className="media hidden aspect-[16/10] self-center rounded-control md:block">
          <Image src={smallCover(cover)} alt="" fill sizes="256px" className="object-cover" />
        </span>
      )}
    </a>
  )
}
