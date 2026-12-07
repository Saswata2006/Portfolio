import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/shared/reveal'
import { ProjectGallery } from '@/components/shared/project-media'
import type { Project } from '@/types/portfolio'
import { FraudResults } from '@/components/sections/fraud-results'

function StudySection({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children: ReactNode
}) {
  return (
    <section className="border-border grid gap-8 border-t py-16 lg:grid-cols-[.35fr_1fr] lg:gap-16 lg:py-20">
      <Reveal direction="left">
        <p className="eyebrow text-accent">{label}</p>
      </Reveal>
      <Reveal direction="right">
        <h2 className="mb-7 text-3xl font-semibold tracking-[-.05em] md:text-4xl">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  )
}

const paragraph = 'text-muted-foreground max-w-3xl text-lg leading-relaxed'

export function ProjectCaseStudy({ project }: { project: Project }) {
  const study = project.caseStudy
  const ml = study.machineLearning
  const fullStack = study.fullStack
  const mlDetails = ml
    ? [
        ['Dataset', ml.dataset],
        ['Model selection', ml.modelSelection],
        ['Evaluation', ml.evaluation],
        ['Calibration', ml.calibration],
        ['Explainability', ml.explainability],
        ['Comparisons', ml.comparisons],
      ].filter((item): item is [string, string] => Boolean(item[1]))
    : []
  const appDetails = fullStack
    ? [
        ['Application architecture', fullStack.applicationArchitecture],
        ['Authentication', fullStack.authentication],
        ['Database design', fullStack.database],
        ['API design', fullStack.api],
        ['Security', fullStack.security],
        ['Testing', fullStack.testing],
        ['Deployment', fullStack.deployment],
      ].filter((item): item is [string, string] => Boolean(item[1]))
    : []

  return (
    <div className="container-page pb-8">
      <StudySection label="01 / Context" title="The work in context">
        <p className={paragraph}>{study.overview}</p>
        {study.problem && (
          <div className="bg-lavender/20 mt-9 rounded-2xl p-7">
            <p className="eyebrow text-accent mb-3">The problem</p>
            <p className={paragraph}>{study.problem}</p>
          </div>
        )}
      </StudySection>

      {study.objectives && study.objectives.length > 0 && (
        <StudySection label="02 / Intent" title="Objectives">
          <ul className="space-y-4">
            {study.objectives.map((objective) => (
              <li
                key={objective}
                className="border-border flex gap-5 border-b pb-4 text-lg"
              >
                <span className="text-accent font-mono">↗</span>
                {objective}
              </li>
            ))}
          </ul>
        </StudySection>
      )}

      {study.role && (
        <StudySection label="Role" title="My contribution">
          <p className={paragraph}>{study.role}</p>
        </StudySection>
      )}

      <StudySection label="03 / Toolkit" title="Technical stack">
        <ul className="flex flex-wrap gap-3">
          {project.stack.map((technology) => (
            <li
              key={technology}
              className="border-border bg-surface rounded-full border px-4 py-2 text-sm font-medium"
            >
              {technology}
            </li>
          ))}
        </ul>
      </StudySection>

      {study.architecture && study.architecture.length > 0 && (
        <StudySection label="04 / Structure" title="System architecture">
          <ol className="border-lavender space-y-6 border-l-2 pl-6">
            {study.architecture.map((step, index) => (
              <li
                key={step}
                className="before:bg-indigo relative before:absolute before:top-2 before:-left-[31px] before:h-3 before:w-3 before:rounded-full"
              >
                <span className="eyebrow text-accent">
                  Step {String(index + 1).padStart(2, '0')}
                </span>
                <p className={`${paragraph} mt-2`}>{step}</p>
              </li>
            ))}
          </ol>
        </StudySection>
      )}

      {study.implementation && study.implementation.length > 0 && (
        <StudySection label="05 / Build" title="Implementation">
          <div className="space-y-5">
            {study.implementation.map((item) => (
              <p key={item} className={paragraph}>
                {item}
              </p>
            ))}
          </div>
        </StudySection>
      )}

      {study.challenges && study.challenges.length > 0 && (
        <StudySection label="06 / Decisions" title="Challenges and solutions">
          <div className="grid gap-5 md:grid-cols-2">
            {study.challenges.map(({ challenge, solution }) => (
              <div
                key={challenge}
                className="border-border bg-surface rounded-2xl border p-6"
              >
                <h3 className="font-semibold">{challenge}</h3>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {solution}
                </p>
              </div>
            ))}
          </div>
        </StudySection>
      )}

      {study.results && study.results.length > 0 && (
        <StudySection label="07 / Evidence" title="Results and evaluation">
          {project.slug === 'fraud-risk-intelligence' && <FraudResults />}
          {project.slug !== 'fraud-risk-intelligence' && (
            <div className="grid gap-5 sm:grid-cols-2">
              {study.results.map((result) => (
                <div key={result.label} className="bg-mint/25 rounded-2xl p-7">
                  <p className="eyebrow text-accent">{result.label}</p>
                  <p className="mt-5 text-5xl font-semibold tracking-[-.07em]">
                    {result.value}
                  </p>
                  <p className="text-muted-foreground mt-5 text-sm leading-relaxed">
                    {result.context}
                  </p>
                </div>
              ))}
            </div>
          )}
        </StudySection>
      )}

      {ml &&
        (mlDetails.length > 0 ||
          ml.preprocessing?.length ||
          ml.limitations?.length) && (
          <StudySection label="ML / Methods" title="Model and data notes">
            {mlDetails.length > 0 && (
              <dl className="space-y-6">
                {mlDetails.map(([term, detail]) => (
                  <div key={term} className="border-border border-b pb-5">
                    <dt className="font-semibold">{term}</dt>
                    <dd className="text-muted-foreground mt-2 leading-relaxed">
                      {detail}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {ml.preprocessing && ml.preprocessing.length > 0 && (
              <div className="mt-8">
                <h3 className="font-semibold">Preprocessing</h3>
                <ul className="text-muted-foreground mt-3 list-disc space-y-2 pl-5">
                  {ml.preprocessing.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            {ml.limitations && ml.limitations.length > 0 && (
              <div className="bg-peach/20 mt-8 rounded-2xl p-6">
                <h3 className="font-semibold">Limitations</h3>
                <ul className="text-muted-foreground mt-3 list-disc space-y-2 pl-5">
                  {ml.limitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </StudySection>
        )}

      {appDetails.length > 0 && (
        <StudySection label="App / Methods" title="Application notes">
          <dl className="space-y-6">
            {appDetails.map(([term, detail]) => (
              <div key={term} className="border-border border-b pb-5">
                <dt className="font-semibold">{term}</dt>
                <dd className="text-muted-foreground mt-2 leading-relaxed">
                  {detail}
                </dd>
              </div>
            ))}
          </dl>
        </StudySection>
      )}

      {project.images.length > 0 && (
        <StudySection label="Visual record" title="Project gallery">
          <ProjectGallery images={project.images} />
        </StudySection>
      )}

      {study.lessons && study.lessons.length > 0 && (
        <StudySection label="Reflection" title="Lessons learned">
          <ul className="text-muted-foreground list-disc space-y-3 pl-5">
            {study.lessons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </StudySection>
      )}

      {study.futureImprovements && study.futureImprovements.length > 0 && (
        <StudySection label="Next" title="Future improvements">
          <ul className="text-muted-foreground list-disc space-y-3 pl-5">
            {study.futureImprovements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </StudySection>
      )}

      {project.links && project.links.length > 0 && (
        <StudySection label="Explore" title="Project links">
          <div className="flex flex-wrap gap-4">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border bg-surface text-accent inline-flex items-center gap-2 rounded-full border px-5 py-3 font-medium"
              >
                {link.label} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </StudySection>
      )}
    </div>
  )
}
