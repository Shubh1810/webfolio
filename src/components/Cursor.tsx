'use client'

import { useEffect, useRef } from 'react'

const POINTS = 26
const HEAD_LERP = 0.28
const TRAIL_LERP = 0.32
const MAX_WIDTH = 13

export default function Cursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const mouseRef = useRef({ x: -300, y: -300, active: false })
  const ptsRef = useRef(
    Array.from({ length: POINTS }, () => ({ x: -300, y: -300 }))
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
      mouseRef.current.active = true
    }
    const onLeave = () => {
      mouseRef.current.active = false
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const pts = ptsRef.current
      const mouse = mouseRef.current

      // Spring chain — head chases mouse, each point chases the one ahead
      pts[0].x += (mouse.x - pts[0].x) * HEAD_LERP
      pts[0].y += (mouse.y - pts[0].y) * HEAD_LERP
      for (let i = 1; i < POINTS; i++) {
        pts[i].x += (pts[i - 1].x - pts[i].x) * TRAIL_LERP
        pts[i].y += (pts[i - 1].y - pts[i].y) * TRAIL_LERP
      }

      if (!mouse.active) {
        rafRef.current = requestAnimationFrame(draw)
        return
      }

      if (pts.length >= 3) {
        const left: { x: number; y: number }[] = []
        const right: { x: number; y: number }[] = []

        for (let i = 0; i < pts.length; i++) {
          const t = i / (pts.length - 1)
          // Tapered width: full at head, zero at tail
          const w = MAX_WIDTH * Math.pow(1 - t, 0.55)

          // Tangent direction along the chain
          let dx: number, dy: number
          if (i === 0) {
            dx = pts[1].x - pts[0].x
            dy = pts[1].y - pts[0].y
          } else if (i === pts.length - 1) {
            dx = pts[i].x - pts[i - 1].x
            dy = pts[i].y - pts[i - 1].y
          } else {
            dx = pts[i + 1].x - pts[i - 1].x
            dy = pts[i + 1].y - pts[i - 1].y
          }
          const len = Math.sqrt(dx * dx + dy * dy) || 1
          const nx = -dy / len
          const ny = dx / len

          left.push({ x: pts[i].x + nx * w, y: pts[i].y + ny * w })
          right.push({ x: pts[i].x - nx * w, y: pts[i].y - ny * w })
        }

        // Glow pass — slightly wider, very soft
        ctx.save()
        ctx.filter = 'blur(6px)'
        ctx.globalAlpha = 0.18
        ctx.beginPath()
        ctx.moveTo(left[0].x, left[0].y)
        for (let i = 1; i < left.length; i++) {
          const mx = (left[i - 1].x + left[i].x) / 2
          const my = (left[i - 1].y + left[i].y) / 2
          ctx.quadraticCurveTo(left[i - 1].x, left[i - 1].y, mx, my)
        }
        ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y)
        for (let i = right.length - 2; i >= 0; i--) {
          const mx = (right[i + 1].x + right[i].x) / 2
          const my = (right[i + 1].y + right[i].y) / 2
          ctx.quadraticCurveTo(right[i + 1].x, right[i + 1].y, mx, my)
        }
        ctx.closePath()
        ctx.fillStyle = '#d8d2c4'
        ctx.fill()
        ctx.restore()

        // Main filled teardrop
        const grad = ctx.createLinearGradient(
          pts[0].x, pts[0].y,
          pts[pts.length - 1].x, pts[pts.length - 1].y
        )
        grad.addColorStop(0, 'rgba(218, 210, 195, 0.92)')
        grad.addColorStop(0.4, 'rgba(218, 210, 195, 0.55)')
        grad.addColorStop(1, 'rgba(218, 210, 195, 0)')

        ctx.beginPath()
        ctx.moveTo(left[0].x, left[0].y)
        for (let i = 1; i < left.length; i++) {
          const mx = (left[i - 1].x + left[i].x) / 2
          const my = (left[i - 1].y + left[i].y) / 2
          ctx.quadraticCurveTo(left[i - 1].x, left[i - 1].y, mx, my)
        }
        ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y)
        for (let i = right.length - 2; i >= 0; i--) {
          const mx = (right[i + 1].x + right[i].x) / 2
          const my = (right[i + 1].y + right[i].y) / 2
          ctx.quadraticCurveTo(right[i + 1].x, right[i + 1].y, mx, my)
        }
        ctx.closePath()
        ctx.fillStyle = grad
        ctx.fill()
      }

      // Cursor head — bright dot with soft halo
      ctx.beginPath()
      ctx.arc(pts[0].x, pts[0].y, 5, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(230, 224, 210, 0.96)'
      ctx.shadowBlur = 10
      ctx.shadowColor = 'rgba(230, 224, 210, 0.6)'
      ctx.fill()
      ctx.shadowBlur = 0

      rafRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 999999,
      }}
    />
  )
}
