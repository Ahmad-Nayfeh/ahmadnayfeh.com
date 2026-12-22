import fs from "fs"
import path from "path"

/**
 * Width and height of a picture in public/, read from the file when the site is built.
 * With them on the <img>, the browser keeps the right space before the picture arrives, so
 * the page does not jump and links to a section land in the right place.
 * WebP and PNG only (what the site uses); anything else returns {} and works as before.
 */
export function imageSize(src: unknown): { width?: number; height?: number } {
  if (typeof src !== "string" || !src.startsWith("/")) return {}
  const file = path.join(process.cwd(), "public", decodeURI(src.split(/[?#]/)[0]))
  if (!fs.existsSync(file)) return {}
  const b = fs.readFileSync(file)
  if (b.toString("latin1", 1, 4) === "PNG") return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) }
  if (b.toString("latin1", 8, 12) !== "WEBP") return {}
  const kind = b.toString("latin1", 12, 16)
  if (kind === "VP8X") return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 }
  if (kind === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff }
  if (kind === "VP8L") {
    const v = b.readUInt32LE(21)
    return { width: (v & 0x3fff) + 1, height: ((v >>> 14) & 0x3fff) + 1 }
  }
  return {}
}
