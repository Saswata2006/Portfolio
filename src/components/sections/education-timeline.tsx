import { Reveal } from '@/components/shared/reveal'
import type { Education } from '@/types/portfolio'

export function EducationTimeline({
  entries,
}: {
  entries: readonly Education[]
}) {
  if (entries.length === 0) return null

  return (
    <section
      aria-labelledby="education-title"
      className="bg-surface-alt/75 py-24 lg:py-32"
    >
      <div className="container-page grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <Reveal direction="left">
          <p className="eyebrow text-accent mb-6">Education</p>
          <h2 id="education-title" className="heading">
            Where the questions begin.
          </h2>
        </Reveal>
        <ol className="border-lavender border-l-2 pl-8">
          {entries.map((entry, index) => (
            <li
              key={`${entry.institution}-${entry.degree}`}
              className="before:bg-indigo relative pb-12 before:absolute before:top-1 before:-left-[41px] before:h-4 before:w-4 before:rounded-full last:pb-0"
            >
              <Reveal direction="right" delay={index * 0.08}>
                {(entry.startDate || entry.endDate) && (
                  <p className="eyebrow text-accent mb-3">
                    {[entry.startDate, entry.endDate]
                      .filter(Boolean)
                      .join(' — ')}
                  </p>
                )}
                <h3 className="text-2xl font-semibold tracking-tight">
                  {entry.institution}
                </h3>
                <p className="text-muted-foreground mt-2 text-lg">
                  {entry.degree}
                </p>
                {entry.minor && (
                  <p className="text-muted-foreground mt-1">
                    Minor in {entry.minor}
                  </p>
                )}
                {entry.coursework && entry.coursework.length > 0 && (
                  <p className="text-muted-foreground mt-5">
                    Coursework: {entry.coursework.join(', ')}
                  </p>
                )}
                {entry.milestones && entry.milestones.length > 0 && (
                  <ul className="text-muted-foreground mt-5 list-disc space-y-2 pl-5">
                    {entry.milestones.map((milestone) => (
                      <li key={milestone}>{milestone}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
