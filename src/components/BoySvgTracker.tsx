import { useEffect, useRef, useState } from 'react'
import type { InputMode } from '../types'

interface BoySvgTrackerProps {
  mode: InputMode
  clientX: number
  clientY: number
  nx: number
  ny: number
  mono?: boolean
  className?: string
}

interface TrackerState {
  lx: number
  ly: number
  rx: number
  ry: number
  headRot: number
  headTx: number
  headTy: number
}

const LEFT_EYE = { cx: 193, cy: 76, r: 9.8 }
const RIGHT_EYE = { cx: 221, cy: 75.5, r: 9.8 }

export function BoySvgTracker({
  mode,
  clientX,
  clientY,
  nx,
  ny,
  mono = false,
  className = '',
}: BoySvgTrackerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef<TrackerState>({
    lx: 0,
    ly: 0,
    rx: 0,
    ry: 0,
    headRot: 0,
    headTx: 0,
    headTy: 0,
  })
  const currentRef = useRef<TrackerState>({
    lx: 0,
    ly: 0,
    rx: 0,
    ry: 0,
    headRot: 0,
    headTx: 0,
    headTy: 0,
  })
  const [state, setState] = useState<TrackerState>(currentRef.current)
  const [blinking, setBlinking] = useState(false)

  useEffect(() => {
    const maxEyeX = 4.2
    const maxEyeY = 4.0

    if (mode === 'gravity') {
      targetRef.current = {
        lx: nx * maxEyeX,
        ly: ny * maxEyeY,
        rx: nx * maxEyeX,
        ry: ny * maxEyeY,
        headRot: nx * 4.5,
        headTx: nx * 3.0,
        headTy: ny * 2.0,
      }
      return
    }

    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const calcEye = (cx: number, cy: number) => {
      const sx = rect.left + (cx / 360) * rect.width
      const sy = rect.top + (cy / 480) * rect.height
      const dx = clientX - sx
      const dy = clientY - sy
      const dist = Math.hypot(dx, dy)
      const strength = Math.min(1, dist / 170)
      const angle = Math.atan2(dy, dx)
      return {
        x: Math.cos(angle) * maxEyeX * strength,
        y: Math.sin(angle) * maxEyeY * strength,
      }
    }

    const left = calcEye(LEFT_EYE.cx, LEFT_EYE.cy)
    const right = calcEye(RIGHT_EYE.cx, RIGHT_EYE.cy)

    // Subtle organic head turn & tilt toward cursor around neck pivot
    const headSx = rect.left + (207 / 360) * rect.width
    const headSy = rect.top + (78 / 480) * rect.height
    const hdx = Math.max(-1, Math.min(1, (clientX - headSx) / 360))
    const hdy = Math.max(-1, Math.min(1, (clientY - headSy) / 320))

    targetRef.current = {
      lx: left.x,
      ly: left.y,
      rx: right.x,
      ry: right.y,
      headRot: hdx * 4.2,
      headTx: hdx * 2.8,
      headTy: hdy * 1.9,
    }
  }, [mode, clientX, clientY, nx, ny])

  useEffect(() => {
    let rafId = 0
    const tick = () => {
      const c = currentRef.current
      const t = targetRef.current
      const easeEye = 0.22
      const easeHead = 0.11

      c.lx += (t.lx - c.lx) * easeEye
      c.ly += (t.ly - c.ly) * easeEye
      c.rx += (t.rx - c.rx) * easeEye
      c.ry += (t.ry - c.ry) * easeEye
      c.headRot += (t.headRot - c.headRot) * easeHead
      c.headTx += (t.headTx - c.headTx) * easeHead
      c.headTy += (t.headTy - c.headTy) * easeHead

      setState({ ...c })
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  // Natural subtle blinking
  useEffect(() => {
    let timeoutId = 0
    const scheduleBlink = () => {
      const delay = 3100 + Math.random() * 3400
      timeoutId = window.setTimeout(() => {
        setBlinking(true)
        window.setTimeout(() => {
          setBlinking(false)
          scheduleBlink()
        }, 125)
      }, delay)
    }
    scheduleBlink()
    return () => clearTimeout(timeoutId)
  }, [])

  const triggerManualBlink = () => {
    setBlinking(true)
    window.setTimeout(() => setBlinking(false), 140)
  }

  const ink = '#161618'
  const teeFill = mono ? '#FFFFFF' : '#FAF9F5'
  const pantsFill = mono ? '#FFFFFF' : '#232325'
  const hairFill = '#18181A'
  const accent = mono ? '#161618' : '#FF6B1A'

  return (
    <div
      ref={containerRef}
      onClick={triggerManualBlink}
      title="点击男孩眨眼"
      className={`relative aspect-[3/4] select-none cursor-pointer ${className}`}
    >
      <svg
        viewBox="0 0 360 480"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label="纯矢量日系极简简笔画骑行男孩"
      >
        <defs>
          <clipPath id="boy-svg-left-lens">
            <circle cx={LEFT_EYE.cx} cy={LEFT_EYE.cy} r={LEFT_EYE.r - 0.8} />
          </clipPath>
          <clipPath id="boy-svg-right-lens">
            <circle cx={RIGHT_EYE.cx} cy={RIGHT_EYE.cy} r={RIGHT_EYE.r - 0.8} />
          </clipPath>
        </defs>

        {/* Whisper-light editorial ground baseline under sneakers */}
        <g opacity={0.14}>
          <ellipse cx={224} cy={456} rx={52} ry={3.8} fill={ink} />
          <line
            x1={164}
            y1={457}
            x2={284}
            y2={457}
            stroke={ink}
            strokeWidth={1.1}
            strokeLinecap="round"
            strokeDasharray="2 6"
          />
        </g>

        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* ==================== BACK LEG & SNEAKER (LEFT FOOT STEPPED SLIGHTLY RIGHT) ==================== */}
          {/* Ankle */}
          <path d="M 225 384 L 236 416 L 249 411 L 239 380 Z" fill="#FFFFFF" strokeWidth={2.2} />
          {/* Right Sneaker (minimalist white canvas sneaker + tiny orange lace dot) */}
          <path
            d="M 235 413 C 232 420 232 435 239 448 C 245 456 264 456 268 446 C 272 437 265 424 256 411 C 251 407 241 408 235 413 Z"
            fill="#FFFFFF"
            strokeWidth={2.3}
          />
          <path d="M 237 443 C 245 450 262 450 267 441" fill="none" strokeWidth={1.6} />
          <path d="M 244 420 L 253 417 M 246 426 L 256 423 M 249 432 L 258 429" fill="none" strokeWidth={1.5} />
          <circle cx={256} cy={423} r={2.2} fill={accent} stroke="none" />

          {/* ==================== FRONT LEG & SNEAKER (CROSSED AT ANKLE) ==================== */}
          {/* Ankle */}
          <path d="M 196 388 L 194 420 L 208 420 L 210 388 Z" fill="#FFFFFF" strokeWidth={2.2} />
          {/* Left Sneaker */}
          <path
            d="M 193 419 C 186 425 182 438 184 449 C 187 456 213 456 217 448 C 221 440 216 426 209 418 C 204 415 198 415 193 419 Z"
            fill="#FFFFFF"
            strokeWidth={2.3}
          />
          <path d="M 184 445 C 194 451 210 451 217 444" fill="none" strokeWidth={1.6} />
          <path d="M 195 426 L 205 426 M 194 432 L 205 432 M 194 438 L 205 438" fill="none" strokeWidth={1.5} />
          <circle cx={193} cy={432} r={2.2} fill={accent} stroke="none" />

          {/* ==================== WIDE-LEG CROPPED CHARCOAL PANTS ==================== */}
          <path
            d="M 171 258 L 252 258 C 258 292 258 340 245 388 L 222 386 C 220 364 218 345 213 332 C 210 356 213 375 215 394 L 188 394 C 176 355 166 306 171 258 Z"
            fill={pantsFill}
            strokeWidth={2.4}
          />
          {/* Minimal editorial trouser crease / center seam */}
          <path
            d="M 212 266 L 213 332 M 189 272 C 186 302 187 334 195 364"
            fill="none"
            stroke={mono ? ink : 'rgba(255,255,255,0.22)'}
            strokeWidth={1.5}
          />

          {/* ==================== RIGHT ARM EXTENDED TO REST PALM ON "DAHON" ==================== */}
          {/* Bare forearm & graceful resting palm */}
          <path
            d="M 136 168 L 56 168 C 46 168 38 158 32 146 C 28 139 22 140 23 147 C 24 153 28 159 29 162 C 21 155 14 150 10 153 C 7 156 12 162 21 169 C 14 168 9 170 11 174 C 13 178 24 179 34 181 C 42 183 51 184 62 183 L 140 183 Z"
            fill="#FFFFFF"
            strokeWidth={2.25}
          />

          {/* ==================== LEFT ARM RELAXED BY SIDE ==================== */}
          <path
            d="M 255 194 L 260 250 C 261 262 259 274 252 280 C 248 283 245 279 246 272 C 245 276 241 275 242 268 L 245 250 L 242 196 Z"
            fill="#FFFFFF"
            strokeWidth={2.2}
          />

          {/* ==================== BOXY JAPANESE OVERSIZED WHITE TEE ==================== */}
          <path
            d="M 186 116 C 172 119 156 124 146 135 L 118 164 L 138 190 L 164 172 L 162 260 C 194 265 232 265 258 260 L 254 196 L 278 198 L 269 138 C 262 124 244 119 226 116 C 219 125 194 125 186 116 Z"
            fill={teeFill}
            strokeWidth={2.4}
          />
          {/* Clean ribbed crew neckline */}
          <path d="M 185 117 C 194 129 218 129 227 117" fill="none" strokeWidth={2.0} />
          <path d="M 189 114 C 196 123 216 123 223 114" fill="none" strokeWidth={1.3} opacity={0.55} />
          {/* 2 subtle minimal drape lines on tee */}
          <path
            d="M 164 172 C 170 188 171 206 169 220 M 254 196 C 248 182 246 168 248 156"
            fill="none"
            strokeWidth={1.6}
            opacity={0.75}
          />

          {/* ==================== NECK ==================== */}
          <path d="M 196 102 L 195 118 C 202 123 212 123 218 118 L 217 102 Z" fill="#FFFFFF" strokeWidth={2.2} />

          {/* ==================== HEAD GROUP (SUBTLE MICRO-TURN + EYES FOLLOW CURSOR!) ==================== */}
          <g
            transform={`translate(${state.headTx.toFixed(2)}, ${state.headTy.toFixed(2)}) rotate(${state.headRot.toFixed(2)}, 207, 108)`}
          >
            {/* Minimal rounded ears */}
            <path d="M 176 74 C 170 73 169 84 176 86" fill="#FFFFFF" strokeWidth={2.1} />
            <path d="M 237 74 C 243 73 244 84 237 86" fill="#FFFFFF" strokeWidth={2.1} />

            {/* Clean youthful jawline & face */}
            <path
              d="M 177 62 C 176 85 183 102 206 105 C 229 102 237 85 236 62 C 235 44 222 36 206 36 C 190 36 178 44 177 62 Z"
              fill="#FFFFFF"
              strokeWidth={2.3}
            />

            {/* Minimalist nose hint & warm gentle smile */}
            <path d="M 207 79 L 205.5 85.5 L 208.5 86.2" fill="none" strokeWidth={1.55} opacity={0.75} />
            <path d="M 199 93 C 204 96.5 211 96.5 215.5 92.8" fill="none" strokeWidth={1.85} />

            {/* Tousled Japanese editorial short hair silhouette */}
            <path
              d="M 175 68 C 171 58 173 43 182 35 C 188 28 201 24 214 26 C 228 28 238 37 241 49 C 243 57 241 64 238 69 C 237 60 233 54 228 50 L 226 59 C 222 53 218 49 213 47 L 209 58 C 205 52 201 49 197 48 L 192 59 C 188 54 185 52 182 52 C 179 56 177 61 175 68 Z"
              fill={hairFill}
              strokeWidth={2.1}
            />
            {/* Airy hair highlight stroke */}
            <path
              d="M 194 35 C 204 31 215 32 223 36"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth={1.4}
            />

            {/* Thin minimalist round black glasses frames */}
            <circle cx={LEFT_EYE.cx} cy={LEFT_EYE.cy} r={LEFT_EYE.r} fill="#FFFFFF" strokeWidth={2.15} />
            <circle cx={RIGHT_EYE.cx} cy={RIGHT_EYE.cy} r={RIGHT_EYE.r} fill="#FFFFFF" strokeWidth={2.15} />
            {/* Bridge & tiny temples */}
            <path d="M 203 75.5 C 205.5 73.8 208.5 73.8 211 75.5" fill="none" strokeWidth={2.0} />
            <line x1={183} y1={75} x2={176} y2={74} strokeWidth={1.9} />
            <line x1={231} y1={74.5} x2={237} y2={74} strokeWidth={1.9} />

            {/* Left Eye: crisp ink dot pupil + blink arc */}
            <g clipPath="url(#boy-svg-left-lens)">
              {blinking ? (
                <path
                  d={`M ${LEFT_EYE.cx - 5.5} ${LEFT_EYE.cy + 1} Q ${LEFT_EYE.cx} ${LEFT_EYE.cy - 4.5} ${LEFT_EYE.cx + 5.5} ${LEFT_EYE.cy + 1}`}
                  fill="none"
                  stroke={ink}
                  strokeWidth={2.1}
                />
              ) : (
                <g transform={`translate(${LEFT_EYE.cx + state.lx}, ${LEFT_EYE.cy + state.ly})`}>
                  <circle r={3.55} fill={ink} stroke="none" />
                  <circle cx={-1.1} cy={-1.1} r={1.05} fill="#FFFFFF" stroke="none" />
                </g>
              )}
            </g>

            {/* Right Eye: crisp ink dot pupil + blink arc */}
            <g clipPath="url(#boy-svg-right-lens)">
              {blinking ? (
                <path
                  d={`M ${RIGHT_EYE.cx - 5.5} ${RIGHT_EYE.cy + 1} Q ${RIGHT_EYE.cx} ${RIGHT_EYE.cy - 4.5} ${RIGHT_EYE.cx + 5.5} ${RIGHT_EYE.cy + 1}`}
                  fill="none"
                  stroke={ink}
                  strokeWidth={2.1}
                />
              ) : (
                <g transform={`translate(${RIGHT_EYE.cx + state.rx}, ${RIGHT_EYE.cy + state.ry})`}>
                  <circle r={3.55} fill={ink} stroke="none" />
                  <circle cx={-1.1} cy={-1.1} r={1.05} fill="#FFFFFF" stroke="none" />
                </g>
              )}
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}
