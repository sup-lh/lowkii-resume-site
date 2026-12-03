import { useEffect, useRef, useState } from 'react'
import type { InputMode } from '../types'
import { BoySvgTracker } from './BoySvgTracker'
import { DahonBikeSvg } from './DahonBikeSvg'

interface HeroStageProps {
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
  mode,
  nx,
  ny,
  clientX,
  clientY,
}: HeroStageProps) {
  const bikeStageRef = useRef<HTMLDivElement>(null)
  const [headlightOn, setHeadlightOn] = useState(true)

  // Just like oiloil.org's cozy seated dog:
  // The Dahon P10 stays calmly parked right beside the boy's legs (base yaw -134°, tiny ±3° micro-sway only),
  // while ONLY the front steering assembly (handlebar + front wheel + glowing vintage round headlight)
  // gently turns ±24° toward the mouse cursor!
  const BASE_YAW = -126
  const currentYawRef = useRef(BASE_YAW)
  const targetYawRef = useRef(BASE_YAW)
  const currentSteerRef = useRef(0)
  const targetSteerRef = useRef(0)
  const currentPitchRef = useRef(0.02)
  const targetPitchRef = useRef(0.02)

  const [pose, setPose] = useState({
    yawDeg: BASE_YAW,
    steerDeg: 0,
    beamPitch: 0.02,
  })

  useEffect(() => {
    if (mode === 'gravity') {
      const clamped = Math.max(-1, Math.min(1, nx))
      targetYawRef.current = BASE_YAW + clamped * 4
      targetSteerRef.current = -10 - clamped * 32
      targetPitchRef.current = Math.max(-0.26, Math.min(0.26, ny * 0.26))
      return
    }

    const el = bikeStageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const cx = rect.left + rect.width * 0.5
    const cy = rect.top + rect.height * 0.45
    const dx = clientX - cx
    const dy = clientY - cy

    const norm = Math.max(-1, Math.min(1, Math.atan2(dx, 320) / (Math.PI * 0.42)))
    // Body stays calmly parked (±4° whisper sway); handlebar + glowing round headlight smoothly steer left ↔ front ↔ right-front!
    targetYawRef.current = BASE_YAW + norm * 4
    targetSteerRef.current = -10 - norm * 32
    targetPitchRef.current = Math.max(-0.26, Math.min(0.28, dy / 460))
  }, [mode, clientX, clientY, nx, ny])

  useEffect(() => {
    let rafId = 0
    const tick = () => {
      currentYawRef.current += (targetYawRef.current - currentYawRef.current) * 0.1
      currentSteerRef.current += (targetSteerRef.current - currentSteerRef.current) * 0.13
      currentPitchRef.current += (targetPitchRef.current - currentPitchRef.current) * 0.12

      setPose({
        yawDeg: currentYawRef.current,
        steerDeg: currentSteerRef.current,
        beamPitch: currentPitchRef.current,
      })
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden graph-paper"
    >
      {/* Whisper-soft warm oiloil.org corner ambient wash */}
      <div
        className="pointer-events-none absolute -top-36 -left-36 w-[540px] h-[540px] rounded-full opacity-60 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,244,210,0.85) 0%, rgba(255,255,255,0) 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-44 -right-32 w-[600px] h-[600px] rounded-full opacity-55 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,238,200,0.8) 0%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* Minimal vertical section index on far left edge (exact oiloil.org signature) */}
      <div className="hidden xl:flex flex-col items-center gap-3 fixed left-6 top-1/2 -translate-y-1/2 z-30 pointer-events-none">
        <span className="w-px h-24 bg-[#111111]/12" />
        <span className="font-mono-tech text-[10px] tracking-widest text-[#111111]/35">00</span>
      </div>

      {/* Tight Centered 780px Editorial Poster Stage (matching oiloil.org's exact 756px visual frame!) */}
      <div className="relative z-10 w-full max-w-[780px] mx-auto px-6 sm:px-4 pt-16 pb-10">
        <div className="relative">
          {/* LEFT: Monumental Swiss Typography */}
          <div className="relative z-10 select-none">
            <h1
              className="font-bold text-[#141414]"
              style={{
                fontSize: 'clamp(64px, 9.8vw, 138px)',
                lineHeight: 0.92,
                letterSpacing: '-0.045em',
              }}
            >
              <span className="inline-flex items-start">
                Ride
                <span className="text-[0.17em] font-medium ml-1 mt-[0.18em] tracking-normal text-[#141414]/85 leading-none">
                  ®
                </span>
              </span>
              <br />
              <span>Dahon</span>
              <br />
              <span>P10.</span>
            </h1>

            <div className="mt-7 flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <span className="text-[15px] font-semibold tracking-[0.3em] text-[#141414]">
                大行 P10
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#9A9A9A]">
                FOLDING BIKE / PURE SVG / INTERACTIVE
              </span>
            </div>

            <div className="mt-16">
              <a
                href="#fold-stage"
                className="inline-flex items-center gap-2 text-[12px] tracking-[0.14em] text-[#9A9A9A] hover:text-[#141414] transition-colors"
              >
                <span>↓</span>
                <span>往下滑</span>
              </a>
            </div>
          </div>

          {/* RIGHT-NESTLED COMPANION GROUP:
              Stick-figure Boy leaning right onto "Dahon" + Cozy Minimalist Dahon P10 nestled right at his legs! */}
          <div className="relative mt-8 md:mt-0 md:absolute md:left-[355px] md:top-[106px] flex items-end pointer-events-auto">
            {/* Airy Witty Doodle Boy — short bent arm presses directly against the "n" of "Dahon" */}
            <div className="relative z-20 w-[188px] sm:w-[210px] aspect-[220/380] shrink-0">
              <BoySvgTracker
                mode={mode}
                clientX={clientX}
                clientY={clientY}
                nx={nx}
                ny={ny}
              />
            </div>

            {/* Cozy Minimalist Doodle Dahon P10 nestled snugly right beside his crossed legs & feet */}
            <div
              ref={bikeStageRef}
              onClick={() => setHeadlightOn((v) => !v)}
              className="relative z-10 w-[225px] sm:w-[250px] aspect-[400/360] -ml-[72px] -mb-[16px] shrink-0 flex items-end justify-center cursor-pointer select-none"
              title="移动鼠标让车头与头灯轻柔跟随 · 点击开关头灯"
            >
              <DahonBikeSvg
                pose={{
                  yawDeg: pose.yawDeg,
                  pitchDeg: 5,
                  steerDeg: pose.steerDeg,
                  foldProgress: 0,
                }}
                theme="light"
                visualStyle="editorial"
                headlightOn={headlightOn}
                beamPitch={pose.beamPitch}
                showGroundLine={false}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
