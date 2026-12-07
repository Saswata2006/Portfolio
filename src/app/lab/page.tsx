import { InnerPage } from '@/components/shared/inner-page'
import {
  ClassificationExplorer,
  FinanceExplorer,
} from '@/components/sections/lab-experiments'
import { Reveal } from '@/components/shared/reveal'
export default function LabPage() {
  return (
    <InnerPage
      label="Lab / Exploration"
      title="A place to experiment."
      intro="Hands-on tools for exploring model evaluation and financial risk. Change the inputs, inspect the formulas, and see what shifts."
      tone="mint"
    >
      <div className="container-page space-y-10 py-20 lg:py-28">
        <Reveal>
          <ClassificationExplorer />
        </Reveal>
        <Reveal direction="right">
          <FinanceExplorer />
        </Reveal>
      </div>
    </InnerPage>
  )
}
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  'Lab',
  'Interactive classification metrics and two-asset portfolio risk and return experiments.',
  '/lab',
)
