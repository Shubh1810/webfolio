'use client'

import { useEffect, useRef } from 'react'

export default function BackgroundMorph() {
  const layerRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)
  const targetRef = useRef({ x: 0, y: 0, active: false })
  const currentRef = useRef({ x: 0, y: 0, opacity: 0 })

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

    const center = () => {
      const x = window.innerWidth / 2
      const y = window.innerHeight / 2
      targetRef.current = { x, y, active: false }
      currentRef.current = { x, y, opacity: 0 }
      layer.style.setProperty('--morph-x', `${x}px`)
      layer.style.setProperty('--morph-y', `${y}px`)
      layer.style.setProperty('--morph-opacity', '0')
      layer.style.setProperty('--scroll-y', `${window.scrollY}px`)
    }

    const onMove = (event: MouseEvent) => {
      targetRef.current = {
        x: event.clientX,
        y: event.clientY,
        active: true,
      }
    }

    const onLeave = () => {
      targetRef.current.active = false
    }

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target as Element | null
      if (target?.closest('a, button, [role="button"], [data-cursor-hot]')) {
        layer.dataset.hot = 'true'
      }
    }

    const onPointerOut = (event: PointerEvent) => {
      const nextTarget = event.relatedTarget as Element | null
      if (!nextTarget?.closest('a, button, [role="button"], [data-cursor-hot]')) {
        delete layer.dataset.hot
      }
    }

    const tick = () => {
      const target = targetRef.current
      const current = currentRef.current

      current.x += (target.x - current.x) * 0.18
      current.y += (target.y - current.y) * 0.18
      current.opacity += ((target.active ? 1 : 0) - current.opacity) * 0.1

      layer.style.setProperty('--morph-x', `${current.x}px`)
      layer.style.setProperty('--morph-y', `${current.y}px`)
      layer.style.setProperty('--morph-opacity', current.opacity.toString())
      layer.style.setProperty('--scroll-y', `${window.scrollY}px`)

      rafRef.current = requestAnimationFrame(tick)
    }

    center()
    tick()

    window.addEventListener('mousemove', onMove)
    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('pointerout', onPointerOut)
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', center)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerout', onPointerOut)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', center)
    }
  }, [])

  return (
    <div ref={layerRef} className="background-morph" aria-hidden="true">
      <div className="background-morph__grid" />
      <div className="background-morph__halo" />
    </div>
  )
}
