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
      <PageHeader eyebrow="404" title={d.notFound.title} lead={d.notFound.body}>
        <a href={localePath(locale, "/")} className="btn btn-primary">
          {d.notFound.home}
        </a>
      </PageHeader>
      <div className="wrap grid gap-12 md:grid-cols-2">
        <Links items={links(locale)} />
        <div lang={o} dir={dirOf(o)}>
          <h2 className="title">{od.notFound.title}</h2>
          <p className="mb-6 mt-2 text-ds-body text-ds-fg-secondary">{od.notFound.body}</p>
          <Links items={[{ href: localePath(o, "/"), name: od.nav.home }, ...links(o)]} />
        </div>
      </div>
    </>
  )
}

function Links({ items }: { items: { href: string; name: string }[] }) {
  return (
    <ul className="flex flex-wrap content-start gap-3">
      {items.map((i) => (
        <li key={i.href}>
          <a href={i.href} className="btn btn-secondary">
            {i.name}
          </a>
        </li>
      ))}
    </ul>
  )
}
