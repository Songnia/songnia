export interface CaseStudy {
  overview: string
  problem?: string
  productContext?: string
  role?: string[]
  coreFeatures?: string[]
  technicalArchitecture?: string[]
  challenges?: string[]
  engineeringDecisions?: string[]
  result?: string
  learned?: string
}

export interface Project {
  slug: string
  name: string
  category: string
  shortDescription: string
  role: string[]
  technologies: string[]
  image?: string
  liveUrl?: string
  githubUrl?: string
  caseStudyUrl?: string
  featured?: boolean
  position: number
  caseStudy?: CaseStudy
}

export const selectedWork: Project[] = [
  {
    slug: 'vanda-studio',
    name: 'Vanda Studio',
    category: 'SaaS Platform for Creative Professionals',
    shortDescription:
      'One workspace for creative professionals to showcase their work, manage invoicing and payment workflows, and build a professional web presence.',
    role: ['Product Engineering', 'Full-Stack Development'],
    technologies: ['React 19', 'TypeScript', 'Vite', 'Laravel 12', 'Material UI', 'Tailwind CSS'],
    liveUrl: 'https://app.vanda-studio.org/',
    githubUrl: 'https://github.com/Songnia',
    featured: true,
    position: 1,
    caseStudy: {
      overview:
        'Full-stack SaaS platform for photographers, freelance graphic designers and videographers to showcase their work through professional galleries, simplify invoicing and payment workflows, and create a professional website from one workspace.',
      problem:
        'Creative professionals juggle multiple disconnected tools to show their work, invoice clients and maintain an online presence.',
      productContext:
        'A SaaS workspace with a distinct public interface and an administration interface, built around the workflow of a creative business.',
      role: [
        'Product Architecture',
        'UX',
        'Frontend Engineering',
        'Backend Engineering',
        'Deployment',
      ],
      coreFeatures: [
        'Professional galleries to present work',
        'Invoicing and payment workflows',
        'Professional website / presence builder',
        'Centralized SaaS workspace',
        'Distinct public and administration interfaces',
        'Media management',
        'PDF document generation (client-side)',
        'Installable experience (PWA)',
        'Interface internationalization (i18n)',
      ],
      technicalArchitecture: [
        'Frontend: React 19 · TypeScript · Vite · Material UI · Tailwind CSS',
        'Backend: PHP 8.2+ · Laravel 12 · Laravel Sanctum',
        'Data / Media: Laravel Media Library',
        'Delivery: GitHub Actions · separate public and admin builds',
        'Additional: Axios · React Router · i18next · React PDF · PWA',
      ],
      challenges: [
        'Shipping and maintaining two distinct builds (public + admin) from a shared codebase',
      ],
      engineeringDecisions: [
        'Separate public and admin application builds delivered through GitHub Actions',
      ],
      result:
        'TODO: VALIDATE — live product and adoption metrics to be confirmed.',
    },
  },
  {
    slug: 'school-vision',
    name: 'School Vision',
    category: 'School Management Platform',
    shortDescription:
      'Centralizing students, enrollment, tuition, payments and administration.',
    role: ['Product Architecture', 'Full-Stack Development'],
    technologies: ['Full-Stack'],
    featured: true,
    position: 2,
    caseStudy: {
      overview:
        'A digital platform designed to centralize school operations, including student management, enrollment, tuition, payments and administration.',
      problem: 'TODO: VALIDATE — exact problem statement.',
      productContext:
        'School administration workflows covering students, enrollment, tuition and payments.',
      role: ['Product Architecture', 'Full-Stack Development'],
      coreFeatures: [
        'Student management',
        'Enrollment workflows',
        'Tuition and payments',
        'School administration',
      ],
      technicalArchitecture: ['TODO: VALIDATE — exact technology stack'],
      result: 'TODO: VALIDATE — metrics and live URL.',
    },
  },
  {
    slug: 'lo-befree',
    name: 'L.O by Befree',
    category: 'B2B Marketplace',
    shortDescription:
      'B2B marketplace designed around international commerce workflows.',
    role: ['Product Engineering', 'Frontend Engineering', 'Backend Engineering'],
    technologies: ['Full-Stack'],
    featured: true,
    position: 3,
    caseStudy: {
      overview:
        'B2B marketplace designed around international commerce workflows.',
      problem: 'TODO: VALIDATE — exact problem statement.',
      productContext: 'International commerce workflows for B2B transactions.',
      role: ['Product Engineering', 'Frontend Engineering', 'Backend Engineering'],
      coreFeatures: ['Marketplace architecture', 'Product requirements', 'UX / business workflows'],
      technicalArchitecture: ['TODO: VALIDATE — exact technology stack'],
      result: 'TODO: VALIDATE — metrics and live URL.',
    },
  },
  {
    slug: 'befree-ecommerce',
    name: 'Be-Free E-commerce',
    category: 'Full-Stack E-commerce Platform',
    shortDescription:
      'Customer journey, products, administration, payments and backend for an e-commerce platform.',
    role: ['Frontend Engineering', 'Backend Engineering', 'Data', 'Integrations'],
    technologies: ['React', 'Material UI', 'Django REST Framework', 'PostgreSQL / Supabase', 'Stripe', 'Cloudinary'],
    featured: true,
    position: 4,
    caseStudy: {
      overview:
        'Full-stack e-commerce platform covering the customer journey, products, administration, payments, data and integrations.',
      problem: 'TODO: VALIDATE — exact problem statement.',
      role: ['Frontend Engineering', 'Backend Engineering', 'Data', 'Integrations'],
      coreFeatures: ['Customer journey', 'Products', 'Administration', 'Payments'],
      technicalArchitecture: [
        'React · Material UI',
        'Django REST Framework',
        'PostgreSQL / Supabase',
        'Stripe · Cloudinary',
      ],
      result: 'TODO: VALIDATE — metrics and live URL.',
    },
  },
  {
    slug: 'startjobs',
    name: 'StartJobs',
    category: 'Employment Marketplace',
    shortDescription:
      'A digital employment platform connecting young job seekers with employers in Cameroon.',
    role: ['Frontend Engineering', 'Backend Engineering', 'Authentication'],
    technologies: ['Full-Stack'],
    featured: true,
    position: 5,
    caseStudy: {
      overview:
        'A digital employment platform connecting young job seekers with employers in Cameroon.',
      problem:
        'Young job seekers in Cameroon lack a structured channel to find opportunities.',
      productContext:
        'Marketplace connecting candidates and employers, with distinct workflows for each side.',
      role: ['Frontend Engineering', 'Backend Engineering', 'Authentication'],
      coreFeatures: ['Candidate workflows', 'Employer workflows', 'Authentication', 'Marketplace architecture'],
      technicalArchitecture: ['TODO: VALIDATE — exact technology stack'],
      result:
        'TODO: VALIDATE — before exposing as a main project, clean demo credentials and confirm no real secrets are exposed.',
    },
  },
  {
    slug: 'force',
    name: 'Force',
    category: 'Inventory Management Software',
    shortDescription:
      'Business inventory workflows: products, stock and business logic.',
    role: ['Frontend Engineering', 'Backend Engineering', 'Business Logic'],
    technologies: ['React', 'TypeScript', 'Laravel'],
    featured: true,
    position: 6,
    caseStudy: {
      overview: 'Inventory management software for business operations.',
      problem: 'TODO: VALIDATE — exact problem statement.',
      role: ['Frontend Engineering', 'Backend Engineering', 'Business Logic'],
      coreFeatures: ['Inventory workflows', 'Business software', 'Business logic'],
      technicalArchitecture: ['React', 'TypeScript', 'Laravel'],
      result: 'TODO: VALIDATE — metrics and live URL.',
    },
  },
]

export const visimagsProject: Project = {
  slug: 'visimags',
  name: 'Visimags',
  category: 'Product Development & Real-World Testing',
  shortDescription:
    'From product requirements to real-world testing.',
  role: ['Requirements Analysis', 'Specification', 'Interface Design', 'Development', 'Deployment', 'Testing'],
  technologies: ['Web App', 'Maintenance', 'Alpha/Beta Testing'],
  position: 7,
  caseStudy: {
    overview:
      'Business web application delivered end-to-end: requirements analysis, specification, interface design, development, production deployment, Alpha/Beta testing in the field, iteration and maintenance.',
    result:
      'TODO: VALIDATE — no invented user or metric numbers.',
  },
}

export const academicProjects = [
  {
    slug: 'kaff',
    title: 'KAMER AI — 1st Place',
    category: 'Machine Learning',
    year: '2024',
    description:
      'Machine Learning project focused on plant disease detection. Contributed to project analysis, team coordination and presentation. 1st place at the KAMER AI national inter-university challenge.',
    technologies: ['Python', 'TensorFlow', 'OpenCV'],
    image: '/project-kaff.jpg',
    github: 'https://github.com/Songnia/',
    demo: 'https://youtu.be/7KFogVU4OwI?si=XZWIM9O-PBJqPCrV',
  },
  {
    slug: 'myevent',
    title: 'MyEvent',
    category: 'Best Academic Project — 19/20',
    year: '2023',
    description:
      'Event management web application built with PHP, MySQL, HTML, CSS and JavaScript.',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    image: '/project-fusion.jpg',
    github: 'https://github.com/Songnia/',
    demo: '#',
  },
]
