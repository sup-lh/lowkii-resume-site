import { useEffect, useRef } from 'react'

/**
 * Seamless, understated gallery daylight wash behind the Swiss graph paper.
 * - Lives at viewport level (zero section-edge horizontal cutoff lines ever).
 * - Gently drifts along a calm diagonal skylight path as the user scrolls,
 *   paired with a whisper-soft cool architectural skylight counterweight.
 */
export function AmbientDaylight({ cursorLightOn = true }: { cursorLightOn?: boolean }) {
  const warmOrbRef = useRef<HTMLDivElement>(null)
  const coolOrbRef = useRef<HTMLDivElement>(null)
  const cursorOrbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let targetProgress = 0
    let currentProgress = 0
    let ptrX = window.innerWidth * 0.55
    let ptrY = window.innerHeight * 0.45
    let curX = ptrX
    let curY = ptrY

    const computeProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      return Math.max(0, Math.min(1, window.scrollY / maxScroll))
    }

    const apply = (p: number, cx: number, cy: number) => {
      // Slow diagonal afternoon skylight drift across the drafting paper
      const warmX = -10 + p * 68 // drifts subtly from upper-left toward mid-right
      const warmY = -12 + Math.sin(p * Math.PI) * 28
      if (warmOrbRef.current) {
        warmOrbRef.current.style.transform = `translate3d(${warmX.toFixed(2)}vw, ${warmY.toFixed(2)}vh, 0)`
      }

      // Quiet cool architectural skylight counterweight on opposite diagonal
      const coolX = 62 - p * 46
      const coolY = 58 - p * 34
      if (coolOrbRef.current) {
        coolOrbRef.current.style.transform = `translate3d(${coolX.toFixed(2)}vw, ${coolY.toFixed(2)}vh, 0)`
      }

      if (cursorOrbRef.current) {
        cursorOrbRef.current.style.transform = `translate3d(${(cx - 240).toFixed(1)}px, ${(cy - 240).toFixed(1)}px, 0)`
      }
    }

    const tick = () => {
      rafId = 0
      currentProgress += (targetProgress - currentProgress) * 0.08
      curX += (ptrX - curX) * 0.06
      curY += (ptrY - curY) * 0.06

      apply(currentProgress, curX, curY)

      if (
        Math.abs(targetProgress - currentProgress) > 0.0008 ||
        Math.abs(ptrX - curX) > 0.6 ||
        Math.abs(ptrY - curY) > 0.6
      ) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const wake = () => {
      if (!rafId && !reduced) rafId = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      targetProgress = computeProgress()
      wake()
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      ptrX = e.clientX
      ptrY = e.clientY
      wake()
    }

    targetProgress = computeProgress()
    currentProgress = targetProgress
    apply(currentProgress, curX, curY)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Whisper-warm afternoon skylight wash (never clipped by Hero bottom edge) */}
      <div
        ref={warmOrbRef}
        className="absolute top-0 left-0 w-[56vw] min-w-[460px] max-w-[780px] aspect-square rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 236, 179, 0.36) 0%, rgba(255, 244, 214, 0.14) 44%, rgba(253, 253, 251, 0) 72%)',
        }}
      />

      {/* Understated cool architectural counterweight (adds gallery depth) */}
      <div
        ref={coolOrbRef}
        className="absolute top-0 left-0 w-[52vw] min-w-[420px] max-w-[720px] aspect-square rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 223, 235, 0.24) 0%, rgba(226, 232, 240, 0.08) 46%, rgba(253, 253, 251, 0) 72%)',
        }}
      />

      {/* Barely perceptible warm paper reflection following pointer — linked to Dahon P10 headlight */}
      <div
        ref={cursorOrbRef}
        className="hidden md:block absolute top-0 left-0 w-[480px] h-[480px] rounded-full will-change-transform transition-opacity duration-300 ease-out"
        style={{
          opacity: cursorLightOn ? 1 : 0,
          background:
            'radial-gradient(circle, rgba(255, 232, 165, 0.14) 0%, rgba(255, 242, 204, 0.05) 45%, rgba(253, 253, 251, 0) 70%)',
        }}
      />
    </div>
  )
}
