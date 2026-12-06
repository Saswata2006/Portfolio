export type ReviewSkill = {
  name: string
  evidence: string | null
  status:
    'repository-evidenced' | 'legacy-self-described' | 'needs-confirmation'
}

export type ReviewSkillGroup = {
  domain: string
  skills: readonly ReviewSkill[]
}

/** Review ledger; the subset shown publicly is defined in skills.ts. */
export const skillsForReview = [
  {
    domain: 'Data Science',
    skills: [
      {
        name: 'Python',
        evidence: 'Fraud Risk Intelligence source and README.',
        status: 'repository-evidenced',
      },
      {
        name: 'Pandas',
        evidence: 'Fraud Risk Intelligence source and README.',
        status: 'repository-evidenced',
      },
      {
        name: 'NumPy',
        evidence: 'Fraud Risk Intelligence README.',
        status: 'repository-evidenced',
      },
      {
        name: 'Matplotlib',
        evidence: 'Fraud Risk Intelligence README.',
        status: 'repository-evidenced',
      },
      { name: 'Seaborn', evidence: null, status: 'needs-confirmation' },
      { name: 'Tableau', evidence: null, status: 'needs-confirmation' },
    ],
  },
  {
    domain: 'Machine Learning',
    skills: [
      {
        name: 'Scikit-learn',
        evidence: 'Fraud Risk Intelligence model source and README.',
        status: 'repository-evidenced',
      },
      { name: 'PyTorch', evidence: null, status: 'needs-confirmation' },
      {
        name: 'XGBoost',
        evidence: 'Fraud Risk Intelligence benchmark source and README.',
        status: 'repository-evidenced',
      },
      {
        name: 'SHAP',
        evidence: 'Fraud Risk Intelligence explanation source and README.',
        status: 'repository-evidenced',
      },
    ],
  },
  {
    domain: 'Generative AI',
    skills: [
      { name: 'LangGraph', evidence: null, status: 'needs-confirmation' },
      { name: 'OpenAI API', evidence: null, status: 'needs-confirmation' },
      { name: 'Groq', evidence: null, status: 'needs-confirmation' },
      { name: 'ChromaDB', evidence: null, status: 'needs-confirmation' },
    ],
  },
  {
    domain: 'Frontend',
    skills: [
      {
        name: 'React',
        evidence: 'Current portfolio source and package manifest.',
        status: 'repository-evidenced',
      },
      {
        name: 'Next.js',
        evidence: 'Current App Router source and package manifest.',
        status: 'repository-evidenced',
      },
      {
        name: 'TypeScript',
        evidence: 'Current .ts/.tsx source and strict tsconfig.',
        status: 'repository-evidenced',
      },
      {
        name: 'JavaScript',
        evidence: 'Current JavaScript browser smoke test.',
        status: 'repository-evidenced',
      },
      {
        name: 'Tailwind CSS',
        evidence: 'Current styles and package manifest.',
        status: 'repository-evidenced',
      },
    ],
  },
  {
    domain: 'Backend',
    skills: [
      {
        name: 'Node.js',
        evidence:
          'Legacy self-description; npm tooling alone is not backend evidence.',
        status: 'legacy-self-described',
      },
      {
        name: 'Express',
        evidence: 'Legacy self-description only.',
        status: 'legacy-self-described',
      },
      {
        name: 'Prisma',
        evidence: 'Khoj schema and services.',
        status: 'repository-evidenced',
      },
      {
        name: 'REST APIs',
        evidence:
          'Legacy self-description; clarify personal contribution to API design.',
        status: 'legacy-self-described',
      },
    ],
  },
  {
    domain: 'Databases',
    skills: [
      {
        name: 'MySQL',
        evidence: 'Legacy self-description only.',
        status: 'legacy-self-described',
      },
      {
        name: 'PostgreSQL',
        evidence: 'Khoj schema and services.',
        status: 'repository-evidenced',
      },
      {
        name: 'MongoDB',
        evidence: 'Legacy self-description only.',
        status: 'legacy-self-described',
      },
      {
        name: 'DuckDB',
        evidence: 'Fraud Risk Intelligence analysis source and README.',
        status: 'repository-evidenced',
      },
    ],
  },
  {
    domain: 'Cloud and tools',
    skills: [
      { name: 'AWS', evidence: null, status: 'needs-confirmation' },
      {
        name: 'Git',
        evidence: 'Repository history.',
        status: 'repository-evidenced',
      },
      {
        name: 'GitHub',
        evidence: 'Repository remote and merged pull request.',
        status: 'repository-evidenced',
      },
      {
        name: 'Vercel',
        evidence: 'Deployment reported by owner; hands-on use unverified.',
        status: 'needs-confirmation',
      },
      {
        name: 'Streamlit',
        evidence: 'Fraud Risk Intelligence dashboard source and README.',
        status: 'repository-evidenced',
      },
    ],
  },
] as const satisfies readonly ReviewSkillGroup[]
