'use client'

import React, { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  vz: number
  color: string
}

export default function Background3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>()
  const particlesRef = useRef<Particle[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Create particles
    const particleCount = 150
    const particles: Particle[] = []

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 1000,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        vz: (Math.random() - 0.5) * 2,
        color: Math.random() > 0.5 ? '#00f3ff' : '#bc13fe',
      })
    }

    particlesRef.current = particles

    // Camera position
    let cameraZ = 1000
    const focalLength = 500

    // Animation loop
    const animate = () => {
      if (!ctx) return

      ctx.fillStyle = 'rgba(2, 2, 2, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      particles.forEach((particle) => {
        // Update position
        particle.x += particle.vx
        particle.y += particle.vy
        particle.z += particle.vz

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0
        if (particle.z < 0) particle.z = 1000
        if (particle.z > 1000) particle.z = 0

        // Calculate 3D to 2D projection
        const depth = focalLength + particle.z - cameraZ
        
        // Only draw particles in front of the camera
        if (depth <= 0) return
        
        const scale = focalLength / depth
        const x2d = particle.x + (particle.x - canvas.width / 2) * scale
        const y2d = particle.y + (particle.y - canvas.height / 2) * scale
        const size = Math.max(0.5, scale * 2) // Ensure minimum size

        // Draw particle
        ctx.beginPath()
        ctx.arc(x2d, y2d, size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.globalAlpha = Math.min(1, Math.max(0, scale * 0.8)) // Clamp alpha between 0 and 1
        ctx.fill()

        // Draw connections
        particles.forEach((otherParticle) => {
          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const dz = particle.z - otherParticle.z
          const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

          if (distance < 150) {
            const depth1 = focalLength + particle.z - cameraZ
            const depth2 = focalLength + otherParticle.z - cameraZ
            
            // Only draw connections if both particles are in front of camera
            if (depth1 <= 0 || depth2 <= 0) return
            
            const scale1 = focalLength / depth1
            const scale2 = focalLength / depth2
            const x1 = particle.x + (particle.x - canvas.width / 2) * scale1
            const y1 = particle.y + (particle.y - canvas.height / 2) * scale1
            const x2 = otherParticle.x + (otherParticle.x - canvas.width / 2) * scale2
            const y2 = otherParticle.y + (otherParticle.y - canvas.height / 2) * scale2

            ctx.beginPath()
            ctx.moveTo(x1, y1)
            ctx.lineTo(x2, y2)
            ctx.strokeStyle = particle.color
            ctx.globalAlpha = Math.min(1, Math.max(0, (1 - distance / 150) * 0.3))
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      // Slight camera movement
      cameraZ += Math.sin(Date.now() * 0.0001) * 0.5

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <div className="background-3d">
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: -1,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
