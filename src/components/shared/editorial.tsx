import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('container-page', className)} {...props} />
}
export function Section({ className, ...props }: ComponentProps<'section'>) {
  return <section className={cn('py-16 md:py-24', className)} {...props} />
}
export function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="heading">{children}</h2>
}
export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="eyebrow text-muted-foreground">{children}</p>
}
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        'decoration-border underline underline-offset-4 hover:decoration-current',
        className,
      )}
      {...props}
    />
  )
}
export function ExternalLink({ children, ...props }: ComponentProps<'a'>) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
