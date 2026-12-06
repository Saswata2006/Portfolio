import { ArrowDownToLine, ArrowUpRight, FileText } from 'lucide-react'

const resumePath = '/documents/resume.pdf'

export function ResumeSection() {
  return (
    <section
      aria-labelledby="resume-heading"
      className="bg-lavender/25 rounded-[2rem] p-8 sm:p-10"
    >
      <FileText className="text-accent size-8" aria-hidden="true" />
      <p className="eyebrow text-accent mt-7">Résumé</p>
      <h2 id="resume-heading" className="mt-4 text-2xl font-semibold">
        A closer look at my work.
      </h2>
      <div className="border-border bg-surface mt-6 hidden overflow-hidden rounded-xl border sm:block">
        <iframe
          title="Résumé PDF preview"
          src={`${resumePath}#view=FitH`}
          className="h-80 w-full"
          loading="lazy"
        />
      </div>
      <div className="mt-6 flex flex-wrap gap-4">
        <a
          href={resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent inline-flex items-center gap-2 font-medium underline underline-offset-4"
        >
          Preview PDF <ArrowUpRight size={17} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a
          href={resumePath}
          download="Saswataduity-Bhuin-Resume.pdf"
          className="text-accent inline-flex items-center gap-2 font-medium underline underline-offset-4"
        >
          Download PDF <ArrowDownToLine size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
