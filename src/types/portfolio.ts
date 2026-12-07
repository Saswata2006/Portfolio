export type Profile = {
  name: string
  headline: string
  description: string
  aboutIntro: string
  learningApproach: string
  financePerspective: string
  portrait: { src: string; alt: string }
  aboutPortrait: { src: string; alt: string }
  interests: readonly string[]
}
export type Education = {
  institution: string
  degree: string
  minor?: string
  startDate?: string
  endDate?: string
  coursework?: readonly string[]
  milestones?: readonly string[]
}
export type Skill = { name: string; category: string }
export type ProjectCategory =
  | 'Data Science'
  | 'Machine Learning'
  | 'Artificial Intelligence'
  | 'Full-Stack Engineering'
  | 'Data Analytics'
  | 'Client Work'

export type ProjectImage = {
  src: string
  alt: string
  caption?: string
  orientation?: 'landscape' | 'portrait'
  browserFrame?: boolean
}

export type ProjectLink = { label: string; href: `https://${string}` }

export type ProjectCaseStudy = {
  overview: string
  problem?: string
  objectives?: readonly string[]
  role?: string
  architecture?: readonly string[]
  implementation?: readonly string[]
  challenges?: readonly { challenge: string; solution: string }[]
  results?: readonly { label: string; value: string; context: string }[]
  futureImprovements?: readonly string[]
  lessons?: readonly string[]
  machineLearning?: {
    dataset?: string
    preprocessing?: readonly string[]
    modelSelection?: string
    evaluation?: string
    calibration?: string
    explainability?: string
    comparisons?: string
    limitations?: readonly string[]
  }
  fullStack?: {
    applicationArchitecture?: string
    authentication?: string
    database?: string
    api?: string
    security?: string
    testing?: string
    deployment?: string
  }
}

export type Project = {
  slug: string
  title: string
  summary: string
  category: ProjectCategory
  categories: readonly ProjectCategory[]
  stack: readonly string[]
  status: string
  tone: 'lavender' | 'mint' | 'peach'
  mark: string
  featured: boolean
  caseStudy: ProjectCaseStudy
  images: readonly ProjectImage[]
  links?: readonly ProjectLink[]
}
export type SocialLink = {
  kind: 'github' | 'linkedin' | 'leetcode' | 'email'
  label: string
  href: `https://${string}` | `mailto:${string}`
}
