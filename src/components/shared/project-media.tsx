import Image from 'next/image'
import type { ProjectImage } from '@/types/portfolio'
export function ProjectImageFrame({
  image,
  title,
}: {
  image?: ProjectImage
  title: string
}) {
  return (
    <div className="group border-border bg-surface-alt relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border">
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width:1024px) 42vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full flex-col justify-between p-7">
          <span className="eyebrow text-muted-foreground">
            Project visual pending
          </span>
          <span className="text-foreground text-3xl font-semibold tracking-[-.05em]">
            {title}
          </span>
        </div>
      )}
    </div>
  )
}
export function ProjectGallery({
  images,
  title,
}: {
  images: readonly ProjectImage[]
  title: string
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {images.length ? (
        images.map((image) => (
          <ProjectImageFrame key={image.src} image={image} title={title} />
        ))
      ) : (
        <ProjectImageFrame title={title} />
      )}
    </div>
  )
}
