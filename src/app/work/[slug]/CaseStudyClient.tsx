'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Project } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/client'
import { PlaceholderCanvas } from '@/components/PlaceholderCanvas'
import { ProjectCard } from '@/components/ProjectCard'

interface Props {
  project: Project
  related: Project[]
}

export function CaseStudyClient({ project, related }: Props) {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm font-dm text-muted mb-8">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/#work" className="hover:text-white transition-colors">
                Work
              </Link>
              <span>/</span>
              <span className="text-white">{project.title}</span>
            </div>

            {/* Meta */}
            <div className="flex flex-wrap gap-3 items-center mb-6">
              <span className="text-xs font-dm font-medium text-accent px-3 py-1.5 rounded-full border border-accent/30 bg-accent/5">
                {project.category}
              </span>
              <span className="text-xs font-dm text-muted">{project.year}</span>
              {project.results && (
                <span className="text-xs font-dm font-medium text-accent px-3 py-1.5 rounded-full border border-accent/20 bg-accent/5">
                  {project.results}
                </span>
              )}
            </div>

            {/* Title */}
            <h1
              className="font-syne font-extrabold text-white leading-[1] mb-6"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
            >
              {project.title}
            </h1>

            <p className="font-dm text-white/70 text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
              {project.shortDesc}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-12">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-dm text-muted px-3 py-1.5 rounded-full border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Cover image */}
          <motion.div
            className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-border"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {project.coverImage ? (
              <Image
                src={urlFor(project.coverImage).width(1400).url()}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <PlaceholderCanvas category={project.category} featured={true} />
            )}
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            {project.description ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-syne font-bold text-white text-2xl mb-6">Overview</h2>
                <p className="font-dm text-white/70 text-base leading-relaxed">
                  {project.description}
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-10"
              >
                {[
                  {
                    title: 'The Challenge',
                    body: `This project required rethinking ${project.category.toLowerCase()} product design from first principles. Users were struggling with complex workflows that didn't match their mental models. Our goal was to reduce friction while maintaining the power features that advanced users depend on.`,
                  },
                  {
                    title: 'The Approach',
                    body: 'I started with extensive user research — interviews with 12 users across skill levels, competitive analysis of 8 products, and a deep audit of the existing interface. The insights shaped a clear design strategy: progressive disclosure, consistent feedback loops, and a visual language that communicates trust.',
                  },
                  {
                    title: 'The Outcome',
                    body: `The redesign launched to measurable impact: ${project.results}. The new design system we built reduced handoff friction by 60% and became the foundation for the product team's next 18 months of work.`,
                  },
                ].map((section) => (
                  <div key={section.title}>
                    <h2 className="font-syne font-bold text-white text-xl mb-4">{section.title}</h2>
                    <p className="font-dm text-white/70 text-base leading-relaxed">{section.body}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Back / CTA */}
      <section className="py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-dm text-muted hover:text-white transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to work
          </Link>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-bg font-syne font-bold text-sm rounded-full hover:bg-accent/90 transition-all"
            >
              View live project ↗
            </a>
          )}
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-syne font-bold text-white text-2xl mb-10">More work</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {related.map((p, i) => (
                <ProjectCard key={p._id} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
