import { ProjectImageDialog } from '@/components/shared/project-image-dialog'
import type { ProjectImage } from '@/types/portfolio'

export function ProjectGallery({
  images,
}: {
  images: readonly ProjectImage[]
}) {
  if (images.length === 0) return null

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {images.map((image, index) => (
        <ProjectImageDialog
          key={image.src}
          image={image}
          className={
            index === 0 && image.orientation !== 'portrait'
              ? 'md:col-span-2'
              : undefined
          }
        />
      ))}
    </div>
  )
}
