export type Profile = {
  name: string
  headline: string
  description: string
  interests: readonly string[]
}
export type Education = { institution: string; qualification: string }
export type Skill = { name: string; category: string }
export type ProjectImage = { src: string; alt: string }
export type Project = {
  slug: string
  title: string
  images: readonly ProjectImage[]
  description?: string
}
export type SocialLink = { label: string; href: `https://${string}` }
