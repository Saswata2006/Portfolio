export type Profile = {
  name: string
  headline: string
  description: string
  aboutIntro: string
  learningApproach: string
  financePerspective: string
  portrait: { src: string; alt: string }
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
export type ProjectImage = { src: string; alt: string }
export type Project = {
  slug: string
  title: string
  images: readonly ProjectImage[]
  description?: string
}
export type SocialLink = { label: string; href: `https://${string}` }
