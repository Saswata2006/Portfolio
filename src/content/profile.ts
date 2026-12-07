import type { Profile } from '@/types/portfolio'
export const profile = {
  name: 'Saswataduity Bhuin',
  headline: 'Building intelligent systems with purpose.',
  description:
    'I’m Saswataduity Bhuin, studying Computer Science Engineering at Newton School of Technology with a minor in Finance. I explore software, data, machine learning, and financial analytics.',
  aboutIntro:
    'I’m Saswataduity Bhuin, pursuing a B.Tech in Computer Science Engineering at Newton School of Technology with a minor in Finance. I’m interested in the point where useful software, careful data work, and real human questions meet.',
  learningApproach:
    'I learn by building, testing an idea, and returning to the details that could make it simpler or more useful.',
  financePerspective:
    'I’m especially interested in the overlap between finance and technology: where data can help frame a question and engineering can make the answer usable.',
  portrait: {
    src: '/images/professional-portrait.webp',
    alt: 'Professional colour portrait of Saswataduity Bhuin',
  },
  aboutPortrait: {
    src: '/images/sb.jpg',
    alt: 'Saswataduity Bhuin standing with folded arms in a red shirt',
  },
  interests: [
    'Data Science & Analytics',
    'Machine Learning & AI',
    'Full-Stack Engineering',
    'Finance & Financial Technology',
  ],
} as const satisfies Profile
