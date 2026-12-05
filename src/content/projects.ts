import type { Project } from '@/types/portfolio'
// Titles were supplied by the portfolio owner. Details and screenshots await verification.
export const projects = [
  {
    slug: 'fraud-risk-intelligence',
    title: 'Fraud Risk Intelligence',
    images: [],
  },
  { slug: 'khoj', title: 'Khoj', images: [] },
  { slug: 'advocate-portfolio', title: 'Advocate Portfolio', images: [] },
] as const satisfies readonly Project[]
