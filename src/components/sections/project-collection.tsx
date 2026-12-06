'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { ProjectVisual } from '@/components/shared/project-visual'
import { Reveal } from '@/components/shared/reveal'
import type { Project, ProjectCategory } from '@/types/portfolio'

type ProjectCard = Pick<
  Project,
  | 'slug'
  | 'title'
  | 'summary'
  | 'category'
  | 'categories'
  | 'stack'
  | 'tone'
  | 'mark'
  | 'images'
>

export function ProjectCollection({
  projects,
  categories,
}: {
  projects: readonly ProjectCard[]
  categories: readonly ProjectCategory[]
}) {
  const [selected, setSelected] = useState<ProjectCategory | 'All Projects'>(
    'All Projects',
  )
  const visible =
    selected === 'All Projects'
      ? projects
      : projects.filter((project) => project.categories.includes(selected))

  return (
    <section
      className="container-page py-20 lg:py-28"
      aria-label="Project collection"
    >
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {(['All Projects', ...categories] as const).map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selected === category}
            onClick={() => setSelected(category)}
            className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-[background,color,border-color,transform] hover:-translate-y-0.5 ${selected === category ? 'border-accent bg-accent text-accent-foreground' : 'border-border bg-surface text-foreground hover:border-accent'}`}
          >
            {category}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-muted-foreground mb-10 text-sm">
        {visible.length} {visible.length === 1 ? 'project' : 'projects'} shown
      </p>
      {visible.length === 0 ? (
        <div className="border-border bg-surface-alt rounded-[2rem] border p-10">
          <h2 className="text-2xl font-semibold">
            More work is being verified.
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl">
            No reviewed case study is ready in this category yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-12 md:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
          {visible.map((project, index) => (
            <Reveal
              key={project.slug}
              direction={index % 2 ? 'right' : 'left'}
              delay={Math.min(index, 3) * 0.06}
              className={
                index === 0 && selected === 'All Projects'
                  ? 'md:col-span-2'
                  : ''
              }
            >
              <article className="group">
                <Link href={`/projects/${project.slug}`} className="block">
                  <ProjectVisual
                    project={project}
                    large={index === 0 && selected === 'All Projects'}
                  />
                  <div className="mt-6 flex items-start justify-between gap-5">
                    <div>
                      <p className="eyebrow text-accent mb-3">
                        {project.category}
                      </p>
                      <h2 className="text-3xl font-semibold tracking-[-.05em] md:text-4xl">
                        {project.title}
                      </h2>
                    </div>
                    <ArrowUpRight
                      className="text-accent mt-2 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">
                    {project.summary}
                  </p>
                  <ul
                    className="text-muted-foreground mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs"
                    aria-label={`${project.title} technologies`}
                  >
                    {project.stack.slice(0, 5).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
