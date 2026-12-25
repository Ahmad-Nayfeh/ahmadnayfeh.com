"use client"

import { useRef } from "react"
import { ImagePlus } from "lucide-react"
import { t, type Locale } from "@/i18n"

/** Side of the square the experiments work on. */
export const N = 256
export const SAMPLE = "/images/projects/frequency-decomposition-explorer/demo-256.webp"

/** The middle square of a picture in grey, N x N. */
export async function readGrey(source: Blob): Promise<Float64Array> {
  const picture = await createImageBitmap(source)
  const side = Math.min(picture.width, picture.height)
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = N
  const c = canvas.getContext("2d", { willReadFrequently: true })!
  c.imageSmoothingQuality = "high"
  c.drawImage(picture, (picture.width - side) / 2, (picture.height - side) / 2, side, side, 0, 0, N, N)
  picture.close()
  const { data } = c.getImageData(0, 0, N, N)
  return Float64Array.from({ length: N * N }, (_, i) => 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2])
}

export async function fetchSample(): Promise<Blob> {
  const answer = await fetch(SAMPLE)
  if (!answer.ok) throw new Error(String(answer.status))
  return answer.blob()
}

export function paint(canvas: HTMLCanvasElement | null, grey: (i: number) => number) {
  const c = canvas?.getContext("2d")
  if (!c) return
  const out = c.createImageData(N, N)
  for (let i = 0; i < N * N; i++) {
    out.data[i * 4] = out.data[i * 4 + 1] = out.data[i * 4 + 2] = grey(i)
    out.data[i * 4 + 3] = 255
  }
  c.putImageData(out, 0, 0)
}

/** The visitor's own picture, read in the browser and sent nowhere. */
export function OwnPicture({ locale, failed, onFile }: { locale: Locale; failed: boolean; onFile: (file: File) => void }) {
  const d = t(locale).ownPicture
  const file = useRef<HTMLInputElement>(null)
  return (
    <>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <input
          ref={file}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const chosen = e.target.files?.[0]
            if (chosen) onFile(chosen)
            e.target.value = ""
          }}
        />
        <button type="button" onClick={() => file.current?.click()} className="btn btn-secondary">
          <ImagePlus size={16} aria-hidden /> <span>{d.own}</span>
        </button>
        <span className="text-ds-ui text-ds-fg-secondary">{d.stays}</span>
      </div>
      {failed && (
        <p role="alert" className="mt-3 text-ds-ui text-ds-danger-text">
          {d.failed}
        </p>
      )}
    </>
  )
}
