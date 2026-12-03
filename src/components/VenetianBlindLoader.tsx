import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DahonBikeSvg } from './DahonBikeSvg'

interface VenetianBlindLoaderProps {
  /** Promise resolving when lazy-loaded page chunks are ready */
  chunksReady: Promise<unknown>
  /** Fires the moment the blinds begin lifting so Hero & signature enter in sync */
  onRevealStart: () => void
  /** Fires once the blinds have fully cleared and unmounted */
  onRevealComplete?: () => void
}

type BlindPhase = 'unfolding' | 'lit' | 'tilting' | 'lifting' | 'done'

const SLAT_COUNT = 8
const SLATS = Array.from({ length: SLAT_COUNT }, (_, idx) => idx)

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t))
  return c < 0.5 ? 4 * c * c * c : 1 - (-2 * c + 2) ** 3 / 2
}

/**
 * Architectural warm-paper Venetian blind preloader powered by the real 2.5D
 * Dahon P10 mechanical folding kinematics (`foldProgress: 1 -> 0`).
 *
 * - Fast/cached loads unfold gracefully in ~0.52s without artificial stalling.
 * - Slow networks track real DOM, lazy-chunk, web-font, and window-load signals,
 *   unfolding smoothly at the pace of actual content readiness.
 * - Once fully unfolded, the amber headlight clicks ON, the slats tilt open to let
 *   daylight slice through, and then sweep upward from bottom to top like real blinds.
 */
export function VenetianBlindLoader({
  chunksReady,
  onRevealStart,
  onRevealComplete,
}: VenetianBlindLoaderProps) {
  const [phase, setPhase] = useState<BlindPhase>('unfolding')
  const [progress, setProgress] = useState(0)

  const onRevealStartRef = useRef(onRevealStart)
  const onRevealCompleteRef = useRef(onRevealComplete)
  onRevealStartRef.current = onRevealStart
  onRevealCompleteRef.current = onRevealComplete

  // Remove the zero-flash HTML boot cover the exact frame React paints the real blinds
  useLayoutEffect(() => {
    const boot = document.getElementById('blind-boot')
    if (boot) {
      boot.remove()
    }
  }, [])

  // Lock page scroll while blinds are closed; release as soon as the tilt/lift begins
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

  // Real readiness tracking + adaptive velocity-damped mechanical unfolding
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

    // Weighted real readiness milestones:
    // base mount (0.10) + DOM interactive (0.16) + lazy chunks (0.26) + web fonts (0.32) + window load (0.16) = 1.00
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

    // Safety nets so a blocked external font CDN never holds the blinds closed forever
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
    const MIN_GRACEFUL_UNFOLD_MS = 680

    const triggerChoreography = () => {
      if (cancelled || finished) return
      finished = true
      setProgress(1)
      setPhase('lit')

      // Beat 1: Amber headlight clicks ON and breathes briefly
      timers.push(
        window.setTimeout(() => {
          if (cancelled) return
          setPhase('tilting')
        }, 160),
      )

      // Beat 2: Slats pull upward bottom-to-top, syncing Hero & signature entrance
      timers.push(
        window.setTimeout(() => {
          if (cancelled) return
          setPhase('lifting')
          onRevealStartRef.current()
        }, 320),
      )

      // Beat 3: Clean unmount once final top slat clears viewport
      timers.push(
        window.setTimeout(() => {
          if (cancelled) return
          setPhase('done')
          onRevealCompleteRef.current?.()
        }, 1160),
      )
    }

    const tick = (now: number) => {
      if (cancelled || finished) return
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      const elapsed = now - mountTime
      const ready = isAllReady()

      if (ready) {
        // Fast loads glide through one clean breath (~520ms total);
        // slow loads have already unfolded most of the way and lock right in.
        const minCap = Math.min(1, elapsed / MIN_GRACEFUL_UNFOLD_MS)
        const desired = Math.min(1, minCap)
        const rate = 11.5
        current += (desired - current) * (1 - Math.exp(-rate * dt))
        if (desired >= 0.999 && current >= 0.992) {
          triggerChoreography()
          return
        }
      } else {
        // Slow load: track real milestones with gentle organic motion,
        // holding gracefully before final seatpost lock-in until content arrives.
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
  const isTiltingOrLater = phase === 'tilting' || phase === 'lifting'
  const isLifting = phase === 'lifting'

  return (
    <div
      aria-hidden={isTiltingOrLater}
      aria-label="页面加载中"
      role="status"
      className={`fixed inset-0 z-[100] select-none overflow-hidden ${
        isTiltingOrLater ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Architectural warm cotton-paper Venetian slats */}
      <div className="absolute inset-0 flex flex-col" style={{ perspective: '1200px' }}>
        {SLATS.map((idx) => {
          // Bottom rail starts lifting first, telescoping each slat cleanly above the top edge
          const reverseIdx = SLAT_COUNT - 1 - idx
          const isBottomRail = idx === SLAT_COUNT - 1
          const liftDelayMs = reverseIdx * 28
          const liftDurationMs = 480 + idx * 24
          const liftTranslatePct = -(idx + 1.25) * 100
          const tiltDelayMs = reverseIdx * 14

          const transform = isLifting
            ? `translate3d(0, ${liftTranslatePct}%, 0) rotateX(16deg) scaleY(0.62)`
            : phase === 'tilting'
              ? 'translate3d(0, 0, 0) rotateX(24deg) scaleY(0.82)'
              : 'translate3d(0, 0, 0) rotateX(0deg) scaleY(1)'

          const transition = isLifting
            ? `transform ${liftDurationMs}ms cubic-bezier(0.76, 0, 0.24, 1) ${liftDelayMs}ms, opacity 240ms ease-out ${liftDelayMs + liftDurationMs - 140}ms, box-shadow 260ms ease-out`
            : `transform 210ms cubic-bezier(0.22, 1, 0.36, 1) ${tiltDelayMs}ms, box-shadow 210ms ease-out`

          return (
            <div
              key={idx}
              className="relative flex-1 -mb-px will-change-transform"
              style={{
                transformOrigin: 'top center',
                transform,
                opacity: isLifting ? 0.96 : 1,
                transition,
                background:
                  'linear-gradient(180deg, #F8F6F0 0%, #F4F1E8 84%, #ECE8DC 100%)',
                borderBottom: isBottomRail
                  ? '1.5px solid rgba(20, 20, 20, 0.14)'
                  : '1px solid rgba(20, 20, 20, 0.068)',
                boxShadow: isTiltingOrLater
                  ? '0 10px 24px -10px rgba(20, 20, 20, 0.13)'
                  : '0 1px 0 rgba(255, 255, 255, 0.55) inset',
              }}
            >
              {/* Delicate paper-grain top edge highlight */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.65)' }}
              />
            </div>
          )
        })}
      </div>

      {/* Two whisper-faint architectural blind cords */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{ opacity: isLifting ? 0 : phase === 'tilting' ? 0.35 : 1 }}
      >
        <div
          className="absolute top-0 bottom-0 left-[14%] sm:left-[18%] w-px"
          style={{ backgroundColor: 'rgba(20, 20, 20, 0.042)' }}
        />
        <div
          className="absolute top-0 bottom-0 right-[14%] sm:right-[18%] w-px"
          style={{ backgroundColor: 'rgba(20, 20, 20, 0.042)' }}
        />
      </div>

      {/* Pure folding Dahon P10 centerpiece — zero text, zero numbers, zero box */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          opacity: isTiltingOrLater ? 0 : 1,
          transform: isTiltingOrLater
            ? 'translate3d(0, -16px, 0) scale(0.965)'
            : 'translate3d(0, 0, 0) scale(1)',
          transition: 'opacity 240ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div className="relative w-[196px] sm:w-[248px] md:w-[272px] aspect-[400/360] flex items-end justify-center">
          {/* Warm soft ember-butter halo when the bike finishes unfolding and clicks its light on */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-200"
            style={{
              opacity: headlightOn ? 0.85 : 0,
              background:
                'radial-gradient(circle at 38% 58%, rgba(255, 226, 122, 0.28) 0%, rgba(255, 226, 122, 0) 58%)',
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
