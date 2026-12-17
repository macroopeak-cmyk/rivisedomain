'use client'

import { useEffect, useRef } from 'react'

export function CursorTrail() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    let points: { x: number; y: number; life: number }[] = []
    let frame = 0
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    const move = (e: PointerEvent) => points.push({ x: e.clientX, y: e.clientY, life: 1 })
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      points.forEach((p) => (p.life -= 0.045))
      points = points.filter((p) => p.life > 0)
      ctx.lineCap = 'round'
      for (let i = 1; i < points.length; i++) {
        ctx.strokeStyle = `rgba(110, 231, 183, ${points[i].life * 0.45})`
        ctx.lineWidth = points[i].life * 6
        ctx.beginPath()
        ctx.moveTo(points[i - 1].x, points[i - 1].y)
        ctx.lineTo(points[i].x, points[i].y)
        ctx.stroke()
      }
      frame = requestAnimationFrame(draw)
    }
    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} className="cursor-trail" aria-hidden="true" />
}
