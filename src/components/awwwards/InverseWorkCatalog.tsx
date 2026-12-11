import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import type { RevealOrigin } from '../../App'
import { hapticSound } from '../../utils/hapticSound'

interface CatalogWorkItem {
  num: string
  title: string
  tag: string
  proof: string
  metricBig: string
  metricLabel: string
  slug: string
  liveUrl?: string
  liveLabel?: string
  angle: number
}

const SELECTED_WORKS: readonly CatalogWorkItem[] = [
  {
    num: '01',
    title: 'REEYO 经营决策工作台',
    tag: '在线 · Go 1.27 · React 19 · big.Rat',
    proof: 'M1–M7 七大模块 + 23 项 OKR，Go AST 锁死行级权限，所有 AI 归因经 math/big.Rat 逐数验算并支持 LMDI 确定性降级。',
    metricBig: 'big.Rat',
    metricLabel: '有理数逐数验算防幻觉',
    slug: 'builder-craft',
    liveUrl: 'https://tkpanel.exonflow.com',
    liveLabel: 'tkpanel.exonflow.com',
    angle: 0,
  },
  {
    num: '02',
    title: 'Miutenn 海外增长工作台',
    tag: '在线 · Node 22 · PG17 · Meta API v25',
    proof: '本地 PG17 毫秒直读联动韩国执行节点（7 条 Cron），打通 Meta API v25.0 与飞书 6 表互通，覆盖广告赛马与 41 条视频双发。',
    metricBig: '<5ms',
    metricLabel: '本地 PG17 读库延迟',
    slug: 'builder-craft',
    liveUrl: 'https://miutenn.exonflow.com',
    liveLabel: 'miutenn.exonflow.com',
    angle: 60,
  },
  {
    num: '03',
    title: 'DoudouAI · 8 微服务 DDD 集群',
    tag: '私有 · Go · gRPC Stream · Consul · OTel',
    proof: '按 DDD 从零拆分 Gateway、Auth、User、Entitlement、Billing、Creation、Flow 与 gRPC Stream EventBus 8 大服务，配 TK AI 视频 DSL 编排与飞书知识官。',
    metricBig: '8 服务',
    metricLabel: '完整 Go DDD 微服务集群',
    slug: 'builder-craft',
    angle: 120,
  },
  {
    num: '04',
    title: '标杆客户攻坚与架构取舍',
    tag: '澎尼科技 · 广联智通 · 白鹿会 · 一方蔚 & 氦星',
    proof: '横跨内网 Docker Dify、500+ 人钉钉-飞书跨端审批与 SAP 只读红线、白鹿会 RAG 三代演进与多智能体硬红线圆桌盲审。',
    metricBig: '616',
    metricLabel: '广联智通跨生态套件月活',
    slug: 'flagship-clients',
    angle: 180,
  },
  {
    num: '05',
    title: '知墨觉醒 AI · 五大共享中台',
    tag: '2025 · 3 人全栈 · 5 站商业矩阵',
    proof: '作文（智能笔尖）/ 作图（超级图图）/ 学习中心（觉醒学院）三端 + 应用商城租户中心 + 五大共享底座，新站周期 3–4 月压至 1 月。',
    metricBig: '20W+',
    metricLabel: '智能笔尖月主营收 GMV',
    slug: 'smart-nib-matrix',
    angle: 240,
  },
  {
    num: '06',
    title: '1→9 FDE 梯队与 17+ Agent 工具链',
    tag: '数智玄策 2026 · 豆桥 Apache-2.0 · CDP VOC',
    proof: '一线主笔 39 项案例沉淀 58 套标准弹药，亲手带出 9 人在岗（11/11 持证）统筹 142 家老客；并开源 Swift 蓝牙语音键「豆桥」（65 项测试）。',
    metricBig: '142 家',
    metricLabel: '866万 ARR · NDR 106.65%',
    slug: 'fde-engine',
    liveUrl: 'https://github.com/sup-lh/beanbridge',
    liveLabel: 'github.com/sup-lh/beanbridge',
    angle: 300,
  },
] as const

interface InverseWorkCatalogProps {
  onOpenChapter: (slug: string, origin?: RevealOrigin) => void
}

/**
 * InverseWorkCatalog (ACT 5B)
 * Fusion of KVART p071 Inverse-Highlight Bold List × Ventra p086 Optical Aperture Dial & Giant WORK Watermark.
 * Zero card walls, zero 2×3 grids!
 */
export function InverseWorkCatalog({ onOpenChapter }: InverseWorkCatalogProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeWork = SELECTED_WORKS[activeIdx]

  return (
    <section
      id="work"
      className="relative w-full bg-[#11100F] text-[#F4EFE6] py-28 lg:py-36 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Ventra-style Giant Low-Contrast WORK Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-12 right-[-2vw] font-archivo font-black uppercase leading-none tracking-[-0.05em]"
        style={{
          fontSize: 'clamp(140px, 23vw, 360px)',
          color: 'rgba(244, 239, 230, 0.026)',
        }}
      >
        WORK
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto space-y-16">
        {/* Bold Asymmetric Masthead */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D98A5C]">
              Selected Systems & Case Archives · 精选实证
            </div>
            <h2 className="font-archivo text-[clamp(38px,4.8vw,74px)] font-black leading-[1.02] tracking-[-0.035em]">
              Time to show{' '}
              <span className="font-display-serif italic font-normal text-[#DFB27C]">the work.</span>
            </h2>
          </div>
          <p className="text-[14px] text-[#F4EFE6]/48 max-w-[34ch] leading-relaxed">
            悬停切换右侧光学读数，点击任意一行即刻展开完整架构图签、履历与源码细节。
          </p>
        </div>

        {/* Main 12-Col Layout: Left 7 Cols KVART Inverse List + Right 5 Cols Ventra Optical Aperture Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT 7 COLS: KVART-Style Full-Bleed Inverse-Highlight Monumental List */}
          <div className="lg:col-span-7 divide-y divide-[#F4EFE6]/10 border-y border-[#F4EFE6]/10">
            {SELECTED_WORKS.map((item, idx) => {
              const isAct = idx === activeIdx
              return (
                <button
                  key={item.num}
                  type="button"
                  data-cursor="OPEN"
                  onMouseEnter={() => {
                    if (idx !== activeIdx) {
                      hapticSound.tick(520 + idx * 45)
                      setActiveIdx(idx)
                    }
                  }}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={(e) => onOpenChapter(item.slug, { x: e.clientX, y: e.clientY })}
                  className="group relative cursor-pointer w-full text-left py-6 sm:py-7 px-4 sm:px-6 transition-colors duration-300 flex items-center justify-between gap-6"
                  style={{
                    backgroundColor: isAct ? '#EFEAE2' : 'transparent',
                    color: isAct ? '#11100F' : '#F4EFE6',
                  }}
                >
                  <div className="flex items-baseline gap-5 sm:gap-7 min-w-0">
                    <span
                      className="font-archivo text-[clamp(22px,2vw,30px)] font-black leading-none shrink-0"
                      style={{ color: isAct ? '#C8552E' : 'rgba(244, 239, 230, 0.28)' }}
                    >
                      {item.num}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <div className="font-archivo text-[clamp(20px,2vw,30px)] font-bold leading-tight tracking-[-0.02em] truncate">
                        {item.title}
                      </div>
                      <div
                        className="font-mono-tech text-[11.5px] truncate"
                        style={{ color: isAct ? '#5C534B' : 'rgba(244, 239, 230, 0.44)' }}
                      >
                        {item.tag}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    style={{ color: isAct ? '#C8552E' : 'rgba(244, 239, 230, 0.32)' }}
                  />
                </button>
              )
            })}
          </div>

          {/* RIGHT 5 COLS: Ventra-Inspired Rotating Optical Aperture Dial + Clean Spec Spotlight */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-center lg:items-start gap-9 pt-2">
            {/* Rotating Precision Optical Aperture Ring (Homage to Ventra p086) */}
            <div className="relative w-[240px] h-[240px] sm:w-[270px] sm:h-[270px] flex items-center justify-center self-center">
              <motion.svg
                viewBox="0 0 260 260"
                className="w-full h-full"
                animate={{ rotate: activeWork.angle }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                aria-hidden="true"
              >
                <circle
                  cx="130"
                  cy="130"
                  r="122"
                  fill="none"
                  stroke="rgba(244, 239, 230, 0.14)"
                  strokeWidth="1"
                />
                <circle
                  cx="130"
                  cy="130"
                  r="98"
                  fill="none"
                  stroke="rgba(223, 178, 124, 0.28)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                {/* 36 Precision Optical Ticks */}
                {Array.from({ length: 36 }).map((_, i) => {
                  const rad = (i * 10 * Math.PI) / 180
                  const isMajor = i % 6 === 0
                  const r1 = isMajor ? 108 : 114
                  const r2 = 122
                  return (
                    <line
                      key={i}
                      x1={130 + Math.cos(rad) * r1}
                      y1={130 + Math.sin(rad) * r1}
                      x2={130 + Math.cos(rad) * r2}
                      y2={130 + Math.sin(rad) * r2}
                      stroke={isMajor ? '#D45B33' : 'rgba(244, 239, 230, 0.24)'}
                      strokeWidth={isMajor ? 1.8 : 1}
                    />
                  )
                })}
                {/* Inner Sculptural Crosshair Blades */}
                {[0, 60, 120].map((deg) => {
                  const rad = (deg * Math.PI) / 180
                  return (
                    <line
                      key={deg}
                      x1={130 - Math.cos(rad) * 76}
                      y1={130 - Math.sin(rad) * 76}
                      x2={130 + Math.cos(rad) * 76}
                      y2={130 + Math.sin(rad) * 76}
                      stroke="rgba(212, 91, 51, 0.34)"
                      strokeWidth="1"
                    />
                  )
                })}
              </motion.svg>

              {/* Center Live Metric Jewel Inside Aperture */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWork.num}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.24 }}
                    className="space-y-1"
                  >
                    <div className="font-archivo text-[34px] sm:text-[40px] font-black leading-none text-[#EFEAE2]">
                      {activeWork.metricBig}
                    </div>
                    <div className="text-[11.5px] text-[#DFB27C] leading-snug max-w-[14ch] mx-auto">
                      {activeWork.metricLabel}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Active Narrative & Direct Links */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`proof-${activeWork.num}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="space-y-5 w-full"
              >
                <p className="text-[15px] leading-[1.85] text-[#F4EFE6]/72">
                  {activeWork.proof}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <button
                    type="button"
                    data-cursor="OPEN"
                    onClick={(e) => onOpenChapter(activeWork.slug, { x: e.clientX, y: e.clientY })}
                    className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D45B33] text-[#FAF8F4] text-[13.5px] font-medium hover:bg-[#E06840] transition-colors"
                  >
                    <span>展开完整深读档案</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {activeWork.liveUrl ? (
                    <a
                      href={activeWork.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-[12.5px] text-[#DFB27C] hover:text-[#F4EFE6] transition-colors"
                    >
                      <span>{activeWork.liveLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
