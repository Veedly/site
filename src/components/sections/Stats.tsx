'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface Stat {
  value: number
  suffix: string
  label: string
  description: string
}

const stats: Stat[] = [
  { value: 47, suffix: '+', label: 'Projects shipped', description: 'Across fintech, crypto, and DeFi' },
  { value: 2, suffix: 'B+', label: 'Capital managed', description: 'Through interfaces I designed' },
  { value: 5, suffix: 'yr', label: 'In product design', description: 'Focused on financial products' },
  { value: 12, suffix: '+', label: 'Design systems', description: 'Built and maintained' },
]

function CountUp({ target, suffix, isActive }: { target: number; suffix: string; isActive: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isActive) return
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current = Math.min(Math.round(increment * step), target)
      setCount(current)
      if (current >= target) clearInterval(timer)
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isActive, target])

  return (
    <span>
      {target >= 1000 ? (count / 1000).toFixed(1) : count}
      {suffix}
    </span>
  )
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 border-y border-border" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="px-8 py-10 border-r border-border last:border-r-0 even:border-r-0 md:even:border-r first:pl-0 last:pr-0 relative group"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-1">
                <span className="font-syne font-extrabold text-white" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
                  {stat.value >= 1000 ? (
                    <>
                      $<CountUp target={stat.value} suffix={stat.suffix} isActive={isInView} />
                    </>
                  ) : (
                    <CountUp target={stat.value} suffix={stat.suffix} isActive={isInView} />
                  )}
                </span>
              </div>
              <div className="font-dm font-medium text-white text-sm mb-1">{stat.label}</div>
              <div className="font-dm text-muted text-xs leading-relaxed">{stat.description}</div>
              <div className="absolute bottom-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
