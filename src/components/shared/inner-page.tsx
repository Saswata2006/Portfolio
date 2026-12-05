import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/shared/reveal'
export function InnerPage({
  label,
  title,
  intro,
  children,
  tone = 'lavender',
}: {
  label: string
  title: string
  intro: string
  children?: ReactNode
  tone?: 'lavender' | 'mint' | 'peach'
}) {
  const bg =
    tone === 'mint'
      ? 'bg-mint/25'
      : tone === 'peach'
        ? 'bg-peach/30'
        : 'bg-lavender/25'
  return (
    <main id="main-content">
      <section className={`${bg} relative overflow-hidden py-24 md:py-32`}>
        <div
          aria-hidden="true"
          className="bg-surface/45 absolute -top-24 -right-24 h-80 w-80 rounded-full blur-2xl"
        />
        <div className="container-page relative">
          <Reveal>
            <p className="eyebrow text-accent mb-8">{label}</p>
            <h1 className="display max-w-4xl">{title}</h1>
            <p className="text-muted-foreground mt-8 max-w-2xl text-lg leading-relaxed md:text-xl">
              {intro}
            </p>
          </Reveal>
        </div>
      </section>
      {children}
      <div className="container-page py-16">
        <Link
          href="/"
          className="text-accent inline-flex items-center gap-2 underline underline-offset-8"
        >
          Back to home <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </main>
  )
}
