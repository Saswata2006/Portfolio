export type ProjectReview = {
  title: string
  slug: string
  evidence: string
  publicationStatus: 'needs-verification'
  missing: readonly string[]
}

/** Owner-supplied titles that are not imported by public routes. */
export const projectsForReview = [
  {
    title: 'Renewable Energy Analysis',
    slug: 'renewable-energy-analysis',
    evidence:
      'Owner-supplied title only; no matching local project source found.',
    publicationStatus: 'needs-verification',
    missing: [
      'Repository or source artifacts',
      'Role and contribution',
      'Method and results',
      'Screenshots',
    ],
  },
  {
    title: 'Rapido Ride Analysis',
    slug: 'rapido-ride-analysis',
    evidence:
      'Earlier personal portfolio README describes a team analytics workflow; the team source was not available locally.',
    publicationStatus: 'needs-verification',
    missing: [
      'Current team repository review',
      'Approved attribution',
      'Dashboard captures',
      'Reproducible results',
    ],
  },
  {
    title: 'Solar Array Forecasting and Grid Optimization',
    slug: 'solar-array-forecasting-and-grid-optimization',
    evidence:
      'Owner-supplied title only; no matching local project source found.',
    publicationStatus: 'needs-verification',
    missing: [
      'Repository or source artifacts',
      'Dataset and model method',
      'Evaluation',
      'Screenshots',
    ],
  },
  {
    title: 'ShopEase',
    slug: 'shopease',
    evidence:
      'Earlier personal portfolio README describes a storefront and API; the cited source was not available locally.',
    publicationStatus: 'needs-verification',
    missing: [
      'Current repository review',
      'Role and contribution',
      'Feature verification',
      'Screenshots',
    ],
  },
  {
    title: 'Tomato Food Delivery',
    slug: 'tomato-food-delivery',
    evidence:
      'Local team repository contains React, Express, and MongoDB code; its README credits Saswataduity Bhuin with UI/UX design.',
    publicationStatus: 'needs-verification',
    missing: [
      'Owner approval of team attribution',
      'Approved scope of contribution',
      'Deployment verification',
      'Screenshots',
    ],
  },
] as const satisfies readonly ProjectReview[]
