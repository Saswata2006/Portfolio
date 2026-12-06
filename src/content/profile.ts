import type { Profile } from '@/types/portfolio'
export const profile = {
  name: 'Saswata',
  headline: 'Building intelligent systems with purpose.',
  description:
    'A Computer Science engineering student exploring the intersection of software engineering, machine learning, data, and finance.',
  interests: [
    'Data Science & Analytics',
    'Machine Learning & AI',
    'Full-Stack Engineering',
    'Finance & Financial Technology',
  ],
} as const satisfies Profile
