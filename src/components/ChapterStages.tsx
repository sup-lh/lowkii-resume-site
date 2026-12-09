import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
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
   Anti-micro-text decision: Replaced cramped 11.5px ruler bar & parentheses
   with a clean toggleable bottom 3-figure ledger (核心大盘 ⇄ 增长复利) so
   NDR 106.65% & +240% become 44px serif headlines instead of tiny captions!
   ============================================================================ */
const STAGE01_LEDGER_MODES = [
  {
    id: 'core',
    label: '核心大盘',
    figures: [
      { value: '1→9', unit: '人', label: '广深 FDE 认证梯队' },
      { value: '142', unit: '家', label: '866 万 ARR 老客盘' },
      { value: '91.8', unit: '%', label: '售前派单有效留痕' },
    ],
  },
  {
    id: 'growth',
    label: '增长与复用',
    figures: [
      { value: '106.65', unit: '%', label: 'Q4 实际净留存 NDR' },
      { value: '+240', unit: '%', label: '区域 AI 日消耗跃升' },
      { value: '58', unit: '套', label: '标准复刻演示弹药' },
    ],
  },
] as const

function DeliveryBroadsheetStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [ledgerIdx, setLedgerIdx] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 })
  const py = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 })
  const artX = useTransform(px, (v) => v * 14)
  const artY = useTransform(py, (v) => v * 10)

  const activeLedger = STAGE01_LEDGER_MODES[ledgerIdx]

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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] w-[52vw] h-[52vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(204, 120, 92, 0.13) 0%, rgba(255, 227, 130, 0.08) 38%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-22 pb-9 flex-1 flex flex-col justify-between">
        {/* Clean 3-Tier Broadsheet Upper Stage */}
        <div className="grid grid-cols-12 gap-10 lg:gap-14 items-center my-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_EDITORIAL }}
            className="col-span-7 space-y-6"
          >
            <div className="font-mono-tech text-[13px] tracking-[0.14em]" style={{ color: theme.accent }}>
              01
            </div>

            <h2 className="font-serif-cn text-[clamp(42px,4.2vw,78px)] font-semibold leading-[1.12] tracking-[-0.025em]">
              {chapter.title}
            </h2>

            <p className="text-[clamp(17px,1.25vw,21px)] leading-[1.85] max-w-[44ch] [text-wrap:balance]" style={{ color: theme.body }}>
              {chapter.oneLiner}
            </p>

            {/* Interactive Ledger Switcher — promotes NDR & +240% out of micro-text into headline figures! */}
            <div className="pt-2 inline-flex items-center gap-1 border p-1" style={{ borderColor: theme.ruleStrong, backgroundColor: 'rgba(250,249,245,0.7)' }}>
              {STAGE01_LEDGER_MODES.map((m, idx) => {
                const active = idx === ledgerIdx
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      hapticSound.tick(580 + idx * 80)
                      setLedgerIdx(idx)
                    }}
                    className="relative cursor-pointer px-4 py-1.5 text-[13px] transition-colors"
                    style={{ color: active ? theme.bg : theme.muted }}
                  >
                    {active ? (
                      <motion.span
                        layoutId="stage01-ledger-pill"
                        transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                        className="absolute inset-0"
                        style={{ backgroundColor: theme.text }}
                      />
                    ) : null}
                    <span className="relative z-10">{m.label}</span>
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* Right Framed Art Plate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.62, delay: 0.16, ease: EASE_EDITORIAL }}
            style={{ x: artX, y: artY }}
            className="col-span-5 relative flex items-center justify-center will-change-transform"
          >
            <div className="relative p-7 lg:p-11 border" style={{ borderColor: theme.rule, backgroundColor: 'rgba(250, 249, 245, 0.78)' }}>
              <span className="pointer-events-none select-none absolute -top-2.5 -left-1.5 font-mono-tech text-[12px] opacity-35">+</span>
              <span className="pointer-events-none select-none absolute -top-2.5 -right-1.5 font-mono-tech text-[12px] opacity-35">+</span>
              <span className="pointer-events-none select-none absolute -bottom-2.5 -left-1.5 font-mono-tech text-[12px] opacity-35">+</span>
              <span className="pointer-events-none select-none absolute -bottom-2.5 -right-1.5 font-mono-tech text-[12px] opacity-35">+</span>
              <img
                src={chapter.heroPlate}
                alt={chapter.heroPlateAlt}
                draggable={false}
                className="block w-full max-w-[clamp(270px,25vw,440px)] aspect-square object-contain select-none pointer-events-none"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom Full-Bleed Architectural 4-Column Hairline Ledger */}
        <motion.div
          key={activeLedger.id}
          initial={{ opacity: 0.65, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
          className="grid grid-cols-12 border-t pt-6 items-center gap-6"
          style={{ borderColor: theme.ruleStrong }}
        >
          {activeLedger.figures.map((fig) => (
            <div key={fig.label} className="col-span-3">
              <AnimatedMetricValue metric={fig} roll size="stage" />
              <div className="text-[13.5px] leading-snug" style={{ color: theme.muted }}>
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
   Anti-micro-text decision: Replaced all 4 strips of 10.5px ALL-CAPS English specs
   with an interactive 4-Client Live Case Inspector — clicking each client swaps the
   left hand-inked plate (`priv-01..04.webp`), summary, and large headline metrics!
   ============================================================================ */
const STAGE02_CASES = [
  {
    id: 'pengni',
    name: '澎尼科技',
    plate: '/illustrations/priv-01.webp',
    summary: '把高延迟云端流程沉回内网 Docker Dify，接豆包工作伙伴与异步 PDF 审批，只在关键节点调 AI。',
    metrics: [
      { value: '156', label: '内网 AI 峰值月活' },
      { value: '68.43', unit: '%', label: '实际消耗率' },
      { value: 'Docker', label: '内网隔离部署' },
    ],
  },
  {
    id: 'glinet',
    name: '广联智通',
    plate: '/illustrations/priv-02.webp',
    summary: '用双端自建应用 + Python 中转打通 500+ 人钉钉与飞书审批，配套 SAP 只读对账严禁写回 ERP。',
    metrics: [
      { value: '616', label: '跨生态套件月活' },
      { value: '500+', unit: '人', label: '双向审批覆盖' },
      { value: '只读', label: '代码层防写回' },
    ],
  },
  {
    id: 'finance',
    name: '多模态财税',
    plate: '/illustrations/priv-03.webp',
    summary: '以原生多模态加发票查重池做成 1 小时复刻套件落地 5+ 企业，并完成莎诺 199 表零损迁移。',
    metrics: [
      { value: '99.5', unit: '%', label: '柯达尔消耗率' },
      { value: '199', unit: '张', label: '莎诺零损迁表' },
      { value: '2m49s', label: 'A888 返图实测' },
    ],
  },
  {
    id: 'workbench',
    name: 'Reeyo & Miutenn',
    plate: '/illustrations/priv-04.webp',
    summary: '自研两套生产级业务工作台：Reeyo 用 big.Rat 锁死经营财务口径，Miutenn 跑通 Meta API v25.0 赛马中控。',
    metrics: [
      { value: '10/10', label: 'Meta API 实测绿灯' },
      { value: 'big.Rat', label: '零幻觉财务核算' },
      { value: '100', unit: '%', label: '翰林消耗闭环' },
    ],
  },
] as const

function IsoConsoleStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [caseIdx, setCaseIdx] = useState(0)
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null)
  const activeCase = STAGE02_CASES[caseIdx]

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
      <MagneticDotCanvas accentRgb="223, 148, 112" baseRgb="242, 239, 230" />

      <div className="relative z-10 w-full max-w-[1660px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-14 pb-6">
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top })
          }}
          onMouseLeave={() => setSpot(null)}
          className="relative grid grid-cols-12 border"
          style={{
            borderColor: theme.ruleStrong,
            backgroundColor: 'rgba(25, 24, 32, 0.80)',
            backgroundImage: spot
              ? `radial-gradient(320px circle at ${spot.x}px ${spot.y}px, rgba(223, 148, 112, 0.14), transparent 72%)`
              : undefined,
          }}
        >
          <span className="pointer-events-none select-none absolute -top-2.5 -left-1.5 font-mono-tech text-[13px] opacity-45">+</span>
          <span className="pointer-events-none select-none absolute -top-2.5 -right-1.5 font-mono-tech text-[13px] opacity-45">+</span>
          <span className="pointer-events-none select-none absolute -bottom-2.5 -left-1.5 font-mono-tech text-[13px] opacity-45">+</span>
          <span className="pointer-events-none select-none absolute -bottom-2.5 -right-1.5 font-mono-tech text-[13px] opacity-45">+</span>

          {/* Top Interactive 4-Client Tab Strip (Replaces dense 10.5px English spec clutter!) */}
          <div
            className="col-span-12 grid grid-cols-4 border-b divide-x"
            style={{ borderColor: theme.ruleStrong, backgroundColor: theme.terminalBg }}
          >
            {STAGE02_CASES.map((c, idx) => {
              const active = idx === caseIdx
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    hapticSound.tick(540 + idx * 65)
                    setCaseIdx(idx)
                  }}
                  className="relative cursor-pointer px-6 py-3.5 text-left text-[13.5px] transition-colors flex items-center justify-between"
                  style={{
                    borderColor: theme.rule,
                    color: active ? theme.text : theme.muted,
                    backgroundColor: active ? 'rgba(223, 148, 112, 0.08)' : 'transparent',
                  }}
                >
                  <span className={active ? 'font-medium' : ''}>{c.name}</span>
                  <span className="font-mono-tech text-[11px]" style={{ color: active ? theme.accent : theme.muted }}>
                    0{idx + 1}
                  </span>
                  {active ? (
                    <motion.span
                      layoutId="stage02-case-ridge"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[2px]"
                      style={{ backgroundColor: theme.accent }}
                    />
                  ) : null}
                </button>
              )
            })}
          </div>

          {/* LEFT 5 COLS: Live Switching Client Plate (`priv-01..04.webp`) */}
          <div
            className="col-span-5 border-r p-8 lg:p-12 flex items-center justify-center relative"
            style={{ borderColor: theme.ruleStrong }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute top-4 left-6 font-display-serif italic text-[96px] leading-none opacity-[0.06]"
            >
              02
            </span>
            <AnimatePresence mode="wait">
              <motion.img
                key={activeCase.id}
                src={activeCase.plate}
                alt={activeCase.name}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                draggable={false}
                className="relative z-10 block w-full max-w-[clamp(250px,24vw,400px)] aspect-square object-contain select-none pointer-events-none"
              />
            </AnimatePresence>
          </div>

          {/* RIGHT 7 COLS: Focused Title + Live Case Story + 3 Large Figures */}
          <div className="col-span-7 flex flex-col justify-between">
            <div className="p-8 lg:p-12 space-y-6">
              <h2 className="font-serif-cn text-[clamp(36px,3.4vw,60px)] font-semibold leading-[1.14] tracking-[-0.02em]">
                {chapter.title}
              </h2>

              <AnimatePresence mode="wait">
                <motion.p
                  key={activeCase.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="text-[clamp(16.5px,1.2vw,20px)] leading-[1.85] max-w-[40ch] min-h-[76px]"
                  style={{ color: theme.body }}
                >
                  {activeCase.summary}
                </motion.p>
              </AnimatePresence>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
                  className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14.5px] font-medium transition-opacity hover:opacity-85"
                  style={{ backgroundColor: theme.text, color: theme.bg }}
                >
                  <span>进入完整工程图签</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 border-t divide-x" style={{ borderColor: theme.ruleStrong }}>
              {activeCase.metrics.map((fig) => (
                <div key={`${activeCase.id}-${fig.label}`} className="p-6 lg:px-8" style={{ borderColor: theme.rule }}>
                  <AnimatedMetricValue metric={fig} roll size="stage" />
                  <div className="text-[13px] leading-snug" style={{ color: theme.muted }}>
                    {fig.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 03 · 智能笔尖与五大中台 (French Porcelain Blue-Mist #E6ECF2)
   Anti-micro-text decision: Collapsed 25 micro-text cells into progressive focus!
   Middle 5 product rows show ONLY clean product names; hovering any product unfolds
   its domain + story cleanly in the left focal column & highlights M1-M5 without
   repeating `LINKED` 5 times!
   ============================================================================ */
const STAGE_SAAS_PRODUCTS = [
  {
    id: 'aibijian',
    name: '智能笔尖',
    domain: 'aibijian.com',
    story: '打通选题、写作、配图、排版到多平台分发，单篇成稿压进 1 分钟，沉淀 1.5 万+ 注册与 20W+/月主营收。',
    deps: ['M1', 'M2', 'M3', 'M4', 'M5'],
  },
  {
    id: 'tutu',
    name: '超级图图',
    domain: 'tutu.aismrti.com',
    story: 'AI 图像创作平台，负责提示工程编排、RocketMQ 异步绘图排程与版权校验闭环。',
    deps: ['M1', 'M2', 'M4', 'M5'],
  },
  {
    id: 'jxxy',
    name: '觉醒学院',
    domain: 'jxxy.aismrti.com',
    story: '面向自媒体创作者的体系化内容课程平台，复用中台账号、支付与留存数据。',
    deps: ['M1', 'M2', 'M3', 'M4'],
  },
  {
    id: 'data',
    name: '笔尖数据',
    domain: 'bijiandata.com',
    story: '跨平台媒体文章与爆款数据中心，反哺主站选题与创作者决策。',
    deps: ['M1', 'M3', 'M4'],
  },
  {
    id: 'mall',
    name: '应用商城',
    domain: 'aiawaken.com',
    story: '依托 businessId 多租户隔离模型，支持单账号多店铺、多应用与三级分销结算。',
    deps: ['M1', 'M2', 'M3', 'M4', 'M5'],
  },
] as const

const STAGE_MIDPLATFORMS = [
  { code: 'M1', name: '用户中心', spec: 'businessId 多租户隔离' },
  { code: 'M2', name: '支付中心', spec: '三级计费严格状态机' },
  { code: 'M3', name: '数据中心', spec: '跨站文章与财务流水' },
  { code: 'M4', name: 'SSO 单点', spec: 'JWE 跨五站统一令牌' },
  { code: 'M5', name: '创作网关', spec: '多模型管控 · B 端 APIKey' },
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
          'radial-gradient(circle at 18% 22%, rgba(255, 255, 255, 0.72) 0%, transparent 45%), radial-gradient(circle at 82% 78%, rgba(66, 107, 158, 0.14) 0%, transparent 52%)',
        color: theme.text,
      }}
    >
      <div className="relative z-10 w-full max-w-[1660px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-16 pb-6">
        <div className="flex items-end justify-between gap-6 mb-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[13px] tracking-[0.14em]" style={{ color: theme.accent }}>
              03
            </div>
            <h2 className="font-serif-cn text-[clamp(34px,3.2vw,54px)] font-semibold leading-none tracking-[-0.02em]">
              {chapter.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
            className="group cursor-pointer inline-flex items-center gap-2.5 px-5 py-3 rounded-[2px] text-[14px] font-medium transition-opacity hover:opacity-85 shrink-0"
            style={{ backgroundColor: theme.text, color: theme.bg }}
          >
            <span>查看完整架构</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Clean Progressive-Focus 3-Column Bento Canvas */}
        <div className="grid grid-cols-12 border bg-white/40 backdrop-blur-xs" style={{ borderColor: theme.ruleStrong }}>
          {/* Col 1..5: Focal Product Inspector (Nib Plate + Selected Product Story + Revenue Anchor) */}
          <div className="col-span-5 border-r p-7 lg:p-9 flex flex-col justify-between gap-6" style={{ borderColor: theme.ruleStrong }}>
            <div className="flex items-center justify-center py-2">
              <img
                src={chapter.heroPlate}
                alt={chapter.heroPlateAlt}
                draggable={false}
                className="block w-full max-w-[clamp(175px,16vw,250px)] aspect-square object-contain select-none pointer-events-none"
              />
            </div>

            <div className="space-y-4 border-t pt-5" style={{ borderColor: theme.rule }}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-serif-cn text-[22px] font-semibold">{activeProd.name}</span>
                <span className="font-mono-tech text-[12.5px]" style={{ color: theme.accent }}>
                  {activeProd.domain}
                </span>
              </div>
              <p className="text-[15px] leading-[1.8] min-h-[82px]" style={{ color: theme.body }}>
                {activeProd.story}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t" style={{ borderColor: theme.rule }}>
                {chapter.heroFigures.slice(0, 2).map((fig) => (
                  <div key={fig.label}>
                    <AnimatedMetricValue metric={fig} roll size="detail" />
                    <div className="text-[12.5px]" style={{ color: theme.muted }}>
                      {fig.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 6..8: Quiet 5-Product Selector (Zero micro-text clutter at rest!) */}
          <div className="col-span-3 border-r flex flex-col divide-y" style={{ borderColor: theme.ruleStrong }}>
            <div className="px-6 py-3.5 text-[13px] font-medium" style={{ backgroundColor: theme.terminalBg, borderColor: theme.rule, color: theme.muted }}>
              五款线上产品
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
                  className="cursor-pointer flex-1 px-6 py-4 text-left flex items-center justify-between transition-colors duration-200"
                  style={{
                    borderColor: theme.rule,
                    backgroundColor: active ? 'rgba(66, 107, 158, 0.14)' : 'transparent',
                  }}
                >
                  <span className="font-serif-cn text-[19px] font-semibold">{prod.name}</span>
                  <span
                    className="w-2 h-2 rounded-full transition-opacity"
                    style={{ backgroundColor: theme.accent, opacity: active ? 1 : 0 }}
                  />
                </button>
              )
            })}
          </div>

          {/* Col 9..12: Five Shared Mid-Platforms (Visual bar = Linked; spec reveals only on linked rows!) */}
          <div className="col-span-4 flex flex-col divide-y" style={{ borderColor: theme.ruleStrong }}>
            <div className="px-6 py-3.5 text-[13px] font-medium flex items-center justify-between" style={{ backgroundColor: theme.terminalBg, borderColor: theme.rule }}>
              <span style={{ color: theme.muted }}>五大共享中台</span>
              <span style={{ color: theme.accent }}>
                {activeProd.name} · {activeProd.deps.length}/5
              </span>
            </div>
            {STAGE_MIDPLATFORMS.map((mp) => {
              const linked = (activeProd.deps as readonly string[]).includes(mp.code)
              return (
                <div
                  key={mp.code}
                  className="relative flex-1 px-6 py-4 flex flex-col justify-center transition-all duration-250"
                  style={{
                    borderColor: theme.rule,
                    opacity: linked ? 1 : 0.3,
                    backgroundColor: linked ? 'rgba(66, 107, 158, 0.08)' : 'transparent',
                  }}
                >
                  {linked ? (
                    <span className="absolute left-0 inset-y-0 w-[3px]" style={{ backgroundColor: theme.accent }} />
                  ) : null}
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tech text-[12px] font-medium" style={{ color: theme.accent }}>
                      {mp.code}
                    </span>
                    <span className="font-serif-cn text-[18px] font-semibold">{mp.name}</span>
                  </div>
                  {linked ? (
                    <div className="text-[13px] mt-1 pl-7" style={{ color: theme.body }}>
                      {mp.spec}
                    </div>
                  ) : null}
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
   Anti-micro-text decision: Replaced 12 tiny labels (`NEXT ──→`, small stack tags)
   with an interactive V1 / V2 / V3 Focus Track — clicking/hovering expands crisp
   16px narrative & switches the corresponding hand-inked plate (`rag-01..03`)!
   ============================================================================ */
const EVOLUTION_NODES = [
  {
    gen: 'V1',
    label: 'Go + pgvector 自研上线',
    plate: '/illustrations/rag-01.webp',
    detail: '独立交付 ai.bailuclub.com，落地查询改写、向量与联网双协程检索、Rerank 门控与 PDF 语义命题切片。',
  },
  {
    gen: 'V2',
    label: '主动退回零运维生态',
    plate: '/illustrations/rag-02.webp',
    detail: '客户无专职 IT，果断停掉自研服务迁至飞书知识空间 + 三轨意图路由，对齐组织真实承载力。',
  },
  {
    gen: 'V3',
    label: '混合桥接与多智能体',
    plate: '/illustrations/rag-03.webp',
    detail: '单库复用 + MCP 桥接补齐边界；跨境选品引入硬红线熔断与四角色圆桌盲审，准确率翻倍至 60%。',
  },
] as const

function RagEvolutionAxisStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [activeGen, setActiveGen] = useState(1)
  const node = EVOLUTION_NODES[activeGen]

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      <ContourWaveCanvas />

      <div className="relative z-10 w-full max-w-[1620px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-16 pb-9 flex flex-col justify-between gap-8">
        {/* Centered Clean Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
          className="text-center max-w-[860px] mx-auto space-y-3"
        >
          <div className="font-mono-tech text-[13px] tracking-[0.14em]" style={{ color: theme.accent }}>
            04
          </div>
          <h2 className="font-serif-cn text-[clamp(38px,3.8vw,66px)] font-semibold leading-[1.14] tracking-[-0.02em]">
            {chapter.title}
          </h2>
        </motion.div>

        {/* Interactive 3-Generation Stepper Rail + Focused 16px Detail Panel */}
        <div className="border bg-[#F6EDE4]/84 backdrop-blur-[2px]" style={{ borderColor: theme.ruleStrong }}>
          <div className="grid grid-cols-3 border-b divide-x" style={{ borderColor: theme.ruleStrong }}>
            {EVOLUTION_NODES.map((item, idx) => {
              const active = idx === activeGen
              return (
                <button
                  key={item.gen}
                  type="button"
                  onMouseEnter={() => {
                    if (!active) {
                      hapticSound.tick(540 + idx * 70)
                      setActiveGen(idx)
                    }
                  }}
                  onClick={() => setActiveGen(idx)}
                  className="relative cursor-pointer px-7 py-5 text-left flex items-baseline gap-4 transition-colors"
                  style={{
                    borderColor: theme.rule,
                    backgroundColor: active ? 'rgba(198, 102, 66, 0.08)' : 'transparent',
                    opacity: active ? 1 : 0.58,
                  }}
                >
                  <span
                    className="font-display-serif italic text-[36px] leading-none"
                    style={{ color: active ? theme.accent : theme.text }}
                  >
                    {item.gen}
                  </span>
                  <span className="font-serif-cn text-[19px] font-semibold">{item.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="stage04-gen-ridge"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[2px]"
                      style={{ backgroundColor: theme.accent }}
                    />
                  ) : null}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-12 items-center gap-8 px-8 py-6">
            <div className="col-span-8 space-y-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={node.gen}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="text-[clamp(17px,1.25vw,21px)] leading-[1.82] max-w-[44ch]"
                  style={{ color: theme.text }}
                >
                  {node.detail}
                </motion.p>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-10 pt-2">
                {chapter.heroFigures.map((fig) => (
                  <div key={fig.label}>
                    <AnimatedMetricValue metric={fig} roll size="stage" />
                    <div className="text-[13px]" style={{ color: theme.muted }}>
                      {fig.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-4 flex flex-col items-end justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.img
                  key={node.gen}
                  src={node.plate}
                  alt={node.label}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                  draggable={false}
                  className="block w-[clamp(165px,15vw,240px)] aspect-square object-contain select-none pointer-events-none"
                />
              </AnimatePresence>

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
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 05 · 独立造物与开源工具 (Botanical Sage #EEF2E8)
   Anti-micro-text decision: Stripped all 16 lines of cramped 11px subtitles from
   the right 4-row index! Right side is now a pure gallery directory (number + title);
   hovering any row showcases its full illustration (`chron-01..04`) + 16px story on the left!
   ============================================================================ */
const STAGE_SAGE_RAMP = ['transparent', '#D4DFCC', '#B4C8A8', '#8CAA7D', '#56734B', '#354B2D']
const STAGE_CRAFTS = [
  {
    idx: '01',
    name: '豆桥 · BeanBridge',
    plate: '/illustrations/chron-01.webp',
    line: 'Swift 5.10 + whisper.cpp 随身语音键：把安克 AI 录音豆接进 Mac，按一下说话直达 Codex / 豆包（65 项测试 · Apache-2.0）。',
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
    plate: '/illustrations/chron-02.webp',
    line: '17+ 生产级渐进披露 Skills × 31 套界面范式总库，配套 StillCast 本地多平台视频发布中枢。',
    grid: [
      [0, 1, 2, 3, 3, 2, 1, 0],
      [1, 3, 4, 5, 5, 4, 3, 1],
      [2, 4, 5, 4, 4, 5, 4, 2],
      [0, 1, 2, 3, 3, 2, 1, 0],
    ],
  },
  {
    idx: '03',
    name: 'SalesUp 与开源手册',
    plate: '/illustrations/chron-03.webp',
    line: '开源销售培养系统 github.com/sup-lh/salesup，同步沉淀中国企业双备案与海外投流两部零遗漏实操手册。',
    grid: [
      [0, 3, 4, 1, 1, 4, 3, 0],
      [3, 5, 3, 0, 0, 3, 5, 3],
      [3, 5, 3, 0, 0, 3, 5, 3],
      [0, 3, 4, 1, 1, 4, 3, 0],
    ],
  },
  {
    idx: '04',
    name: '马冈鹅双模态科研',
    plate: '/illustrations/chron-04.webp',
    line: '融合顶部视觉（YOLO + 双色颈环 + ByteTrack）与翼下三轴加速度计，构建 7×24h 活跃度可复现科研仓库。',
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
      <div className="relative z-10 w-full max-w-[1660px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-16 pb-6 grid grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left 6 Cols: Live Showcase Pedestal (Title + Pixel Emblem + Switching Plate + 16px Story) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
          className="col-span-6 space-y-6"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <span className="font-mono-tech text-[13px] tracking-[0.14em]" style={{ color: theme.accent }}>
                05
              </span>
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

            <h2 className="font-serif-cn text-[clamp(36px,3.5vw,60px)] font-semibold leading-[1.14] tracking-[-0.02em]">
              {chapter.title}
            </h2>
          </div>

          <div className="flex items-center gap-7 py-2">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeCraft.idx}
                src={activeCraft.plate}
                alt={activeCraft.name}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                draggable={false}
                className="w-[clamp(160px,15vw,230px)] aspect-square object-contain select-none pointer-events-none shrink-0"
              />
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeCraft.idx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                className="text-[16px] leading-[1.85]"
                style={{ color: theme.body }}
              >
                {activeCraft.line}
              </motion.p>
            </AnimatePresence>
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

        {/* Right 6 Cols: Pure Ultra-Clean Gallery Directory (Zero 11px micro-text!) */}
        <motion.div
          initial={{ opacity: 0, x: 22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.56, delay: 0.16, ease: EASE_EDITORIAL }}
          className="col-span-6 border-y divide-y"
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
                className="group cursor-pointer w-full text-left py-7 px-5 transition-colors duration-200 flex items-center justify-between gap-6"
                style={{
                  borderColor: theme.rule,
                  backgroundColor: active ? 'rgba(86, 115, 75, 0.09)' : 'transparent',
                }}
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono-tech text-[13px]" style={{ color: theme.accent }}>
                    {item.idx}
                  </span>
                  <span className="font-serif-cn text-[clamp(22px,1.8vw,30px)] font-semibold">
                    {item.name}
                  </span>
                </div>

                <ArrowRight
                  className="w-5 h-5 shrink-0 transition-transform duration-300"
                  style={{
                    transform: active ? 'translateX(4px)' : 'translateX(0px)',
                    opacity: active ? 1 : 0.3,
                    color: theme.accent,
                  }}
                />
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
   Anti-micro-text decision: Replaced the 3 weak filler figures (`04条 / 深圳 / llms`)
   and bottom scroll hint with an interactive 4-Principle Aphorism Switcher that
   swaps the brass illustration (`manif-01..04.webp`) right over the WebGL waves!
   ============================================================================ */
function DdbCinemaContactStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [pIdx, setPIdx] = useState(0)
  const activePrinciple = chapter.records[pIdx]

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      <TopologyWaveCanvas />

      <div className="relative z-10 w-full max-w-[1660px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-22 pb-10 flex-1 flex flex-col justify-between">
        {/* Top Monumental Display Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.1, ease: EASE_EDITORIAL }}
          className="flex items-end justify-between gap-8 border-b pb-5"
          style={{ borderColor: theme.rule }}
        >
          <h2 className="font-display-serif text-[clamp(36px,4.3vw,74px)] leading-[0.98] tracking-[-0.02em]">
            Less Hype. <span className="italic" style={{ color: theme.accent }}>More Systems That Ship.</span>
          </h2>
          <div className="hidden xl:block font-mono-tech text-[13px] tracking-[0.14em]" style={{ color: theme.accent }}>
            06
          </div>
        </motion.div>

        {/* Center: Live Switching Brass Emblem + Principle Aphorism + Direct Conversion */}
        <div className="my-auto grid grid-cols-12 gap-10 items-center py-4">
          <div className="col-span-5 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={activePrinciple.heading}
                src={activePrinciple.illustration}
                alt={activePrinciple.illustrationAlt}
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                draggable={false}
                className="block w-full max-w-[clamp(240px,24vw,400px)] aspect-square object-contain select-none pointer-events-none"
              />
            </AnimatePresence>
          </div>

          <div className="col-span-7 space-y-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePrinciple.heading}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="space-y-4 min-h-[130px]"
              >
                <div className="font-serif-cn text-[clamp(28px,2.7vw,44px)] font-semibold leading-[1.24]">
                  {activePrinciple.heading}
                </div>
                <p className="text-[clamp(16px,1.15vw,19px)] leading-[1.82] max-w-[46ch]" style={{ color: theme.body }}>
                  {chapter.oneLiner}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Interactive 4-Principle Selector Tabs (Zero filler numbers!) */}
            <div className="grid grid-cols-4 border-t pt-4 gap-3" style={{ borderColor: theme.rule }}>
              {chapter.records.map((rec, idx) => {
                const active = idx === pIdx
                return (
                  <button
                    key={rec.indexTag}
                    type="button"
                    onClick={() => {
                      hapticSound.tick(520 + idx * 70)
                      setPIdx(idx)
                    }}
                    className="cursor-pointer text-left py-2 transition-opacity"
                    style={{ opacity: active ? 1 : 0.45 }}
                  >
                    <div className="font-mono-tech text-[11px] mb-1" style={{ color: theme.accent }}>
                      0{idx + 1}
                    </div>
                    <div className="text-[14px] font-medium">{rec.indexTag}</div>
                  </button>
                )
              })}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
                className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14.5px] font-medium transition-opacity hover:opacity-85"
                style={{ backgroundColor: theme.text, color: theme.bg }}
              >
                <span>打开宣言板与四条判断</span>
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
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   DISPATCHER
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
