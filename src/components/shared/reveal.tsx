'use client'
import {
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
} from 'motion/react'
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: {
  children: ReactNode
  direction?: 'up' | 'left' | 'right'
  delay?: number
  className?: string
}) {
  const element = useRef<HTMLDivElement>(null)
  const played = useRef(false)
  const controls = useAnimationControls()
  const inView = useInView(element, { once: true, amount: 0.12 })
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) {
      controls.set({ opacity: 1, x: 0, y: 0 })
      return
    }
    if (played.current) return
    const offset =
      direction === 'up'
        ? { y: 28 }
        : direction === 'left'
          ? { x: -38 }
          : { x: 38 }
    controls.set({ opacity: 0, ...offset })
    if (inView) {
      played.current = true
      void controls.start({
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
      })
    }
  }, [controls, delay, direction, inView, reduced])

  return (
    <motion.div
      data-reveal
      data-reveal-direction={direction}
      ref={element}
      className={className}
      initial={false}
      animate={controls}
    >
      {children}
    </motion.div>
  )
}
