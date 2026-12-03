import { useEffect, useRef, useState } from 'react'
import type { InputMode } from '../types'
import { BoySvgTracker } from './BoySvgTracker'
import { DahonBikeSvg } from './DahonBikeSvg'
import Magnet from './reactbits/Magnet'

interface HeroStageProps {
  mode: InputMode
  nx: number
  ny: number
  clientX: number
  clientY: number
  headlightOn: boolean
  onToggleHeadlight: () => void
  onExploreClick?: () => void
}

export function HeroStage({
  mode,
  nx,
  ny,
  clientX,
  clientY,
  headlightOn,
  onToggleHeadlight,
  onExploreClick,
}: HeroStageProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const bikeStageRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(true)
  const [whisper, setWhisper] = useState<{ id: number; text: string } | null>(null)
  const whisperTimerRef = useRef<number | null>(null)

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
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.02 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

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
  }, [isVisible, mode, clientX, clientY, nx, ny])

  useEffect(() => {
    if (!isVisible) return
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let rafId = 0
    const tick = () => {
      const dyaw = targetYawRef.current - currentYawRef.current
      const dsteer = targetSteerRef.current - currentSteerRef.current
      const dpitch = targetPitchRef.current - currentPitchRef.current

      if (Math.abs(dyaw) > 0.005 || Math.abs(dsteer) > 0.005 || Math.abs(dpitch) > 0.0005) {
        currentYawRef.current += dyaw * 0.1
        currentSteerRef.current += dsteer * 0.13
        currentPitchRef.current += dpitch * 0.12

        setPose({
          yawDeg: currentYawRef.current,
          steerDeg: currentSteerRef.current,
          beamPitch: currentPitchRef.current,
        })
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isVisible])

  useEffect(() => {
    return () => {
      if (whisperTimerRef.current) window.clearTimeout(whisperTimerRef.current)
    }
  }, [])

  const handleToggleHeadlight = () => {
    const next = !headlightOn
    onToggleHeadlight()
    setWhisper({ id: Date.now(), text: next ? 'HEADLIGHT · ON' : 'HEADLIGHT · OFF' })
    if (whisperTimerRef.current) window.clearTimeout(whisperTimerRef.current)
    whisperTimerRef.current = window.setTimeout(() => setWhisper(null), 1650)
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-visible"
    >
      {/* Tight Centered 780px Editorial Poster Stage */}
      <div className="relative z-10 w-full max-w-[780px] mx-auto px-5 sm:px-4 pt-20 sm:pt-24 pb-10 sm:pb-16">
        <div className="relative">
          {/* LEFT: Unified Editorial Art Serif Typography (Instrument Serif Roman + Italic) */}
          <div className="relative z-10 select-none">
            <h1
              className="font-display-serif font-normal text-[var(--ink)]"
              style={{
                fontSize: 'clamp(70px, 11.2vw, 156px)',
                lineHeight: 0.85,
              }}
            >
              <span className="hero-line-mask">
                <span
                  className="hero-line-rise tracking-[-0.03em]"
                  style={{ animationDelay: '40ms' }}
                >
                  Lowkii
                </span>
              </span>

              <span className="hero-line-mask">
                <span
                  className="hero-line-rise hero-butter-accent italic tracking-[-0.02em] pr-3"
                  style={{ animationDelay: '150ms' }}
                >
                  builds
                </span>
              </span>

              <span className="hero-line-mask">
                <span
                  className="hero-line-rise tracking-[-0.03em]"
                  style={{ animationDelay: '260ms' }}
                >
                  agents
                  <span className="text-[var(--ember)]">.</span>
                </span>
              </span>
            </h1>

            <div className="mt-8 sm:mt-14 md:mt-20">
              <Magnet padding={44} magnetStrength={4} maxOffset={5}>
                <a
                  href="#works"
                  onClick={(e) => {
                    e.preventDefault()
                    onExploreClick?.()
                  }}
                  data-cursor-label="SCROLL"
                  className="cursor-target group inline-flex items-center gap-2 py-1 px-1.5 -ml-1.5 text-[13px] tracking-[0.12em] text-[var(--ink-faint)] hover:text-[var(--ink)] transition-colors"
                >
                  <span className="transition-transform duration-200 group-hover:translate-y-0.5">
                    ↓
                  </span>
                  <span>往下滑</span>
                </a>
              </Magnet>
            </div>
          </div>

          {/* RIGHT-NESTLED COMPANION GROUP:
              Doodle Boy leaning palm gently against "builds" + Cozy Minimalist Dahon P10 parked at his feet */}
          <div className="relative mt-4 md:mt-0 md:absolute md:left-[316px] md:top-[104px] flex items-end justify-center md:justify-start pointer-events-auto">
            <div className="relative z-20 w-[152px] sm:w-[206px] aspect-[220/380] shrink-0">
              <BoySvgTracker
                active={isVisible}
                mode={mode}
                clientX={clientX}
                clientY={clientY}
                nx={nx}
                ny={ny}
              />
            </div>

            <div
              ref={bikeStageRef}
              onClick={handleToggleHeadlight}
              role="button"
              tabIndex={0}
              data-cursor-label="LIGHT"
              aria-label={`大行 P10 折叠车，点击${headlightOn ? '关闭' : '开启'}头灯`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleToggleHeadlight()
                }
              }}
              className="cursor-target relative z-10 w-[184px] sm:w-[234px] aspect-[400/360] -ml-[38px] sm:-ml-[52px] -mb-[12px] sm:-mb-[16px] shrink-0 flex items-end justify-center cursor-pointer select-none"
            >
              {whisper && (
                <span
                  key={whisper.id}
                  className="ephemeral-whisper pointer-events-none absolute top-7 right-5 font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ink-muted)]"
                >
                  {whisper.text}
                </span>
              )}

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
