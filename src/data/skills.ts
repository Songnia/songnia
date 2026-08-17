export interface SkillCategory {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Material UI', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    skills: ['Python', 'Django', 'Django REST Framework', 'PHP', 'Laravel', 'REST APIs'],
  },
  {
    title: 'Data',
    skills: ['PostgreSQL', 'MySQL', 'Supabase'],
  },
  {
    title: 'Integrations',
    skills: ['Stripe', 'PayPal', 'CinetPay', 'Cloudinary', 'Third-party APIs'],
  },
  {
    title: 'Engineering & Delivery',
    skills: ['Git', 'GitHub', 'Linux', 'GitHub Actions', 'Deployment', 'Testing', 'Debugging'],
  },
  {
    title: 'Product',
    skills: [
      'Product Requirements',
      'Functional Specifications',
      'User Flows',
      'UX Architecture',
      'Prototyping',
      'Alpha/Beta Testing',
      'Product Iteration',
    ],
  },
  {
    title: 'AI & Automation',
    skills: [
      'AI-assisted Development',
      'LLM Workflows',
      'ChatGPT',
      'Codex',
      'Cursor',
      'Gemini',
      'Automation Workflows',
    ],
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business problem, users and constraints.',
  },
  {
    number: '02',
    title: 'Define',
    description: 'Translate problems into requirements, workflows and product scope.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Structure user journeys, interfaces and product architecture.',
  },
  {
    number: '04',
    title: 'Build',
    description: 'Develop frontend, backend, data and integrations.',
  },
  {
    number: '05',
    title: 'Ship',
    description: 'Deploy, test and monitor the product in real conditions.',
  },
  {
    number: '06',
    title: 'Iterate',
    description: 'Improve the product from feedback and observed usage.',
  },
]