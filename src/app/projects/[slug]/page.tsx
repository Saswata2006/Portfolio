import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { ProjectCaseStudy } from '@/components/sections/project-case-study'
import { InnerPage } from '@/components/shared/inner-page'
import { ProjectVisual } from '@/components/shared/project-visual'
import { Reveal } from '@/components/shared/reveal'
import { site } from '@/config/site'
import { projects } from '@/content/projects'
import { pageMetadata, siteUrl } from '@/lib/seo'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) return {}
  return pageMetadata(project.title, project.summary, `/projects/${slug}`)
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) notFound()
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: project.title,
            description: project.summary,
            url: `${siteUrl}/projects/${project.slug}`,
            author: { '@type': 'Person', name: site.name },
          }).replace(/</g, '\\u003c'),
        }}
      />
      <InnerPage
        label={`Project / ${project.category}`}
        title={project.title}
        intro={project.summary}
        tone={project.tone}
      >
        <section
          className="container-page py-16 lg:py-24"
          aria-label={`${project.title} overview`}
        >
          <Reveal>
            <ProjectVisual project={project} large />
            <div className="text-muted-foreground mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <span>{project.category}</span>
              <span>{project.status}</span>
              {project.images.length > 0 && (
                <span>{project.images.length} project images</span>
              )}
            </div>
          </Reveal>
        </section>
        <ProjectCaseStudy project={project} />
        <div className="container-page pb-12">
          <Link
            href="/projects"
            className="text-accent inline-flex items-center gap-2 font-medium underline underline-offset-8"
          >
            <ArrowLeft size={17} aria-hidden="true" /> All projects
          </Link>
        </div>
      </InnerPage>
    </>
  )
}
