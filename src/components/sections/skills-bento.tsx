import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Cloud,
  Code2,
  Database,
  Landmark,
  Server,
  Sparkles,
} from 'lucide-react'
import { Reveal } from '@/components/shared/reveal'
import { skillDomains, type SkillDomain } from '@/content/skills'

const icons = {
  data: ChartNoAxesCombined,
  'machine-learning': BrainCircuit,
  'generative-ai': Sparkles,
  frontend: Code2,
  backend: Server,
  databases: Database,
  tools: Cloud,
  finance: Landmark,
} as const

const tones = {
  lavender: 'bg-lavender/35 dark:bg-lavender/15',
  mint: 'bg-mint/35 dark:bg-mint/15',
  peach: 'bg-peach/45 dark:bg-peach/15',
  indigo: 'bg-indigo/12 dark:bg-indigo/20',
} as const

function TechnologyBadge({
  technology,
}: {
  technology: SkillDomain['technologies'][number]
}) {
  const className =
    'border-border/70 bg-surface/85 text-foreground inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium'
  const content = (
    <>
      {technology.logo && (
        <span className="relative h-4 w-4 shrink-0 dark:invert">
          <Image
            src={technology.logo}
            alt=""
            fill
            sizes="16px"
            aria-hidden="true"
          />
        </span>
      )}
      {technology.name}
    </>
  )

  return technology.projectSlug ? (
    <Link
      href={`/projects/${technology.projectSlug}`}
      aria-label={`${technology.name}: view project evidence`}
      title={technology.evidence}
      className={`${className} hover:border-accent transition-colors`}
    >
      {content}
    </Link>
  ) : (
    <span title={technology.evidence} className={className}>
      {content}
    </span>
  )
}

export function SkillsBento() {
  return (
    <section
      id="skills-preview"
      aria-labelledby="skills-heading"
      className="container-page py-24 lg:py-36"
    >
      <Reveal>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow text-accent mb-6">Skills & directions</p>
            <h2 id="skills-heading" className="heading max-w-3xl">
              A toolkit shaped by{' '}
              <span className="text-accent">curiosity.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-xs text-sm leading-6">
            Named tools are backed by this site or reviewed project code. Other
            domains remain areas of exploration.
          </p>
        </div>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {skillDomains.map((domain, index) => {
          const Icon = icons[domain.id]
          return (
            <Reveal
              key={domain.id}
              delay={Math.min(index % 4, 3) * 0.08}
              direction={index % 2 ? 'right' : 'left'}
              className={domain.size === 'wide' ? 'md:col-span-2' : ''}
            >
              <article
                className={`${tones[domain.tone]} group border-border/60 flex h-full min-h-64 flex-col rounded-[1.75rem] border p-6 shadow-[0_10px_32px_-30px_rgba(23,23,43,.45)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_38px_-26px_rgba(79,70,217,.32)] md:p-8`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="border-border/50 bg-surface/70 text-accent inline-flex h-11 w-11 items-center justify-center rounded-2xl border">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="eyebrow text-muted-foreground">
                    {String(index + 1).padStart(2, '0')} / 08
                  </span>
                </div>
                <div className="mt-auto pt-8">
                  <p className="eyebrow text-accent mb-3">
                    {domain.technologies.length
                      ? 'Evidence in code'
                      : 'Area of exploration'}
                  </p>
                  <h3 className="max-w-md text-[1.45rem] leading-tight font-semibold tracking-[-.04em] md:text-[1.65rem]">
                    {domain.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 max-w-lg text-sm leading-6">
                    {domain.description}
                  </p>
                  {domain.technologies.length > 0 && (
                    <ul
                      aria-label={`${domain.title} technologies`}
                      className="mt-6 flex flex-wrap gap-2"
                    >
                      {domain.technologies.map((technology) => (
                        <li key={technology.name}>
                          <TechnologyBadge technology={technology} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
      <p className="text-muted-foreground mt-8 flex items-center gap-2 text-sm">
        <ArrowUpRight size={16} aria-hidden="true" /> Linked badges open the
        case study that documents their use.
      </p>
    </section>
  )
}
