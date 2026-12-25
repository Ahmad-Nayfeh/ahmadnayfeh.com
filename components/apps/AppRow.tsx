import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import Updated from "@/components/apps/Updated"
import type { AppEntry } from "@/content/apps"
import { cn } from "@/lib/utils"
import { localePath, t, type Locale } from "@/i18n"

/** The picture of an app; an app without one shows its icon, large, on a plain tile. */
function Media({ app, className, sizes }: { app: AppEntry; className?: string; sizes: string }) {
  return (
    <div className={cn("media", className)}>
      {app.thumb ? (
        <Image src={app.thumb} alt="" fill sizes={sizes} className="object-cover object-top" />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <Image src={app.icon} alt="" width={96} height={96} className="app-icon h-24 w-24" />
        </div>
      )}
    </div>
  )
}

/** "Web app · Android" becomes one chip per platform. */
function Platforms({ kind }: { kind: string }) {
  return (
    <span className="flex flex-wrap gap-2">
      {kind.split(" · ").map((k) => (
        <span key={k} className="chip">
          {k}
        </span>
      ))}
    </span>
  )
}

/**
 * One app as a card that is one link: the picture, icon and name, one sentence, the platforms.
 * "wide" lays the picture beside the text from 840 px (a card that would otherwise sit alone on its line).
 */
export function AppCard({ app, locale, wide = false }: { app: AppEntry; locale: Locale; wide?: boolean }) {
  return (
    <a href={localePath(locale, `/apps/${app.slug}/`)} className={cn("card card-link flex flex-col", wide && "md:col-span-2 md:grid md:grid-cols-2 md:items-stretch")}>
      <Media app={app} sizes={wide ? "(max-width: 840px) 100vw, 576px" : "(max-width: 840px) 100vw, 560px"} className={cn("aspect-[16/9]", wide && "md:aspect-auto md:min-h-72")} />
      <div className={cn("flex flex-1 flex-col p-4", wide && "md:justify-center")}>
        <div className="flex items-center gap-3">
          <Image src={app.icon} alt="" width={40} height={40} className="app-icon h-10 w-10" />
          <h3 className="title min-w-0 flex-1 [overflow-wrap:anywhere]">{app.name[locale]}</h3>
        </div>
        <p className="mt-3 text-ds-body text-ds-fg-secondary">{app.desc[locale]}</p>
        <div className={cn("space-y-3 pt-4", !wide && "mt-auto")}>
          <Platforms kind={app.kind[locale]} />
          <Updated slug={app.slug} locale={locale} className="text-ds-caption text-ds-fg-secondary" />
        </div>
      </div>
    </a>
  )
}

/**
 * App cards: one column, two from 840 px. With an odd number of apps the first card is wide,
 * so no card is left alone on a line.
 */
export function AppGrid({ apps, locale }: { apps: AppEntry[]; locale: Locale }) {
  const odd = apps.length % 2 === 1
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {apps.map((app, i) => (
        <AppCard key={app.slug} app={app} locale={locale} wide={odd && i === 0} />
      ))}
    </div>
  )
}

/** The way on from an app's page: small cards, without pictures. */
export function AppLinks({ apps, locale }: { apps: AppEntry[]; locale: Locale }) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {apps.map((app) => (
        <a key={app.slug} href={localePath(locale, `/apps/${app.slug}/`)} className="card card-link flex items-start gap-3 p-4">
          <Image src={app.icon} alt="" width={40} height={40} className="app-icon h-10 w-10" />
          <div className="min-w-0 flex-1">
            <h3 className="title">{app.name[locale]}</h3>
            <p className="mt-1 text-ds-body text-ds-fg-secondary">{app.desc[locale]}</p>
          </div>
        </a>
      ))}
    </div>
  )
}

/** Shadhra: the wide feature card, with its two outside links. "first": it opens the page, so its picture loads at once. */
export function FlagshipRow({ app, locale, first = false }: { app: AppEntry; locale: Locale; first?: boolean }) {
  const d = t(locale)
  return (
    <div className="card mb-3 grid grid-cols-1 md:grid-cols-2">
      <div className="media aspect-[1200/630] md:order-last md:aspect-auto md:min-h-80">
        {/* The first picture a phone shows: a small copy for it, half the weight or less. A phone with a dense screen
            would ask for the large one; told 59vw it takes the small one, which still has two dots for each point. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={app.thumb}
          srcSet={`${app.thumb!.replace(".webp", "-small.webp")} 768w, ${app.thumb} 1200w`}
          sizes="(max-width: 599px) 59vw, (max-width: 840px) 100vw, 576px"
          alt=""
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : undefined}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Image src={app.icon} alt="" width={56} height={56} className="app-icon h-12 w-12" />
          <span className="chip !bg-ds-highlight-soft !text-ds-highlight-text">{d.flagship.kicker}</span>
        </div>
        <h3 className="title-lg mt-4">
          <a href={localePath(locale, `/apps/${app.slug}/`)} className="relative underline-offset-8 before:absolute before:-inset-y-1 before:inset-x-0 hover:underline">
            {app.name[locale]}
          </a>
        </h3>
        <p className="mt-2 max-w-xl text-ds-body text-ds-fg-secondary">{app.desc[locale]}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={app.site} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            {d.flagship.openSite} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
          </a>
          <a href={app.play} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            {d.flagship.play} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
          </a>
        </div>
        <div className="mt-6">
          <Platforms kind={app.kind[locale]} />
        </div>
      </div>
    </div>
  )
}
