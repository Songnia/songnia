export interface Experience {
  company: string
  role: string
  period: string
  location: string
  summary: string
  highlights: string[]
  isWScale?: boolean
}

export const experiences: Experience[] = [
  {
    company: 'WScale',
    role: 'Founder / Product Engineer',
    period: '2023 – Present',
    location: 'Cameroon · Remote',
    isWScale: true,
    summary:
      'At WScale, I turn business requirements into digital products, working across product definition, user experience, frontend, backend, integrations, deployment and iteration.',
    highlights: [
      'Product Strategy',
      'UX Architecture',
      'Frontend Engineering',
      'Backend Engineering',
      'AI & Automation',
      'Deployment',
      'Growth Systems',
    ],
  },
  {
    company: 'SEM-PRODUCTION',
    role: 'Software / Product Development Intern',
    period: 'Nov 2024 – Present',
    location: 'Douala, Cameroon',
    summary:
      'From product requirements to real-world testing. Led the end-to-end delivery of the Visimags application and maintained the company web presence.',
    highlights: [
      'Requirements analysis and application specification',
      'Interface design and development',
      'Production deployment',
      'Alpha/Beta testing on the field',
      'Iteration from user feedback',
      'Maintenance',
      'Redesign of sem-prod.com (Cameroon) and eurogon.com (France)',
      'AI-assisted content production',
    ],
  },
  {
    company: 'Fondation AfricAvenir International',
    role: 'IT Volunteer / Web Developer',
    period: 'Feb 2025 – Present',
    location: 'Douala, Cameroon',
    summary:
      'Contributed to debugging, website maintenance and the redesign of the foundation main site, and built an internal member & contribution management system.',
    highlights: [
      'Debugging and website maintenance',
      'WordPress redesign (Elementor)',
      'Member & contribution management system',
      'Requirements analysis',
      'PHP · JavaScript · AJAX',
    ],
  },
]