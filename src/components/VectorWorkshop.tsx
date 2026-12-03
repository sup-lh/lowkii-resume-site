import { useMemo, useRef, useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import {
  buildDahonSvgScene,
  LIGHT_EDITORIAL_PALETTE,
  LIGHT_MONO_PALETTE,
  serializeDahonSvg,
} from '../lib/dahon25d'
import { DahonBikeSvg, type BikeVisualStyle } from './DahonBikeSvg'

export function VectorWorkshop() {
  const [yawDeg, setYawDeg] = useState(-142)
  const [steerDeg, setSteerDeg] = useState(20)
  const [foldProgress, setFoldProgress] = useState(0)
  const [visualStyle, setVisualStyle] = useState<BikeVisualStyle>('editorial')
  const [headlightOn, setHeadlightOn] = useState(true)
  const dragRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 })

  const palette = useMemo(() => {
    const base = visualStyle === 'mono' ? LIGHT_MONO_PALETTE : LIGHT_EDITORIAL_PALETTE
    return visualStyle === 'skeleton' ? { ...base, wireframe: true } : base
  }, [visualStyle])

  const liveScene = useMemo(
    () =>
      buildDahonSvgScene(
        {
          yawDeg,
          pitchDeg: 8,
          steerDeg,
          foldProgress,
        },
        palette,
      ),
    [yawDeg, steerDeg, foldProgress, palette],
  )

  const handleDownloadSvg = () => {
    const svgText = serializeDahonSvg(liveScene, {
      width: 1200,
      height: 1080,
      background: '#FFFFFF',
      showBeam: headlightOn,
    })
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `dahon-p10-${visualStyle}-yaw${Math.round(yawDeg)}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleReset = () => {
    setYawDeg(-142)
    setSteerDeg(20)
    setFoldProgress(0)
    setVisualStyle('editorial')
    setHeadlightOn(true)
  }

  return (
    <section id="workshop" className="scroll-mt-14 py-24 px-6 sm:px-10 bg-white graph-paper">
      <div className="max-w-[1140px] mx-auto">
        {/* Swiss Section Header */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 pb-6 border-b border-[#111111]/10">
          <div className="flex items-baseline gap-4">
            <span className="font-mono-tech text-xs text-[#9A9A9A]">02</span>
            <div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111111]">
                纯矢量简笔画工坊
              </h2>
              <p className="mt-2 text-sm text-[#666666] max-w-xl">
                整辆大行 P10 由 3D 骨架数学坐标实时投影为纯 SVG 路径，任意缩放不失真。可直接拖拽 360° 旋转、切换线稿画风、测试车头转向与折叠铰链，并导出高清矢量 SVG。
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#111111]/12 text-xs text-[#666666] hover:text-[#111111] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重置姿态</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#111111] text-white text-xs font-medium hover:bg-[#2A2A2E] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>导出当前 .svg</span>
            </button>
          </div>
        </div>

        {/* Interactive Split Stage */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Live Infinite-Zoom SVG Canvas */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#888888] mb-2.5">
              <span>VECTOR STAGE · {liveScene.elements.length} SVG PRIMITIVES</span>
              <span>YAW {Math.round(yawDeg)}° · STEER {Math.round(steerDeg)}° · ∞ DPI</span>
            </div>

            <div
              onPointerDown={(e) => {
                dragRef.current = { active: true, lastX: e.clientX }
                ;(e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (!dragRef.current.active) return
                const dx = e.clientX - dragRef.current.lastX
                dragRef.current.lastX = e.clientX
                setYawDeg((prev) => {
                  let next = prev + dx * 0.7
                  if (next > 180) next -= 360
                  if (next < -180) next += 360
                  return next
                })
              }}
              onPointerUp={() => {
                dragRef.current.active = false
              }}
              className="relative aspect-[400/340] w-full rounded-xl bg-white border border-[#111111]/10 flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
              title="左右拖拽 360° 旋转纯矢量大行 P10"
            >
              <DahonBikeSvg
                pose={{
                  yawDeg,
                  pitchDeg: 8,
                  steerDeg,
                  foldProgress,
                }}
                theme="light"
                visualStyle={visualStyle}
                headlightOn={headlightOn}
                beamPitch={0.04}
                showGroundLine={true}
                className="w-[92%] h-[92%]"
              />
            </div>
          </div>

          {/* RIGHT: Crisp Parametric Controls */}
          <div className="lg:col-span-5 flex flex-col gap-6 pt-1">
            {/* Style Switcher */}
            <div>
              <div className="font-mono-tech text-[11px] text-[#888888] mb-2.5">RENDER STYLE</div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {(
                  [
                    { id: 'editorial', label: '橙色点缀' },
                    { id: 'mono', label: '纯黑白简笔' },
                    { id: 'skeleton', label: '骨架铰链' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setVisualStyle(item.id)}
                    className={`py-2 px-2.5 rounded-md border transition-colors cursor-pointer ${
                      visualStyle === item.id
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#666666] border-[#111111]/12 hover:text-[#111111]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-5 border-t border-[#111111]/8 pt-5">
              <label className="block">
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-medium text-[#111111]">车身视角（Yaw）</span>
                  <span className="font-mono-tech text-[#888888]">{Math.round(yawDeg)}°</span>
                </div>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  value={Math.round(yawDeg)}
                  onChange={(e) => setYawDeg(Number(e.target.value))}
                  className="w-full accent-[#111111] cursor-pointer"
                />
              </label>

              <label className="block">
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-medium text-[#111111]">车头 + 头灯转向（Steer）</span>
                  <span className="font-mono-tech text-[#888888]">{Math.round(steerDeg)}°</span>
                </div>
                <input
                  type="range"
                  min={-55}
                  max={55}
                  value={Math.round(steerDeg)}
                  onChange={(e) => setSteerDeg(Number(e.target.value))}
                  className="w-full accent-[#111111] cursor-pointer"
                />
              </label>

              <label className="block">
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-medium text-[#111111]">三段机械折叠（Fold）</span>
                  <span className="font-mono-tech text-[#888888]">{Math.round(foldProgress * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(foldProgress * 100)}
                  onChange={(e) => setFoldProgress(Number(e.target.value) / 100)}
                  className="w-full accent-[#111111] cursor-pointer"
                />
              </label>
            </div>

            {/* Headlight Toggle + Quick Presets */}
            <div className="border-t border-[#111111]/8 pt-5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={() => setHeadlightOn((v) => !v)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md border transition-colors cursor-pointer ${
                  headlightOn
                    ? 'border-[#F59E0B]/40 bg-[#FFFBEB] text-[#92400E]'
                    : 'border-[#111111]/12 bg-white text-[#666666]'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    headlightOn ? 'bg-[#F59E0B]' : 'bg-[#CCCCCC]'
                  }`}
                />
                <span>复古圆头灯：{headlightOn ? '开启' : '关闭'}</span>
              </button>

              <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#777777]">
                <button
                  type="button"
                  onClick={() => {
                    setYawDeg(-142)
                    setSteerDeg(22)
                    setFoldProgress(0)
                  }}
                  className="hover:text-[#111111] underline underline-offset-4 cursor-pointer"
                >
                  左 3/4
                </button>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => {
                    setYawDeg(-90)
                    setSteerDeg(0)
                    setFoldProgress(0)
                  }}
                  className="hover:text-[#111111] underline underline-offset-4 cursor-pointer"
                >
                  正视头灯
                </button>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => {
                    setYawDeg(-120)
                    setSteerDeg(0)
                    setFoldProgress(1)
                  }}
                  className="hover:text-[#111111] underline underline-offset-4 cursor-pointer"
                >
                  全折叠
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
