/**
 * Published technologies are limited to tools evidenced by this portfolio or
 * a reviewed project repository. A badge shows use, not proficiency.
 */
export type SkillDomain = {
  id: string
  title: string
  description: string
  tone: 'lavender' | 'mint' | 'peach' | 'indigo'
  size: 'wide' | 'standard'
  technologies: readonly {
    name: string
    logo?: string
    evidence: string
    projectSlug?: string
  }[]
}

export const skillDomains = [
  {
    id: 'data',
    title: 'Data Science and Analytics',
    description:
      'Data exploration and analysis documented in the fraud research prototype.',
    tone: 'lavender',
    size: 'wide',
    technologies: [
      {
        name: 'Python',
        logo: '/icons/skills/python.svg',
        evidence: 'Fraud Risk Intelligence repository',
        projectSlug: 'fraud-risk-intelligence',
      },
      {
        name: 'Pandas',
        logo: '/icons/skills/pandas.svg',
        evidence: 'Fraud Risk Intelligence repository',
        projectSlug: 'fraud-risk-intelligence',
      },
      {
        name: 'DuckDB',
        logo: '/icons/skills/duckdb.svg',
        evidence: 'Fraud Risk Intelligence repository',
        projectSlug: 'fraud-risk-intelligence',
      },
      {
        name: 'Streamlit',
        logo: '/icons/skills/streamlit.svg',
        evidence: 'Fraud Risk Intelligence dashboard',
        projectSlug: 'fraud-risk-intelligence',
      },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    description:
      'Model comparison and explanations in the fraud research prototype.',
    tone: 'mint',
    size: 'standard',
    technologies: [
      {
        name: 'scikit-learn',
        logo: '/icons/skills/scikitlearn.svg',
        evidence: 'Fraud Risk Intelligence repository',
        projectSlug: 'fraud-risk-intelligence',
      },
      {
        name: 'XGBoost',
        evidence: 'Fraud Risk Intelligence benchmark',
        projectSlug: 'fraud-risk-intelligence',
      },
      {
        name: 'SHAP',
        evidence: 'Fraud Risk Intelligence explanations',
        projectSlug: 'fraud-risk-intelligence',
      },
    ],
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
        evidence: 'Current portfolio and Khoj',
        projectSlug: 'khoj',
      },
      {
        name: 'React',
        logo: '/icons/skills/react.svg',
        evidence: 'Current portfolio and Advocate Portfolio',
        projectSlug: 'advocate-portfolio',
      },
      {
        name: 'TypeScript',
        logo: '/icons/skills/typescript.svg',
        evidence: 'Current portfolio and Khoj',
        projectSlug: 'khoj',
      },
      {
        name: 'Tailwind CSS',
        logo: '/icons/skills/tailwindcss.svg',
        evidence: 'Current portfolio and Advocate Portfolio',
        projectSlug: 'advocate-portfolio',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    description: 'Server-side route handling documented in Khoj.',
    tone: 'peach',
    size: 'standard',
    technologies: [
      {
        name: 'Next.js Route Handlers',
        logo: '/icons/skills/nextdotjs.svg',
        evidence: 'Khoj route handlers',
        projectSlug: 'khoj',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational storage and typed data access documented in Khoj.',
    tone: 'lavender',
    size: 'standard',
    technologies: [
      {
        name: 'PostgreSQL',
        logo: '/icons/skills/postgresql.svg',
        evidence: 'Khoj schema and services',
        projectSlug: 'khoj',
      },
      {
        name: 'Prisma',
        logo: '/icons/skills/prisma.svg',
        evidence: 'Khoj schema and services',
        projectSlug: 'khoj',
      },
    ],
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
