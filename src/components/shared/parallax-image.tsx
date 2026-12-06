'use client'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
export function ParallaxImage({
  src,
  alt,
  priority = false,
  sizes,
  className = '',
}: {
  src: string
  alt: string
  priority?: boolean
  sizes: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18])
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        data-parallax
        className="absolute inset-[-24px]"
        style={reduced ? undefined : { y }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 hover:scale-[1.035]"
        />
      </motion.div>
    </div>
  )
}
