import { useEffect, useRef } from 'react'

/**
 * 2D Canvas Magnetic Repulsion Dot Field
 * Extracted from ui-vault (`reactbits-kinetic-optics` / ReactBitsSandbox.tsx)
 * Re-tokenized for NOTE.02 Midnight Charcoal (#191820) × Warm Copper (#DF9470).
 */
export function MagneticDotCanvas({
  accentRgb = '223, 148, 112',
  baseRgb = '242, 239, 230',
}: {
  accentRgb?: string
  baseRgb?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -999, y: -999 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let width = 0
    let height = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }
    const onPointerLeave = () => {
      mouseRef.current = { x: -999, y: -999 }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave, { passive: true })

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      const gap = 32
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      const radius = 148

      for (let x = gap * 0.5; x < width; x += gap) {
        for (let y = gap * 0.5; y < height; y += gap) {
          const dx = x - mx
          const dy = y - my
          const dist = Math.hypot(dx, dy)
          const influence = reduced ? 0 : Math.max(0, 1 - dist / radius)
          const ox = dist > 0 ? (dx / dist) * influence * 14 : 0
          const oy = dist > 0 ? (dy / dist) * influence * 14 : 0
          const r = 1.15 + influence * 2.4

          ctx.beginPath()
          ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2)
          ctx.fillStyle =
            influence > 0.04
              ? `rgba(${accentRgb}, ${0.18 + influence * 0.68})`
              : `rgba(${baseRgb}, 0.095)`
          ctx.fill()
        }
      }

      if (!reduced) {
        rafId = requestAnimationFrame(render)
      }
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [accentRgb, baseRgb])

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 block w-full h-full" />
}
