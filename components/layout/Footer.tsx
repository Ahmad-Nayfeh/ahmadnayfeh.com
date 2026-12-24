import { siteConfig } from "@/config/site"
import WhatsNew from "@/components/WhatsNew"
import ThemeToggle from "@/components/ThemeToggle"
import { dirOf, localePath, otherLocale, ownerName, t, type Locale } from "@/i18n"

/** The end of every page: the name in both scripts, the page links, the outside links and the theme. */
export default function Footer({ locale }: { locale: Locale }) {
  const d = t(locale)
  const o = otherLocale(locale)
  const year = new Date().getFullYear()
  const nav = [
    { name: d.nav.home, path: localePath(locale, "/") },
    { name: d.nav.apps, path: localePath(locale, "/apps/") },
    { name: d.nav.projects, path: localePath(locale, "/projects/") },
    { name: d.nav.notebook, path: localePath(locale, "/notebook/") },
    { name: d.nav.about, path: localePath(locale, "/about/") },
  ]
  const out = [
    { name: "LinkedIn", href: siteConfig.links.linkedin },
    { name: "GitHub", href: siteConfig.links.github },
    { name: d.cv, href: siteConfig.resume },
  ]
  const link = "link-quiet inline-flex min-h-8 items-center"

  return (
    <footer className="on-surface mt-16 bg-ds-surface">
      <div className="wrap pb-8 pt-12 md:pt-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <p className="title-lg">{ownerName[locale]}</p>
            <p lang={o} dir={dirOf(o)} className="w-fit font-ds-display text-ds-title text-ds-fg-tertiary">
              {ownerName[o]}
            </p>
            <p className="mt-4 max-w-sm text-ds-ui text-ds-fg-secondary">{d.footer.blurb}</p>
            <a href={`mailto:${siteConfig.contact.email}`} dir="ltr" className="link mt-4 inline-flex min-h-8 items-center text-ds-ui [overflow-wrap:anywhere]">
              {siteConfig.contact.email}
            </a>
          </div>
          <nav aria-label={d.footer.pages}>
            <p className="label">{d.footer.pages}</p>
            <ul className="mt-2 text-ds-ui">
              {nav.map((item) => (
                <li key={item.path}>
                  <a href={item.path} className={link}>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="label">{d.footer.links}</p>
            <ul className="mt-2 text-ds-ui">
              {out.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={link}>
                    {item.name}
                  </a>
                </li>
              ))}
              <li>
                <a href={localePath(locale, "/accessibility/")} className={link}>
                  {d.footer.accessibility}
                </a>
              </li>
              <li>
                <WhatsNew locale={locale} />
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <p className="text-ds-caption text-ds-fg-secondary">
            © {year} {ownerName[locale]} · {d.hero.location}
          </p>
          <ThemeToggle locale={locale} />
        </div>
      </div>
    </footer>
  )
}
