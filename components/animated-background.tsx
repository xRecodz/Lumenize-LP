"use client"

import { useRef, useEffect } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
  pulsePhase: number
  pulseSpeed: number
  colorIndex: number
}

interface TxPulse {
  fromIdx: number
  toIdx: number
  t: number
  speed: number
}

const COLORS: [number, number, number][] = [
  [99, 102, 241],
  [139, 92, 246],
  [59, 130, 246],
  [20, 184, 166],
  [168, 85, 247],
]

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let rafId: number
    let W = 0
    let H = 0
    let particles: Particle[] = []
    let pulses: TxPulse[] = []
    let clock = 0

    function resize() {
      const dpr = Math.min(window.devicePixelRatio ?? 1, 2)
      const rect = canvas!.getBoundingClientRect()
      W = rect.width
      H = rect.height
      canvas!.width = W * dpr
      canvas!.height = H * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function mkParticle(): Particle {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: 1.5 + Math.random() * 2,
        opacity: 0.35 + Math.random() * 0.45,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.5 + Math.random() * 0.9,
        colorIndex: Math.floor(Math.random() * COLORS.length),
      }
    }

    function init() {
      resize()
      const n = Math.min(Math.floor((W * H) / 11_000), 75)
      particles = Array.from({ length: n }, mkParticle)
    }

    function drawBlob(
      cx: number, cy: number, r: number,
      col: [number, number, number], a: number
    ) {
      const g = ctx!.createRadialGradient(cx, cy, 0, cx, cy, r)
      g.addColorStop(0,   `rgba(${col[0]},${col[1]},${col[2]},${a})`)
      g.addColorStop(0.5, `rgba(${col[0]},${col[1]},${col[2]},${(a * 0.35).toFixed(3)})`)
      g.addColorStop(1,   `rgba(${col[0]},${col[1]},${col[2]},0)`)
      ctx!.fillStyle = g
      ctx!.beginPath()
      ctx!.arc(cx, cy, r, 0, Math.PI * 2)
      ctx!.fill()
    }

    function frame() {
      clock += 0.007
      ctx!.clearRect(0, 0, W, H)

      // ── Aurora gradient blobs
      const D = Math.max(W, H)
      drawBlob(W*(0.15+Math.sin(clock*0.50)*0.10), H*(0.20+Math.cos(clock*0.40)*0.10), D*0.55, [99,102,241],  0.065)
      drawBlob(W*(0.78+Math.cos(clock*0.45)*0.08), H*(0.35+Math.sin(clock*0.35)*0.08), D*0.50, [139,92,246],  0.055)
      drawBlob(W*(0.45+Math.sin(clock*0.55)*0.12), H*(0.78+Math.cos(clock*0.25)*0.07), D*0.45, [20,184,166],  0.045)
      drawBlob(W*(0.88+Math.cos(clock*0.70)*0.06), H*(0.12+Math.sin(clock*0.60)*0.06), D*0.38, [59,130,246],  0.040)
      drawBlob(W*(0.30+Math.sin(clock*0.38)*0.09), H*(0.55+Math.cos(clock*0.48)*0.09), D*0.42, [168,85,247],  0.035)

      // ── Move particles
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        if (p.x < -40) p.x = W + 40; else if (p.x > W + 40) p.x = -40
        if (p.y < -40) p.y = H + 40; else if (p.y > H + 40) p.y = -40
      }

      // ── Spawn transaction pulses (representing live payments)
      if (Math.random() < 0.012 && pulses.length < 12) {
        const i = Math.floor(Math.random() * particles.length)
        const j = Math.floor(Math.random() * particles.length)
        if (i !== j) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          if (dx * dx + dy * dy < 185 * 185) {
            pulses.push({ fromIdx: i, toIdx: j, t: 0, speed: 0.007 + Math.random() * 0.013 })
          }
        }
      }

      // ── Draw network connections
      const maxD = 145
      const maxD2 = maxD * maxD
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d2 = dx * dx + dy * dy
          if (d2 < maxD2) {
            const alpha = (1 - Math.sqrt(d2) / maxD) * 0.13
            ctx!.beginPath()
            ctx!.moveTo(particles[i].x, particles[i].y)
            ctx!.lineTo(particles[j].x, particles[j].y)
            ctx!.strokeStyle = `rgba(99,102,241,${alpha.toFixed(3)})`
            ctx!.lineWidth = 0.7
            ctx!.stroke()
          }
        }
      }

      // ── Draw particles with glow
      for (const p of particles) {
        const pulse = 0.65 + Math.sin(clock * p.pulseSpeed + p.pulsePhase) * 0.35
        const a = p.opacity * pulse
        const c = COLORS[p.colorIndex]

        const glowR = p.radius * 6.5
        const glow = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR)
        glow.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${(a * 0.28).toFixed(3)})`)
        glow.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`)
        ctx!.fillStyle = glow
        ctx!.beginPath(); ctx!.arc(p.x, p.y, glowR, 0, Math.PI * 2); ctx!.fill()

        ctx!.beginPath(); ctx!.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx!.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`
        ctx!.fill()
      }

      // ── Draw & advance transaction pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i]
        const A = particles[pulse.fromIdx]
        const B = particles[pulse.toIdx]
        const px = A.x + (B.x - A.x) * pulse.t
        const py = A.y + (B.y - A.y) * pulse.t

        const g2 = ctx!.createRadialGradient(px, py, 0, px, py, 9)
        g2.addColorStop(0,   "rgba(255,255,255,0.80)")
        g2.addColorStop(0.4, "rgba(99,102,241,0.45)")
        g2.addColorStop(1,   "rgba(99,102,241,0)")
        ctx!.fillStyle = g2
        ctx!.beginPath(); ctx!.arc(px, py, 9, 0, Math.PI * 2); ctx!.fill()

        ctx!.beginPath(); ctx!.arc(px, py, 2.5, 0, Math.PI * 2)
        ctx!.fillStyle = "rgba(255,255,255,0.95)"
        ctx!.fill()

        pulse.t += pulse.speed
        if (pulse.t >= 1) pulses.splice(i, 1)
      }

      rafId = requestAnimationFrame(frame)
    }

    init()
    frame()

    const ro = new ResizeObserver(init)
    ro.observe(canvas)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: "block" }}
    />
  )
}
