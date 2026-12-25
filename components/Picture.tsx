import fs from "fs"
import path from "path"
import type { ComponentProps } from "react"
import ZoomLink from "@/components/ZoomLink"
import { imageSize } from "@/lib/imageSize"

/** A narrow drawing of the same chart for a phone, when "<name>-phone.webp" lies beside the picture. */
function phoneVersion(src: unknown) {
  if (typeof src !== "string" || !/^\/.+\.webp$/.test(src)) return null
  const phone = src.replace(/\.webp$/, "-phone.webp")
  return fs.existsSync(path.join(process.cwd(), "public", decodeURI(phone))) ? phone : null
}

/** A picture inside an article or a project: opens large, keeps its space while loading. */
export default function Picture({ alt, src, ...props }: ComponentProps<"img">) {
  const phone = phoneVersion(src)
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img alt={alt ?? ""} loading="lazy" decoding="async" src={src} {...imageSize(src)} {...props} />
  return (
    <ZoomLink src={src}>
      {phone ? (
        <picture>
          <source media="(max-width: 599px)" srcSet={phone} {...imageSize(phone)} />
          {img}
        </picture>
      ) : (
        img
      )}
    </ZoomLink>
  )
}
