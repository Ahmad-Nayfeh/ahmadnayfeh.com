import PageHeader from "@/components/PageHeader"
import { dirOf, localePath, otherLocale, t, type Locale } from "@/i18n"

/** One file answers every unknown address, whatever its language, so the page speaks both. */
export default function NotFoundView({ locale }: { locale: Locale }) {
  const d = t(locale)
  const o = otherLocale(locale)
  const od = t(o)
  const links = (l: Locale) =>
    (["apps", "projects", "notebook", "about"] as const).map((k) => ({ href: localePath(l, `/${k}/`), name: t(l).nav[k] }))
  return (
    <>
      <PageHeader locale={locale} eyebrow="404" title={d.notFound.title} lead={d.notFound.body}>
        <a href={localePath(locale, "/")} className="btn btn-on-brand">
          {d.notFound.home}
        </a>
      </PageHeader>
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-5 py-14 md:grid-cols-2 md:px-10 md:py-20">
        <Links items={links(locale)} />
        <div lang={o} dir={dirOf(o)}>
          <h2 className="font-display text-[1.7rem] leading-tight rtl:leading-[1.5]">{od.notFound.title}</h2>
          <p className="mb-6 mt-3 text-muted-foreground">{od.notFound.body}</p>
          <Links items={[{ href: localePath(o, "/"), name: od.nav.home }, ...links(o)]} />
        </div>
      </div>
    </>
  )
}

function Links({ items }: { items: { href: string; name: string }[] }) {
  return (
    <ul className="flex flex-wrap content-start gap-2.5">
      {items.map((i) => (
        <li key={i.href}>
          <a href={i.href} className="press inline-flex rounded-full border border-border bg-card px-4 py-2.5 text-[15px] font-semibold hover:border-accent hover:text-accent">
            {i.name}
          </a>
        </li>
      ))}
    </ul>
  )
}
