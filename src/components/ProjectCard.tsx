'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Project } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/client'
import { PlaceholderCanvas } from './PlaceholderCanvas'

interface ProjectCardProps {
  project: Project
  featured?: boolean
  index: number
}

export function ProjectCard({ project, featured = false, index }: ProjectCardProps) {
  return (
    <motion.div
      className={`group relative ${featured ? 'md:col-span-2' : ''}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/work/${project.slug.current}`} className="block">
        {/* Card image / canvas */}
        <div
          className={`relative overflow-hidden rounded-2xl bg-surface border border-border mb-4 ${
            featured ? 'aspect-[16/9]' : 'aspect-[4/3]'
          }`}
        >
          {project.coverImage ? (
            <Image
              src={urlFor(project.coverImage).width(featured ? 1200 : 800).url()}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <PlaceholderCanvas category={project.category} featured={featured} />
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Hover CTA */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <span className="flex items-center gap-1.5 bg-accent text-bg font-syne font-bold text-xs px-3 py-2 rounded-full">
              View case study ↗
            </span>
          </div>
        </div>

        {/* Card meta */}
        <div className="px-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-dm font-medium text-accent">{project.category}</span>
            <span className="text-border">·</span>
            <span className="text-xs font-dm text-muted">{project.year}</span>
          </div>

          <h3 className="font-syne font-bold text-white text-lg md:text-xl mb-1.5 group-hover:text-accent transition-colors">
            {project.title}
          </h3>

          <p className="text-sm font-dm text-muted leading-relaxed mb-3 line-clamp-2">
            {project.shortDesc}
          </p>

          {/* Results badge */}
          {project.results && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-dm font-medium mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {project.results}
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs font-dm text-muted px-2.5 py-1 rounded-full border border-border"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
