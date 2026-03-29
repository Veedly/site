'use client'

import { motion } from 'framer-motion'
import { ProjectCard } from '@/components/ProjectCard'
import type { Project } from '@/lib/sanity/queries'

interface WorkProps {
  projects: Project[]
}

export function Work({ projects }: WorkProps) {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="work" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="flex items-end justify-between mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="text-xs font-dm font-medium text-accent uppercase tracking-widest mb-3 block">
              Selected Work
            </span>
            <h2 className="font-syne font-extrabold text-white" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              Projects that shipped.
            </h2>
          </div>
          <span className="hidden md:block font-dm text-muted text-sm">
            {projects.length} case studies
          </span>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {featured && (
            <ProjectCard project={featured} featured={true} index={0} />
          )}
          {rest.map((project, i) => (
            <ProjectCard key={project._id} project={project} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
