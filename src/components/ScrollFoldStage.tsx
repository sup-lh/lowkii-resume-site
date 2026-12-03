import { useEffect, useRef, useState } from 'react'
import { DahonBikeSvg } from './DahonBikeSvg'

const FOLD_BEATS = [
  {
    id: 'unfolded',
    range: [0, 0.25] as const,
    step: '01',
    title: '展开骑行态',
    subtitle: '纯矢量 2.5D 简笔画 · 无限放大不模糊',
    desc: '海豚弧形主梁、橙色折叠扣、20 寸小轮与复古圆头灯全部由纯数学坐标实时投影为等宽墨线 SVG。',
  },
  {
    id: 'seatpost',
    range: [0.25, 0.52] as const,
    step: '02',
    title: '座管沿立管轴线下沉',
    subtitle: '阶段 1 · 纵向高度顺滑收拢',
    desc: '随页面向下滚动，黑色座管沿 73° 座管轴线顺滑压入车架，车座平稳落低。',
  },
  {
    id: 'stem',
    range: [0.52, 0.78] as const,
    step: '03',
    title: '高位立管 162° 向下折合',
    subtitle: '阶段 2 · 车把贴合前叉收起',
    desc: '折叠立管绕立管铰链向下顺滑折合至前轮一侧，车头复古圆头灯依旧亮着温暖微光。',
  },
  {
    id: 'hinge',
    range: [0.78, 1.01] as const,
    step: '04',
    title: '海豚主梁 172° 中置对折',
    subtitle: '阶段 3 · 双轮平行并拢 · 脚撑落位',
    desc: '整套前车架绕橙色中置折叠铰链旋转 172°，前后双轮精准平行并拢，任意拖拽仍可 360° 观察清晰线条。',
  },
]

export function ScrollFoldStage() {
  const sectionRef = useRef<HTMLElement>(null)
  const targetProgressRef = useRef(0)
  const smoothProgressRef = useRef(0)
  const [progress, setProgress] = useState(0)
  const [manualOverride, setManualOverride] = useState(false)
  const [yawOffset, setYawOffset] = useState(0)
  const dragRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 })

  useEffect(() => {
    const onScroll = () => {
      if (manualOverride) return
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
      const raw = -rect.top / scrollable
      targetProgressRef.current = Math.max(0, Math.min(1, raw))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [manualOverride])

  useEffect(() => {
    let rafId = 0
    const tick = () => {
      smoothProgressRef.current += (targetProgressRef.current - smoothProgressRef.current) * 0.16
      setProgress(smoothProgressRef.current)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const activeBeatIndex = Math.max(
    0,
    FOLD_BEATS.findIndex((b) => progress >= b.range[0] && progress < b.range[1]),
  )
  const activeBeat = FOLD_BEATS[activeBeatIndex] ?? FOLD_BEATS[FOLD_BEATS.length - 1]

  const jumpToProgress = (p: number) => {
    setManualOverride(true)
    targetProgressRef.current = p
    window.setTimeout(() => setManualOverride(false), 1800)
  }

  // Gentle editorial camera drift during folding so user sees the 3D hinge depth clearly
  const autoYaw = -152 + progress * 34 + yawOffset

  return (
    <section
      id="fold-stage"
      ref={sectionRef}
      className="scroll-mt-14 relative h-[260vh] bg-[#0F1012] text-white"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 sm:px-10 py-10 overflow-hidden">
        <div className="relative max-w-[1140px] mx-auto w-full">
          {/* Quiet Header */}
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-8 border-b border-white/10">
            <div className="flex items-baseline gap-4">
              <span className="font-mono-tech text-xs text-white/35">01</span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">滚动矢量折叠大行 P10</h2>
            </div>
            <div className="font-mono-tech text-xs text-white/45 flex items-center gap-4">
              <span>{Math.round(progress * 100)}%</span>
              <span>SVG · ∞ DPI</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Borderless Floating Pure-SVG Bike on Pure Dark Stage */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div
                onPointerDown={(e) => {
                  dragRef.current = { active: true, lastX: e.clientX }
                  ;(e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId)
                }}
                onPointerMove={(e) => {
                  if (!dragRef.current.active) return
                  const dx = e.clientX - dragRef.current.lastX
                  dragRef.current.lastX = e.clientX
                  setYawOffset((prev) => prev + dx * 0.65)
                }}
                onPointerUp={() => {
                  dragRef.current.active = false
                }}
                title="左右拖拽可从任意角度观察矢量折叠结构"
                className="relative w-full max-w-[500px] aspect-[400/360] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
              >
                <DahonBikeSvg
                  pose={{
                    yawDeg: autoYaw,
                    pitchDeg: 10,
                    steerDeg: 0,
                    foldProgress: progress,
                  }}
                  theme="dark"
                  visualStyle="editorial"
                  headlightOn={true}
                  beamPitch={0.04}
                  showGroundLine={true}
                  ariaLabel="纯矢量大行 P10 随页面滚动三段机械折叠动画"
                  className="w-full h-full"
                />
              </div>

              <div className="mt-2 w-full max-w-[380px] flex items-center gap-3">
                <span className="shrink-0 whitespace-nowrap font-mono-tech text-[11px] text-white/40">
                  展开
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(progress * 100)}
                  onChange={(e) => jumpToProgress(Number(e.target.value) / 100)}
                  aria-label="手动拖动大行 P10 折叠进度"
                  className="w-full accent-white cursor-pointer"
                />
                <span className="shrink-0 whitespace-nowrap font-mono-tech text-[11px] text-white/40">
                  折叠
                </span>
              </div>
            </div>

            {/* Right: Crisp Swiss Hairline Step List */}
            <div className="lg:col-span-5 divide-y divide-white/10">
              {FOLD_BEATS.map((beat, idx) => {
                const isActive = beat.id === activeBeat.id
                const midpoint = (beat.range[0] + Math.min(1, beat.range[1])) / 2
                return (
                  <button
                    key={beat.id}
                    type="button"
                    onClick={() => jumpToProgress(idx === 0 ? 0 : idx === 3 ? 1 : midpoint)}
                    className={`w-full text-left py-4 transition-opacity cursor-pointer ${
                      isActive ? 'opacity-100' : 'opacity-35 hover:opacity-75'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? 'bg-[#FF6B1A]' : 'bg-white/30'
                        }`}
                      />
                      <span className="font-mono-tech text-[11px] text-white/50">{beat.step}</span>
                      <span className="text-base font-semibold text-white">{beat.title}</span>
                    </div>
                    {isActive && (
                      <div className="pl-6 mt-2">
                        <div className="text-xs text-[#FF8A47] font-medium">{beat.subtitle}</div>
                        <p className="mt-1.5 text-xs text-white/65 leading-relaxed">{beat.desc}</p>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
