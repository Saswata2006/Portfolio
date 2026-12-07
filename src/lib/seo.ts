import type { Metadata } from 'next'
import { profile } from '@/content/profile'

export const siteUrl = 'https://portfolio-red-seven-tm6qhcypo7.vercel.app'
export const isPreview = process.env.VERCEL_ENV === 'preview'
export const socialImage = '/images/professional-portrait.webp'

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = new URL(path, siteUrl).toString()
  return {
    title: `${title} | ${profile.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      siteName: `${profile.name} Portfolio`,
      title: `${title} | ${profile.name}`,
      description,
      images: [
        {
          url: socialImage,
          width: 1122,
          height: 1402,
          alt: profile.portrait.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${profile.name}`,
      description,
      images: [socialImage],
    },
  }
}
