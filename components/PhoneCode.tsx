import qrcode from "qrcode-generator"
import { t, type Locale } from "@/i18n"

/** A code that opens this page on a phone, for visitors at a computer. Drawn while the site is built. */
export default function PhoneCode({ url, locale }: { url: string; locale: Locale }) {
  const d = t(locale).appPage
  const code = qrcode(0, "M")
  code.addData(url)
  code.make()
  const n = code.getModuleCount()
  let path = ""
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (code.isDark(y, x)) path += `M${x} ${y}h1v1h-1z`
  return (
    <figure className="card no-print hidden shrink-0 p-4 text-center lg:block">
      {/* Cameras need dark squares on white, in both themes. */}
      <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} role="img" aria-label={d.codeAlt} shapeRendering="crispEdges" className="mx-auto h-32 w-32 rounded-control bg-ds-media-on">
        <path d={path} className="fill-ds-media-surface" />
      </svg>
      <figcaption className="mt-2 text-ds-caption text-ds-fg-secondary">{d.code}</figcaption>
    </figure>
  )
}
