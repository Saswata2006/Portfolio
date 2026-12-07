import { ParallaxImage } from '@/components/shared/parallax-image'
import type { Project } from '@/types/portfolio'

const visualTones = {
  lavender: 'bg-[#34328f] text-white',
  mint: 'bg-mint/75 text-[#17172b]',
  peach: 'bg-peach/80 text-[#17172b]',
} as const

export function ProjectVisual({
  project,
  large = false,
}: {
  project: Pick<Project, 'title' | 'category' | 'tone' | 'mark' | 'images'>
  large?: boolean
}) {
  const image = project.images[0]
  const shape = large ? 'aspect-[5/4] sm:aspect-[16/10]' : 'aspect-[4/3]'
  if (image) {
    return (
      <ParallaxImage
        src={image.src}
        alt={image.alt}
        sizes={
          large
            ? '(min-width:1024px) 52vw, 94vw'
            : '(min-width:768px) 46vw, 94vw'
        }
        className={`${shape} rounded-[2rem]`}
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`${visualTones[project.tone]} ${shape} group relative flex overflow-hidden rounded-[2rem] p-7 shadow-[0_20px_60px_-42px_rgba(23,23,43,.5)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_70px_-42px_rgba(23,23,43,.6)] sm:p-10`}
    >
      <div className="absolute -top-20 -right-16 aspect-square w-[70%] rounded-full border-[2rem] border-current opacity-10 transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute right-[12%] -bottom-[24%] aspect-square w-[48%] rotate-12 rounded-[3rem] border-[1.25rem] border-current opacity-10 transition-transform duration-700 group-hover:rotate-0" />
      <div className="relative flex w-full flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <span className="eyebrow rounded-full border border-current/30 px-3 py-2">
            {project.category}
          </span>
          <span className="eyebrow opacity-70">{project.mark}</span>
        </div>
        <div>
          <span
            aria-hidden="true"
            className="font-mono text-[clamp(4rem,12vw,10rem)] leading-none font-semibold tracking-[-.12em] opacity-70"
          >
            {project.mark.split(' / ')[0]}
          </span>
          <p className="mt-2 max-w-[13ch] text-[clamp(2.1rem,5vw,5rem)] leading-[.95] font-semibold tracking-[-.07em]">
            {project.title}
          </p>
        </div>
      </div>
    </div>
  )
}
