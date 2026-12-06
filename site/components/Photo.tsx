import Image, { type StaticImageData } from "next/image"

export default function Photo({ image, caption, priority = false }: {
  image: StaticImageData
  caption: string
  priority?: boolean
}) {
  return (
    <figure>
      <a className="focus-ring block cursor-zoom-in" href={image.src} aria-label={`Enlarge photograph: ${caption}`}>
        <Image src={image} alt={caption} priority={priority} className="w-full rounded-sm" />
      </a>
      <figcaption className="mt-2 text-xs leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  )
}
