import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { EducationTimeline } from '@/components/sections/education-timeline'
import { InnerPage } from '@/components/shared/inner-page'
import { ParallaxImage } from '@/components/shared/parallax-image'
import { Reveal } from '@/components/shared/reveal'
import { education } from '@/content/education'
import { profile } from '@/content/profile'
import { projects } from '@/content/projects'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('About', profile.aboutIntro, '/about')

export default function AboutPage() {
  return (
    <InnerPage
      label={`About / ${profile.name}`}
      title="Curious by design."
      intro={profile.aboutIntro}
      tone="mint"
    >
      <section className="container-page grid gap-12 py-24 md:grid-cols-[.85fr_1.15fr] md:items-center lg:gap-20 lg:py-32">
        <Reveal direction="left">
          <div className="bg-peach/35 relative rounded-[2.5rem] p-3 md:rotate-[-2deg]">
            <ParallaxImage
              src={profile.aboutPortrait.src}
              alt={profile.aboutPortrait.alt}
              priority
              sizes="(min-width:768px) 38vw, 90vw"
              className="bg-surface-alt aspect-[853/1280] rounded-[2rem]"
            />
          </div>
          <p className="eyebrow text-muted-foreground mt-5">
            Portrait / {profile.name}
          </p>
        </Reveal>
        <Reveal direction="right">
          <p className="eyebrow text-accent mb-6">What I’m exploring</p>
          <h2 className="heading">Engineering meets curiosity.</h2>
          <p className="text-muted-foreground mt-8 max-w-xl text-lg leading-relaxed">
            {profile.description}
          </p>
          <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {profile.interests.map((item) => (
              <li
                key={item}
                className="border-border border-b py-5 text-lg font-medium"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section
        className="bg-surface-alt/75 py-24 lg:py-32"
        aria-labelledby="approach-title"
      >
        <div className="container-page grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
          <Reveal direction="left">
            <p className="eyebrow text-accent mb-6">How I learn</p>
            <h2 id="approach-title" className="heading">
              Build. Question. Refine.
            </h2>
          </Reveal>
          <Reveal direction="right">
            <p className="max-w-3xl text-2xl leading-snug tracking-tight md:text-3xl">
              {profile.learningApproach}
            </p>
            <p className="text-muted-foreground mt-8 max-w-2xl leading-relaxed">
              {profile.financePerspective}
            </p>
          </Reveal>
        </div>
      </section>

      <EducationTimeline entries={education} />

      <section
        className="container-page py-24 lg:py-32"
        aria-labelledby="projects-title"
      >
        <Reveal>
          <p className="eyebrow text-accent mb-6">Project directions</p>
          <h2 id="projects-title" className="heading max-w-3xl">
            Ideas taking shape.
          </h2>
          <p className="text-muted-foreground mt-7 max-w-2xl leading-relaxed">
            These project titles are owner-supplied. Case study details and
            original images will follow after review.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <Link
                href={`/projects/${project.slug}`}
                className="border-border bg-surface hover:border-accent group flex min-h-48 flex-col justify-between rounded-3xl border p-7 transition-colors"
              >
                <span className="eyebrow text-accent">0{index + 1} / Work</span>
                <span className="flex items-end justify-between gap-4 text-xl font-semibold tracking-tight">
                  {project.title}
                  <ArrowUpRight
                    className="text-accent shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </InnerPage>
  )
}
