import React, { useEffect, useRef } from 'react'

/* ── Reusable Hand-Drawn Scrapbook SVG Stickers ── */

export function BowSticker({ className = 'w-12 h-8', color = '#F4A6B8', stroke = '#C86D86' }) {
  return (
    <svg viewBox="0 0 80 50" fill="none" className={className} aria-hidden="true">
      {/* Ribbons hanging down */}
      <path d="M35 28 C28 36, 22 44, 18 47 L26 44 L29 48 C33 41, 37 35, 39 29Z" fill={color} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="M45 28 C52 36, 58 44, 62 47 L54 44 L51 48 C47 41, 43 35, 41 29Z" fill={color} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      {/* Left loop */}
      <path d="M37 22 C26 6, 4 6, 8 24 C10 34, 26 32, 37 25Z" fill={color} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M32 22 C24 14, 14 14, 15 22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      {/* Right loop */}
      <path d="M43 22 C54 6, 76 6, 72 24 C70 34, 54 32, 43 25Z" fill={color} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M48 22 C56 14, 66 14, 65 22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      {/* Center knot */}
      <ellipse cx="40" cy="23" rx="6.5" ry="6" fill="#FFD6E7" stroke={stroke} strokeWidth="2.2" />
    </svg>
  )
}

export function FlowerSticker({ className = 'w-10 h-10', petal = '#FFD6E7', center = '#FFE194', stroke = '#E48DA6' }) {
  return (
    <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="30"
          cy="14"
          rx="9"
          ry="12"
          fill={petal}
          stroke={stroke}
          strokeWidth="1.8"
          transform={`rotate(${deg} 30 30)`}
        />
      ))}
      <circle cx="30" cy="30" r="8" fill={center} stroke={stroke} strokeWidth="1.6" />
      <circle cx="27.5" cy="28" r="1.4" fill="#B67B3E" />
      <circle cx="32.5" cy="28" r="1.4" fill="#B67B3E" />
      <path d="M27.5 32 Q30 34.2 32.5 32" stroke="#B67B3E" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function HeartDoodle({ className = 'w-8 h-8', fill = '#F8BBD0', stroke = '#DC7B98' }) {
  return (
    <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 39 C19 35 6 25 6 14.5 C6 8.5 11 4 16.5 4 C20 4 22.8 6 24 8.5 C25.2 6 28 4 31.5 4 C37 4 42 8.5 42 14.5 C42 25 29 35 24 39Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M13 13 C13 10.5 15 9 17.5 9" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
    </svg>
  )
}

export function ButterflySticker({ className = 'w-11 h-11', color = '#E6D9FF', accent = '#FFD6E7' }) {
  return (
    <svg viewBox="0 0 64 56" fill="none" className={className} aria-hidden="true">
      <path d="M31 24 C20 6, 4 10, 9 25 C12 33, 24 31, 31 27Z" fill={color} stroke="#9D82C9" strokeWidth="2" />
      <path d="M33 24 C44 6, 60 10, 55 25 C52 33, 40 31, 33 27Z" fill={color} stroke="#9D82C9" strokeWidth="2" />
      <path d="M31 28 C21 31, 12 39, 18 46 C23 50, 29 42, 31 31Z" fill={accent} stroke="#9D82C9" strokeWidth="2" />
      <path d="M33 28 C43 31, 52 39, 46 46 C41 50, 35 42, 33 31Z" fill={accent} stroke="#9D82C9" strokeWidth="2" />
      <circle cx="19" cy="20" r="2.6" fill="#FFFFFF" opacity="0.8" />
      <circle cx="45" cy="20" r="2.6" fill="#FFFFFF" opacity="0.8" />
      <ellipse cx="32" cy="28" rx="2.6" ry="10" fill="#7D5A76" />
      <path d="M30 19 Q26 10 22 10" stroke="#7D5A76" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M34 19 Q38 10 42 10" stroke="#7D5A76" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function StarDoodle({ className = 'w-7 h-7', fill = '#FFF0B8', stroke = '#E4B85A' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 4 L24.5 14.2 L35.5 15.2 L27.2 22.6 L29.6 33.6 L20 27.9 L10.4 33.6 L12.8 22.6 L4.5 15.2 L15.5 14.2 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SparkleDoodle({ className = 'w-6 h-6', fill = '#F4A6B8' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 2 Q17 15 30 16 Q17 17 16 30 Q15 17 2 16 Q15 15 16 2Z" fill={fill} />
    </svg>
  )
}

/* ── Ambient Floating Decorations for Main Scrapbook ── */

const ambientItems = [
  { id: 1, type: 'butterfly', top: '12%', left: '3%', anim: 'animate-float-slow', size: 'w-9 h-9 md:w-12 md:h-12 opacity-75' },
  { id: 2, type: 'star', top: '24%', right: '4%', anim: 'animate-twinkle', size: 'w-6 h-6 md:w-8 md:h-8 opacity-80' },
  { id: 3, type: 'heart', top: '39%', left: '2%', anim: 'animate-sway-gentle', size: 'w-7 h-7 md:w-9 md:h-9 opacity-65' },
  { id: 4, type: 'flower', top: '53%', right: '3%', anim: 'animate-float-reverse', size: 'w-9 h-9 md:w-11 md:h-11 opacity-75' },
  { id: 5, type: 'sparkle', top: '67%', left: '4%', anim: 'animate-twinkle', size: 'w-6 h-6 md:w-7 md:h-7 opacity-80' },
  { id: 6, type: 'butterfly', top: '81%', right: '4%', anim: 'animate-float-slow', size: 'w-9 h-9 md:w-11 md:h-11 opacity-70' },
  { id: 7, type: 'heart', top: '92%', left: '5%', anim: 'animate-float-reverse', size: 'w-7 h-7 md:w-8 md:h-8 opacity-60' },
]

export function FloatingDecorations() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {ambientItems.map((item) => (
        <div
          key={item.id}
          className={`absolute ${item.anim}`}
          style={{ top: item.top, left: item.left, right: item.right }}
        >
          {item.type === 'butterfly' && <ButterflySticker className={item.size} />}
          {item.type === 'star' && <StarDoodle className={item.size} />}
          {item.type === 'heart' && <HeartDoodle className={item.size} />}
          {item.type === 'flower' && <FlowerSticker className={item.size} />}
          {item.type === 'sparkle' && <SparkleDoodle className={item.size} fill="#C8A9F4" />}
        </div>
      ))}
    </div>
  )
}

/* ── Lightweight Pastel Confetti Burst Canvas ── */

const CONFETTI_COLORS = ['#FFD6E7', '#F4A6B8', '#E6D9FF', '#D9EDFF', '#FFE6A7', '#F8BBD0', '#FFFFFF']

export function ConfettiBurst({ trigger, count = 85 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!trigger) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    const particles = Array.from({ length: count }, (_, i) => {
      const fromLeft = i % 2 === 0
      const originX = canvas.width * (0.25 + Math.random() * 0.5)
      const originY = canvas.height * (0.3 + Math.random() * 0.25)
      const angle = (fromLeft ? -Math.PI * 0.72 : -Math.PI * 0.28) + (Math.random() - 0.5) * 1.15
      const speed = 5 + Math.random() * 9.5
      const shapes = ['rect', 'circle', 'heart', 'star']
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        gravity: 0.16 + Math.random() * 0.08,
        drag: 0.985,
        size: 6 + Math.random() * 6,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        shape: shapes[i % shapes.length],
        alpha: 1,
        life: 0,
        maxLife: 130 + Math.random() * 70,
      }
    })

    let rafId
    const drawHeart = (size) => {
      ctx.beginPath()
      const s = size * 0.55
      ctx.moveTo(0, s * 0.8)
      ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 1.2, -s * 1.3, 0, -s * 0.45)
      ctx.bezierCurveTo(s * 1.2, -s * 1.3, s * 1.4, -s * 0.2, 0, s * 0.8)
      ctx.fill()
    }

    const drawStar = (size) => {
      ctx.beginPath()
      const spikes = 4
      const outer = size * 0.75
      const inner = size * 0.28
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outer : inner
        const a = (i * Math.PI) / spikes
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r)
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r)
      }
      ctx.closePath()
      ctx.fill()
    }

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      let alive = 0
      for (const p of particles) {
        p.life++
        if (p.life > p.maxLife) continue
        alive++
        p.vx *= p.drag
        p.vy = p.vy * p.drag + p.gravity
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.vRot
        p.alpha = Math.max(0, 1 - Math.max(0, p.life - p.maxLife * 0.55) / (p.maxLife * 0.45))

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6)
        } else if (p.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2)
          ctx.fill()
        } else if (p.shape === 'heart') {
          drawHeart(p.size)
        } else {
          drawStar(p.size)
        }
        ctx.restore()
      }
      if (alive > 0) {
        rafId = requestAnimationFrame(tick)
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
    }

    rafId = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [trigger, count])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50"
      aria-hidden="true"
    />
  )
}
