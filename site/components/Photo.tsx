"use client"

import Image, { type StaticImageData } from "next/image"
import { useRef } from "react"
import { Expand, X } from "lucide-react"

export default function Photo({ image, caption, priority = false }: {
  image: StaticImageData
  caption: string
  priority?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <figure>
      <button type="button" className="photo-open focus-ring" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge photograph: ${caption}`}>
        <Image src={image} alt={caption} priority={priority} className="w-full" />
        <Expand size={16} aria-hidden="true" />
      </button>
      <figcaption className="mt-2 text-xs leading-relaxed text-muted">{caption}</figcaption>
      <dialog ref={dialog} aria-label={caption} className="photo-dialog" onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
        <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close photograph"><X /></button>
        <Image src={image} alt={caption} className="mx-auto max-h-[75vh] w-auto object-contain" />
        <p className="mt-3 text-center text-sm">{caption}</p>
      </dialog>
    </figure>
  )
}
