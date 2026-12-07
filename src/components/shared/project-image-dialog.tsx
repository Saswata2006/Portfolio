'use client'

import Image from 'next/image'
import { X } from 'lucide-react'
import { useRef } from 'react'
import type { ProjectImage } from '@/types/portfolio'

export function ProjectImageDialog({
  image,
  className = '',
}: {
  image: ProjectImage
  className?: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const aspect =
    image.orientation === 'portrait' ? 'aspect-[3/4]' : 'aspect-[16/10]'

  return (
    <div className={className}>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-label={`Enlarge image: ${image.alt}`}
        onClick={() => dialog.current?.showModal()}
        className="group border-border bg-surface block w-full overflow-hidden rounded-[1.5rem] border text-left"
      >
        {image.browserFrame && (
          <span
            aria-hidden="true"
            className="border-border bg-surface-alt flex h-8 items-center gap-1.5 border-b px-4"
          >
            <span className="bg-peach size-2 rounded-full" />
            <span className="bg-mint size-2 rounded-full" />
            <span className="bg-lavender size-2 rounded-full" />
          </span>
        )}
        <span className={`${aspect} relative block overflow-hidden`}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width:1024px) 70vw, 94vw"
            className="object-contain transition-transform duration-500 group-hover:scale-[1.025]"
          />
        </span>
        {image.caption && (
          <span className="text-muted-foreground block px-5 py-4 text-sm">
            {image.caption}
          </span>
        )}
      </button>
      <dialog
        ref={dialog}
        aria-label={image.alt}
        onClose={() => trigger.current?.focus()}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close()
        }}
        className="fixed inset-0 m-auto max-h-[95dvh] w-[min(95vw,90rem)] max-w-none overflow-auto rounded-2xl bg-[#17172b] p-4 text-white shadow-2xl backdrop:bg-[#0d0d1f]/85 sm:p-6"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="truncate text-sm text-white/75">
            {image.caption ?? image.alt}
          </p>
          <button
            type="button"
            aria-label="Close enlarged image"
            onClick={() => dialog.current?.close()}
            className="rounded-full p-2 text-white hover:bg-white/15"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <div className="relative h-[min(78dvh,55rem)] w-full">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="95vw"
            className="object-contain"
          />
        </div>
      </dialog>
    </div>
  )
}
