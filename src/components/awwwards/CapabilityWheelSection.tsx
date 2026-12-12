import { useEffect, useRef, useState } from 'react'

const CAPABILITY_ITEMS = [
  { title: 'Go DDD 8 服务集群', sub: 'gRPC Stream · Consul · RabbitMQ · OTel' },
  { title: 'big.Rat 防幻觉验算', sub: '有理数逐数校验 · 失败降级确定性 LMDI' },
  { title: '内网 Docker Dify', sub: '澎尼 156 MAU · 68.43% 消耗率零外泄' },
  { title: 'RAG 三代务实演进', sub: 'Go+pgvector → 零运维空间 → MCP 桥接' },
  { title: 'Multi-Agent 硬红线盲审', sub: '一方蔚 30→60% · 氦星 2–3h → 10–15m' },
  { title: 'Meta API 跨境增长', sub: '本地 PG17 <5ms × 韩国节点 7 Cron' },
  { title: 'Swift 蓝牙端侧转写', sub: '开源豆桥 Apache-2.0 · 纯内存 whisper.cpp' },
  { title: '双轨派单与标准套件', sub: '两阶段门禁 91.8% 留痕 · 58 套标准复刻套件' },
] as const

/**
 * CapabilityWheelSection (ACT 5A)
 * Responsive ShieldFont-inspired scroll-driven radial typographic wheel.
 * - Desktop (`lg+`): 12-col split with `-420px` pivot fan on the right.
 * - Phone & Tablet (`< lg`): Clean vertical stage with soft vertical fade mask (`overflow-hidden`)
 *   so rotating spokes NEVER collide with the top headline or clip awkwardly.
 */
export function CapabilityWheelSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [floatIdx, setFloatIdx] = useState(2.2)
  const [pivotX, setPivotX] = useState(-420)

  useEffect(() => {
    const updatePivot = () => {
      const w = window.innerWidth
      if (w < 640) setPivotX(-260)
      else if (w < 1024) setPivotX(-340)
      else setPivotX(-420)
    }
    updatePivot()
    window.addEventListener('resize', updatePivot)
    return () => window.removeEventListener('resize', updatePivot)
  }, [])

  useEffect(() => {
    let rafId = 0
    const update = () => {
      rafId = requestAnimationFrame(update)
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable))
      const target = raw * (CAPABILITY_ITEMS.length - 1)
      setFloatIdx((prev) => (Math.abs(prev - target) > 0.002 ? prev + (target - prev) * 0.16 : prev))
    }
    rafId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const activeRounded = Math.round(floatIdx)
  const stepDeg = pivotX > -280 ? 13.5 : 11.5

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[180svh] lg:h-[210svh] bg-[#11100F] text-[#F4EFE6]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center px-6 sm:px-10 lg:px-20 pt-20 pb-8 lg:py-0">
        {/* Subtle ambient warmth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[58%] lg:top-1/2 -translate-y-1/2 w-[62vw] h-[62vw] lg:w-[48vw] lg:h-[48vw] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 91, 51, 0.14) 0%, rgba(223, 178, 124, 0.04) 44%, transparent 72%)',
            filter: 'blur(20px)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
          {/* Fixed Left / Top Sculptural Anchor */}
          <div className="lg:col-span-5 space-y-4 lg:space-y-6">
            <h2 className="font-archivo text-[clamp(28px,4.2vw,52px)] font-black leading-[1.14] tracking-[-0.025em]">
              <span className="block whitespace-nowrap">从架构到上线，</span>
              <span className="block text-[#F4EFE6]/45 mt-1.5 whitespace-nowrap">核心工程覆盖</span>
            </h2>
            <div className="pt-0.5 font-mono-tech text-[12.5px] sm:text-[13.5px] text-[#DFB27C] min-h-[24px] leading-relaxed">
              {CAPABILITY_ITEMS[activeRounded]?.sub}
            </div>
          </div>

          {/* Rotating Curved Radial Fan with Soft Top/Bottom Atmospheric Mask (Zero Overlap!) */}
          <div
            className="lg:col-span-7 relative h-[340px] sm:h-[420px] lg:h-[520px] flex items-center overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
            }}
          >
            {CAPABILITY_ITEMS.map((item, idx) => {
              const delta = idx - floatIdx
              const deg = delta * stepDeg
              const dist = Math.abs(delta)
              const isFocused = dist < 0.45
              const opacity = Math.max(0.08, 1 - dist * 0.34)

              return (
                <div
                  key={item.title}
                  style={{
                    position: 'absolute',
                    left: pivotX > -380 ? 18 : 0,
                    top: '50%',
                    transformOrigin: `${pivotX}px 50%`,
                    transform: `translateY(-50%) rotate(${deg}deg)`,
                    opacity,
                    willChange: 'transform, opacity',
                  }}
                  className="whitespace-nowrap select-none"
                >
                  <span
                    className="font-archivo text-[clamp(21px,5vw,54px)] lg:text-[clamp(26px,3.4vw,54px)] font-extrabold tracking-[-0.03em] leading-none transition-colors duration-200"
                    style={
                      isFocused
                        ? {
                            backgroundImage: 'linear-gradient(95deg, #F5DEC0 0%, #DF9460 52%, #D45B33 100%)',
                            WebkitBackgroundClip: 'text',
                            color: 'transparent',
                          }
                        : {
                            color: 'rgba(244, 239, 230, 0.32)',
                          }
                    }
                  >
                    {item.title}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
