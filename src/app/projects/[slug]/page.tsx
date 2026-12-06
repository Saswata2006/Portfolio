import { notFound } from 'next/navigation'
import { InnerPage } from '@/components/shared/inner-page'
import { ProjectGallery } from '@/components/shared/project-media'
import { projects } from '@/content/projects'
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) notFound()
  return (
    <InnerPage
      label="Project / Case study"
      title={project.title}
      intro="A verified case study is being prepared. Project details, results, and original screenshots will appear here when confirmed."
      tone="peach"
    >
      <section className="container-page py-24">
        <ProjectGallery images={project.images} title={project.title} />
        <p className="text-muted-foreground mt-8 max-w-xl text-sm">
          Original project screenshots and technical details are pending
          verification.
        </p>
      </section>
    </InnerPage>
  )
}
