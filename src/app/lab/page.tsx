import { InnerPage } from '@/components/shared/inner-page'
export default function LabPage() {
  return (
    <InnerPage
      label="Lab / Exploration"
      title="A place to experiment."
      intro="An evolving space for experiments in software, data, and intelligent systems. Documented explorations will be published here."
      tone="mint"
    >
      <section className="container-page py-24">
        <div className="border-border bg-surface rounded-[2rem] border p-10 md:p-16">
          <p className="eyebrow text-accent">Coming into focus</p>
          <p className="mt-6 max-w-2xl text-2xl leading-snug">
            Thoughtful experiments deserve context. This lab will grow as each
            idea is ready to share.
          </p>
        </div>
      </section>
    </InnerPage>
  )
}
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  'Lab',
  'An evolving space for experiments in software, data, and intelligent systems.',
  '/lab',
)
