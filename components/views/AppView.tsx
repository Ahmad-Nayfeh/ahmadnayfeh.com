import Image from "next/image"
import { imageSize } from "@/lib/imageSize"
import { ArrowUpRight, Download, Mail, Minus, Play, Plus, ArrowRight, ArrowLeft } from "lucide-react"
import PageHeader from "@/components/PageHeader"
import PhoneCode from "@/components/PhoneCode"
import ShareButton from "@/components/ShareButton"
import ZoomLink from "@/components/ZoomLink"
import SectionTitle from "@/components/SectionTitle"
import Updated from "@/components/apps/Updated"
import { AppLinks } from "@/components/apps/AppRow"
import { apps } from "@/content/apps"
import { appDetails } from "@/content/apps/details"
import type { AppDownload, AppShot, AppTextItem } from "@/content/apps/types"
import { formatSize, readRelease } from "@/lib/releases"
import { siteConfig } from "@/config/site"
import { localePath, t, type Locale } from "@/i18n"

/** Files and the running app live at /apps/<slug>/ in both languages. */
function fileHref(slug: string, href: string) {
  return /^https?:\/\//.test(href) ? href : `/apps/${slug}/${href}`
}

function DownloadButton({ d, slug, locale }: { d: AppDownload; slug: string; locale: Locale }) {
  const external = d.kind === "external" || d.kind === "open"
  const Icon = d.kind === "open" ? Play : d.kind === "external" ? ArrowUpRight : Download
  // Version and size come from the app's latest.json when it has an entry for this file.
  const release = d.release ? readRelease(slug, d.release) : null
  const version = release?.versionName ?? d.version
  const size = release?.size ? formatSize(release.size) : d.size
  const hasMeta = Boolean(version || size)
  return (
    <div className="flex max-w-80 flex-col items-start gap-2">
      <a
        href={fileHref(slug, d.href)}
        {...(d.kind === "external" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(!external ? { download: true } : {})}
        className={`btn ${d.primary ? "btn-primary" : "btn-secondary"}`}
      >
        <Icon size={16} className={d.kind === "external" ? "rtl:-scale-x-100" : undefined} />
        {d.label[locale]}
      </a>
      {(hasMeta || d.note) && (
        <span className="text-ds-caption text-ds-fg-secondary">
          {version && (
            <>
              {t(locale).appPage.version} <span dir="ltr">{version}</span>
            </>
          )}
          {version && size ? " · " : ""}
          {size && <span dir="ltr">{size}</span>}
          {hasMeta && d.note ? " · " : ""}
          {d.note?.[locale]}
        </span>
      )}
    </div>
  )
}

function Rows({ items, locale }: { items: AppTextItem[]; locale: Locale }) {
  return (
    <div className="card space-y-6 p-4">
      {items.map((it) => (
        <div key={it.title.en} className="grid grid-cols-1 gap-x-8 gap-y-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h3 className="text-ds-heading">{it.title[locale]}</h3>
          <p className="text-ds-body text-ds-fg-secondary">{it.body[locale]}</p>
        </div>
      ))}
    </div>
  )
}

/** One app's page, in either language. */
export default function AppView({ slug, locale }: { slug: string; locale: Locale }) {
  const d = t(locale)
  const app = apps.find((a) => a.slug === slug)!
  const detail = appDetails[slug]
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  const phones = detail.screenshots.filter((s) => s.shape === "phone")
  const wides = detail.screenshots.filter((s) => s.shape === "wide")
  // The four after this one in the list, going round, so that every app is led to from somewhere.
  const at = apps.findIndex((a) => a.slug === slug)
  const others = [...apps.slice(at + 1), ...apps.slice(0, at)].slice(0, 4)

  // The version in the subject saves asking for it.
  const versions = [...new Set(detail.downloads.map((x) => (x.release ? readRelease(slug, x.release)?.versionName : undefined)).filter(Boolean))]
  const mailSubject = [app.name[locale], ...versions].join(" ")

  const section = "wrap pt-16"

  return (
    <>
      <PageHeader
        eyebrow={
          <a href={localePath(locale, "/apps/")} className="link-quiet inline-flex min-h-12 items-center md:min-h-8 gap-2">
            <Arrow size={16} aria-hidden className="-scale-x-100" /> {d.appPage.allApps}
          </a>
        }
        title={
          <span className="flex flex-wrap items-center gap-4">
            <Image src={app.icon} alt="" width={96} height={96} className="app-icon h-16 w-16" />
            {app.name[locale]}
          </span>
        }
        lead={
          <>
            <span className="block font-semibold text-ds-fg">{detail.tagline[locale]}</span>
            <span className="mt-2 block">{detail.intro[locale]}</span>
          </>
        }
      >
        <div className="flex items-start justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-start gap-3">
              {detail.downloads.map((dl) => (
                <DownloadButton key={dl.href} d={dl} slug={slug} locale={locale} />
              ))}
              <ShareButton title={app.name[locale]} locale={locale} look="btn-secondary" />
            </div>
            <Updated slug={slug} locale={locale} className="mt-4 text-ds-ui text-ds-fg-secondary" />
            {detail.downloads.some((x) => x.kind === "apk") && (
              <details className="group mt-2 max-w-xl">
                <summary className="link-quiet inline-flex min-h-12 cursor-pointer list-none items-center gap-2 text-ds-ui [&::-webkit-details-marker]:hidden">
                  <Plus size={16} aria-hidden className="group-open:hidden" />
                  <Minus size={16} aria-hidden className="hidden group-open:block" />
                  {d.appPage.warning}
                </summary>
                <p className="fade-in pb-2 text-ds-ui text-ds-fg-secondary">{d.appPage.warningText}</p>
              </details>
            )}
            <ul className="mt-4 flex flex-wrap gap-2">
              {[app.kind, ...detail.facts].map((f) => (
                <li key={f.en} className="chip">
                  {f[locale]}
                </li>
              ))}
            </ul>
          </div>
          {detail.downloads.some((x) => x.kind === "apk") && <PhoneCode url={`${siteConfig.url}${localePath(locale, `/apps/${slug}/`)}`} locale={locale} />}
        </div>
      </PageHeader>

      {detail.video && (
        <section id="video" className="wrap no-print">
          <SectionTitle title={d.appPage.video} />
          <video controls preload="none" poster={detail.video.poster} className="aspect-video w-full rounded-card" aria-label={detail.video.title[locale]}>
            <source src={detail.video.src} type="video/mp4" />
            {detail.video.captions && (
              <track kind="captions" src={detail.video.captions} srcLang={detail.video.captionsLang ?? "ar"} label={detail.video.captionsLang === "en" ? "English" : "العربية"} />
            )}
          </video>
          <p className="mt-3 text-ds-ui text-ds-fg-secondary">{detail.video.title[locale]}</p>
        </section>
      )}

      {detail.screenshots.length > 0 && (
        <section id="screens" className={detail.video ? section : "wrap"}>
          <SectionTitle title={d.appPage.screens} />
          {wides.length > 0 && <Shots wide shots={wides} locale={locale} className={wides.length === 1 ? "max-w-4xl grid-cols-1" : "sm:grid-cols-2"} />}
          {phones.length > 0 && <Shots shots={phones} locale={locale} className={`${phones.length === 1 ? "grid-cols-2" : "sm:grid-cols-2"} md:grid-cols-3 lg:grid-cols-4 ${wides.length > 0 ? "mt-4 md:mt-6" : ""}`} />}
        </section>
      )}

      {detail.features.length > 0 && (
        <section id="features" className={detail.video || detail.screenshots.length > 0 ? section : "wrap"}>
          <SectionTitle title={d.appPage.features} />
          <Rows items={detail.features} locale={locale} />
        </section>
      )}

      {detail.sections?.map((sec) => (
        <section key={sec.title.en} className={section}>
          <SectionTitle title={sec.title[locale]} note={sec.intro?.[locale]} />
          <Rows items={sec.items} locale={locale} />
        </section>
      ))}

      {detail.install && detail.install.length > 0 && (
        <section id="install" className={section}>
          <SectionTitle title={d.appPage.install} />
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {detail.install.map((step, i) => (
              <li key={step.title.en}>
                <h3 className="text-ds-heading">
                  <span className="text-ds-fg-tertiary">{i + 1}.</span> {step.title[locale]}
                </h3>
                <p className="mt-2 text-ds-body text-ds-fg-secondary">{step.body[locale]}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {detail.faq && detail.faq.length > 0 && (
        <section id="faq" className={section}>
          <SectionTitle title={d.appPage.faq} />
          <div className="card p-2">
            {detail.faq.map((f) => (
              <details key={f.q.en} className="group">
                <summary className="row-link flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-2 py-3 text-ds-body font-semibold md:px-4 [&::-webkit-details-marker]:hidden">
                  {f.q[locale]}
                  <Plus size={20} aria-hidden className="text-ds-fg-tertiary group-open:hidden" />
                  <Minus size={20} aria-hidden className="hidden text-ds-fg-tertiary group-open:block" />
                </summary>
                <p className="fade-in max-w-3xl px-2 pb-4 text-ds-body text-ds-fg-secondary md:px-4">{f.a[locale]}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {detail.build && (
        <section id="build" className={section}>
          <SectionTitle title={d.appPage.build} />
          <div className="max-w-3xl">
            <p className="text-ds-body">{detail.build.body[locale]}</p>
            {detail.build.highlights && (
              <ul className="mt-4 list-disc space-y-2 ps-4 text-ds-body text-ds-fg-secondary marker:text-ds-fg-tertiary">
                {detail.build.highlights.map((h) => (
                  <li key={h.en}>{h[locale]}</li>
                ))}
              </ul>
            )}
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {detail.build.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </section>
      )}

      {(detail.links?.length || detail.notes?.length) && (
        <section className="wrap pt-12">
          {detail.links && detail.links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {detail.links.map((l) => (
                <a key={l.href} href={fileHref(slug, l.href)} className="btn btn-secondary">
                  {l.label[locale]} <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
                </a>
              ))}
            </div>
          )}
          {detail.notes && detail.notes.length > 0 && (
            <div className="mt-6 max-w-3xl space-y-2 text-ds-ui text-ds-fg-secondary">
              {detail.notes.map((n) => (
                <p key={n.en}>{n[locale]}</p>
              ))}
            </div>
          )}
        </section>
      )}

      <section id="help" className={`no-print ${section}`}>
        <div className="card flex flex-col items-start justify-between gap-4 p-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-ds-heading">{d.appPage.help}</h2>
            <p className="mt-1 text-ds-body text-ds-fg-secondary">{d.appPage.helpText}</p>
          </div>
          <a href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(mailSubject)}`} className="btn btn-text">
            <Mail size={16} aria-hidden /> {d.appPage.helpButton}
          </a>
        </div>
      </section>

      <section className={`no-print ${section}`}>
        <SectionTitle
          title={d.appPage.more}
          action={
            <a href={localePath(locale, "/apps/")} className="btn btn-text">
              {d.appPage.allApps} <Arrow size={16} aria-hidden />
            </a>
          }
        />
        <AppLinks apps={others} locale={locale} />
      </section>
    </>
  )
}

/**
 * Screenshots: each on its own soft tile, so a light screen keeps an edge on a light page.
 * On a phone they are one strip to swipe, so that the text below is not many screens away.
 */
function Shots({ shots, locale, wide, className }: { shots: AppShot[]; locale: Locale; wide?: boolean; className: string }) {
  const strip = shots.length > 1
  return (
    <div
      {...(strip ? { role: "group", tabIndex: 0, "aria-label": t(locale).appPage.screens } : {})}
      className={`${strip ? "strip snap-x snap-mandatory sm:grid" : "grid"} items-start gap-3 ${className}`}
    >
      {shots.map((s) => (
        <figure key={s.src} className={`card p-4 ${strip ? `shrink-0 snap-center sm:w-auto ${wide ? "w-[86%]" : "w-[62%]"}` : ""}`}>
          <ZoomLink src={s.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.caption[locale]} {...imageSize(s.src)} loading="lazy" className="h-auto w-full rounded-control" />
          </ZoomLink>
          <figcaption className="mt-2 text-ds-ui text-ds-fg-secondary">{s.caption[locale]}</figcaption>
        </figure>
      ))}
    </div>
  )
}
