'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const lastY = useRef(0)

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 40)
    setHidden(y > lastY.current && y > 120)
    lastY.current = y
  })

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md bg-bg/80 border-b border-border' : ''
      }`}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-syne font-bold text-lg text-white hover:text-accent transition-colors"
        >
          DD
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-muted hover:text-white transition-colors font-dm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="mailto:hello@alex.design"
          className="hidden md:flex items-center gap-2 text-sm font-dm font-medium px-4 py-2 border border-border rounded-full text-white hover:border-accent hover:text-accent transition-all"
        >
          Hire me
        </a>
      </nav>
    </motion.header>
  )
}
