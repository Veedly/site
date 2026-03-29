#!/usr/bin/env node
/**
 * Seed script — populates Sanity with 4 fintech/crypto portfolio projects.
 *
 * Usage:
 *   SANITY_TOKEN=<editor-token> node scripts/seed.js
 *
 * Or set SANITY_TOKEN in .env.local and run:
 *   node -r dotenv/config scripts/seed.js dotenv_config_path=.env.local
 */

const { createClient } = require('@sanity/client')

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'u7q9a8tz'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_TOKEN

if (!token) {
  console.error('❌  Missing SANITY_TOKEN env var.')
  console.error('    Get a write token from: https://sanity.io/manage → project u7q9a8tz → API → Tokens')
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
})

const projects = [
  {
    _id: 'project-novapay',
    _type: 'project',
    title: 'NovaPay — Crypto Payments App',
    slug: { _type: 'slug', current: 'novapay-crypto-payments' },
    featured: true,
    category: 'Crypto',
    year: '2024',
    shortDesc:
      'End-to-end redesign of a crypto payments platform handling $40M daily volume. Simplified complex DeFi flows for mainstream users.',
    description:
      'NovaPay came to us with a brutal problem: their checkout funnel had a 72% drop-off rate. Users were abandoning at the wallet connection step — a pattern we see constantly when Web3 UX tries to mimic Web2 without understanding the trust mechanics involved.\n\nI led the full 0-to-1 redesign across iOS, Android, and web. We ran 3 rounds of usability testing with 8 participants each, mapped the entire transaction mental model, and rebuilt the checkout flow from scratch around progressive trust-building.\n\nThe new design introduced inline wallet education, a persistent "what just happened" feed, and a simplified confirmation screen that surfaces exactly the information users need to feel safe hitting "confirm". The result was a 38% reduction in drop-off within the first 30 days.',
    results: '–38% drop-off on checkout',
    tags: ['Mobile', 'iOS', 'DeFi', 'Payments', 'User Research'],
    link: 'https://novapay.io',
  },
  {
    _id: 'project-meridian',
    _type: 'project',
    title: 'Meridian — Institutional Trading Dashboard',
    slug: { _type: 'slug', current: 'meridian-trading-dashboard' },
    featured: false,
    category: 'Fintech',
    year: '2023',
    shortDesc:
      'Real-time trading dashboard for institutional investors with advanced order management and portfolio analytics.',
    description:
      'Meridian serves hedge funds and family offices managing $500M+ portfolios. The existing interface had been built by engineers for engineers — dense, modal-heavy, and impossible to use under market stress.\n\nThe design challenge was extreme density: traders need 40+ data points visible simultaneously, but the interface had to remain scannable in under 2 seconds. I worked embedded with the trading desk for 2 weeks before touching Figma, observing real workflows and understanding where cognitive load spiked.\n\nThe final system introduced a "command palette" interaction model inspired by developer tools, a customizable widget grid, and a new order-entry flow that reduced keystrokes by 60%. Latency indicators were woven into the visual language — color and motion communicate market lag without requiring conscious attention.',
    results: '+22% trading efficiency',
    tags: ['Dashboard', 'Trading', 'Data Viz', 'B2B', 'Figma'],
    link: 'https://meridian.finance',
  },
  {
    _id: 'project-vault',
    _type: 'project',
    title: 'Vault — Digital Banking Design System',
    slug: { _type: 'slug', current: 'vault-design-system' },
    featured: false,
    category: 'Banking',
    year: '2023',
    shortDesc:
      'Comprehensive design system for a digital bank serving 2M+ users. 240+ components, full accessibility compliance.',
    description:
      'Vault is a UK-based digital bank with 2 million active users and a design team that had grown faster than its processes. After 3 years of product work, the codebase had 14 different button styles and 6 inconsistent modal patterns. Engineering was spending 30% of sprint time on design QA.\n\nI was brought in to build the Vault Design System from scratch — a single source of truth for 8 product designers and 40+ engineers.\n\nThe system ships with 240+ Figma components, full design token architecture (semantic + primitive), dark/light mode built-in, and WCAG 2.1 AA compliance verified by an external accessibility audit. We built a custom Storybook documentation site with live code examples and a contribution workflow that lets any engineer propose new components.',
    results: '3× faster design velocity',
    tags: ['Design System', 'Figma', 'Accessibility', 'Tokens', 'Documentation'],
    link: 'https://vault.design',
  },
  {
    _id: 'project-stacks',
    _type: 'project',
    title: 'Stacks — DeFi Portfolio Tracker',
    slug: { _type: 'slug', current: 'stacks-defi-tracker' },
    featured: false,
    category: 'Analytics',
    year: '2022',
    shortDesc:
      'Multi-chain DeFi portfolio tracker aggregating positions across 18 protocols. Complex data made intuitive.',
    description:
      'At peak DeFi mania, power users were managing positions across 6-8 protocols simultaneously, copy-pasting wallet addresses into 3 different dashboards just to understand their net position. Stacks was built to solve this.\n\nThe core design challenge: how do you display 18 protocols, unlimited token types, impermanent loss calculations, yield positions, and historical P&L in a way that feels calm rather than chaotic?\n\nThe answer was aggressive information hierarchy — we classified every data point as "need to act now", "need to know", or "good to know" and built the layout around those tiers. The position card became the core atom: a single component that adapts its information density based on position size and risk level.',
    results: '4.8★ App Store rating',
    tags: ['DeFi', 'Analytics', 'Web3', 'Multi-chain', 'Mobile'],
    link: 'https://stacksapp.io',
  },
]

async function seed() {
  console.log(`\n🌱  Seeding Sanity project ${projectId} (${dataset})...\n`)

  const transaction = client.transaction()

  for (const project of projects) {
    transaction.createOrReplace(project)
    console.log(`  + ${project.title}`)
  }

  try {
    const result = await transaction.commit()
    console.log(`\n✅  Seeded ${result.results.length} projects successfully.`)
    console.log('    View them at: https://sanity.io/manage/personal/project/' + projectId)
  } catch (err) {
    console.error('\n❌  Seed failed:', err.message)
    process.exit(1)
  }
}

seed()
