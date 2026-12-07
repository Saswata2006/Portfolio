import { access } from 'node:fs/promises'
import path from 'node:path'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ContactForm } from '@/components/sections/contact-form'
import { ResumeSection } from '@/components/sections/resume-section'
import { InnerPage } from '@/components/shared/inner-page'
import { Reveal } from '@/components/shared/reveal'
import { socials } from '@/content/socials'
import { contactDeliveryConfigured } from '@/lib/contact-delivery'
import { rateLimitConfigured } from '@/lib/contact-rate-limit'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  'Contact',
  'Contact Saswataduity Bhuin about software, data, and collaboration.',
  '/contact',
)

async function hasApprovedResume() {
  try {
    await access(path.join(process.cwd(), 'public/documents/resume.pdf'))
    return true
  } catch {
    return false
  }
}

export default async function ContactPage() {
  const resumeAvailable = await hasApprovedResume()
  const deliveryAvailable = contactDeliveryConfigured() && rateLimitConfigured()
  return (
    <InnerPage
      label="Contact / Conversation"
      title="Good ideas begin with a conversation."
      intro="If you have a question about a project, a thoughtful collaboration, or an idea worth exploring, I’d like to hear about it."
      tone="peach"
    >
      <section className="container-page grid gap-10 py-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] lg:gap-16 lg:py-28">
        <Reveal direction="left">
          <div className="border-border bg-surface shadow-indigo/5 rounded-[2rem] border p-6 shadow-lg sm:p-10 lg:p-12">
            <p className="eyebrow text-accent">Write a note</p>
            <h2 className="heading mt-5 max-w-xl">
              Tell me what’s on your mind.
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl leading-relaxed">
              {deliveryAvailable
                ? 'Share enough context for a useful reply.'
                : 'Secure delivery is still being configured; messages cannot be sent yet.'}
            </p>
            <div className="border-border my-8 border-t" />
            <ContactForm />
          </div>
        </Reveal>
        <div className="space-y-8">
          <Reveal direction="right" delay={0.08}>
            <div className="bg-indigo relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-10">
              <div
                aria-hidden="true"
                className="bg-lavender/25 absolute -right-12 -bottom-16 size-48 rounded-full blur-2xl"
              />
              <p className="eyebrow relative text-white/75">Beyond the form</p>
              <h2 className="relative mt-6 text-3xl font-semibold tracking-tight">
                Find the work. Start a conversation.
              </h2>
              <p className="relative mt-5 leading-relaxed text-white/80">
                Explore the case studies for the engineering questions,
                decisions, and tradeoffs behind each project.
              </p>
              <Link
                href="/projects"
                className="relative mt-8 inline-flex items-center gap-2 font-medium underline underline-offset-8 transition-transform hover:translate-x-1"
              >
                View projects <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          {socials.length > 0 && (
            <Reveal direction="right" delay={0.14}>
              <section
                aria-labelledby="contact-social-heading"
                className="bg-mint/25 rounded-[2rem] p-8 sm:p-10"
              >
                <p className="eyebrow text-accent">Elsewhere</p>
                <h2
                  id="contact-social-heading"
                  className="mt-4 text-2xl font-semibold"
                >
                  Verified profiles
                </h2>
                <ul className="mt-6 space-y-3">
                  {socials.map((social) => (
                    <li key={social.kind}>
                      <a
                        href={social.href}
                        target={social.kind === 'email' ? undefined : '_blank'}
                        rel={
                          social.kind === 'email'
                            ? undefined
                            : 'noopener noreferrer'
                        }
                        className="border-border hover:border-accent inline-flex w-full items-center justify-between rounded-xl border px-4 py-3 transition-colors"
                      >
                        {social.label}
                        <ArrowUpRight size={17} aria-hidden="true" />
                        {social.kind !== 'email' && (
                          <span className="sr-only">(opens in a new tab)</span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}
          {resumeAvailable && (
            <Reveal direction="right" delay={0.2}>
              <ResumeSection />
            </Reveal>
          )}
        </div>
      </section>
    </InnerPage>
  )
}
