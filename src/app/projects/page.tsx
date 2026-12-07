import { InnerPage } from '@/components/shared/inner-page'
import { ProjectCollection } from '@/components/sections/project-collection'
import { projectCategories, projects } from '@/content/projects'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  'Projects',
  'Explore research prototypes and software case studies by Saswataduity Bhuin.',
  '/projects',
)

const projectCards = projects.map(
  ({
    slug,
    title,
    summary,
    category,
    categories,
    stack,
    tone,
    mark,
    images,
  }) => ({
    slug,
    title,
    summary,
    category,
    categories,
    stack,
    tone,
    mark,
    images,
  }),
)

export default function ProjectsPage() {
  return (
    <InnerPage
      label="Work / Selected projects"
      title="Work in context."
      intro="Research prototypes and software work, documented from the evidence available today. Explore by discipline or open a case study for the engineering details."
    >
      <ProjectCollection
        projects={projectCards}
        categories={projectCategories}
      />
    </InnerPage>
  )
}
