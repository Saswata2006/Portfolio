'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
export function ScrollEffects() {
  const path = usePathname()
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 25 })
  useEffect(() => {
    if (reduced || !matchMedia('(pointer:fine)').matches) return
    let alive = true
    let instance:
      | {
          destroy: () => void
          scrollTo: (target: string, options?: object) => void
        }
      | undefined
    import('lenis').then(({ default: Lenis }) => {
      if (!alive) return
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1,
      })
      instance = lenis
      let frame = 0
      const tick = (time: number) => {
        lenis.raf(time)
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      const onClick = (event: MouseEvent) => {
        if (!(event.target instanceof Element)) return
        const anchor = event.target.closest(
          'a[href^="#"]',
        ) as HTMLAnchorElement | null
        if (!anchor) return
        const id = anchor.getAttribute('href')
        if (id === '#main-content') return
        const target =
          id && id.length > 1 ? document.getElementById(id.slice(1)) : null
        if (id && target) {
          event.preventDefault()
          lenis.scrollTo(target, { offset: -80 })
          history.pushState(null, '', id)
        }
      }
      const onPopState = () => {
        const id = decodeURIComponent(location.hash.slice(1))
        const target = id && document.getElementById(id)
        if (target) lenis.scrollTo(target, { immediate: true, offset: -80 })
      }
      document.addEventListener('click', onClick)
      window.addEventListener('popstate', onPopState)
      const previous = instance?.destroy.bind(instance)
      instance = {
        destroy: () => {
          cancelAnimationFrame(frame)
          document.removeEventListener('click', onClick)
          window.removeEventListener('popstate', onPopState)
          previous?.()
        },
        scrollTo: lenis.scrollTo.bind(lenis),
      }
    })
    return () => {
      alive = false
      instance?.destroy()
    }
  }, [reduced, path])
  return (
    <motion.div
      data-scroll-progress
      aria-hidden="true"
      className="bg-accent fixed inset-x-0 top-0 z-50 h-1 origin-left"
      style={{ scaleX: reduced ? scrollYProgress : scaleX }}
    />
  )
}
