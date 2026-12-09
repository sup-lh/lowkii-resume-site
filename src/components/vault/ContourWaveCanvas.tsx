import { useEffect, useRef } from 'react'

/**
 * Topographic Bayer-Dithered Strata Canvas
 * Inspired by ui-vault (`pixel-dither-art` + `two-ink-infographic`)
 * Renders subtle warm clay (#C66642) & charcoal (#1E1916) flowing contour dots across Beat 4's clay-sand paper.
 */
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
]

export function ContourWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: 0.5, y: 0.5 })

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
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const start = performance.now()

    const render = (now: number) => {
      const t = reduced ? 0 : (now - start) * 0.00055
      ctx.clearRect(0, 0, width, height)

      const cell = 14
      const cols = Math.ceil(width / cell)
      const rows = Math.ceil(height / cell)
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      // Draw ordered Bayer-dithered topographic strata bands along lower 46% + upper corners
      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(1, rows)
        if (ny > 0.18 && ny < 0.62) continue // keep middle narrative canvas whisper-clean
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols)
          const wave1 = Math.sin(nx * 5.2 + t + mx * 1.4) * 0.085
          const wave2 = Math.cos(nx * 9.6 - t * 1.3 + my * 1.1) * 0.045
          const ridge =
            ny >= 0.62
              ? (ny - (0.72 + wave1 + wave2)) * 3.2
              : (0.12 + wave1 * 0.5 - ny) * 2.8

          if (ridge <= 0) continue
          const density = Math.min(1, ridge)
          const threshold = (BAYER_4X4[r & 3][c & 3] + 0.5) / 16
          if (density > threshold) {
            const isClay = (r + c) % 3 === 0 || density > 0.62
            ctx.fillStyle = isClay
              ? `rgba(198, 102, 66, ${0.075 + density * 0.11})`
              : `rgba(30, 25, 22, ${0.045 + density * 0.06})`
            ctx.fillRect(c * cell, r * cell, 3.2, 3.2)
          }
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
    }
  }, [])

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 block w-full h-full" />
}
