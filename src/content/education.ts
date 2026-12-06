import type { Education } from '@/types/portfolio'
// Owner-confirmed identity and qualification. Unknown dates and milestones stay absent.
export const education = [
  {
    institution: 'Newton School of Technology',
    degree: 'B.Tech Computer Science Engineering',
    minor: 'Finance',
  },
] as const satisfies readonly Education[]
