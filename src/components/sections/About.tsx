'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skills = [
  { label: 'Product Design', pct: 95 },
  { label: 'Design Systems', pct: 88 },
  { label: 'Figma / Prototyping', pct: 92 },
  { label: 'User Research', pct: 75 },
  { label: 'Motion Design', pct: 70 },
]

const tools = ['Figma', 'Framer', 'Principle', 'Notion', 'Linear', 'Miro']

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="text-xs font-dm font-medium text-accent uppercase tracking-widest mb-3 block">
            About
          </span>
          <h2 className="font-syne font-extrabold text-white" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
            Design as a business tool.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-dm text-white/80 text-base md:text-lg leading-relaxed mb-6">
              I'm Danil Deev, a product designer specializing in financial products. My work sits at
              the intersection of complex systems and human behavior — turning regulatory-heavy,
              data-dense interfaces into experiences people actually trust.
            </p>
            <p className="font-dm text-muted text-base leading-relaxed mb-6">
              I've led design at fintech startups and consulted for crypto protocols, building
              everything from 0-to-1 consumer apps to institutional trading infrastructure. I care
              deeply about information architecture, motion as feedback, and making financial
              complexity disappear for users.
            </p>
            <p className="font-dm text-muted text-base leading-relaxed mb-10">
              When I'm not designing, I'm usually thinking about monetary systems, behavioral
              economics, and why most banking apps are still terrible.
            </p>

            <div>
              <p className="text-xs font-dm font-medium text-muted uppercase tracking-widest mb-4">
                Tools & Software
              </p>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 text-xs font-dm font-medium rounded-full border border-border text-white hover:border-accent/50 hover:text-accent transition-all"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Skill bars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {skills.map((skill, i) => (
              <div key={skill.label}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-dm text-sm text-white font-medium">{skill.label}</span>
                  <span className="font-syne font-bold text-accent text-sm">{skill.pct}%</span>
                </div>
                <div className="h-1.5 bg-surface rounded-full overflow-hidden border border-border">
                  <motion.div
                    className="h-full bg-accent rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                    style={{ originX: 0, width: `${skill.pct}%` }}
                    transition={{
                      duration: 1.2,
                      delay: 0.3 + i * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
