import { useEffect, useRef, useState } from 'react'
import type { InputMode } from '../types'
import { BoySvgTracker } from './BoySvgTracker'
import { DahonBikeSvg, type BikeVisualStyle } from './DahonBikeSvg'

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
  simTiltX,
  simTiltY,
  setSimTilt,
  onSelectMode,
  onRequestGyro,
}: HeroStageProps) {
  const bikeStageRef = useRef<HTMLDivElement>(null)
  const [headlightOn, setHeadlightOn] = useState(true)
  const [visualStyle, setVisualStyle] = useState<BikeVisualStyle>('editorial')

  // Initial photogenic front-left 3/4 stance (dolphin frame + orange clasp + headlight gently facing boy)
  const currentYawRef = useRef(-138)
  const targetYawRef = useRef(-138)
  const currentSteerRef = useRef(18)
  const targetSteerRef = useRef(18)
  const currentPitchRef = useRef(0.04)
  const targetPitchRef = useRef(0.04)

  const dragRef = useRef<{ active: boolean; startX: number; lastX: number; moved: boolean }>({
    active: false,
    startX: 0,
    lastX: 0,
    moved: false,
  })

  const [pose, setPose] = useState({
    yawDeg: -138,
    steerDeg: 18,
    beamPitch: 0.04,
  })

  // Track cursor azimuth -> body gracefully pivots (-148°..-32°) while front fork + handlebar + headlight lead the turn (+32°..-32°)
  useEffect(() => {
    if (dragRef.current.active) return

    if (mode === 'gravity') {
      const clamped = Math.max(-1, Math.min(1, nx))
      targetYawRef.current = -90 + clamped * 56
      targetSteerRef.current = -clamped * 32
      targetPitchRef.current = Math.max(-0.45, Math.min(0.45, ny * 0.45))
      return
    }

    const el = bikeStageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const cx = rect.left + rect.width * 0.5
    const cy = rect.top + rect.height * 0.48
    const dx = clientX - cx
    const dy = clientY - cy

    // Smooth azimuth [-1 (left) .. 0 (front) .. +1 (right)]
    const norm = Math.max(-1, Math.min(1, Math.atan2(dx, 220) / (Math.PI * 0.42)))
    targetYawRef.current = -90 + norm * 58
    // Front fork + handlebar + round headlight physically steer to lead the gaze!
    targetSteerRef.current = -norm * 30
    targetPitchRef.current = Math.max(-0.45, Math.min(0.48, dy / 340))
  }, [mode, clientX, clientY, nx, ny])

  // Silky 60fps spring interpolation for infinite-sharpness vector projection
  useEffect(() => {
    let rafId = 0
    const tick = () => {
      currentYawRef.current += (targetYawRef.current - currentYawRef.current) * 0.13
      currentSteerRef.current += (targetSteerRef.current - currentSteerRef.current) * 0.16
      currentPitchRef.current += (targetPitchRef.current - currentPitchRef.current) * 0.14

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

  const cycleStyle = () => {
    setVisualStyle((prev) =>
      prev === 'editorial' ? 'mono' : prev === 'mono' ? 'skeleton' : 'editorial',
    )
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden graph-paper"
    >
      {/* Whisper-soft warm gallery ambient wash */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full opacity-50 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,244,214,0.8) 0%, rgba(255,255,255,0) 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-44 -right-32 w-[620px] h-[620px] rounded-full opacity-45 blur-3xl"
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
                PURE SVG / 2.5D LINE ART / HEADLIGHT
              </span>
            </div>

            <div className="mt-10">
              <a
                href="#fold-stage"
                className="inline-flex items-center gap-2 text-[12px] tracking-[0.12em] text-[#9A9A9A] hover:text-[#111111] transition-colors"
              >
                <span>↓</span>
                <span>往下滑 · 矢量折叠</span>
              </a>
            </div>
          </div>

          {/* CENTER + RIGHT: Pure-SVG Minimalist Boy + Pure-SVG 2.5D Dahon P10 with tracking headlight */}
          <div className="relative flex items-end justify-center mt-8 lg:mt-0 lg:-ml-16">
            {/* Pure-SVG Minimalist Boy — right palm rests directly on the edge of "Dahon" */}
            <div className="relative z-20 w-[235px] sm:w-[295px] lg:w-[350px] shrink-0 lg:mb-2 lg:translate-y-4">
              <BoySvgTracker
                mode={mode}
                clientX={clientX}
                clientY={clientY}
                nx={nx}
                ny={ny}
                mono={visualStyle === 'mono'}
              />
            </div>

            {/* Pure-SVG 2.5D Dahon P10 — handlebar & vintage round headlight steer smoothly toward cursor */}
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
                targetYawRef.current += dx * 0.7
              }}
              onPointerUp={() => {
                const wasClick = dragRef.current.active && !dragRef.current.moved
                dragRef.current.active = false
                if (wasClick) {
                  setHeadlightOn((v) => !v)
                }
              }}
              className="relative z-10 w-[265px] sm:w-[335px] lg:w-[400px] aspect-[400/360] -ml-14 sm:-ml-16 lg:-ml-16 lg:mb-0 shrink-0 flex items-end justify-center cursor-pointer select-none"
              title="移动鼠标让车头与头灯转向跟随 · 拖拽可 360° 旋转 · 点击开关头灯"
            >
              <DahonBikeSvg
                pose={{
                  yawDeg: pose.yawDeg,
                  pitchDeg: 7,
                  steerDeg: pose.steerDeg,
                  foldProgress: 0,
                }}
                theme="light"
                visualStyle={visualStyle}
                headlightOn={headlightOn}
                beamPitch={pose.beamPitch}
                showGroundLine={true}
                className="w-full h-full"
              />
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
          onClick={cycleStyle}
          className="hover:text-[#111111] transition-colors cursor-pointer"
        >
          {visualStyle === 'editorial'
            ? '画风：橙色点缀'
            : visualStyle === 'mono'
              ? '画风：纯黑白简笔'
              : '画风：骨架铰链'}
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
