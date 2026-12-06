import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { site } from '@/config/site'
import { socials } from '@/content/socials'
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#17172b] py-16 text-white">
      <div
        aria-hidden="true"
        className="bg-indigo/30 absolute -right-20 -bottom-40 h-96 w-96 rounded-full blur-3xl"
      />
      <div className="container-page relative grid gap-12 md:grid-cols-2">
        <div>
          <Link href="/" className="wordmark" aria-label={`${site.name} home`}>
            {site.wordmark}
            <span className="text-lavender">.</span>
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed text-white/75">
            Exploring the space between code, data, and intelligent design.
          </p>
        </div>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-start gap-6 md:justify-end"
        >
          {site.navigation.map((item) => (
            <Link
              className="hover:text-mint text-sm text-white/80 transition-colors"
              key={item.href}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-5 md:col-span-2">
          {socials.map((social) => (
            <a
              key={social.kind}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-mint text-sm text-white/80 transition-colors"
            >
              {social.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
        <p className="eyebrow text-white/60">
          © {new Date().getFullYear()} {site.name}
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-sm text-white md:justify-self-end"
        >
          Back to top <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
