/** A picture chosen on the device, made ready for the site: at most 1600 px, WebP, and without the camera's data (place, time). */

export const PICTURE_DIR = "/images/notebook"
const MAX = 1600

export async function readPicture(file: File, date: string): Promise<{ path: string; base64: string }> {
  const source = await createImageBitmap(file)
  const scale = Math.min(1, MAX / Math.max(source.width, source.height))
  const canvas = document.createElement("canvas")
  canvas.width = Math.round(source.width * scale)
  canvas.height = Math.round(source.height * scale)
  canvas.getContext("2d")!.drawImage(source, 0, 0, canvas.width, canvas.height)
  source.close()
  // Safari does not write WebP and answers with a PNG; a photo is better as a JPEG.
  let url = canvas.toDataURL("image/webp", 0.82)
  if (!url.startsWith("data:image/webp")) url = canvas.toDataURL("image/jpeg", 0.85)
  const type = url.slice(11, url.indexOf(";")).replace("jpeg", "jpg")
  const id = Date.now().toString(36).slice(-6)
  return { path: `${PICTURE_DIR}/${date}-${id}.${type}`, base64: url.slice(url.indexOf(",") + 1) }
}

export const dataUrl = (path: string, base64: string) => `data:image/${path.split(".").pop()!.replace("jpg", "jpeg")};base64,${base64}`
