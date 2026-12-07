import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import { Providers } from '@/components/layout/providers'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { site } from '@/config/site'
import { profile } from '@/content/profile'
import { isPreview, siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: `${site.name} | Portfolio`,
  description: `${site.name} is a B.Tech Computer Science Engineering student at Newton School of Technology with a minor in Finance, exploring data science, machine learning, AI, and full-stack engineering.`,
  authors: [{ name: profile.name }],
  metadataBase: new URL(siteUrl),
  robots: isPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Person',
                  '@id': `${siteUrl}/#person`,
                  name: profile.name,
                  url: siteUrl,
                  image: `${siteUrl}${profile.portrait.src}`,
                  sameAs: ['https://github.com/Saswata2006'],
                },
                {
                  '@type': 'WebSite',
                  '@id': `${siteUrl}/#website`,
                  name: `${profile.name} Portfolio`,
                  url: siteUrl,
                  author: { '@id': `${siteUrl}/#person` },
                },
              ],
            }).replace(/</g, '\\u003c'),
          }}
        />
        <Providers>
          <div id="top" />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
