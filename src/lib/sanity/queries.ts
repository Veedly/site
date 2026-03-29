import { client } from './client'

export interface Project {
  _id: string
  title: string
  slug: { current: string }
  featured: boolean
  category: string
  year: string
  shortDesc: string
  description?: string
  results: string
  coverImage?: {
    asset: { _ref: string }
    hotspot?: { x: number; y: number }
  }
  tags: string[]
  link?: string
}

// Mock data — used as fallback when Sanity is not configured
const mockProjects: Project[] = [
  {
    _id: '1',
    title: 'NovaPay — Crypto Payments App',
    slug: { current: 'novapay-crypto-payments' },
    featured: true,
    category: 'Crypto',
    year: '2024',
    shortDesc:
      'End-to-end redesign of a crypto payments platform handling $40M daily volume. Simplified complex DeFi flows for mainstream users.',
    results: '–38% drop-off on checkout',
    tags: ['Mobile', 'iOS', 'DeFi', 'Payments'],
    link: '#',
  },
  {
    _id: '2',
    title: 'Meridian — Institutional Trading Dashboard',
    slug: { current: 'meridian-trading-dashboard' },
    featured: false,
    category: 'Fintech',
    year: '2023',
    shortDesc:
      'Real-time trading dashboard for institutional investors with advanced order management and portfolio analytics.',
    results: '+22% trading efficiency',
    tags: ['Dashboard', 'Trading', 'Data Viz'],
    link: '#',
  },
  {
    _id: '3',
    title: 'Vault — Digital Banking Design System',
    slug: { current: 'vault-design-system' },
    featured: false,
    category: 'Banking',
    year: '2023',
    shortDesc:
      'Comprehensive design system for a digital bank serving 2M+ users. 240+ components, full accessibility compliance.',
    results: '3× faster design velocity',
    tags: ['Design System', 'Figma', 'Accessibility'],
    link: '#',
  },
  {
    _id: '4',
    title: 'Stacks — DeFi Portfolio Tracker',
    slug: { current: 'stacks-defi-tracker' },
    featured: false,
    category: 'Analytics',
    year: '2022',
    shortDesc:
      'Multi-chain DeFi portfolio tracker aggregating positions across 18 protocols. Complex data made intuitive.',
    results: '4.8★ App Store rating',
    tags: ['DeFi', 'Analytics', 'Web3'],
    link: '#',
  },
]

export async function getProjects(): Promise<Project[]> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return mockProjects
  }

  try {
    const query = `*[_type == "project"] | order(featured desc, _createdAt desc) {
      _id,
      title,
      slug,
      featured,
      category,
      year,
      shortDesc,
      results,
      coverImage,
      tags,
      link
    }`
    const projects = await client.fetch<Project[]>(query)
    return projects.length > 0 ? projects : mockProjects
  } catch {
    return mockProjects
  }
}

export async function getProject(slug: string): Promise<Project | null> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return mockProjects.find((p) => p.slug.current === slug) ?? null
  }

  try {
    const query = `*[_type == "project" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      featured,
      category,
      year,
      shortDesc,
      description,
      results,
      coverImage,
      tags,
      link
    }`
    const project = await client.fetch<Project | null>(query, { slug })
    return project ?? mockProjects.find((p) => p.slug.current === slug) ?? null
  } catch {
    return mockProjects.find((p) => p.slug.current === slug) ?? null
  }
}
