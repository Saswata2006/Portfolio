import { profile } from '@/content/profile'

export const site = {
  name: profile.name,
  wordmark: 'saswata',
  navigation: [
    { label: 'Work', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Lab', href: '/lab' },
    { label: 'Contact', href: '/contact' },
  ],
} as const
