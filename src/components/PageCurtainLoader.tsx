import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DahonBikeSvg } from './DahonBikeSvg'

interface PageCurtainLoaderProps {
  /** Promise resolving when lazy-loaded page chunks are ready */
  chunksReady: Promise<unknown>
  /** Fires as the curved paper sheet lifts past mid-screen so Hero & signature enter in sync */
  onRevealStart: () => void
  /** Fires once the sheet has fully docked into the top arch and unmounted */
  onRevealComplete?: () => void
}

type CurtainPhase = 'unfolding' | 'lit' | 'lifting' | 'done'

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t))
  return c < 0.5 ? 4 * c * c * c : 1 - (-2 * c + 2) ** 3 / 2
}

/** Smooth architectural ease matching cubic-bezier(0.76, 0, 0.24, 1) */
function easeInOutQuart(t: number): number {
  const c = Math.max(0, Math.min(1, t))
  return c < 0.5 ? 8 * c * c * c * c : 1 - (-2 * c + 2) ** 4 / 2
}

/**
 * Gallery-paper curved curtain preloader powered by the real 2.5D
 * Dahon P10 mechanical folding kinematics (`foldProgress: 1 -> 0`).
 *
 * - Pure seamless warm drafting-paper frontispiece (`#F8F7F2`) with zero stripes or text noise.
 * - Tracks real DOM, lazy-chunk, web-font, and window-load readiness:
 *   fast visits unfold smoothly in ~0.64s; slow networks pace naturally to actual readiness.
 * - Once fully unfolded, the amber headlight clicks ON, then the entire paper sheet
 *   arches upward along a soft concave Bezier curve echoing `CurvedViewportFrame`
 *   and glides cleanly into the top architectural frame.
 */
export function PageCurtainLoader({
  chunksReady,
  onRevealStart,
  onRevealComplete,
}: PageCurtainLoaderProps) {
  const [phase, setPhase] = useState<CurtainPhase>('unfolding')
  const [progress, setProgress] = useState(0)

  const sheetFillRef = useRef<SVGPathElement>(null)
  const sheetStrokeRef = useRef<SVGPathElement>(null)
  const glowLayerRef = useRef<HTMLDivElement>(null)
  const bikeLayerRef = useRef<HTMLDivElement>(null)

  const onRevealStartRef = useRef(onRevealStart)
  const onRevealCompleteRef = useRef(onRevealComplete)
  onRevealStartRef.current = onRevealStart
  onRevealCompleteRef.current = onRevealComplete

  // Remove zero-flash HTML boot cover the exact frame React paints the live curtain
  useLayoutEffect(() => {
    const boot = document.getElementById('curtain-boot')
    if (boot) {
      boot.remove()
    }
  }, [])

  // Lock page scroll while frontispiece is closed; release the instant lift begins
  useEffect(() => {
    if (phase === 'unfolding' || phase === 'lit') {
      const prevOverflow = document.documentElement.style.overflow
      document.documentElement.style.overflow = 'hidden'
      return () => {
        document.documentElement.style.overflow = prevOverflow
      }
    }
    return undefined
  }, [phase])

  // Real readiness tracking + adaptive velocity-damped mechanical unfolding + curved arch lift
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setProgress(1)
      setPhase('done')
      onRevealStartRef.current()
      onRevealCompleteRef.current?.()
      return
    }

    let cancelled = false
    let rafId = 0
    const timers: number[] = []
    const mountTime = performance.now()

    const signals = {
      dom: document.readyState !== 'loading',
      chunks: false,
      fonts: false,
      load: document.readyState === 'complete',
    }

    const computeTarget = () => {
      let sum = 0.1
      if (signals.dom) sum += 0.16
      if (signals.chunks) sum += 0.26
      if (signals.fonts) sum += 0.32
      if (signals.load) sum += 0.16
      return Math.min(1, sum)
    }

    const isAllReady = () => signals.dom && signals.chunks && signals.fonts && signals.load

    const onDomReady = () => {
      signals.dom = true
    }
    const onWindowLoad = () => {
      signals.dom = true
      signals.load = true
    }

    if (!signals.dom) {
      document.addEventListener('DOMContentLoaded', onDomReady, { once: true })
    }
    if (!signals.load) {
      window.addEventListener('load', onWindowLoad, { once: true })
    }

    chunksReady
      .catch(() => undefined)
      .finally(() => {
        signals.chunks = true
      })

    if ('fonts' in document && document.fonts?.ready) {
      document.fonts.ready
        .catch(() => undefined)
        .finally(() => {
          signals.fonts = true
        })
    } else {
      signals.fonts = true
    }

    // Safety nets so a blocked external font CDN never holds the curtain closed
    timers.push(
      window.setTimeout(() => {
        signals.fonts = true
      }, 2800),
    )
    timers.push(
      window.setTimeout(() => {
        signals.dom = true
        signals.chunks = true
        signals.fonts = true
        signals.load = true
      }, 4200),
    )

    let current = 0
    let lastTime = mountTime
    let finished = false
    const MIN_GRACEFUL_UNFOLD_MS = 640

    const runCurvedLift = () => {
      if (cancelled) return
      setPhase('lifting')

      const liftStart = performance.now()
      const LIFT_DURATION_MS = 740
      let revealFired = false

      const stepLift = (now: number) => {
        if (cancelled) return
        const raw = Math.min(1, (now - liftStart) / LIFT_DURATION_MS)
        const eased = easeInOutQuart(raw)

        // Fire Hero & signature entrance right as the curved bottom hem clears the center
        if (!revealFired && raw >= 0.28) {
          revealFired = true
          onRevealStartRef.current()
        }

        // Concave architectural arch: center leads gracefully ahead of left/right edges,
        // peaking mid-flight and docking seamlessly into the top CurvedViewportFrame
        const edgeY = 1000 * (1 - eased)
        const archFlex = Math.sin(raw * Math.PI) * 190
        const ctrlY = Math.max(-40, edgeY - archFlex)

        const fillD = `M 0 0 L 1440 0 L 1440 ${edgeY.toFixed(1)} Q 720 ${ctrlY.toFixed(1)} 0 ${edgeY.toFixed(1)} Z`
        const strokeD = `M 0 ${edgeY.toFixed(1)} Q 720 ${ctrlY.toFixed(1)} 1440 ${edgeY.toFixed(1)}`

        sheetFillRef.current?.setAttribute('d', fillD)
        sheetStrokeRef.current?.setAttribute('d', strokeD)

        if (glowLayerRef.current) {
          glowLayerRef.current.style.opacity = String(Math.max(0, 1 - raw * 2.2))
        }

        if (bikeLayerRef.current) {
          const bikeFade = Math.min(1, raw / 0.42)
          const bikeEase = easeInOutCubic(bikeFade)
          bikeLayerRef.current.style.opacity = String(Math.max(0, 1 - bikeEase))
          bikeLayerRef.current.style.transform = `translate3d(0, ${(-32 * bikeEase).toFixed(1)}px, 0) scale(${(1 - 0.03 * bikeEase).toFixed(4)})`
        }

        if (raw < 1) {
          rafId = requestAnimationFrame(stepLift)
        } else {
          if (!revealFired) {
            revealFired = true
            onRevealStartRef.current()
          }
          setPhase('done')
          onRevealCompleteRef.current?.()
        }
      }

      rafId = requestAnimationFrame(stepLift)
    }

    const triggerChoreography = () => {
      if (cancelled || finished) return
      finished = true
      setProgress(1)
      setPhase('lit')

      // Crisp 180ms pause so the freshly lit amber headlight registers on the warm paper
      timers.push(window.setTimeout(runCurvedLift, 180))
    }

    const tick = (now: number) => {
      if (cancelled || finished) return
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      const elapsed = now - mountTime
      const ready = isAllReady()

      if (ready) {
        const minCap = Math.min(1, elapsed / MIN_GRACEFUL_UNFOLD_MS)
        const rate = 11.5
        current += (minCap - current) * (1 - Math.exp(-rate * dt))
        if (minCap >= 0.999 && current >= 0.992) {
          triggerChoreography()
          return
        }
      } else {
        const rawTarget = computeTarget()
        const slowCreep = Math.min(0.14, (elapsed / 4500) * 0.14)
        const target = Math.min(0.88, Math.max(rawTarget * 0.88, slowCreep))
        const rate = 3.2
        current += (target - current) * (1 - Math.exp(-rate * dt))
      }

      setProgress(current)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      timers.forEach((id) => window.clearTimeout(id))
      document.removeEventListener('DOMContentLoaded', onDomReady)
      window.removeEventListener('load', onWindowLoad)
    }
  }, [chunksReady])

  if (phase === 'done') return null

  const unfolded = easeInOutCubic(progress)
  const foldProgress = Math.max(0, 1 - unfolded)
  const yawDeg = -154 + unfolded * 26
  const steerDeg = (1 - unfolded) * 16 - 2
  const headlightOn = phase !== 'unfolding'
  const isLifting = phase === 'lifting'

  return (
    <div
      aria-hidden={isLifting}
      aria-label="页面加载中"
      role="status"
      className={`fixed inset-0 z-[100] select-none overflow-hidden ${
        isLifting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Seamless warm gallery drafting-paper sheet with concave arch lift */}
      <svg
        viewBox="0 0 1440 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full overflow-visible"
        style={{
          filter: isLifting
            ? 'drop-shadow(0 18px 34px rgba(20, 20, 20, 0.065))'
            : 'none',
        }}
      >
        <defs>
          <linearGradient id="curtain-paper-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F9F8F3" />
            <stop offset="72%" stopColor="#F7F6F0" />
            <stop offset="100%" stopColor="#F4F2EA" />
          </linearGradient>
        </defs>
        <path
          ref={sheetFillRef}
          d="M 0 0 L 1440 0 L 1440 1000 Q 720 1000 0 1000 Z"
          fill="url(#curtain-paper-grad)"
        />
        <path
          ref={sheetStrokeRef}
          d="M 0 1000 Q 720 1000 1440 1000"
          fill="none"
          stroke="rgba(20, 20, 20, 0.095)"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Whisper-quiet morning sunlight wash on the upper-left corner of the frontispiece */}
      <div
        ref={glowLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(62% 54% at 18% 16%, rgba(255, 227, 130, 0.14) 0%, rgba(255, 227, 130, 0) 70%)',
        }}
      />

      {/* Pure folding Dahon P10 centerpiece — zero text, zero numbers, zero frame */}
      <div
        ref={bikeLayerRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <div className="relative w-[196px] sm:w-[248px] md:w-[272px] aspect-[400/360] flex items-end justify-center">
          {/* Soft warm amber glow when the bike clicks its headlight ON */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-200"
            style={{
              opacity: headlightOn ? 0.9 : 0,
              background:
                'radial-gradient(circle at 38% 58%, rgba(255, 226, 122, 0.30) 0%, rgba(255, 226, 122, 0) 58%)',
            }}
          />

          <DahonBikeSvg
            pose={{
              yawDeg,
              pitchDeg: 6,
              steerDeg,
              foldProgress,
              wheelSpinDeg: unfolded * 42,
            }}
            theme="light"
            visualStyle="editorial"
            headlightOn={headlightOn}
            beamPitch={0.03}
            showGroundLine={true}
            className="w-full h-full"
            ariaLabel="大行 P10 折叠车正在展开"
          />
        </div>
      </div>
    </div>
  )
}
