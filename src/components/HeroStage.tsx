import { useEffect, useRef, useState } from 'react'
import type { OilMotionManifest, InputMode } from '../types'
import { BoyEyeTracker } from './BoyEyeTracker'
import { SpriteCanvas } from './SpriteCanvas'

interface HeroStageProps {
  manifest: OilMotionManifest
  mode: InputMode
  nx: number
  ny: number
  clientX: number
  clientY: number
  simTiltX: number
  simTiltY: number
  setSimTilt: (x: number, y: number) => void
  onSelectMode: (mode: InputMode) => void
  onRequestGyro: () => void
}

export function HeroStage({
  manifest,
  mode,
  nx,
  ny,
  clientX,
  clientY,
  simTiltX,
  simTiltY,
  setSimTilt,
  onSelectMode,
  onRequestGyro,
}: HeroStageProps) {
  const spinClip = manifest.clips.spin
  const bikeStageRef = useRef<HTMLDivElement>(null)
  const [showBlankSockets, setShowBlankSockets] = useState(false)
  const [headlightOn, setHeadlightOn] = useState(true)

  // Normalized steering position [0, 1]:
  // 0.0 = handlebar & headlight steered Left-3/4 (looking toward boy/left)
  // 0.5 = dead-front (headlight shining straight at viewer)
  // 1.0 = handlebar & headlight steered Right-3/4 (looking right)
  const currentPosRef = useRef(0.18)
  const targetPosRef = useRef(0.18)
  const pitchRef = useRef(0.08)
  const targetPitchRef = useRef(0.08)
  const dragRef = useRef<{ active: boolean; startX: number; lastX: number; moved: boolean }>({
    active: false,
    startX: 0,
    lastX: 0,
    moved: false,
  })
  const [displayFrame, setDisplayFrame] = useState(Math.round(0.18 * (spinClip.frames - 1)))
  const [beamPitch, setBeamPitch] = useState(0.08)

  // Compute smooth horizontal steering & vertical headlight pitch toward cursor
  useEffect(() => {
    if (dragRef.current.active) return

    if (mode === 'gravity') {
      targetPosRef.current = Math.max(0, Math.min(1, (nx + 1) * 0.5))
      targetPitchRef.current = Math.max(-0.48, Math.min(0.55, ny * 0.5))
      return
    }

    const el = bikeStageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const cx = rect.left + rect.width * 0.5
    const cy = rect.top + rect.height * 0.46
    const dx = clientX - cx
    const dy = clientY - cy

    // Smooth atan2 azimuth mapping across the front arc [-1, +1] -> [0, 1]
    // Mouse at left of bike -> Frame 0 (Left-3/4); dead-center -> Frame 31 (Front); right -> Frame 63 (Right-3/4)
    const frontArc = Math.atan2(dx, 210) / (Math.PI * 0.42)
    const clamped = Math.max(-1, Math.min(1, frontArc))
    targetPosRef.current = (clamped + 1) * 0.5

    // Subtle vertical headlight beam tilt toward cursor Y
    targetPitchRef.current = Math.max(-0.46, Math.min(0.52, dy / 340))
  }, [mode, clientX, clientY, nx, ny])

  // Silky spring interpolation at 60fps for steering & beam pitch
  useEffect(() => {
    let rafId = 0
    const tick = () => {
      const nextPos = currentPosRef.current + (targetPosRef.current - currentPosRef.current) * 0.14
      currentPosRef.current = nextPos

      const nextPitch = pitchRef.current + (targetPitchRef.current - pitchRef.current) * 0.14
      pitchRef.current = nextPitch

      const frame = Math.max(
        0,
        Math.min(spinClip.frames - 1, Math.round(nextPos * (spinClip.frames - 1))),
      )
      setDisplayFrame(frame)
      setBeamPitch(nextPitch)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [spinClip.frames])

  // Exact tracked headlight center in 360x360 sprite viewBox space
  const hl = spinClip.headlightPath?.[displayFrame] ?? {
    x: 0.34 + (displayFrame / Math.max(1, spinClip.frames - 1)) * 0.33,
    y: 0.46,
  }
  const hx = hl.x * 360
  const hy = hl.y * 360

  // Steering signed factor in [-1 (Left), 0 (Front), +1 (Right)]
  const steer = (displayFrame / Math.max(1, spinClip.frames - 1)) * 2 - 1
  const sideStrength = Math.min(1, Math.abs(steer) * 1.45)
  const frontStrength = Math.max(0, 1 - Math.abs(steer) * 1.8)

  // Headlight cone geometry projecting outward along the actual handlebar + headlight aim
  const dirSign = steer >= 0 ? 1 : -1
  const beamAngle = Math.atan2(beamPitch * 0.72, dirSign * (0.55 + sideStrength * 0.55))
  const beamLen = 95 + sideStrength * 165
  const nearHalfW = 7.5
  const farHalfW = 46 + sideStrength * 34

  const cosA = Math.cos(beamAngle)
  const sinA = Math.sin(beamAngle)
  const perpX = -sinA
  const perpY = cosA

  const startX = hx + cosA * 4
  const startY = hy + sinA * 4
  const endX = hx + cosA * beamLen
  const endY = hy + sinA * beamLen

  const p1x = startX + perpX * nearHalfW
  const p1y = startY + perpY * nearHalfW
  const p2x = endX + perpX * farHalfW
  const p2y = endY + perpY * farHalfW
  const p3x = endX - perpX * farHalfW
  const p3y = endY - perpY * farHalfW
  const p4x = startX - perpX * nearHalfW
  const p4y = startY - perpY * nearHalfW

  // Subtle hand-drawn light ray accent endpoints (shorter than cone so they feel crisp & airy)
  const rayLen = beamLen * 0.58
  const ray1x = hx + Math.cos(beamAngle - 0.14) * rayLen
  const ray1y = hy + Math.sin(beamAngle - 0.14) * rayLen
  const ray2x = hx + Math.cos(beamAngle + 0.14) * rayLen
  const ray2y = hy + Math.sin(beamAngle + 0.14) * rayLen

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden graph-paper"
    >
      {/* Whisper-soft warm gallery ambient wash */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full opacity-55 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,244,214,0.8) 0%, rgba(255,255,255,0) 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-44 -right-32 w-[620px] h-[620px] rounded-full opacity-50 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,238,205,0.75) 0%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* Minimal vertical section index on far left edge */}
      <div className="hidden xl:flex flex-col items-center gap-3 fixed left-6 top-1/2 -translate-y-1/2 z-30 pointer-events-none">
        <span className="w-px h-24 bg-[#111111]/12" />
        <span className="font-mono-tech text-[10px] tracking-widest text-[#111111]/35">00</span>
      </div>

      {/* Main Borderless Poster Composition */}
      <div className="relative z-10 w-full max-w-[1140px] mx-auto px-6 sm:px-10 pt-20 pb-14">
        <div className="relative flex flex-col lg:flex-row items-center lg:items-end justify-center">
          {/* LEFT: Giant Swiss Typography Block */}
          <div className="relative z-10 shrink-0 text-left self-start lg:self-end lg:pb-12">
            <h1
              className="font-bold text-[#111111] select-none"
              style={{
                fontSize: 'clamp(64px, 8.6vw, 134px)',
                lineHeight: 0.9,
                letterSpacing: '-0.045em',
              }}
            >
              <span className="inline-flex items-start">
                Ride
                <span className="text-[0.18em] font-medium ml-1 mt-[0.18em] tracking-normal text-[#111111]/80 leading-none">
                  ®
                </span>
              </span>
              <br />
              <span>Dahon</span>
              <br />
              <span>P10.</span>
            </h1>

            <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-[15px] font-semibold tracking-[0.28em] text-[#111111]">
                大行 P10
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#9A9A9A]">
                HAND-DRAWN / HEADLIGHT / INTERACTIVE
              </span>
            </div>

            <div className="mt-10">
              <a
                href="#fold-stage"
                className="inline-flex items-center gap-2 text-[12px] tracking-[0.12em] text-[#9A9A9A] hover:text-[#111111] transition-colors"
              >
                <span>↓</span>
                <span>往下滑</span>
              </a>
            </div>
          </div>

          {/* CENTER + RIGHT: Illustrated Boy leaning on "Dahon" + Hand-drawn Dahon P10 with tracking headlight */}
          <div className="relative flex items-end justify-center mt-8 lg:mt-0 lg:-ml-24">
            {/* Clean Full-Body Minimalist Boy — right palm rests directly on the edge of "Dahon" */}
            <div className="relative z-20 w-[230px] sm:w-[295px] lg:w-[355px] shrink-0 lg:mb-3 lg:translate-y-4">
              <BoyEyeTracker
                boy={manifest.boy}
                mode={mode}
                clientX={clientX}
                clientY={clientY}
                nx={nx}
                ny={ny}
                showBlankSockets={showBlankSockets}
              />
            </div>

            {/* Hand-drawn Dahon P10 standing on the exact same baseline — handlebar & headlight follow cursor */}
            <div
              ref={bikeStageRef}
              onPointerDown={(e) => {
                dragRef.current = {
                  active: true,
                  startX: e.clientX,
                  lastX: e.clientX,
                  moved: false,
                }
                ;(e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (!dragRef.current.active) return
                const dx = e.clientX - dragRef.current.lastX
                dragRef.current.lastX = e.clientX
                if (Math.abs(e.clientX - dragRef.current.startX) > 6) {
                  dragRef.current.moved = true
                }
                targetPosRef.current = Math.max(0, Math.min(1, targetPosRef.current + dx / 260))
              }}
              onPointerUp={() => {
                const wasClick = dragRef.current.active && !dragRef.current.moved
                dragRef.current.active = false
                if (wasClick) {
                  setHeadlightOn((v) => !v)
                }
              }}
              className="relative z-10 w-[240px] sm:w-[305px] lg:w-[365px] aspect-square -ml-14 sm:-ml-16 lg:-ml-16 lg:mb-0 shrink-0 flex items-end justify-center cursor-pointer select-none"
              title="移动鼠标让车头与头灯转向跟随 · 点击开关头灯"
            >
              {/* Whisper-light editorial graphite ground shadow (matches boy's clean white paper floor) */}
              <div
                className="pointer-events-none absolute bottom-[10.5%] left-1/2 -translate-x-1/2 w-[58%] h-[12px] rounded-[100%]"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(24,24,24,0.09) 0%, rgba(24,24,24,0) 72%)',
                }}
              />

              {/* Hand-drawn Bike Sprite */}
              <SpriteCanvas
                clip={spinClip}
                frameIndex={displayFrame}
                ariaLabel="手绘大行 P10 车头与复古头灯随鼠标转向动画"
                className="relative z-10 w-full h-full object-contain"
              />

              {/* Dynamic Hand-Drawn Warm Headlight Glow & Beam Cone Overlay */}
              <svg
                viewBox="0 0 360 360"
                className="pointer-events-none absolute inset-0 z-20 w-full h-full overflow-visible"
                style={{
                  opacity: headlightOn ? 1 : 0,
                  transition: 'opacity 240ms ease',
                }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="dahon-headlight-beam-grad"
                    gradientUnits="userSpaceOnUse"
                    x1={startX}
                    y1={startY}
                    x2={endX}
                    y2={endY}
                  >
                    <stop offset="0%" stopColor="#FFC857" stopOpacity="0.44" />
                    <stop offset="32%" stopColor="#FFD97D" stopOpacity="0.22" />
                    <stop offset="72%" stopColor="#FFE9B0" stopOpacity="0.07" />
                    <stop offset="100%" stopColor="#FFF5D6" stopOpacity="0" />
                  </linearGradient>

                  <radialGradient id="dahon-headlight-halo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFDF4" stopOpacity="0.88" />
                    <stop offset="34%" stopColor="#FFE184" stopOpacity="0.36" />
                    <stop offset="70%" stopColor="#FFBC42" stopOpacity="0.11" />
                    <stop offset="100%" stopColor="#FFBC42" stopOpacity="0" />
                  </radialGradient>

                  <filter id="dahon-beam-soft" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="7.5" />
                  </filter>
                </defs>

                {/* Directional soft watercolor light cone when handlebar turns left or right */}
                {sideStrength > 0.08 && (
                  <g opacity={Math.min(1, sideStrength * 1.15)}>
                    <polygon
                      points={`${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y} ${p4x},${p4y}`}
                      fill="url(#dahon-headlight-beam-grad)"
                      filter="url(#dahon-beam-soft)"
                    />
                    {/* Delicate editorial ink-sketch light ray hairlines */}
                    <line
                      x1={hx + cosA * 14}
                      y1={hy + sinA * 14}
                      x2={ray1x}
                      y2={ray1y}
                      stroke="#E69A28"
                      strokeOpacity="0.22"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                      strokeLinecap="round"
                    />
                    <line
                      x1={hx + cosA * 14}
                      y1={hy + sinA * 14}
                      x2={ray2x}
                      y2={ray2y}
                      stroke="#E69A28"
                      strokeOpacity="0.22"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                {/* Warm circular bloom when headlight faces straight toward viewer */}
                <circle
                  cx={hx}
                  cy={hy}
                  r={18 + frontStrength * 18}
                  fill="url(#dahon-headlight-halo)"
                  opacity={0.68 + frontStrength * 0.25}
                />

                {/* Crisp warm glowing core centered directly on the vintage lamp lens */}
                <circle cx={hx} cy={hy} r={5 + frontStrength * 1.6} fill="#FFFDF6" opacity={0.84} />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Whisper-quiet bottom-right utility controls */}
      <div className="relative z-20 max-w-[1140px] w-full mx-auto px-6 sm:px-10 pb-6 flex flex-wrap items-center justify-end gap-4 text-[11px] font-mono-tech text-[#9A9A9A]">
        <button
          type="button"
          onClick={() => setHeadlightOn((v) => !v)}
          className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
            headlightOn ? 'text-[#111111]' : 'hover:text-[#111111]'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              headlightOn ? 'bg-[#F59E0B] shadow-[0_0_6px_rgba(245,158,11,0.85)]' : 'bg-[#CCCCCC]'
            }`}
          />
          <span>头灯 {headlightOn ? '开' : '关'}</span>
        </button>
        <span className="text-[#111111]/15">/</span>
        <button
          type="button"
          onClick={() => setShowBlankSockets((v) => !v)}
          className={`transition-colors cursor-pointer ${
            showBlankSockets ? 'text-[#111111] underline underline-offset-4' : 'hover:text-[#111111]'
          }`}
        >
          {showBlankSockets ? '恢复眼球' : '留白眼眶原图'}
        </button>
        <span className="text-[#111111]/15">/</span>
        <button
          type="button"
          onClick={() => onSelectMode('pointer')}
          className={`transition-colors cursor-pointer ${
            mode === 'pointer' ? 'text-[#111111] font-semibold' : 'hover:text-[#111111]'
          }`}
        >
          鼠标跟随
        </button>
        <button
          type="button"
          onClick={onRequestGyro}
          className={`transition-colors cursor-pointer ${
            mode === 'gravity' ? 'text-[#111111] font-semibold' : 'hover:text-[#111111]'
          }`}
        >
          重力感应
        </button>

        {mode === 'gravity' && (
          <div className="flex items-center gap-3 pl-2 border-l border-[#111111]/15">
            <label className="flex items-center gap-1.5">
              <span>X</span>
              <input
                type="range"
                min={-45}
                max={45}
                value={Math.round(simTiltX)}
                onChange={(e) => setSimTilt(Number(e.target.value), simTiltY)}
                className="w-20 accent-[#111111]"
              />
            </label>
            <label className="flex items-center gap-1.5">
              <span>Y</span>
              <input
                type="range"
                min={-45}
                max={45}
                value={Math.round(simTiltY)}
                onChange={(e) => setSimTilt(simTiltX, Number(e.target.value))}
                className="w-20 accent-[#111111]"
              />
            </label>
          </div>
        )}
      </div>
    </section>
  )
}
