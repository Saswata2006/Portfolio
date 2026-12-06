'use client'
import { motion, useAnimationControls, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
export default function Template({ children }: { children: ReactNode }) {
  const controls = useAnimationControls()
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    controls.set({ opacity: 0.72, y: 8 })
    void controls.start({ opacity: 1, y: 0, transition: { duration: 0.32 } })
  }, [controls, reduced])
  return (
    <motion.div data-route-transition initial={false} animate={controls}>
      {children}
    </motion.div>
  )
}
