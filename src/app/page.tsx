import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import { profile } from '@/content/profile'
import { education } from '@/content/education'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/shared/reveal'
import { ParallaxImage } from '@/components/shared/parallax-image'
import { ProjectVisual } from '@/components/shared/project-visual'
import { projects } from '@/content/projects'
import { SkillsBento } from '@/components/sections/skills-bento'
import { FraudResults } from '@/components/sections/fraud-results'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('Home', profile.description, '/')

export default function HomePage() {
  return (
    <main id="main-content">
      <section
        className="soft-gradient relative overflow-hidden"
        aria-labelledby="hero-title"
      >
        <div className="container-page grid min-h-[min(900px,90vh)] items-center gap-12 py-16 lg:grid-cols-[1.12fr_.88fr] lg:gap-8 lg:py-24">
          <div className="relative z-10">
            <Reveal>
              <p className="eyebrow text-accent mb-8">
                {profile.name} / Computer science × Finance
              </p>
              <h1 id="hero-title" className="display max-w-[12ch]">
                Turning data into{' '}
                <span className="text-accent">intelligence.</span>
              </h1>
              <p className="text-muted-foreground mt-8 max-w-xl text-lg leading-relaxed md:text-xl">
                {profile.description}
              </p>
              <p className="eyebrow text-accent mt-7">
                Data Science · Machine Learning · Software Engineering
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Link href="/projects">
                    Explore my projects <ArrowUpRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-border bg-surface/70"
                >
                  <Link href="/about">About me</Link>
                </Button>
              </div>
            </Reveal>
          </div>
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div
              aria-hidden="true"
              className="hero-orb absolute -top-8 -right-6 h-36 w-36 rounded-full opacity-70 md:h-52 md:w-52"
            />
            <div
              aria-hidden="true"
              className="bg-mint/65 absolute -bottom-7 -left-7 h-28 w-28 rotate-[-15deg] rounded-[2rem] md:h-40 md:w-40"
            />
            <Reveal direction="right" delay={0.12}>
              <div className="photo-frame bg-surface relative rotate-2 rounded-[2.5rem] p-3">
                <ParallaxImage
                  src={profile.portrait.src}
                  alt={profile.portrait.alt}
                  priority
                  sizes="(min-width:1024px) 42vw, 90vw"
                  className="aspect-[4/5] rounded-[2rem]"
                />
              </div>
            </Reveal>
            <div className="eyebrow text-muted-foreground relative mt-6 flex flex-wrap justify-between gap-2">
              <span>Portrait / {profile.name}</span>
              <span>Full colour</span>
            </div>
          </div>
        </div>
        <div className="container-page pb-8">
          <a
            href="#about-preview"
            className="text-muted-foreground hover:text-accent inline-flex items-center gap-2 text-sm transition-colors"
          >
            Scroll to explore{' '}
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
      <section
        id="about-preview"
        className="container-page grid gap-12 py-24 lg:grid-cols-[.7fr_1.3fr] lg:py-36"
      >
        <Reveal direction="left">
          <p className="eyebrow text-accent mb-6">A little about me</p>
          <figure className="bg-peach/35 relative max-w-sm -rotate-2 rounded-[2rem] p-5 shadow-sm transition-transform duration-500 hover:rotate-0">
            <ParallaxImage
              src={profile.aboutPortrait.src}
              alt={profile.aboutPortrait.alt}
              sizes="(min-width:1024px) 28vw, 80vw"
              className="bg-surface aspect-[853/1280] rounded-[1.5rem]"
            />
            <figcaption className="eyebrow text-muted-foreground mt-5 px-1">
              A quieter moment / {profile.name}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading max-w-3xl">
            Curiosity sits at the intersection of{' '}
            <span className="text-accent">software, data, and people.</span>
          </h2>
          <p className="text-muted-foreground mt-8 max-w-2xl text-lg leading-relaxed">
            {profile.aboutIntro}
          </p>
          <Link
            href="/about"
            className="text-accent mt-8 inline-flex items-center gap-2 font-medium underline underline-offset-8"
          >
            More about me <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
      <section id="work-preview" className="bg-surface-alt/75 py-24 lg:py-32">
        <div className="container-page">
          <Reveal>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-accent mb-5">Selected directions</p>
                <h2 className="heading">
                  Work in focus<span className="text-accent">.</span>
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-accent inline-flex items-center gap-2 font-medium underline underline-offset-8"
              >
                View work page <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <div>
            {projects
              .filter((project) => project.featured)
              .map((project, index) => (
                <article
                  key={project.slug}
                  className="border-border grid gap-10 border-t py-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-16"
                >
                  <Reveal
                    direction={index % 2 ? 'right' : 'left'}
                    className={index % 2 ? 'lg:order-2' : ''}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Read the ${project.title} case study`}
                      className="block"
                    >
                      <ProjectVisual project={project} large />
                    </Link>
                  </Reveal>
                  <Reveal direction={index % 2 ? 'left' : 'right'} delay={0.08}>
                    <p className="eyebrow text-accent mb-5">
                      {project.category} / {project.status}
                    </p>
                    <h3 className="text-4xl leading-tight font-semibold tracking-[-.06em] md:text-5xl">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed">
                      {project.summary}
                    </p>
                    {project.caseStudy.problem && (
                      <p className="text-muted-foreground mt-4 max-w-xl leading-relaxed">
                        {project.caseStudy.problem}
                      </p>
                    )}
                    {project.slug === 'fraud-risk-intelligence' && (
                      <div className="mt-7">
                        <FraudResults compact />
                      </div>
                    )}
                    <ul
                      className="mt-7 flex flex-wrap gap-2"
                      aria-label={`${project.title} technologies`}
                    >
                      {project.stack.slice(0, 5).map((technology) => (
                        <li
                          key={technology}
                          className="border-border bg-surface rounded-full border px-3 py-2 text-xs font-medium"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-accent mt-9 inline-flex items-center gap-2 font-medium underline underline-offset-8"
                    >
                      Explore case study{' '}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                    {project.links?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-accent ml-5 inline-flex items-center gap-1 text-sm underline underline-offset-4"
                      >
                        {link.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </Reveal>
                </article>
              ))}
          </div>
        </div>
      </section>
      <SkillsBento />
      <section id="journey" className="bg-surface py-24 lg:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-accent mb-6">Engineering journey</p>
            <h2 className="heading">
              Learning in public. Building with intention.
            </h2>
          </Reveal>
          <div className="border-lavender border-l-2 pl-8">
            {education.map((entry) => (
              <Reveal
                key={`${entry.institution}-${entry.degree}`}
                direction="right"
              >
                <div className="before:bg-indigo relative pb-12 before:absolute before:top-1 before:-left-[39px] before:h-4 before:w-4 before:rounded-full">
                  <p className="eyebrow text-accent">Education</p>
                  <h3 className="mt-3 text-2xl font-semibold">
                    {entry.institution}
                  </h3>
                  <p className="text-muted-foreground mt-3 leading-relaxed">
                    {entry.degree}
                  </p>
                  {entry.minor && (
                    <p className="text-muted-foreground mt-1 leading-relaxed">
                      Minor in {entry.minor}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="contact-preview" className="container-page py-20 lg:py-28">
        <Reveal>
          <div className="bg-indigo relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-white md:px-16 md:py-20">
            <div
              aria-hidden="true"
              className="bg-lavender/50 absolute -top-20 -right-16 h-72 w-72 rounded-full blur-2xl"
            />
            <div
              aria-hidden="true"
              className="bg-mint/50 absolute right-32 -bottom-20 h-60 w-60 rounded-full blur-2xl"
            />
            <div className="relative max-w-3xl">
              <Sparkles aria-hidden="true" className="text-mint mb-8" />
              <p className="eyebrow mb-5 text-white/80">Let’s connect</p>
              <h2 className="heading">Good ideas begin with a conversation.</h2>
              <p className="mt-7 max-w-xl text-lg text-white/85">
                Interested in software, data, or an idea worth exploring? Visit
                the contact page to see how to connect as details become
                available.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-9 bg-white text-[#17172b] hover:bg-[#f0eefb]"
              >
                <Link href="/contact">
                  Contact page <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
