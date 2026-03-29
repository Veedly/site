'use client'

import { useEffect, useRef } from 'react'

interface PlaceholderCanvasProps {
  category: string
  featured?: boolean
}

const categoryColors: Record<string, string> = {
  Crypto: '#c8ff4d',
  Banking: '#4daaff',
  Fintech: '#ff9f4d',
  Analytics: '#b44dff',
  Other: '#4dffd4',
}

export function PlaceholderCanvas({ category, featured = false }: PlaceholderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const W = canvas.offsetWidth || 800
    const H = canvas.offsetHeight || 400
    canvas.width = W
    canvas.height = H

    const color = categoryColors[category] ?? categoryColors.Other
    const alpha = '22'

    // Background
    ctx.fillStyle = '#111113'
    ctx.fillRect(0, 0, W, H)

    // Abstract UI elements
    const drawRoundRect = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
      ctx.beginPath()
      ctx.roundRect(x, y, w, h, r)
      ctx.fillStyle = fill
      ctx.fill()
    }

    // Grid of cards
    const cols = featured ? 4 : 3
    const rows = 3
    const padX = W * 0.06
    const padY = H * 0.1
    const gapX = W * 0.03
    const gapY = H * 0.05
    const cardW = (W - padX * 2 - gapX * (cols - 1)) / cols
    const cardH = (H - padY * 2 - gapY * (rows - 1)) / rows

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = padX + col * (cardW + gapX)
        const y = padY + row * (cardH + gapY)

        // Card bg
        drawRoundRect(x, y, cardW, cardH, 8, `#1a1a1c`)

        // Colored accent top bar
        drawRoundRect(x, y, cardW, 3, 2, color + alpha)

        // Fake text lines
        const lineY = y + 16
        drawRoundRect(x + 10, lineY, cardW * 0.55, 6, 3, '#2a2a2e')
        drawRoundRect(x + 10, lineY + 12, cardW * 0.35, 5, 2, '#222225')

        // Fake chart bar
        if (row === 0 || (featured && row < 2)) {
          const barH = cardH * 0.28
          const barY = y + cardH - barH - 10
          const bars = 5
          const bw = (cardW - 24) / bars - 4
          for (let b = 0; b < bars; b++) {
            const bh = barH * (0.3 + Math.random() * 0.7)
            drawRoundRect(
              x + 10 + b * (bw + 4),
              barY + barH - bh,
              bw,
              bh,
              2,
              b === 3 ? color + '66' : '#2a2a2e'
            )
          }
        }

        // Fake sparkline
        if (row === 1) {
          ctx.beginPath()
          ctx.strokeStyle = color + '55'
          ctx.lineWidth = 1.5
          const points = 8
          for (let p = 0; p < points; p++) {
            const px = x + 10 + (p / (points - 1)) * (cardW - 20)
            const py = y + cardH - 14 - Math.random() * (cardH * 0.35)
            p === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
          }
          ctx.stroke()
        }
      }
    }

    // Glow overlay
    const grd = ctx.createRadialGradient(W * 0.5, H * 0.4, 0, W * 0.5, H * 0.4, W * 0.5)
    grd.addColorStop(0, color + '10')
    grd.addColorStop(1, 'transparent')
    ctx.fillStyle = grd
    ctx.fillRect(0, 0, W, H)

    // Category label
    ctx.fillStyle = color + 'cc'
    ctx.font = `bold 11px system-ui`
    ctx.fillText(category.toUpperCase(), padX + 4, padY - 8)
  }, [category, featured])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full transition-transform duration-700 group-hover:scale-[1.02]"
    />
  )
}
