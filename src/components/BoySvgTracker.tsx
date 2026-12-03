import { useEffect, useRef, useState } from 'react'
import type { InputMode } from '../types'

interface BoySvgTrackerProps {
  active?: boolean
  mode: InputMode
  clientX: number
  clientY: number
  nx: number
  ny: number
  className?: string
}

interface TrackerState {
  lx: number
  ly: number
  rx: number
  ry: number
  headRot: number
}

// Calibrated inside the 220x380 viewBox (airy, witty oiloil.org-style stick-figure doodle boy)
const LEFT_EYE = { cx: 112, cy: 66, r: 11.2 }
const RIGHT_EYE = { cx: 141, cy: 67.5, r: 11.2 }

export function BoySvgTracker({
  active = true,
  mode,
  clientX,
  clientY,
  nx,
  ny,
  className = '',
}: BoySvgTrackerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef<TrackerState>({ lx: 0, ly: 0, rx: 0, ry: 0, headRot: 0 })
  const currentRef = useRef<TrackerState>({ lx: 0, ly: 0, rx: 0, ry: 0, headRot: 0 })
  const [state, setState] = useState<TrackerState>(currentRef.current)
  const [blinking, setBlinking] = useState(false)

  useEffect(() => {
    if (!active) return
    const maxEye = 4.6

    if (mode === 'gravity') {
      targetRef.current = {
        lx: nx * maxEye,
        ly: ny * maxEye,
        rx: nx * maxEye,
        ry: ny * maxEye,
        headRot: nx * 3.0,
      }
      return
    }

    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const calcEye = (cx: number, cy: number) => {
      const sx = rect.left + (cx / 220) * rect.width
      const sy = rect.top + (cy / 380) * rect.height
      const dx = clientX - sx
      const dy = clientY - sy
      const dist = Math.hypot(dx, dy)
      const strength = Math.min(1, dist / 140)
      const angle = Math.atan2(dy, dx)
      return {
        x: Math.cos(angle) * maxEye * strength,
        y: Math.sin(angle) * maxEye * strength,
      }
    }

    const left = calcEye(LEFT_EYE.cx, LEFT_EYE.cy)
    const right = calcEye(RIGHT_EYE.cx, RIGHT_EYE.cy)

    const headSx = rect.left + (126 / 220) * rect.width
    const hdx = Math.max(-1, Math.min(1, (clientX - headSx) / 420))

    targetRef.current = {
      lx: left.x,
      ly: left.y,
      rx: right.x,
      ry: right.y,
      headRot: hdx * 2.8,
    }
  }, [active, mode, clientX, clientY, nx, ny])

  useEffect(() => {
    if (!active) return
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let rafId = 0
    const tick = () => {
      const c = currentRef.current
      const t = targetRef.current
      const dlx = t.lx - c.lx
      const dly = t.ly - c.ly
      const drx = t.rx - c.rx
      const dry = t.ry - c.ry
      const dh = t.headRot - c.headRot
      if (
        Math.abs(dlx) > 0.005 ||
        Math.abs(dly) > 0.005 ||
        Math.abs(drx) > 0.005 ||
        Math.abs(dry) > 0.005 ||
        Math.abs(dh) > 0.005
      ) {
        c.lx += dlx * 0.22
        c.ly += dly * 0.22
        c.rx += drx * 0.22
        c.ry += dry * 0.22
        c.headRot += dh * 0.1
        setState({ ...c })
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [active])

  // Natural blinking
  useEffect(() => {
    let timeoutId = 0
    const scheduleBlink = () => {
      const delay = 3000 + Math.random() * 3500
      timeoutId = window.setTimeout(() => {
        setBlinking(true)
        window.setTimeout(() => {
          setBlinking(false)
          scheduleBlink()
        }, 120)
      }, delay)
    }
    scheduleBlink()
    return () => clearTimeout(timeoutId)
  }, [])

  const triggerManualBlink = () => {
    setBlinking(true)
    window.setTimeout(() => setBlinking(false), 130)
  }

  const ink = '#1A1A1C'

  return (
    <div
      ref={containerRef}
      onClick={triggerManualBlink}
      className={`relative select-none cursor-pointer ${className}`}
    >
      <svg
        viewBox="0 0 220 380"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label="极简简笔画骑行小人"
      >
        <defs>
          <clipPath id="doodle-left-eye">
            <circle cx={LEFT_EYE.cx} cy={LEFT_EYE.cy} r={LEFT_EYE.r - 1} />
          </clipPath>
          <clipPath id="doodle-right-eye">
            <circle cx={RIGHT_EYE.cx} cy={RIGHT_EYE.cy} r={RIGHT_EYE.r - 1} />
          </clipPath>
        </defs>

        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* ==================== PLAYFUL CROSSED STICK-FIGURE LEGS & CUTE OVAL SHOES ==================== */}
          {/* Back leg (slanting gently down-left then curving to left shoe) */}
          <path d="M 140 218 C 145 268 148 312 140 356" strokeWidth={2.2} />
          {/* Front leg (casually crossed over toward right shoe) */}
          <path d="M 118 220 C 122 266 138 308 166 346" strokeWidth={2.2} />

          {/* Left oval doodle shoe */}
          <ellipse
            cx={135}
            cy={359}
            rx={11.5}
            ry={4.8}
            transform="rotate(-4, 135, 359)"
            fill="#FFFFFF"
            strokeWidth={2.15}
          />
          {/* Right oval doodle shoe (resting slightly tipped up) */}
          <ellipse
            cx={167}
            cy={353}
            rx={5.2}
            ry={11.5}
            transform="rotate(14, 167, 353)"
            fill="#FFFFFF"
            strokeWidth={2.15}
          />
          {/* Tiny playful orange accent dot on shoe matching the Dahon P10 clasp */}
          <circle cx={139} cy={358} r={1.8} fill="#FF6B1A" stroke="none" />

          {/* ==================== LEANING LEFT ARM (PRESSING PALM RIGHT ONTO "Dahon") ==================== */}
          {/* Short natural bent arm + cute simple resting hand pressing against the letter */}
          <path
            d="M 88 128 C 66 132 54 128 50 116 C 48 108 46 102 49 97 C 52 94 55 100 55 108"
            strokeWidth={2.2}
          />

          {/* ==================== RIGHT ARM (CASUALLY RELAXED DOWN TOWARD THE BIKE) ==================== */}
          <path
            d="M 140 148 C 149 175 154 198 158 214 C 160 220 156 226 152 223"
            strokeWidth={2.15}
          />

          {/* ==================== SIMPLE BOXY WHITE DOODLE TEE (LEANING SLIGHTLY) ==================== */}
          <path
            d="M 110 107 C 99 109 88 113 82 122 L 84 139 L 97 137 L 106 218 C 122 222 138 220 150 214 L 139 149 L 151 146 L 143 118 C 138 110 128 106 110 107 Z"
            fill="#FFFFFF"
            strokeWidth={2.25}
          />
          {/* Minimal crew neck curve */}
          <path d="M 107 108 C 115 115 125 115 131 108" strokeWidth={1.9} />
          {/* Tiny subtle doodle shadow stroke along tee hem */}
          <path d="M 109 213 C 121 215 134 214 146 210" strokeWidth={1.1} opacity={0.3} />

          {/* Short neck */}
          <line x1={120} y1={98} x2={120} y2={111} strokeWidth={2.15} />

          {/* ==================== BIG ROUND DOODLE HEAD (GENTLE MICRO-TILT + 360° EYE TRACKING) ==================== */}
          <g transform={`rotate(${state.headRot.toFixed(2)}, 122, 104)`}>
            {/* 3 playful little stray hairs on top (classic doodle charm!) */}
            <path
              d="M 134 33 C 137 26 142 22 146 21 M 139 35 C 143 30 148 27 153 26 M 130 33 C 131 27 134 23 137 21"
              strokeWidth={1.8}
            />

            {/* Slightly organic round circle head */}
            <path
              d="M 124 31 C 147 30 163 46 162 67 C 161 88 145 101 124 100 C 102 99 88 85 89 65 C 90 45 103 32 124 31 Z"
              fill="#FFFFFF"
              strokeWidth={2.25}
            />

            {/* Minimal gentle smile */}
            <path d="M 121 86 C 125 89.5 130 89.5 133 86.2" strokeWidth={1.9} />

            {/* Thin round glasses frames */}
            <circle cx={LEFT_EYE.cx} cy={LEFT_EYE.cy} r={LEFT_EYE.r} fill="#FFFFFF" strokeWidth={2.05} />
            <circle cx={RIGHT_EYE.cx} cy={RIGHT_EYE.cy} r={RIGHT_EYE.r} fill="#FFFFFF" strokeWidth={2.05} />
            {/* Bridge & tiny side temples */}
            <path d="M 123.5 66.5 C 126 65.2 128 65.2 129.8 66.8" strokeWidth={1.9} />
            <line x1={100.5} y1={64.5} x2={90.5} y2={62.5} strokeWidth={1.8} />
            <line x1={152.5} y1={66.5} x2={161} y2={64.5} strokeWidth={1.8} />

            {/* Left ink-dot pupil */}
            <g clipPath="url(#doodle-left-eye)">
              {blinking ? (
                <path
                  d={`M ${LEFT_EYE.cx - 5.5} ${LEFT_EYE.cy + 1} Q ${LEFT_EYE.cx} ${LEFT_EYE.cy - 4} ${LEFT_EYE.cx + 5.5} ${LEFT_EYE.cy + 1}`}
                  strokeWidth={2.0}
                />
              ) : (
                <circle
                  cx={LEFT_EYE.cx + state.lx}
                  cy={LEFT_EYE.cy + state.ly}
                  r={3.2}
                  fill={ink}
                  stroke="none"
                />
              )}
            </g>

            {/* Right ink-dot pupil */}
            <g clipPath="url(#doodle-right-eye)">
              {blinking ? (
                <path
                  d={`M ${RIGHT_EYE.cx - 5.5} ${RIGHT_EYE.cy + 1} Q ${RIGHT_EYE.cx} ${RIGHT_EYE.cy - 4} ${RIGHT_EYE.cx + 5.5} ${RIGHT_EYE.cy + 1}`}
                  strokeWidth={2.0}
                />
              ) : (
                <circle
                  cx={RIGHT_EYE.cx + state.rx}
                  cy={RIGHT_EYE.cy + state.ry}
                  r={3.2}
                  fill={ink}
                  stroke="none"
                />
              )}
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}
