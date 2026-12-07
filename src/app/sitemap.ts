import type { MetadataRoute } from 'next'
import { projects } from '@/content/projects'
import { siteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/about',
    '/projects',
    '/lab',
    '/contact',
    ...projects.map((project) => `/projects/${project.slug}`),
  ].map((path) => ({ url: new URL(path, siteUrl).toString() }))
}
