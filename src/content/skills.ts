/**
 * Published technologies are limited to tools evidenced by this repository.
 * Other domains are interests until the portfolio owner confirms specific skills.
 */
export type SkillDomain = {
  id: string
  title: string
  description: string
  tone: 'lavender' | 'mint' | 'peach' | 'indigo'
  size: 'wide' | 'standard'
  technologies: readonly { name: string; logo: string; evidence: string }[]
}

export const skillDomains = [
  {
    id: 'data',
    title: 'Data Science and Analytics',
    description: 'Exploring how data can clarify complex questions.',
    tone: 'lavender',
    size: 'wide',
    technologies: [],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    description: 'An area of study where models meet practical problems.',
    tone: 'mint',
    size: 'standard',
    technologies: [],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    description:
      'Interested in useful, responsible applications of generative systems.',
    tone: 'peach',
    size: 'standard',
    technologies: [],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description: 'The tools used to build this portfolio’s interface.',
    tone: 'indigo',
    size: 'wide',
    technologies: [
      {
        name: 'Next.js',
        logo: '/icons/skills/nextdotjs.svg',
        evidence: 'Current portfolio',
      },
      {
        name: 'React',
        logo: '/icons/skills/react.svg',
        evidence: 'Current portfolio',
      },
      {
        name: 'TypeScript',
        logo: '/icons/skills/typescript.svg',
        evidence: 'Current portfolio',
      },
      {
        name: 'Tailwind CSS',
        logo: '/icons/skills/tailwindcss.svg',
        evidence: 'Current portfolio',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    description: 'Interested in the systems and APIs behind useful products.',
    tone: 'peach',
    size: 'standard',
    technologies: [],
  },
  {
    id: 'databases',
    title: 'Databases',
    description:
      'Exploring reliable ways to structure and work with information.',
    tone: 'lavender',
    size: 'standard',
    technologies: [],
  },
  {
    id: 'tools',
    title: 'Cloud and Developer Tools',
    description:
      'Practical tools visible in the development history of this site.',
    tone: 'mint',
    size: 'standard',
    technologies: [
      {
        name: 'Git',
        logo: '/icons/skills/git.svg',
        evidence: 'Repository history',
      },
      {
        name: 'npm',
        logo: '/icons/skills/npm.svg',
        evidence: 'Package manifest',
      },
    ],
  },
  {
    id: 'finance',
    title: 'Finance and Financial Analytics',
    description:
      'Interested in the intersection of financial questions, data, and software.',
    tone: 'indigo',
    size: 'wide',
    technologies: [],
  },
] as const satisfies readonly SkillDomain[]
