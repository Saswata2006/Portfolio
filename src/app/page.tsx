import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import { profile } from '@/content/profile'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/shared/reveal'
import { ParallaxImage } from '@/components/shared/parallax-image'
import { ProjectImageFrame } from '@/components/shared/project-media'
import { projects } from '@/content/projects'

const themes = [
  {
    number: '01',
    label: 'Data science & analytics',
    note: 'Finding patterns and asking better questions.',
    tone: 'bg-lavender/35',
  },
  {
    number: '02',
    label: 'Machine learning & AI',
    note: 'Exploring intelligent, useful systems.',
    tone: 'bg-mint/35',
  },
  {
    number: '03',
    label: 'Full-stack engineering',
    note: 'Building thoughtful experiences from end to end.',
    tone: 'bg-peach/40',
  },
  {
    number: '04',
    label: 'Finance & technology',
    note: 'Understanding decisions through data and software.',
    tone: 'bg-indigo/15',
  },
] as const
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
                Computer science / data / engineering
              </p>
              <h1 id="hero-title" className="display max-w-[12ch]">
                Building <span className="text-accent">intelligent</span>{' '}
                systems with purpose.
              </h1>
              <p className="text-muted-foreground mt-8 max-w-xl text-lg leading-relaxed md:text-xl">
                {profile.description}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Link href="/projects">
                    Explore my work <ArrowUpRight aria-hidden="true" />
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
                  src="/images/sb.jpg"
                  alt="Saswata, in a full-colour portrait"
                  priority
                  sizes="(min-width:1024px) 42vw, 90vw"
                  className="aspect-[4/5] rounded-[2rem]"
                />
              </div>
            </Reveal>
            <div className="eyebrow text-muted-foreground relative mt-6 flex justify-between">
              <span>Portrait / Saswata</span>
              <span>01 — 04</span>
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
          <div className="bg-peach/35 relative max-w-sm rounded-[2rem] p-5">
            <ParallaxImage
              src="/images/sb.jpg"
              alt="A second crop of Saswata's portrait"
              sizes="(min-width:1024px) 28vw, 80vw"
              className="aspect-square rounded-[1.5rem]"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading max-w-3xl">
            Curiosity sits at the intersection of{' '}
            <span className="text-accent">software, data, and people.</span>
          </h2>
          <p className="text-muted-foreground mt-8 max-w-2xl text-lg leading-relaxed">
            I’m a Computer Science engineering student exploring how thoughtful
            engineering and intelligent tools can make complex ideas useful.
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
          <div className="grid gap-8 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.1}>
                <div className="group">
                  <ProjectImageFrame title={project.title} />
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {project.title}
                    </h3>
                    <span className="eyebrow text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-2 text-sm">
                    Case study and images awaiting verification.
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="skills-preview" className="container-page py-24 lg:py-36">
        <Reveal>
          <p className="eyebrow text-accent mb-6">Engineering interests</p>
          <h2 className="heading max-w-3xl">
            A broad toolkit, guided by{' '}
            <span className="text-accent">curiosity.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {themes.map((item, index) => (
            <Reveal
              key={item.number}
              direction={index % 2 ? 'right' : 'left'}
              delay={index * 0.06}
            >
              <div
                className={`${item.tone} border-border/60 min-h-44 rounded-[1.5rem] border p-7 transition-transform duration-300 hover:-translate-y-1`}
              >
                <span className="eyebrow text-muted-foreground">
                  {item.number} / Focus
                </span>
                <h3 className="mt-7 text-2xl font-semibold tracking-tight">
                  {item.label}
                </h3>
                <p className="text-muted-foreground mt-2 text-sm">
                  {item.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="journey" className="bg-surface py-24 lg:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-accent mb-6">Engineering journey</p>
            <h2 className="heading">
              Learning in public. Building with intention.
            </h2>
          </Reveal>
          <div className="border-lavender border-l-2 pl-8">
            <Reveal direction="right">
              <div className="before:bg-indigo relative pb-12 before:absolute before:top-1 before:-left-[39px] before:h-4 before:w-4 before:rounded-full">
                <p className="eyebrow text-accent">Present focus</p>
                <h3 className="mt-3 text-2xl font-semibold">
                  Computer Science engineering
                </h3>
                <p className="text-muted-foreground mt-3 leading-relaxed">
                  Exploring full-stack development, data science, machine
                  learning, AI, and finance. Confirmed education and project
                  milestones will be added here.
                </p>
              </div>
            </Reveal>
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
