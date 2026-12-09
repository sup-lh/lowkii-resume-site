import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import type { EditorialChapter } from '../data/editorialChapters'
import type { RevealOrigin } from '../App'
import { AnimatedMetricValue } from './AnimatedMetricValue'
import { MagneticDotCanvas } from './vault/MagneticDotCanvas'
import { TopologyWaveCanvas } from './vault/TopologyWaveCanvas'
import { ContourWaveCanvas } from './vault/ContourWaveCanvas'
import { ParticleCopyButton } from './vault/ParticleCopyButton'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface StageProps {
  chapter: EditorialChapter
  onOpenChapter: (slug: string, origin?: RevealOrigin) => void
}

/* ============================================================================
   STAGE 01 · 交付引擎与数字同事 (Warm Bone #FAF9F5)
   Layout A: Swiss Front-Page Broadsheet + 40px Drafting Graph Paper + Bottom Full-Bleed 1+3 Ledger
   ============================================================================ */
function DeliveryBroadsheetStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const stageRef = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 })
  const py = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 })
  const artX = useTransform(px, (v) => v * 14)
  const artY = useTransform(py, (v) => v * 10)

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => {
        const rect = stageRef.current?.getBoundingClientRect()
        if (!rect) return
        rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2)
        rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2)
      }}
      onMouseLeave={() => {
        rawX.set(0)
        rawY.set(0)
      }}
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        backgroundImage:
          'linear-gradient(to right, rgba(20, 20, 19, 0.036) 1px, transparent 1px), linear-gradient(to bottom, rgba(20, 20, 19, 0.036) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        color: theme.text,
      }}
    >
      {/* Warm Swiss Daylight Corner Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] w-[52vw] h-[52vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(204, 120, 92, 0.13) 0%, rgba(255, 227, 130, 0.08) 38%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-22 pb-8 flex-1 flex flex-col justify-between">
        {/* Top Broadsheet Header Band */}
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_EDITORIAL }}
            className="col-span-7 space-y-6"
          >
            <div className="flex items-center gap-4 font-mono-tech text-[12px] tracking-[0.14em]" style={{ color: theme.accent }}>
              <span>✳ 01 / 06</span>
              <span className="h-[1px] w-12" style={{ backgroundColor: theme.accent, opacity: 0.45 }} />
              <span style={{ color: theme.muted }}>FDE ORGANIZATION · SOUTH CHINA T0</span>
            </div>

            <div>
              <h2 className="font-serif-cn text-[clamp(40px,4vw,76px)] font-semibold leading-[1.12] tracking-[-0.025em]">
                {chapter.title}
              </h2>
              <div className="font-display-serif italic text-[clamp(24px,2.1vw,38px)] mt-2" style={{ color: theme.muted }}>
                {chapter.englishTitle}
              </div>
            </div>

            <p className="text-[clamp(16px,1.18vw,20px)] leading-[1.85] max-w-[42ch]" style={{ color: theme.body }}>
              {chapter.oneLiner}
            </p>

            {/* Quiet NDR Bullet Ruler */}
            <div className="max-w-[540px] pt-2 space-y-2">
              <div className="flex items-center justify-between font-mono-tech text-[11.5px]" style={{ color: theme.muted }}>
                <span>Q4 老客服务盘实际净留存 NDR · 日消耗 8.8 万 → 30 万 (+240%)</span>
                <span className="font-medium" style={{ color: theme.accent }}>106.65%</span>
              </div>
              <div className="relative h-[3px] w-full" style={{ backgroundColor: theme.rule }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '92%' }}
                  transition={{ duration: 0.85, delay: 0.25, ease: EASE_EDITORIAL }}
                  className="h-full"
                  style={{ backgroundColor: theme.accent }}
                />
                <span className="absolute top-[-3px] bottom-[-3px] w-[1.5px] bg-[#141413]" style={{ left: '84%' }} />
              </div>
            </div>
          </motion.div>

          {/* Right Framed Art Plate with Architectural Corner Ticks */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.62, delay: 0.16, ease: EASE_EDITORIAL }}
            style={{ x: artX, y: artY }}
            className="col-span-5 relative flex items-center justify-center will-change-transform"
          >
            <div className="relative p-6 lg:p-10 border" style={{ borderColor: theme.rule, backgroundColor: 'rgba(250, 249, 245, 0.72)' }}>
              <span className="pointer-events-none select-none absolute -top-2.5 -left-1.5 font-mono-tech text-[12px] opacity-35">+</span>
              <span className="pointer-events-none select-none absolute -top-2.5 -right-1.5 font-mono-tech text-[12px] opacity-35">+</span>
              <span className="pointer-events-none select-none absolute -bottom-2.5 -left-1.5 font-mono-tech text-[12px] opacity-35">+</span>
              <span className="pointer-events-none select-none absolute -bottom-2.5 -right-1.5 font-mono-tech text-[12px] opacity-35">+</span>
              <img
                src={chapter.heroPlate}
                alt={chapter.heroPlateAlt}
                draggable={false}
                className="block w-full max-w-[clamp(260px,24vw,430px)] aspect-square object-contain select-none pointer-events-none"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom Full-Bleed Architectural 4-Column Hairline Ledger + Action */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: EASE_EDITORIAL }}
          className="grid grid-cols-12 border-t pt-5 items-center gap-6"
          style={{ borderColor: theme.ruleStrong }}
        >
          {chapter.heroFigures.map((fig) => (
            <div key={fig.label} className="col-span-3">
              <AnimatedMetricValue metric={fig} roll size="stage" />
              <div className="text-[12.5px] leading-snug" style={{ color: theme.muted }}>
                {fig.label}
              </div>
            </div>
          ))}
          <div className="col-span-3 flex justify-end">
            <button
              type="button"
              onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
              className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[2px] text-[14.5px] font-medium transition-opacity hover:opacity-85"
              style={{ backgroundColor: theme.text, color: theme.bg }}
            >
              <span>阅读完整实录</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 02 · 企业内网与业务工作台 (Midnight Charcoal #191820)
   Layout B: REVERSED ISO Blueprint Console — Left Schematic Crosshair Frame + Right 0px Engineering Spec Block
   ============================================================================ */
function IsoConsoleStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null)

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        backgroundImage:
          'linear-gradient(to right, rgba(242,239,230,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,239,230,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        color: theme.text,
      }}
    >
      {/* Live 2D Canvas Magnetic Repulsion Copper Dot Field */}
      <MagneticDotCanvas accentRgb="223, 148, 112" baseRgb="242, 239, 230" />

      <div className="relative z-10 w-full max-w-[1660px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-14 pb-6">
        {/* 0px Sharp ISO Console Frame — LEFT ILLUSTRATION, RIGHT SPEC SHEET */}
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top })
          }}
          onMouseLeave={() => setSpot(null)}
          className="relative grid grid-cols-12 border"
          style={{
            borderColor: theme.ruleStrong,
            backgroundColor: 'rgba(25, 24, 32, 0.78)',
            backgroundImage: spot
              ? `radial-gradient(320px circle at ${spot.x}px ${spot.y}px, rgba(223, 148, 112, 0.13), transparent 72%)`
              : undefined,
          }}
        >
          {/* Corner Registration Crosshairs */}
          <span className="pointer-events-none select-none absolute -top-2.5 -left-1.5 font-mono-tech text-[13px] opacity-45">+</span>
          <span className="pointer-events-none select-none absolute -top-2.5 -right-1.5 font-mono-tech text-[13px] opacity-45">+</span>
          <span className="pointer-events-none select-none absolute -bottom-2.5 -left-1.5 font-mono-tech text-[13px] opacity-45">+</span>
          <span className="pointer-events-none select-none absolute -bottom-2.5 -right-1.5 font-mono-tech text-[13px] opacity-45">+</span>

          {/* Top Full-Width Engineering Title Strip */}
          <div
            className="col-span-12 grid grid-cols-3 border-b font-mono-tech text-[11px] tracking-[0.12em] uppercase divide-x"
            style={{ borderColor: theme.ruleStrong, backgroundColor: theme.terminalBg }}
          >
            <div className="px-6 py-3" style={{ color: theme.accent, borderColor: theme.rule }}>
              ✳ 02 / 06 · DWG-INTRA-PROD
            </div>
            <div className="px-6 py-3" style={{ color: theme.muted, borderColor: theme.rule }}>
              PENGNI · GL.INET · REEYO · MIUTENN
            </div>
            <div className="px-6 py-3 text-right" style={{ color: theme.text, borderColor: theme.rule }}>
              SAP READ-ONLY · BIG.RAT VERIFIED
            </div>
          </div>

          {/* LEFT 5 COLS: Art Plate Centered in Blueprint Viewport */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.58, delay: 0.12, ease: EASE_EDITORIAL }}
            className="col-span-5 border-r p-8 lg:p-12 flex flex-col items-center justify-center relative"
            style={{ borderColor: theme.ruleStrong }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute top-4 left-6 font-display-serif italic text-[96px] leading-none opacity-[0.06]"
            >
              02
            </span>
            <img
              src={chapter.heroPlate}
              alt={chapter.heroPlateAlt}
              draggable={false}
              className="relative z-10 block w-full max-w-[clamp(250px,24vw,410px)] aspect-square object-contain select-none pointer-events-none"
            />
            <div className="mt-4 font-mono-tech text-[10.5px] tracking-[0.16em]" style={{ color: theme.muted }}>
              AIR-GAPPED DOCKER · ZERO WRITEBACK
            </div>
          </motion.div>

          {/* RIGHT 7 COLS: Architectural Spec Copy + 3-Cell Sharp Metric Grid + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_EDITORIAL }}
            className="col-span-7 flex flex-col justify-between"
          >
            <div className="p-8 lg:p-12 space-y-5">
              <div>
                <h2 className="font-serif-cn text-[clamp(34px,3.2vw,58px)] font-semibold leading-[1.16] tracking-[-0.02em]">
                  {chapter.title}
                </h2>
                <div className="font-display-serif italic text-[clamp(21px,1.8vw,32px)] mt-1.5" style={{ color: theme.muted }}>
                  {chapter.englishTitle}
                </div>
              </div>

              <p className="text-[clamp(15.5px,1.12vw,19px)] leading-[1.85] max-w-[44ch]" style={{ color: theme.body }}>
                {chapter.oneLiner}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
                  className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14.5px] font-medium transition-opacity hover:opacity-85"
                  style={{ backgroundColor: theme.text, color: theme.bg }}
                >
                  <span>进入工程图签实录</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            {/* Bottom 3-Column 0px Metric Strip */}
            <div className="grid grid-cols-3 border-t divide-x" style={{ borderColor: theme.ruleStrong }}>
              {chapter.heroFigures.map((fig) => (
                <div key={fig.label} className="p-6 lg:px-8" style={{ borderColor: theme.rule }}>
                  <AnimatedMetricValue metric={fig} roll size="stage" />
                  <div className="text-[12px] leading-snug" style={{ color: theme.muted }}>
                    {fig.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 03 · 智能笔尖与五大中台 (French Porcelain Blue-Mist #E6ECF2)
   Layout C: FULL-STAGE INTERACTIVE SWISS BENTO PANORAMA (5 Live SaaS × M1–M5 Live Dependency Linkage!)
   ============================================================================ */
const STAGE_SAAS_PRODUCTS = [
  { id: 'aibijian', name: '智能笔尖', domain: 'aibijian.com', metric: '1.5万+ · 20W+/月', deps: ['M1', 'M2', 'M3', 'M4', 'M5'] },
  { id: 'tutu', name: '超级图图', domain: 'tutu.aismrti.com', metric: 'AI 绘图 · 异步排程', deps: ['M1', 'M2', 'M4', 'M5'] },
  { id: 'jxxy', name: '觉醒学院', domain: 'jxxy.aismrti.com', metric: '创作者课程与留存', deps: ['M1', 'M2', 'M3', 'M4'] },
  { id: 'data', name: '笔尖数据', domain: 'bijiandata.com', metric: '跨平台文章数据中心', deps: ['M1', 'M3', 'M4'] },
  { id: 'mall', name: '应用商城', domain: 'aiawaken.com', metric: 'businessId 多店铺', deps: ['M1', 'M2', 'M3', 'M4', 'M5'] },
] as const

const STAGE_MIDPLATFORMS = [
  { code: 'M1', name: '用户中心', spec: '多租户隔离' },
  { code: 'M2', name: '支付中心', spec: '三级计费状态机' },
  { code: 'M3', name: '数据中心', spec: '文章与财务流水' },
  { code: 'M4', name: 'SSO 单点', spec: 'JWE 跨 5 站令牌' },
  { code: 'M5', name: '创作网关', spec: '多模型与 APIKey' },
] as const

function SwissBentoPanoramaStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [hoveredProd, setHoveredProd] = useState<string>('aibijian')
  const activeProd = STAGE_SAAS_PRODUCTS.find((p) => p.id === hoveredProd) ?? STAGE_SAAS_PRODUCTS[0]

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        backgroundImage:
          'radial-gradient(circle at 18% 22%, rgba(255, 255, 255, 0.7) 0%, transparent 45%), radial-gradient(circle at 82% 78%, rgba(66, 107, 158, 0.14) 0%, transparent 52%)',
        color: theme.text,
      }}
    >
      <div className="relative z-10 w-full max-w-[1660px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-16 pb-6">
        {/* Top Masthead Row */}
        <div className="flex items-end justify-between gap-6 mb-5">
          <div>
            <div className="font-mono-tech text-[12px] tracking-[0.14em] mb-1.5" style={{ color: theme.accent }}>
              ✳ 03 / 06 · 3 人团队 · 1 年 0→1 商业闭环
            </div>
            <div className="flex items-baseline gap-5">
              <h2 className="font-serif-cn text-[clamp(32px,3vw,52px)] font-semibold leading-none tracking-[-0.02em]">
                {chapter.title}
              </h2>
              <span className="font-display-serif italic text-[clamp(20px,1.6vw,28px)]" style={{ color: theme.muted }}>
                {chapter.englishTitle}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
            className="group cursor-pointer inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[2px] text-[14px] font-medium transition-opacity hover:opacity-85 shrink-0"
            style={{ backgroundColor: theme.text, color: theme.bg }}
          >
            <span>查看完整架构</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Full-Stage 3-Column 0px Interactive Swiss Bento Canvas */}
        <div className="grid grid-cols-12 border bg-white/35 backdrop-blur-xs" style={{ borderColor: theme.ruleStrong }}>
          {/* Col 1..4: Nib Plate + Headline Revenue Figures */}
          <div className="col-span-4 border-r p-6 lg:p-8 flex flex-col justify-between gap-6" style={{ borderColor: theme.ruleStrong }}>
            <div className="flex items-center justify-center py-2">
              <img
                src={chapter.heroPlate}
                alt={chapter.heroPlateAlt}
                draggable={false}
                className="block w-full max-w-[clamp(180px,17vw,270px)] aspect-square object-contain select-none pointer-events-none"
              />
            </div>

            <div className="space-y-4 border-t pt-5" style={{ borderColor: theme.rule }}>
              <p className="text-[14px] leading-[1.75]" style={{ color: theme.body }}>
                {chapter.oneLiner}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                {chapter.heroFigures.slice(0, 2).map((fig) => (
                  <div key={fig.label}>
                    <AnimatedMetricValue metric={fig} roll size="detail" />
                    <div className="text-[11.5px]" style={{ color: theme.muted }}>
                      {fig.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 5..8: 5 Interactive Live SaaS Product Compartments */}
          <div className="col-span-4 border-r flex flex-col divide-y" style={{ borderColor: theme.ruleStrong }}>
            <div className="px-5 py-3 font-mono-tech text-[11px] flex items-center justify-between" style={{ backgroundColor: theme.terminalBg, borderColor: theme.rule }}>
              <span style={{ color: theme.accent }}>5 款线上 AI SAAS</span>
              <span style={{ color: theme.muted }}>悬停透视中台依赖</span>
            </div>
            {STAGE_SAAS_PRODUCTS.map((prod, idx) => {
              const active = prod.id === hoveredProd
              return (
                <button
                  key={prod.id}
                  type="button"
                  onMouseEnter={() => {
                    if (!active) {
                      hapticSound.tick(580 + idx * 45)
                      setHoveredProd(prod.id)
                    }
                  }}
                  onClick={() => setHoveredProd(prod.id)}
                  className="cursor-pointer flex-1 px-5 py-3.5 text-left flex items-center justify-between gap-3 transition-colors duration-200"
                  style={{
                    borderColor: theme.rule,
                    backgroundColor: active ? 'rgba(66, 107, 158, 0.13)' : 'transparent',
                  }}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-[10.5px]" style={{ color: theme.accent }}>
                        0{idx + 1}
                      </span>
                      <span className="font-serif-cn text-[17px] font-semibold">{prod.name}</span>
                    </div>
                    <div className="font-mono-tech text-[11px] mt-0.5" style={{ color: theme.muted }}>
                      {prod.domain}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11.5px]" style={{ color: active ? theme.text : theme.muted }}>
                      {prod.metric}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Col 9..12: Five Shared Mid-Platforms Stack (Live Highlighted!) */}
          <div className="col-span-4 flex flex-col divide-y" style={{ borderColor: theme.ruleStrong }}>
            <div className="px-5 py-3 font-mono-tech text-[11px] flex items-center justify-between" style={{ backgroundColor: theme.terminalBg, borderColor: theme.rule }}>
              <span style={{ color: theme.accent }}>五大共享中台 · SDK 100%</span>
              <span style={{ color: theme.text }}>{activeProd.name} ({activeProd.deps.length}/5)</span>
            </div>
            {STAGE_MIDPLATFORMS.map((mp) => {
              const linked = (activeProd.deps as readonly string[]).includes(mp.code)
              return (
                <div
                  key={mp.code}
                  className="relative flex-1 px-5 py-3.5 flex items-center justify-between transition-all duration-250"
                  style={{
                    borderColor: theme.rule,
                    opacity: linked ? 1 : 0.35,
                    backgroundColor: linked ? 'rgba(66, 107, 158, 0.08)' : 'transparent',
                  }}
                >
                  {linked ? (
                    <span className="absolute left-0 inset-y-0 w-[3px]" style={{ backgroundColor: theme.accent }} />
                  ) : null}
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tech text-[11px] font-medium" style={{ color: theme.accent }}>
                        {mp.code}
                      </span>
                      <span className="font-serif-cn text-[16.5px] font-semibold">{mp.name}</span>
                    </div>
                    <div className="text-[12px] mt-0.5" style={{ color: theme.muted }}>
                      {mp.spec}
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10.5px]" style={{ color: linked ? theme.accent : theme.muted }}>
                    {linked ? 'LINKED ●' : '—'}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 04 · RAG 演进与多智能体 (Clay Sand #F6EDE4)
   Layout D: Centered Editorial Evolution Profile + Live Bayer Strata Canvas + Horizontal V1->V2->V3 Rail
   ============================================================================ */
const EVOLUTION_NODES = [
  { gen: 'V1', label: '自研全栈上线', stack: 'Go (Gin) + pgvector + Redis', desc: '双协程检索 · Rerank 门控 · PDF 命题切片' },
  { gen: 'V2', label: '果断退回零运维', stack: '飞书知识空间 + 三轨路由', desc: '对齐客户无专职 IT 的真实运维承载力' },
  { gen: 'V3', label: '单库混合桥接', stack: 'MCP / OpenAPI + 四角色盲审', desc: '硬红线熔断 · 选品准确率 30% → 60%' },
] as const

function RagEvolutionAxisStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {/* Live Topographic Bayer-Dithered Strata Canvas */}
      <ContourWaveCanvas />

      <div className="relative z-10 w-full max-w-[1620px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-16 pb-8 flex flex-col justify-between gap-7">
        {/* Top Centered Monumental Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
          className="text-center max-w-[920px] mx-auto space-y-3"
        >
          <div className="font-mono-tech text-[12px] tracking-[0.16em]" style={{ color: theme.accent }}>
            ✳ 04 / 06 · ARCHITECTURE TRADE-OFFS
          </div>
          <h2 className="font-serif-cn text-[clamp(36px,3.6vw,64px)] font-semibold leading-[1.14] tracking-[-0.02em]">
            {chapter.title}
          </h2>
          <p className="text-[clamp(15px,1.1vw,18.5px)] leading-[1.82] max-w-[56ch] mx-auto" style={{ color: theme.body }}>
            {chapter.oneLiner}
          </p>
        </motion.div>

        {/* Center Horizontal V1 -> V2 -> V3 Architectural Evolution Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.18, ease: EASE_EDITORIAL }}
          className="relative grid grid-cols-3 border-y divide-x bg-[#F6EDE4]/80 backdrop-blur-[2px]"
          style={{ borderColor: theme.ruleStrong }}
        >
          {EVOLUTION_NODES.map((node, i) => (
            <div key={node.gen} className="p-6 lg:p-8 space-y-2.5" style={{ borderColor: theme.rule }}>
              <div className="flex items-center justify-between">
                <span className="font-display-serif italic text-[32px] leading-none" style={{ color: i === 1 ? theme.accent : theme.text }}>
                  {node.gen}
                </span>
                <span className="font-mono-tech text-[11px]" style={{ color: theme.muted }}>
                  {i < 2 ? 'NEXT ──→' : 'CONVERGED ●'}
                </span>
              </div>
              <div className="font-serif-cn text-[19px] font-semibold">{node.label}</div>
              <div className="font-mono-tech text-[11.5px]" style={{ color: theme.accent }}>
                {node.stack}
              </div>
              <div className="text-[13.5px] leading-relaxed" style={{ color: theme.body }}>
                {node.desc}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Asymmetric Split: Metrics + CTA Left | Triple Mountains Plate Right */}
        <div className="grid grid-cols-12 items-center gap-8">
          <div className="col-span-8 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-10">
              {chapter.heroFigures.map((fig) => (
                <div key={fig.label}>
                  <AnimatedMetricValue metric={fig} roll size="stage" />
                  <div className="text-[12px]" style={{ color: theme.muted }}>
                    {fig.label}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
              className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14.5px] font-medium transition-opacity hover:opacity-85"
              style={{ backgroundColor: theme.text, color: theme.bg }}
            >
              <span>展开决策叠卡与演进</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="col-span-4 flex justify-end">
            <img
              src={chapter.heroPlate}
              alt={chapter.heroPlateAlt}
              draggable={false}
              className="block w-[clamp(160px,15vw,250px)] aspect-square object-contain select-none pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 05 · 独立造物与开源工具 (Botanical Sage #EEF2E8)
   Layout E: Left Botanical Pixel-Cloud + Compass Emblem | Right 4-Row Interactive Craft Hover Index
   ============================================================================ */
const STAGE_SAGE_RAMP = ['transparent', '#D4DFCC', '#B4C8A8', '#8CAA7D', '#56734B', '#354B2D']
const STAGE_CRAFTS = [
  {
    idx: '01',
    name: '豆桥 · BeanBridge',
    tag: 'Swift 5.10 · whisper.cpp',
    line: '把安克 AI 录音豆接进 Mac，按一下说话直达 Codex / 豆包',
    stat: '65 Tests · Apache-2.0',
    grid: [
      [0, 0, 2, 4, 4, 2, 0, 0],
      [0, 2, 4, 5, 5, 4, 2, 0],
      [1, 3, 4, 4, 4, 4, 3, 1],
      [0, 0, 1, 3, 3, 1, 0, 0],
    ],
  },
  {
    idx: '02',
    name: 'Agent Skills & UI Vault',
    tag: '17+ Skills · 31 UI Systems',
    line: '将审美品味与交付流程写成跨客户端 Skill 与 StillCast 发布中枢',
    stat: '31 Systems Indexed',
    grid: [
      [0, 1, 2, 3, 3, 2, 1, 0],
      [1, 3, 4, 5, 5, 4, 3, 1],
      [2, 4, 5, 4, 4, 5, 4, 2],
      [0, 1, 2, 3, 3, 2, 1, 0],
    ],
  },
  {
    idx: '03',
    name: 'SalesUp 与工程实操手册',
    tag: 'React · NestJS · Playbooks',
    line: '开源销售培养系统、中国企业双备案零遗漏手册与海外投流手册',
    stat: 'github.com/sup-lh',
    grid: [
      [0, 3, 4, 1, 1, 4, 3, 0],
      [3, 5, 3, 0, 0, 3, 5, 3],
      [3, 5, 3, 0, 0, 3, 5, 3],
      [0, 3, 4, 1, 1, 4, 3, 0],
    ],
  },
  {
    idx: '04',
    name: '马冈鹅双模态科研框架',
    tag: 'YOLO · ByteTrack · IMU',
    line: '融合顶部视觉与翼下三轴加速度计的 7×24h 活跃度量化仓库',
    stat: '7×24h Multimodal',
    grid: [
      [0, 0, 3, 4, 2, 0, 0, 0],
      [0, 3, 5, 4, 3, 2, 1, 0],
      [2, 4, 4, 3, 4, 5, 3, 1],
      [0, 1, 2, 0, 1, 2, 1, 0],
    ],
  },
] as const

function CraftIndexWallStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [hoveredIdx, setHoveredIdx] = useState(0)
  const activeCraft = STAGE_CRAFTS[hoveredIdx]

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        backgroundImage: theme.paperWash,
        color: theme.text,
      }}
    >
      <div className="relative z-10 w-full max-w-[1660px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-16 pb-6 grid grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left 5 Cols: Vertical Editorial Title + Live Morphing Pixel Cloud + Compass Plate */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
          className="col-span-5 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-3">
            <div className="font-mono-tech text-[12px] tracking-[0.14em]" style={{ color: theme.accent }}>
              ✳ 05 / 06 · BEYOND CLIENT BRIEFS
            </div>
            <h2 className="font-serif-cn text-[clamp(34px,3.2vw,58px)] font-semibold leading-[1.15] tracking-[-0.02em]">
              {chapter.title}
            </h2>
            <div className="flex items-center gap-4 pt-1">
              <span className="font-display-serif italic text-[clamp(22px,1.8vw,32px)]" style={{ color: theme.muted }}>
                {chapter.englishTitle}
              </span>
              {/* Live 8x4 Botanical Pixel Emblem morphing on row hover! */}
              <div className="inline-grid grid-cols-8 gap-[2.5px]">
                {activeCraft.grid.flatMap((row, rIdx) =>
                  row.map((val, cIdx) => (
                    <motion.span
                      key={`${rIdx}-${cIdx}`}
                      animate={{
                        scale: val === 0 ? 0.3 : 1,
                        opacity: val === 0 ? 0.08 : 1,
                        backgroundColor: val === 0 ? '#56734B' : STAGE_SAGE_RAMP[val],
                      }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24, delay: (rIdx * 3 + cIdx) * 0.01 }}
                      className="block w-[7.5px] h-[7.5px] rounded-[1px]"
                    />
                  )),
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 py-2">
            <img
              src={chapter.heroPlate}
              alt={chapter.heroPlateAlt}
              draggable={false}
              className="w-[clamp(140px,13vw,210px)] aspect-square object-contain select-none pointer-events-none shrink-0"
            />
            <p className="text-[14.5px] leading-[1.82]" style={{ color: theme.body }}>
              {chapter.oneLiner}
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
              className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14.5px] font-medium transition-opacity hover:opacity-85"
              style={{ backgroundColor: theme.text, color: theme.bg }}
            >
              <span>阅读造物与完整履历</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>

        {/* Right 7 Cols: 4-Row Interactive Editorial Index Wall */}
        <motion.div
          initial={{ opacity: 0, x: 22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.56, delay: 0.16, ease: EASE_EDITORIAL }}
          className="col-span-7 border-y divide-y"
          style={{ borderColor: theme.ruleStrong }}
        >
          {STAGE_CRAFTS.map((item, idx) => {
            const active = idx === hoveredIdx
            return (
              <button
                key={item.idx}
                type="button"
                onMouseEnter={() => {
                  if (!active) {
                    hapticSound.tick(560 + idx * 60)
                    setHoveredIdx(idx)
                  }
                }}
                onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
                className="group cursor-pointer w-full text-left py-6 px-5 transition-colors duration-200 flex items-center justify-between gap-6"
                style={{
                  borderColor: theme.rule,
                  backgroundColor: active ? 'rgba(86, 115, 75, 0.085)' : 'transparent',
                }}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-[12px]" style={{ color: theme.accent }}>
                      {item.idx}
                    </span>
                    <span className="font-serif-cn text-[clamp(19px,1.45vw,24px)] font-semibold">
                      {item.name}
                    </span>
                    <span className="font-mono-tech text-[11px] hidden xl:inline" style={{ color: theme.muted }}>
                      · {item.tag}
                    </span>
                  </div>
                  <div className="text-[13.5px] pl-7 truncate" style={{ color: theme.body }}>
                    {item.line}
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-mono-tech text-[11.5px]" style={{ color: active ? theme.accent : theme.muted }}>
                    {item.stat}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300"
                    style={{
                      transform: active ? 'translateX(4px)' : 'translateX(0px)',
                      opacity: active ? 1 : 0.35,
                      color: theme.accent,
                    }}
                  />
                </div>
              </button>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 06 · 工程克制与联络 (Obsidian Gold #18181A)
   Layout F: Classic DDB Centered Widescreen Cinema Poster —
             Monumental Manifesto Top + Brass Emblem Centered Over Topology Wave + Executive Direct Contact Footer
   ============================================================================ */
function DdbCinemaContactStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {/* WebGL1 Obsidian × Champagne-Brass Concentric Wave Shader */}
      <TopologyWaveCanvas />

      <div className="relative z-10 w-full max-w-[1660px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-22 pb-9 flex-1 flex flex-col justify-between">
        {/* Top Widescreen Monumental Typography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.1, ease: EASE_EDITORIAL }}
          className="flex items-end justify-between gap-8 border-b pb-5"
          style={{ borderColor: theme.rule }}
        >
          <div>
            <div className="font-mono-tech text-[12px] tracking-[0.16em] mb-2" style={{ color: theme.accent }}>
              ✳ 06 / 06 · RESTRAINT & DIRECT CONTACT
            </div>
            <h2 className="font-display-serif text-[clamp(34px,4.2vw,72px)] leading-[0.98] tracking-[-0.02em]">
              Less Hype. <span className="italic" style={{ color: theme.accent }}>More Systems That Ship.</span>
            </h2>
          </div>
          <div className="hidden xl:block text-right font-serif-cn text-[22px] font-semibold opacity-90 shrink-0">
            {chapter.title}
          </div>
        </motion.div>

        {/* Center Cinema Focal Emblem + Poised Open-To-Talk Statement */}
        <div className="my-auto grid grid-cols-12 gap-10 items-center py-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_EDITORIAL }}
            className="col-span-5 flex items-center justify-center"
          >
            <img
              src={chapter.heroPlate}
              alt={chapter.heroPlateAlt}
              draggable={false}
              className="block w-full max-w-[clamp(240px,24vw,410px)] aspect-square object-contain select-none pointer-events-none"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_EDITORIAL }}
            className="col-span-7 space-y-6"
          >
            <p className="font-serif-cn text-[clamp(22px,2vw,34px)] leading-[1.52] [text-wrap:balance]">
              {chapter.oneLiner}
            </p>

            <div className="grid grid-cols-3 gap-6 pt-5 border-t max-w-[680px]" style={{ borderColor: theme.rule }}>
              {chapter.heroFigures.map((fig) => (
                <div key={fig.label}>
                  <AnimatedMetricValue metric={fig} roll size="stage" />
                  <div className="text-[12px]" style={{ color: theme.muted }}>
                    {fig.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
                className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14.5px] font-medium transition-opacity hover:opacity-85"
                style={{ backgroundColor: theme.text, color: theme.bg }}
              >
                <span>阅读四条工程判断与宣言板</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>

              <ParticleCopyButton
                textToCopy="suplin00001@gmail.com"
                idleLabel="suplin00001@gmail.com"
                copiedLabel="已复制邮箱 ✓"
                accentColor={theme.accent}
                textColor={theme.text}
                borderColor={theme.ruleStrong}
              />
            </div>
          </motion.div>
        </div>

        {/* Quiet Bottom Colophon Line */}
        <div className="flex items-center justify-between pt-4 border-t font-mono-tech text-[11.5px]" style={{ borderColor: theme.rule, color: theme.muted }}>
          <span>林辉 · LOWKII · 深圳</span>
          <span>继续轻滚查看 3D 六联展墙 ↓</span>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   DISPATCHER: Six Completely Distinct Editorial Stage Architectures
   ============================================================================ */
export function ChapterStageDispatcher(props: StageProps) {
  switch (props.chapter.id) {
    case 'fde-engine':
      return <DeliveryBroadsheetStage {...props} />
    case 'enterprise-private-ai':
      return <IsoConsoleStage {...props} />
    case 'smart-nib-matrix':
      return <SwissBentoPanoramaStage {...props} />
    case 'rag-multi-agent':
      return <RagEvolutionAxisStage {...props} />
    case 'independent-craft':
      return <CraftIndexWallStage {...props} />
    case 'builder-manifesto':
      return <DdbCinemaContactStage {...props} />
    default:
      return <DeliveryBroadsheetStage {...props} />
  }
}
