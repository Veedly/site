'use client'

import { motion } from 'framer-motion'

export function CTA() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(200,255,77,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-xs font-dm font-medium text-accent uppercase tracking-widest mb-6 block">
            Let's work together
          </span>
          <h2
            className="font-syne font-extrabold text-white leading-[1] mb-6 mx-auto"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6.5rem)', maxWidth: '900px' }}
          >
            Let's build something real.
          </h2>
          <p className="font-dm text-muted text-lg md:text-xl max-w-lg mx-auto mb-12 leading-relaxed">
            Open to full-time roles and select freelance projects in fintech, crypto, and digital
            banking.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:hello@alex.design"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-accent text-bg font-syne font-bold text-base rounded-full hover:bg-accent/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              hello@alex.design
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="https://t.me/alexdesigner"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 border border-border text-white font-syne font-bold text-base rounded-full hover:border-white/50 transition-all"
            >
              Telegram
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M14 2L7.5 8.5M14 2L9.5 14l-2-4.5L3 7.5 14 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer line */}
      <div className="max-w-7xl mx-auto px-6 mt-24">
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-syne font-bold text-white text-lg">DD</span>
          <span className="font-dm text-muted text-sm">
            © {new Date().getFullYear()} Danil Deev. All rights reserved.
          </span>
          <div className="flex gap-6">
            {['Dribbble', 'LinkedIn', 'Twitter'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm font-dm text-muted hover:text-white transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
