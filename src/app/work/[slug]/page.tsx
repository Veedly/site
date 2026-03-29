import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getProject, getProjects } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/client'
import { PlaceholderCanvas } from '@/components/PlaceholderCanvas'
import { CaseStudyClient } from './CaseStudyClient'

export const revalidate = 60

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((p) => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}
  return {
    title: `${project.title} — Danil Deev`,
    description: project.shortDesc,
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const allProjects = await getProjects()
  const related = allProjects.filter((p) => p._id !== project._id).slice(0, 2)

  return (
    <main className="pt-16">
      <CaseStudyClient project={project} related={related} />
    </main>
  )
}
