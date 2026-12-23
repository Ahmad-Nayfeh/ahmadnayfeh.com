import Image from "next/image"
import type { Project } from "@/types"
import { splitTitle } from "@/components/projects/projectName"
import { cn } from "@/lib/utils"
import { localePath, type Locale } from "@/i18n"

/**
 * One project as a row that is a link: the field, the name and a line of text. The projects page
 * (showExcerpt) adds the summary, the measured result and, from 840 px, the cover.
 */
export default function ProjectRow({ project, locale, showExcerpt = false }: { project: Project; locale: Locale; showExcerpt?: boolean }) {
  const { name, tagline } = splitTitle(project.title)
  const ar = project.lang === "ar"
  const line = tagline || (showExcerpt ? "" : project.excerpt)
  const cover = showExcerpt && project.coverImage && !project.coverImage.startsWith("/placeholder") ? project.coverImage : ""
  return (
    <a
      href={localePath(locale, `/projects/${project.slug}/`)}
      dir={ar ? "rtl" : "ltr"}
      lang={ar ? "ar" : "en"}
      className={cn("card card-link grid grid-cols-1 gap-x-8 gap-y-4 p-4 md:p-6", cover && "md:grid-cols-[minmax(0,1fr)_16rem]")}
    >
      <div>
        <h3 className="title">{name}</h3>
        {line && <p className="mt-1 max-w-3xl text-ds-body">{line}</p>}
        {showExcerpt && project.excerpt && <p className="mt-2 line-clamp-3 max-w-3xl text-ds-body text-ds-fg-secondary">{project.excerpt}</p>}
        {showExcerpt && project.result && <p className="mt-3 max-w-3xl text-ds-body font-medium">{project.result}</p>}
        <span className="mt-4 flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <bdi key={tag} className="chip">
              {tag}
            </bdi>
          ))}
        </span>
      </div>
      {cover && (
        <span className="media hidden aspect-[16/10] self-center rounded-control md:block">
          <Image src={cover} alt="" fill sizes="256px" className="object-cover" />
        </span>
      )}
    </a>
  )
}
