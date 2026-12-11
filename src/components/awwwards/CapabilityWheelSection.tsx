import { useEffect, useRef, useState } from 'react'

const CAPABILITY_ITEMS = [
  { title: 'Go DDD 8 服务集群', sub: 'gRPC Stream · Consul · RabbitMQ · OTel' },
  { title: 'big.Rat 防幻觉验算', sub: '有理数逐数校验 · 失败降级确定性 LMDI' },
  { title: '内网 Docker Dify', sub: '澎尼 156 MAU · 68.43% 消耗率零外泄' },
  { title: 'RAG 三代务实演进', sub: 'Go+pgvector → 零运维空间 → MCP 桥接' },
  { title: 'Multi-Agent 硬红线盲审', sub: '一方蔚 30→60% · 氦星 2–3h → 10–15m' },
  { title: 'Meta API 跨境增长', sub: '本地 PG17 <5ms × 韩国节点 7 Cron' },
  { title: 'Swift 蓝牙端侧转写', sub: '开源豆桥 Apache-2.0 · 纯内存 whisper.cpp' },
  { title: '1→9 广深 FDE 梯队', sub: '142 家老客 · 866 万 ARR · NDR 106.65%' },
] as const

/**
 * CapabilityWheelSection (ACT 5A)
 * Direct sculptural homage to ShieldFont p056's scroll-driven tilted radial typographic wheel!
 * As the user scrolls through this 190svh sticky dark obsidian theater, the tilted fan of 8 real
 * engineering capabilities rotates physically past horizontal center, lighting up the active spoke
 * in a molten copper-terracotta gradient.
 */
export function CapabilityWheelSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [floatIdx, setFloatIdx] = useState(2.2)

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

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[210svh] bg-[#11100F] text-[#F4EFE6]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center px-6 sm:px-10 lg:px-20">
        {/* Subtle left-to-right ambient warmth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-1/2 -translate-y-1/2 w-[48vw] h-[48vw] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 91, 51, 0.14) 0%, rgba(223, 178, 124, 0.04) 44%, transparent 72%)',
            filter: 'blur(20px)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Fixed Left Sculptural Anchor */}
          <div className="lg:col-span-5 space-y-5">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D98A5C]">
              Engineering Spectrum · 核心交付疆域
            </div>
            <h2 className="font-archivo text-[clamp(30px,3.2vw,52px)] font-black leading-[1.12] tracking-[-0.025em]">
              从架构蓝图到线上生产，
              <span className="block text-[#F4EFE6]/45 mt-1">我亲手交付</span>
            </h2>
            <div className="pt-2 font-mono-tech text-[13px] text-[#DFB27C] min-h-[24px]">
              {CAPABILITY_ITEMS[activeRounded]?.sub}
            </div>
          </div>

          {/* Right Rotating Curved Radial Fan (ShieldFont p056 exact geometry!) */}
          <div className="lg:col-span-7 relative h-[440px] sm:h-[520px] flex items-center">
            {CAPABILITY_ITEMS.map((item, idx) => {
              const delta = idx - floatIdx
              const deg = delta * 11.5
              const dist = Math.abs(delta)
              const isFocused = dist < 0.45
              const opacity = Math.max(0.08, 1 - dist * 0.34)

              return (
                <div
                  key={item.title}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transformOrigin: '-420px 50%',
                    transform: `translateY(-50%) rotate(${deg}deg)`,
                    opacity,
                    willChange: 'transform, opacity',
                  }}
                  className="whitespace-nowrap select-none"
                >
                  <span
                    className="font-archivo text-[clamp(26px,3.4vw,54px)] font-extrabold tracking-[-0.03em] leading-none transition-colors duration-200"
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
