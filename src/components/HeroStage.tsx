import { useEffect, useRef, useState } from 'react'
import { RESUME_PROFILE } from '../data/resumeData'
import type { InputMode } from '../types'
import { BoySvgTracker } from './BoySvgTracker'
import { DahonBikeSvg } from './DahonBikeSvg'

interface HeroStageProps {
  mode: InputMode
  nx: number
  ny: number
  clientX: number
  clientY: number
  onExploreClick?: () => void
}

export function HeroStage({
  mode,
  nx,
  ny,
  clientX,
  clientY,
  onExploreClick,
}: HeroStageProps) {
  const bikeStageRef = useRef<HTMLDivElement>(null)
  const [headlightOn, setHeadlightOn] = useState(true)

  // Calmly parked Dahon P10 beside the doodle boy's crossed legs (±4° micro-sway),
  // while ONLY the front steering assembly (handlebar + front wheel + warm round headlight)
  // softly steers toward the mouse cursor.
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

  const [line1, line2, line3] = RESUME_PROFILE.heroLines

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Whisper-soft warm oiloil.org corner ambient wash */}
      <div
        className="pointer-events-none absolute -top-36 -left-36 w-[560px] h-[560px] rounded-full opacity-65 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,205,0.9) 0%, rgba(255,255,255,0) 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-44 -right-32 w-[620px] h-[620px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,238,195,0.85) 0%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* Tight Centered 780px Editorial Poster Stage (exact oiloil.org visual proportions) */}
      <div className="relative z-10 w-full max-w-[780px] mx-auto px-6 sm:px-4 pt-20 pb-12">
        <div className="relative">
          {/* LEFT: Monumental Swiss Typography */}
          <div className="relative z-10 select-none">
            <h1
              className="font-bold text-[#141414]"
              style={{
                fontSize: 'clamp(62px, 9.2vw, 130px)',
                lineHeight: 0.92,
                letterSpacing: '-0.045em',
              }}
            >
              <span className="inline-flex items-start">
                {line1}
                <span className="text-[0.17em] font-medium ml-1 mt-[0.18em] tracking-normal text-[#141414]/85 leading-none">
                  ®
                </span>
              </span>
              <br />
              <span>{line2}</span>
              <br />
              <span>{line3}</span>
            </h1>

            <div className="mt-7 flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <span className="text-[15px] font-semibold tracking-[0.3em] text-[#141414]">
                {RESUME_PROFILE.spacedName}
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#9A9A9A]">
                {RESUME_PROFILE.heroRoleLine}
              </span>
            </div>

            <div className="mt-16">
              <a
                href="#showcase"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 text-[12px] tracking-[0.14em] text-[#9A9A9A] hover:text-[#141414] transition-colors"
              >
                <span>↓</span>
                <span>往下滑</span>
              </a>
            </div>
          </div>

          {/* RIGHT-NESTLED COMPANION GROUP:
              Doodle Boy leaning palm gently against "builds" + Cozy Minimalist Dahon P10 parked at his feet */}
          <div className="relative mt-8 md:mt-0 md:absolute md:left-[318px] md:top-[96px] flex items-end pointer-events-auto">
            <div className="relative z-20 w-[184px] sm:w-[206px] aspect-[220/380] shrink-0">
              <BoySvgTracker
                mode={mode}
                clientX={clientX}
                clientY={clientY}
                nx={nx}
                ny={ny}
              />
            </div>

            <div
              ref={bikeStageRef}
              onClick={() => setHeadlightOn((v) => !v)}
              className="relative z-10 w-[220px] sm:w-[244px] aspect-[400/360] -ml-[72px] -mb-[16px] shrink-0 flex items-end justify-center cursor-pointer select-none"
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
