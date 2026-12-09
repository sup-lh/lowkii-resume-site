import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { EditorialChapter } from '../data/editorialChapters'
import type { RevealOrigin } from '../App'
import { AnimatedMetricValue } from './AnimatedMetricValue'
import { MagneticDotCanvas } from './vault/MagneticDotCanvas'
import { ContourWaveCanvas } from './vault/ContourWaveCanvas'
import { ParticleCopyButton } from './vault/ParticleCopyButton'
import {
  CraftSpecimenInstrument,
  EnterpriseTopologyInstrument,
  FdeEngineInstrument,
  RagEvolutionInstrument,
  SaasBusInstrument,
} from './StageInstruments'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface StageProps {
  chapter: EditorialChapter
  onOpenChapter: (slug: string, origin?: RevealOrigin) => void
}

/* ============================================================================
   STAGE 01 · 交付引擎与数字同事 (Warm Bone #FAF9F5)
   Tight, full-height 12-col broadsheet pairing editorial copy + live FDE Telemetry Rig
   Zero cartoon bitmaps, zero empty middle gap!
   ============================================================================ */
const STAGE01_LEDGER_MODES = [
  {
    id: 'core' as const,
    label: '一线与梯队',
    figures: [
      { value: '39', unit: '项', label: '一线亲自主笔实战案例' },
      { value: '1→9', unit: '人', label: '亲手带教梯队（11/11 持证）' },
      { value: '91.8', unit: '%', label: '跨角色派单官方有效留痕' },
    ],
  },
  {
    id: 'growth' as const,
    label: '放大与结果',
    figures: [
      { value: '106.65', unit: '%', label: '142 家老客盘实际 NDR' },
      { value: '+240', unit: '%', label: '区域 AI 日消耗 8.8万→30万' },
      { value: '58', unit: '套', label: '单客复盘抽离的标准套件' },
    ],
  },
] as const

function DeliveryBroadsheetStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [ledgerIdx, setLedgerIdx] = useState(0)
  const activeLedger = STAGE01_LEDGER_MODES[ledgerIdx]

  return (
    <div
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
        className="pointer-events-none absolute -top-24 right-[-6%] w-[48vw] h-[48vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(204, 120, 92, 0.11) 0%, rgba(255, 227, 130, 0.06) 40%, transparent 72%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-6">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: EASE_EDITORIAL }}
            className="col-span-6 space-y-6"
          >
            <div className="font-mono-tech text-[13px] tracking-[0.14em]" style={{ color: theme.accent }}>
              01 · FROM FRONTLINE TO SCALE
            </div>

            <h2 className="font-serif-cn text-[clamp(38px,3.7vw,66px)] font-semibold leading-[1.14] tracking-[-0.025em]">
              {chapter.title}
            </h2>

            <p className="text-[clamp(16px,1.16vw,19.5px)] leading-[1.85] max-w-[44ch] [text-wrap:balance]" style={{ color: theme.body }}>
              {chapter.oneLiner}
            </p>

            {/* Interactive Ledger Switcher + Primary CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <div
                className="inline-flex items-center gap-1 border p-1"
                style={{ borderColor: theme.ruleStrong, backgroundColor: 'rgba(250,249,245,0.82)' }}
              >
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
                      className="relative cursor-pointer px-4 py-2 text-[13px] transition-colors"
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

              <button
                type="button"
                onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
                className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14px] font-medium transition-opacity hover:opacity-85"
                style={{ backgroundColor: theme.text, color: theme.bg }}
              >
                <span>阅读完整实录</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>

          {/* Right 6 Cols: Live Interactive FDE Telemetry Instrument */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.14, ease: EASE_EDITORIAL }}
            className="col-span-6"
          >
            <FdeEngineInstrument
              mode={activeLedger.id}
              accent={theme.accent}
              text={theme.text}
              muted={theme.muted}
              rule={theme.rule}
              ruleStrong={theme.ruleStrong}
            />
          </motion.div>
        </div>

        {/* Bottom Full-Bleed Architectural 3-Column Hairline Ledger */}
        <motion.div
          key={activeLedger.id}
          initial={{ opacity: 0.7, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
          className="grid grid-cols-3 border-t pt-5 gap-6"
          style={{ borderColor: theme.ruleStrong }}
        >
          {activeLedger.figures.map((fig) => (
            <div key={fig.label}>
              <AnimatedMetricValue metric={fig} roll size="stage" />
              <div className="text-[13.5px] leading-snug" style={{ color: theme.muted }}>
                {fig.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 02 · 企业内网与业务工作台 (Midnight Charcoal #17161E)
   Full-height dark engineering CAD command deck with 4 real live topology schematics!
   ============================================================================ */
const STAGE02_CASES = [
  {
    id: 'pengni' as const,
    name: '澎尼科技',
    summary: '把高延迟云端流程沉回内网 Docker Dify，接豆包工作伙伴与异步 PDF 审批，只在关键节点调 AI。',
    guardrail: '纯云端排队与内网隔离冲突 → 沉回内网容器，零外泄且响应提稳',
    stack: 'Docker Dify · OpenAPI 长连接 · 异步 PDF · 报关预制单',
    metrics: [
      { value: '156', label: '内网 AI 峰值月活' },
      { value: '68.43', unit: '%', label: '实际消耗率' },
      { value: 'Docker', label: '内网隔离部署' },
    ],
  },
  {
    id: 'glinet' as const,
    name: '广联智通',
    summary: '用双端自建应用 + Python 中转打通 500+ 人钉钉与飞书审批，配套 SAP 只读对账严禁写回 ERP。',
    guardrail: '放弃脆弱 iframe 页面嵌入，代码层锁死 SAP 只读红线零风险',
    stack: '飞书/钉钉双端应用 · Python 中转服务 · IT 工单 · SAP 只读对账',
    metrics: [
      { value: '616', label: '跨生态套件月活' },
      { value: '500+', unit: '人', label: '双向审批覆盖' },
      { value: '只读', label: '代码层防写回' },
    ],
  },
  {
    id: 'finance' as const,
    name: '多模态财税',
    summary: '以原生多模态加发票查重池做成 1 小时复刻套件落地 5+ 企业，并完成莎诺 199 表零损迁移。',
    guardrail: '原生多模态替代高成本外采 OCR，1 小时即可跨企业标准复刻',
    stack: '原生多模态 AI · 发票查重池 · WPS 199 表迁移 · A888 审图 Skill',
    metrics: [
      { value: '99.5', unit: '%', label: '柯达尔消耗率' },
      { value: '199', unit: '张', label: '莎诺零损迁表' },
      { value: '2m49s', label: 'A888 返图实测' },
    ],
  },
  {
    id: 'workbench' as const,
    name: 'Reeyo & Miutenn',
    summary: '自研两套生产级业务工作台：Reeyo 用 big.Rat 锁死经营财务口径，Miutenn 跑通 Meta API v25.0 赛马中控。',
    guardrail: '所有经营账务用分子分母有理数精确核算，彻底隔离模型幻觉',
    stack: 'Go 1.27 + React 19 · Node 22 + PG 17 · 韩国节点 7 Cron · Meta v25',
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
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        backgroundImage:
          'linear-gradient(to right, rgba(242,239,230,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,239,230,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        color: theme.text,
      }}
    >
      <MagneticDotCanvas accentRgb="223, 148, 112" baseRgb="242, 239, 230" />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-6">
        {/* Top Stage Header */}
        <div className="flex items-end justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[12.5px] tracking-[0.14em]" style={{ color: theme.accent }}>
              02 · ENTERPRISE SYSTEMS
            </div>
            <h2 className="font-serif-cn text-[clamp(34px,3.3vw,56px)] font-semibold leading-none tracking-[-0.02em]">
              {chapter.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
            className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14px] font-medium transition-opacity hover:opacity-85 shrink-0"
            style={{ backgroundColor: theme.text, color: theme.bg }}
          >
            <span>进入完整工程图签</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Full-Height CAD Command Console */}
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top })
          }}
          onMouseLeave={() => setSpot(null)}
          className="relative flex-1 grid grid-cols-12 grid-rows-[auto_1fr] border"
          style={{
            borderColor: theme.ruleStrong,
            backgroundColor: 'rgba(25, 24, 32, 0.84)',
            backgroundImage: spot
              ? `radial-gradient(340px circle at ${spot.x}px ${spot.y}px, rgba(223, 148, 112, 0.13), transparent 72%)`
              : undefined,
          }}
        >
          {/* Top 4-Client Interactive Strip */}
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
                  className="relative cursor-pointer px-6 py-4 text-left text-[14px] transition-colors flex items-center justify-between"
                  style={{
                    borderColor: theme.rule,
                    color: active ? theme.text : theme.muted,
                    backgroundColor: active ? 'rgba(223, 148, 112, 0.08)' : 'transparent',
                  }}
                >
                  <span className={active ? 'font-medium' : ''}>{c.name}</span>
                  <span className="font-mono-tech text-[11.5px]" style={{ color: active ? theme.accent : theme.muted }}>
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

          {/* LEFT 7 COLS: Live Switching CAD Architecture Schematic */}
          <div
            className="col-span-7 border-r p-7 lg:p-10 flex flex-col justify-between"
            style={{ borderColor: theme.ruleStrong }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="w-full h-full flex flex-col justify-between"
              >
                <EnterpriseTopologyInstrument
                  caseId={activeCase.id}
                  accent={theme.accent}
                  text={theme.text}
                  muted={theme.muted}
                  rule={theme.rule}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT 5 COLS: Focused Engineering Summary + Architectural Guardrail + 3 Metrics */}
          <div className="col-span-5 flex flex-col justify-between">
            <div className="p-7 lg:p-9 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="font-mono-tech text-[12px]" style={{ color: theme.accent }}>
                  CASE 0{caseIdx + 1} · {activeCase.name}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeCase.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                    className="text-[clamp(16px,1.18vw,19px)] leading-[1.85]"
                    style={{ color: theme.body }}
                  >
                    {activeCase.summary}
                  </motion.p>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`spec-${activeCase.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-4 pt-5 border-t"
                  style={{ borderColor: theme.rule }}
                >
                  <div>
                    <div className="font-mono-tech text-[11px] mb-1" style={{ color: theme.accent }}>
                      核心工程护栏
                    </div>
                    <div className="text-[14px] leading-relaxed" style={{ color: theme.text }}>
                      {activeCase.guardrail}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[11px] mb-1" style={{ color: theme.muted }}>
                      生产技术栈
                    </div>
                    <div className="font-mono-tech text-[12.5px] leading-relaxed" style={{ color: theme.body }}>
                      {activeCase.stack}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-3 border-t divide-x" style={{ borderColor: theme.ruleStrong }}>
              {activeCase.metrics.map((fig) => (
                <div key={`${activeCase.id}-${fig.label}`} className="p-5 lg:p-6" style={{ borderColor: theme.rule }}>
                  <AnimatedMetricValue metric={fig} roll size="stage" />
                  <div className="text-[12.5px] leading-snug" style={{ color: theme.muted }}>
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
   Full-height 3-column Swiss Bento featuring the Live SaaS-to-Midplatform Bus Matrix!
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
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        backgroundImage:
          'radial-gradient(circle at 18% 22%, rgba(255, 255, 255, 0.72) 0%, transparent 45%), radial-gradient(circle at 82% 78%, rgba(66, 107, 158, 0.14) 0%, transparent 52%)',
        color: theme.text,
      }}
    >
      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-6">
        <div className="flex items-end justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[12.5px] tracking-[0.14em]" style={{ color: theme.accent }}>
              03 · SAAS MATRIX
            </div>
            <h2 className="font-serif-cn text-[clamp(34px,3.3vw,56px)] font-semibold leading-none tracking-[-0.02em]">
              {chapter.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
            className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14px] font-medium transition-opacity hover:opacity-85 shrink-0"
            style={{ backgroundColor: theme.text, color: theme.bg }}
          >
            <span>查看完整架构</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Full-Height Progressive-Focus 3-Column Bento Canvas */}
        <div className="flex-1 grid grid-cols-12 border bg-white/46 backdrop-blur-xs" style={{ borderColor: theme.ruleStrong }}>
          {/* Col 1..5: Live SDK Signal Bus + Selected Product Story + Revenue Figures */}
          <div className="col-span-5 border-r p-7 lg:p-9 flex flex-col justify-between gap-6" style={{ borderColor: theme.ruleStrong }}>
            <SaasBusInstrument
              activeProductName={activeProd.name}
              activeDeps={activeProd.deps}
              accent={theme.accent}
              text={theme.text}
              muted={theme.muted}
              rule={theme.rule}
            />

            <div className="space-y-4 border-t pt-5" style={{ borderColor: theme.rule }}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-serif-cn text-[24px] font-semibold">{activeProd.name}</span>
                <span className="font-mono-tech text-[12.5px]" style={{ color: theme.accent }}>
                  {activeProd.domain}
                </span>
              </div>
              <p className="text-[15.5px] leading-[1.8] min-h-[76px]" style={{ color: theme.body }}>
                {activeProd.story}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t" style={{ borderColor: theme.rule }}>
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

          {/* Col 6..8: 5 Clean Product Rows */}
          <div className="col-span-3 border-r flex flex-col" style={{ borderColor: theme.ruleStrong }}>
            <div
              className="px-6 py-3.5 border-b text-[12.5px]"
              style={{ borderColor: theme.rule, color: theme.muted, backgroundColor: theme.terminalBg }}
            >
              五款线上产品
            </div>
            <div className="flex-1 grid grid-rows-5 divide-y" style={{ borderColor: theme.rule }}>
              {STAGE_SAAS_PRODUCTS.map((p) => {
                const isSelected = activeProd.id === p.id
                return (
                  <button
                    key={p.id}
                    type="button"
                    onMouseEnter={() => {
                      hapticSound.tick(560)
                      setHoveredProd(p.id)
                    }}
                    onFocus={() => setHoveredProd(p.id)}
                    onClick={() => setHoveredProd(p.id)}
                    className="cursor-pointer px-6 text-left flex items-center justify-between transition-colors"
                    style={{
                      borderColor: theme.rule,
                      backgroundColor: isSelected ? 'rgba(66, 107, 158, 0.14)' : 'transparent',
                    }}
                  >
                    <span className={`font-serif-cn text-[19px] ${isSelected ? 'font-semibold' : 'font-medium'}`}>
                      {p.name}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full transition-opacity"
                      style={{ backgroundColor: theme.accent, opacity: isSelected ? 1 : 0 }}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Col 9..12: M1..M5 Shared Mid-Platforms */}
          <div className="col-span-4 flex flex-col">
            <div
              className="px-6 py-3.5 border-b flex items-center justify-between text-[12.5px]"
              style={{ borderColor: theme.rule, color: theme.muted, backgroundColor: theme.terminalBg }}
            >
              <span>五大共享中台</span>
              <span className="font-mono-tech" style={{ color: theme.accent }}>
                {activeProd.name} · {activeProd.deps.length}/5
              </span>
            </div>
            <div className="flex-1 grid grid-rows-5 divide-y" style={{ borderColor: theme.rule }}>
              {STAGE_MIDPLATFORMS.map((m) => {
                const linked = (activeProd.deps as readonly string[]).includes(m.code)
                return (
                  <div
                    key={m.code}
                    className="px-6 flex items-center gap-4 transition-all duration-200 border-l-[3px]"
                    style={{
                      borderBottomColor: theme.rule,
                      borderLeftColor: linked ? theme.accent : 'transparent',
                      backgroundColor: linked ? 'rgba(66, 107, 158, 0.08)' : 'transparent',
                      opacity: linked ? 1 : 0.36,
                    }}
                  >
                    <span className="font-mono-tech text-[12px] shrink-0" style={{ color: linked ? theme.accent : theme.muted }}>
                      {m.code}
                    </span>
                    <div className="min-w-0">
                      <div className="font-serif-cn text-[18px] font-semibold leading-snug">{m.name}</div>
                      {linked ? (
                        <div className="text-[12.5px] mt-0.5 truncate" style={{ color: theme.body }}>
                          {m.spec}
                        </div>
                      ) : null}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 04 · RAG 演进与多智能体 (Warm Clay Parchment #F3EAE0)
   COMPLETELY FIXED LAYOUT: Zero giant dead middle void! Full-height 5:7 split
   pairing vertical V1/V2/V3 decision rail with a live architectural pipeline canvas!
   ============================================================================ */
const STAGE04_GENS = [
  {
    gen: 'V1' as const,
    title: 'Go + pgvector 自研上线',
    tag: '独立站 · 双协程检索',
    body: '从零交付 ai.bailuclub.com，跑通查询改写、向量与联网双协程检索、Rerank 门控与 PDF 命题切片。',
  },
  {
    gen: 'V2' as const,
    title: '主动退回零运维生态',
    tag: '成本取舍 · 飞书第二大脑',
    body: '客户缺少专职 IT 运维，果断停掉自研服务器迁回零运维飞书知识空间，并用三轨路由与防注入熔断守住口径。',
  },
  {
    gen: 'V3' as const,
    title: '混合桥接与多智能体',
    tag: 'MCP 桥接 · 四角色圆桌盲审',
    body: '单库复用 + MCP 桥接补齐边界；跨境选品引入硬红线熔断与四角色圆桌盲审，准确率翻倍至 60%。',
  },
] as const

function RagEvolutionAxisStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [genIdx, setGenIdx] = useState(0)
  const activeGen = STAGE04_GENS[genIdx]

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      <ContourWaveCanvas />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-6">
        {/* Top Row: Monumental Title Left + CTA Right (No orphaned middle space!) */}
        <div className="flex items-end justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[12.5px] tracking-[0.14em]" style={{ color: theme.accent }}>
              04 · ARCHITECTURE EVOLUTION
            </div>
            <h2 className="font-serif-cn text-[clamp(34px,3.3vw,56px)] font-semibold leading-none tracking-[-0.02em]">
              {chapter.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
            className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14px] font-medium transition-opacity hover:opacity-85 shrink-0"
            style={{ backgroundColor: theme.text, color: theme.bg }}
          >
            <span>展开决策叠卡与演进</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Full-Height 12-Col Architectural Stage (Zero Empty Middle Rectangle!) */}
        <div
          className="flex-1 grid grid-cols-12 border bg-[#F6EFE6]/88 backdrop-blur-xs"
          style={{ borderColor: theme.ruleStrong }}
        >
          {/* Left 5 Cols: Vertical V1 / V2 / V3 Interactive Decision Stepper + Metrics */}
          <div className="col-span-5 border-r flex flex-col justify-between" style={{ borderColor: theme.ruleStrong }}>
            <div className="flex-1 grid grid-rows-3 divide-y" style={{ borderColor: theme.rule }}>
              {STAGE04_GENS.map((item, idx) => {
                const active = idx === genIdx
                return (
                  <button
                    key={item.gen}
                    type="button"
                    onClick={() => {
                      hapticSound.tick(520 + idx * 80)
                      setGenIdx(idx)
                    }}
                    className="relative cursor-pointer px-7 py-5 text-left transition-colors flex flex-col justify-center gap-1.5 border-l-[3px]"
                    style={{
                      borderBottomColor: theme.rule,
                      borderLeftColor: active ? theme.accent : 'transparent',
                      backgroundColor: active ? 'rgba(184, 88, 52, 0.08)' : 'transparent',
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className="font-display-serif italic text-[28px] leading-none"
                        style={{ color: active ? theme.accent : theme.muted }}
                      >
                        {item.gen}
                      </span>
                      <span className="font-mono-tech text-[11px]" style={{ color: active ? theme.accent : theme.muted }}>
                        {item.tag}
                      </span>
                    </div>
                    <div
                      className="font-serif-cn text-[19px] font-semibold"
                      style={{ color: active ? theme.text : theme.body }}
                    >
                      {item.title}
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="grid grid-cols-3 border-t divide-x" style={{ borderColor: theme.ruleStrong }}>
              {chapter.heroFigures.map((fig) => (
                <div key={fig.label} className="p-5" style={{ borderColor: theme.rule }}>
                  <AnimatedMetricValue metric={fig} roll size="detail" />
                  <div className="text-[12px] leading-snug" style={{ color: theme.muted }}>
                    {fig.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 7 Cols: Live Switching Pipeline Diagram + Active Decision Rationale */}
          <div className="col-span-7 p-7 lg:p-10 flex flex-col justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${activeGen.gen}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                className="text-[clamp(16px,1.18vw,19px)] leading-[1.8] pb-5 border-b"
                style={{ color: theme.body, borderColor: theme.rule }}
              >
                {activeGen.body}
              </motion.p>
            </AnimatePresence>

            <div className="flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`inst-${activeGen.gen}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="w-full"
                >
                  <RagEvolutionInstrument
                    gen={activeGen.gen}
                    accent={theme.accent}
                    text={theme.text}
                    muted={theme.muted}
                    rule={theme.rule}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 05 · 独立造物与开源工具 (Sage Mineral #EBF0E8)
   COMPLETELY FIXED LAYOUT: Full-height studio specimen wall with zero dead sage ocean!
   ============================================================================ */
const STAGE_CRAFT_ITEMS = [
  {
    id: 'beanbridge',
    idx: '01',
    title: '豆桥 · BeanBridge',
    tag: 'macOS Swift 5.10',
    desc: 'macOS 原生硬件语音键，把安克录音豆经本地 whisper.cpp 实时投递给 Codex、豆包或 Paseo。',
  },
  {
    id: 'skills',
    idx: '02',
    title: 'Agent Skills & UI Vault',
    tag: '17+ Skills · 31 UI',
    desc: '17+ 生产级渐进披露 Skills × 31 套界面范式总库，配套 StillCast 本地多平台视频发布中枢。',
  },
  {
    id: 'oss',
    idx: '03',
    title: 'SalesUp 与开源手册',
    tag: 'Full-Stack OSS',
    desc: '开源全栈销售管理系统（React + NestJS + PG + MinIO）与企业 ICP/公安双备案、海外投流赛马手册。',
  },
  {
    id: 'goose',
    idx: '04',
    title: '马冈鹅双模态科研',
    tag: 'YOLO × 8Hz IMU',
    desc: '顶视 YOLO + ByteTrack 视频轨迹融合翅下 8Hz 加速度计，实现 7×24h 群体行为量化监测。',
  },
] as const

function CraftIndexWallStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [activeIdx, setActiveIdx] = useState(0)
  const activeItem = STAGE_CRAFT_ITEMS[activeIdx]

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        backgroundImage:
          'linear-gradient(to right, rgba(25,35,28,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(25,35,28,0.032) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        color: theme.text,
      }}
    >
      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-6">
        <div className="flex items-end justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[12.5px] tracking-[0.14em]" style={{ color: theme.accent }}>
              05 · INDEPENDENT CRAFT
            </div>
            <h2 className="font-serif-cn text-[clamp(34px,3.3vw,56px)] font-semibold leading-none tracking-[-0.02em]">
              {chapter.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
            className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] text-[14px] font-medium transition-opacity hover:opacity-85 shrink-0"
            style={{ backgroundColor: theme.text, color: theme.bg }}
          >
            <span>阅读造物与完整履历</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Full-Height 12-Col Studio Exhibition Frame */}
        <div
          className="flex-1 grid grid-cols-12 border bg-[#F3F7F1]/75 backdrop-blur-xs"
          style={{ borderColor: theme.ruleStrong }}
        >
          {/* Left 7 Cols: Live Interactive Studio Specimen + Editorial Caption */}
          <div
            className="col-span-7 border-r p-8 lg:p-10 flex flex-col justify-between gap-6"
            style={{ borderColor: theme.ruleStrong }}
          >
            <div className="flex items-center justify-between font-mono-tech text-[11.5px] pb-4 border-b" style={{ borderColor: theme.rule }}>
              <span style={{ color: theme.accent }}>
                SPECIMEN {activeItem.idx} / 04 · {activeItem.tag}
              </span>
              <span style={{ color: theme.muted }}>INTERACTIVE BUILD PREVIEW</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="flex-1 flex flex-col justify-between gap-6"
              >
                <div className="my-auto">
                  <CraftSpecimenInstrument
                    activeId={activeItem.id}
                    accent={theme.accent}
                    text={theme.text}
                    muted={theme.muted}
                    rule={theme.rule}
                  />
                </div>

                <div className="pt-5 border-t space-y-2" style={{ borderColor: theme.rule }}>
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="font-serif-cn text-[24px] font-semibold">{activeItem.title}</div>
                    <span className="font-mono-tech text-[12px]" style={{ color: theme.accent }}>
                      {activeItem.tag}
                    </span>
                  </div>
                  <p className="text-[15.5px] leading-[1.82]" style={{ color: theme.body }}>
                    {activeItem.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 5 Cols: Full-Height 4-Row Architectural Directory */}
          <div className="col-span-5 grid grid-rows-4 divide-y" style={{ borderColor: theme.ruleStrong }}>
            {STAGE_CRAFT_ITEMS.map((item, idx) => {
              const active = idx === activeIdx
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => {
                    hapticSound.tick(520 + idx * 55)
                    setActiveIdx(idx)
                  }}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
                  className="group cursor-pointer text-left px-7 lg:px-9 flex items-center justify-between gap-4 transition-colors duration-200 border-l-[3px]"
                  style={{
                    borderBottomColor: theme.rule,
                    borderLeftColor: active ? theme.accent : 'transparent',
                    backgroundColor: active ? 'rgba(79, 109, 75, 0.11)' : 'transparent',
                  }}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span
                        className="font-mono-tech text-[12px]"
                        style={{ color: active ? theme.accent : theme.muted }}
                      >
                        {item.idx}
                      </span>
                      <span className="font-mono-tech text-[11px]" style={{ color: theme.muted }}>
                        {item.tag}
                      </span>
                    </div>
                    <div className="font-serif-cn text-[clamp(20px,1.7vw,27px)] font-semibold leading-tight">
                      {item.title}
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    style={{ opacity: active ? 0.9 : 0.3 }}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 06 · 工程克制与联络 (Pure Matte Obsidian #111113 + Surgical Terracotta #D8724E)
   DELETED ugly murky olive-brown TopologyWaveCanvas rings completely!
   Replaced with razor-sharp architectural Swiss grid + Interactive 2×2 Principle Matrix!
   ============================================================================ */
const PRINCIPLE_CODES = ['OPS == 0', 'BIG.RAT · READ-ONLY', 'SDK 100% · 58 KITS', 'HUMAN + AGENT'] as const

function DdbCinemaContactStage({ chapter, onOpenChapter }: StageProps) {
  const [pIdx, setPIdx] = useState(0)
  const activePrinciple = chapter.records[pIdx]
  const obsidianBg = '#111113'
  const inkText = '#F4F1EA'
  const inkBody = 'rgba(244, 241, 234, 0.78)'
  const inkMuted = 'rgba(244, 241, 234, 0.48)'
  const terracotta = '#D8724E'
  const rule = 'rgba(244, 241, 234, 0.11)'
  const ruleStrong = 'rgba(244, 241, 234, 0.22)'

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: obsidianBg,
        backgroundImage:
          'linear-gradient(to right, rgba(244, 241, 234, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 241, 234, 0.032) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        color: inkText,
      }}
    >
      {/* Crisp subtle studio architectural wash — ZERO blurry mosquito-coil rings! */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] w-[56vw] h-[56vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(216, 114, 78, 0.13) 0%, rgba(216, 114, 78, 0.03) 38%, transparent 68%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-6">
        {/* Top Monumental Editorial Display Headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.54, delay: 0.08, ease: EASE_EDITORIAL }}
          className="flex items-end justify-between gap-8 border-b pb-5"
          style={{ borderColor: rule }}
        >
          <h2 className="font-display-serif text-[clamp(36px,4.2vw,72px)] leading-[0.98] tracking-[-0.02em]">
            Less Hype. <span className="italic" style={{ color: terracotta }}>More Systems That Ship.</span>
          </h2>
          <div className="hidden xl:block font-mono-tech text-[12.5px] tracking-[0.14em]" style={{ color: terracotta }}>
            06 · PRINCIPLES
          </div>
        </motion.div>

        {/* Full-Height 12-Col Architectural Split: 2×2 Interactive Principle Matrix + Real Manifesto & Direct Contact */}
        <div className="flex-1 grid grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 6 Cols: Crisp 2×2 Interactive Obsidian Principle Matrix (Replaces ugly yellow triangle!) */}
          <div
            className="col-span-6 grid grid-cols-2 grid-rows-2 border"
            style={{ borderColor: ruleStrong, backgroundColor: 'rgba(255, 255, 255, 0.015)' }}
          >
            {chapter.records.map((rec, idx) => {
              const active = idx === pIdx
              return (
                <button
                  key={rec.indexTag}
                  type="button"
                  onMouseEnter={() => {
                    hapticSound.tick(520 + idx * 65)
                    setPIdx(idx)
                  }}
                  onClick={() => {
                    hapticSound.tick(520 + idx * 65)
                    setPIdx(idx)
                  }}
                  className={`relative cursor-pointer p-6 lg:p-7 text-left flex flex-col justify-between transition-colors ${
                    idx % 2 === 1 ? 'border-l' : ''
                  } ${idx >= 2 ? 'border-t' : ''}`}
                  style={{
                    borderColor: ruleStrong,
                    backgroundColor: active ? 'rgba(216, 114, 78, 0.10)' : 'transparent',
                  }}
                >
                  {active ? (
                    <motion.span
                      layoutId="stage06-matrix-edge"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-x-0 top-0 h-[2px]"
                      style={{ backgroundColor: terracotta }}
                    />
                  ) : null}

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-display-serif italic text-[36px] leading-none"
                      style={{ color: active ? terracotta : 'rgba(244,241,234,0.28)' }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className="font-mono-tech text-[10.5px] tracking-[0.06em]"
                      style={{ color: active ? terracotta : inkMuted }}
                    >
                      {PRINCIPLE_CODES[idx]}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-serif-cn text-[clamp(18px,1.4vw,22px)] font-semibold leading-snug">
                      {rec.indexTag}
                    </div>
                    <div className="text-[13px] line-clamp-2 leading-relaxed" style={{ color: active ? inkBody : inkMuted }}>
                      {rec.heading}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right 6 Cols: Live Active Principle Manifesto + Real Engineering Evidence + Conversion */}
          <div
            className="col-span-6 border p-8 lg:p-10 flex flex-col justify-between"
            style={{ borderColor: ruleStrong, backgroundColor: 'rgba(255, 255, 255, 0.02)' }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activePrinciple.heading}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="space-y-5"
              >
                <div className="font-mono-tech text-[12px] tracking-[0.12em]" style={{ color: terracotta }}>
                  PRINCIPLE 0{pIdx + 1} · {activePrinciple.indexTag}
                </div>
                <div className="font-serif-cn text-[clamp(26px,2.5vw,40px)] font-semibold leading-[1.24] [text-wrap:balance]">
                  {activePrinciple.heading}
                </div>
                <p className="text-[clamp(15.5px,1.12vw,18px)] leading-[1.86]" style={{ color: inkBody }}>
                  {activePrinciple.body}
                </p>

                <div className="grid grid-cols-3 gap-4 pt-5 border-t" style={{ borderColor: rule }}>
                  {activePrinciple.metrics.map((m) => (
                    <div key={`${activePrinciple.heading}-${m.label}`}>
                      <AnimatedMetricValue metric={m} size="detail" />
                      <div className="text-[12px] leading-snug" style={{ color: inkMuted }}>
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 border-t flex flex-wrap items-center gap-3.5" style={{ borderColor: rule }}>
              <button
                type="button"
                onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
                className="group cursor-pointer inline-flex items-center gap-2.5 px-5 py-3 rounded-[2px] text-[14px] font-medium transition-opacity hover:opacity-85"
                style={{ backgroundColor: inkText, color: obsidianBg }}
              >
                <span>打开宣言板与四条判断</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>

              <ParticleCopyButton
                textToCopy="suplin00001@gmail.com"
                idleLabel="suplin00001@gmail.com"
                copiedLabel="已复制邮箱 ✓"
                accentColor={terracotta}
                textColor={inkText}
                borderColor={ruleStrong}
              />

              <a
                href="https://github.com/sup-lh"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-[13.5px] transition-opacity hover:opacity-100"
                style={{ color: inkBody }}
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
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
