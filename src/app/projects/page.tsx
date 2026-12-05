import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { InnerPage } from '@/components/shared/inner-page'
import { ProjectImageFrame } from '@/components/shared/project-media'
import { Reveal } from '@/components/shared/reveal'
import { projects } from '@/content/projects'
export default function ProjectsPage() {
  return (
    <InnerPage
      label="Work / Selected directions"
      title="Ideas in progress."
      intro="A space for projects where engineering, data, and practical problems meet. Case study details and original screenshots are being prepared."
    >
      <section className="container-page grid gap-14 py-24 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal
            key={project.slug}
            delay={index * 0.08}
            className={
              index === 2 ? 'md:col-span-2 md:max-w-[calc(50%-1.75rem)]' : ''
            }
          >
            <Link href={`/projects/${project.slug}`} className="group block">
              <ProjectImageFrame title={project.title} />
              <div className="mt-5 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {project.title}
                </h2>
                <ArrowUpRight
                  className="text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </div>
              <p className="text-muted-foreground mt-2 text-sm">
                View current project page
              </p>
            </Link>
          </Reveal>
        ))}
      </section>
    </InnerPage>
  )
}
