'use client'

import { motion } from 'framer-motion'

const tags = ['UI/UX', 'Product Design', 'Fintech', 'Crypto/DeFi', 'Design Systems']

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Glow blob */}
      <div
        className="absolute top-1/3 left-1/4 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(200,255,77,0.06) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full py-24">
        <motion.div
          className="max-w-5xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Available badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm font-dm font-medium">
              <span className="w-2 h-2 rounded-full bg-accent animate-blink" />
              Available for work
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="font-syne font-extrabold text-white leading-[0.95] mb-6"
            style={{ fontSize: 'clamp(3rem, 9vw, 8rem)' }}
          >
            Designing
            <br />
            experiences
            <br />
            <span className="text-accent">that move</span>
            <br />
            money.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-muted font-dm text-lg md:text-xl max-w-xl leading-relaxed mb-10"
          >
            Product designer with 5+ years in fintech and crypto. I craft interfaces
            for trading platforms, DeFi protocols, and digital banking — where every
            pixel affects how people interact with their wealth.
          </motion.p>

          {/* Tags */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-12">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-xs font-dm font-medium rounded-full border border-border text-muted hover:border-accent/50 hover:text-accent/70 transition-all"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-bg font-syne font-bold text-sm rounded-full hover:bg-accent/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              View my work
              <span>↓</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-white font-syne font-bold text-sm rounded-full hover:border-white/50 transition-all"
            >
              Get in touch
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute right-8 bottom-12 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <div
          className="text-muted text-xs font-dm tracking-widest uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          Scroll
        </div>
        <div className="w-px h-16 bg-gradient-to-b from-border to-transparent relative overflow-hidden">
          <motion.div
            className="w-full bg-accent absolute top-0"
            style={{ height: '40%' }}
            animate={{ y: ['0%', '250%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
