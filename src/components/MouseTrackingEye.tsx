'use client'

import { useEffect, useState } from 'react'

export function MouseTrackingEye({ size = 80 }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [eyeCenter, setEyeCenter] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    const updateEyeCenter = () => {
      const eyeElement = document.getElementById('tracking-eye')
      if (eyeElement) {
        const rect = eyeElement.getBoundingClientRect()
        setEyeCenter({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2
        })
      }
    }

    updateEyeCenter()
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', updateEyeCenter)
    window.addEventListener('resize', updateEyeCenter)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', updateEyeCenter)
      window.removeEventListener('resize', updateEyeCenter)
    }
  }, [])

  // Calculate pupil position
  const deltaX = mousePos.x - eyeCenter.x
  const deltaY = mousePos.y - eyeCenter.y
  const angle = Math.atan2(deltaY, deltaX)
  const distance = Math.min(Math.sqrt(deltaX * deltaX + deltaY * deltaY), 200)
  const maxDistance = size * 0.15
  const normalizedDistance = Math.min(distance / 200, 1) * maxDistance
  
  const pupilX = Math.cos(angle) * normalizedDistance
  const pupilY = Math.sin(angle) * normalizedDistance

  return (
    <div 
      id="tracking-eye"
      className="relative inline-block"
      style={{ width: size, height: size }}
    >
      {/* Eye outer shape */}
      <div 
        className="absolute inset-0 bg-[#F5F5F0] rounded-full border border-[#F5F5F0]/20 shadow-lg"
        style={{ width: size, height: size }}
      >
        {/* Pupil */}
        <div 
          className="absolute bg-[#2D1810] rounded-full transition-all duration-100 ease-out"
          style={{
            width: size * 0.25,
            height: size * 0.25,
            left: '50%',
            top: '50%',
            transform: `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`
          }}
        >
          {/* Light reflection */}
          <div 
            className="absolute bg-[#F5F5F0] rounded-full opacity-80"
            style={{
              width: size * 0.06,
              height: size * 0.06,
              left: '25%',
              top: '25%'
            }}
          />
        </div>
      </div>
    </div>
  )
} 