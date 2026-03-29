import { Hero } from '@/components/sections/Hero'
import { Stats } from '@/components/sections/Stats'
import { Work } from '@/components/sections/Work'
import { About } from '@/components/sections/About'
import { CTA } from '@/components/sections/CTA'
import { getProjects } from '@/lib/sanity/queries'

export const revalidate = 60

export default async function HomePage() {
  const projects = await getProjects()

  return (
    <main>
      <Hero />
      <Stats />
      <Work projects={projects} />
      <About />
      <CTA />
    </main>
  )
}
