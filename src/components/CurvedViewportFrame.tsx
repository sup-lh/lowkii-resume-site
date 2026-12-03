import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Living curved architectural aperture framing the top & bottom of the viewport.
 * - Subtle concave horizon arches breathe gently with scroll velocity.
 * - A crisp, distortion-free ember progress bead (HTML element, never stretched
 *   by SVG preserveAspectRatio) glides along the exact top Bezier curve 0% -> 100%.
 * - Sleeker height on mobile (24px vs 38px desktop) to preserve screen real estate.
 */
export function CurvedViewportFrame() {
  const topFillRef = useRef<SVGPathElement>(null)
  const topStrokeRef = useRef<SVGPathElement>(null)
  const botFillRef = useRef<SVGPathElement>(null)
  const botStrokeRef = useRef<SVGPathElement>(null)
  const beadWrapRef = useRef<HTMLDivElement>(null)
  const topHostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = 0
    let lastScrollY = window.scrollY
    let lastTime = performance.now()
    let targetFlex = 0
    let currentFlex = 0
    let progress = 0

    const renderGeometry = (flex: number, t: number) => {
      const edgeY = 22 + Math.abs(flex) * 10
      const ctrlY = Math.max(2, 6 - flex * 9)

      const topFill = `M 0 0 L 1440 0 L 1440 ${edgeY.toFixed(1)} Q 720 ${ctrlY.toFixed(1)} 0 ${edgeY.toFixed(1)} Z`
      const topStroke = `M 0 ${edgeY.toFixed(1)} Q 720 ${ctrlY.toFixed(1)} 1440 ${edgeY.toFixed(1)}`

      const bEdgeY = 38 - edgeY
      const bCtrlY = 38 - Math.max(2, 6 + flex * 9)
      const botFill = `M 0 38 L 1440 38 L 1440 ${bEdgeY.toFixed(1)} Q 720 ${bCtrlY.toFixed(1)} 0 ${bEdgeY.toFixed(1)} Z`
      const botStroke = `M 0 ${bEdgeY.toFixed(1)} Q 720 ${bCtrlY.toFixed(1)} 1440 ${bEdgeY.toFixed(1)}`

      topFillRef.current?.setAttribute('d', topFill)
      topStrokeRef.current?.setAttribute('d', topStroke)
      botFillRef.current?.setAttribute('d', botFill)
      botStrokeRef.current?.setAttribute('d', botStroke)

      // Exact quadratic Bezier point mapped cleanly into real CSS px (always a perfect circle!)
      const u = 0.08 + t * 0.84
      const inv = 1 - u
      const hostW = topHostRef.current?.clientWidth || window.innerWidth || 1440
      const hostH = topHostRef.current?.clientHeight || 38
      const bxPx = u * hostW
      const bySvg = inv * inv * edgeY + 2 * inv * u * ctrlY + u * u * edgeY
      const byPx = (bySvg / 38) * hostH

      if (beadWrapRef.current) {
        beadWrapRef.current.style.transform = `translate3d(${bxPx.toFixed(1)}px, ${byPx.toFixed(1)}px, 0) translate(-50%, -50%)`
      }
    }

    const computeProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      return Math.max(0, Math.min(1, window.scrollY / maxScroll))
    }

    const tick = () => {
      rafId = 0
      targetFlex *= 0.84
      currentFlex += (targetFlex - currentFlex) * 0.18
      progress = computeProgress()
      renderGeometry(reduced ? 0 : currentFlex, progress)

      if (Math.abs(currentFlex) > 0.008 || Math.abs(targetFlex) > 0.008) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const onScroll = () => {
      const now = performance.now()
      const dt = Math.max(8, now - lastTime)
      const dy = window.scrollY - lastScrollY
      lastScrollY = window.scrollY
      lastTime = now

      const velocity = dy / dt
      targetFlex = Math.max(-1, Math.min(1, velocity * 0.65))
      progress = computeProgress()

      if (!rafId) rafId = requestAnimationFrame(tick)
    }

    const onResize = () => {
      progress = computeProgress()
      renderGeometry(0, progress)
    }

    progress = computeProgress()
    renderGeometry(0, progress)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <>
      {/* Top Living Curved Aperture + Distortion-Free Circular Ember Scroll Bead */}
      <div
        ref={topHostRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-[55] h-[24px] sm:h-[38px] overflow-visible"
      >
        <svg
          viewBox="0 0 1440 38"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <path ref={topFillRef} fill="#F2F1EB" />
          <path
            ref={topStrokeRef}
            fill="none"
            stroke="rgba(20, 20, 20, 0.12)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* True circular HTML progress bead riding the top Bezier arch */}
        <div
          ref={beadWrapRef}
          className="absolute top-0 left-0 flex items-center justify-center will-change-transform"
        >
          <span className="w-3 h-3 rounded-full bg-[#FF6B1A]/18 flex items-center justify-center">
            <span className="w-[5.5px] h-[5.5px] rounded-full bg-[#FF6B1A]" />
          </span>
        </div>
      </div>

      {/* Bottom Mirrored Curved Horizon Aperture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 z-[55] h-[22px] sm:h-[38px] overflow-visible"
      >
        <svg
          viewBox="0 0 1440 38"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <path ref={botFillRef} fill="#F2F1EB" />
          <path
            ref={botStrokeRef}
            fill="none"
            stroke="rgba(20, 20, 20, 0.12)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </>
  )
}

/**
 * Subtle curved-cylinder perspective wrapper for major editorial sections.
 * Active on desktop (>= 768px); stays completely flat and native on mobile for 120Hz touch clarity.
 */
export function CurvedSection({
  id,
  className = '',
  children,
}: {
  id?: string
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let rafId = 0

    const update = () => {
      rafId = 0
      if (window.innerWidth < 768) {
        el.style.transform = ''
        el.style.opacity = ''
        return
      }

      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const center = rect.top + rect.height * 0.5
      const norm = Math.max(-1.2, Math.min(1.2, (center - vh * 0.5) / (vh * 0.72)))
      const curved =
        Math.abs(norm) < 0.32
          ? 0
          : Math.sign(norm) * ((Math.abs(norm) - 0.32) / 0.88)

      const rotateX = -curved * 3.2
      const scale = 1 - Math.abs(curved) * 0.022
      const opacity = Math.max(0.58, 1 - Math.abs(curved) * 0.32)

      el.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(4)})`
      el.style.opacity = opacity.toFixed(3)
    }

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <section
      ref={ref}
      id={id}
      className={className}
      style={{ transformOrigin: 'center center', willChange: 'transform, opacity' }}
    >
      {children}
    </section>
  )
}
