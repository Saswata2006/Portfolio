'use client'
import { motion, useReducedMotion } from 'motion/react'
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
  const reduced = useReducedMotion()
  const offset =
    direction === 'up'
      ? { y: 28 }
      : direction === 'left'
        ? { x: -38 }
        : { x: 38 }
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
