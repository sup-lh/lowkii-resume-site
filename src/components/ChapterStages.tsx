import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { EditorialChapter } from '../data/editorialChapters'
import type { RevealOrigin } from '../App'
import { AnimatedMetricValue } from './AnimatedMetricValue'
import { MagneticDotCanvas } from './vault/MagneticDotCanvas'
import { ParticleCopyButton } from './vault/ParticleCopyButton'
import {
  EnterpriseTopologyInstrument,
  FdeEngineInstrument,
  SaasBusInstrument,
} from './StageInstruments'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface StageProps {
  chapter: EditorialChapter
  onOpenChapter: (slug: string, origin?: RevealOrigin) => void
}

/* ============================================================================
   STAGE 01 · 团队 Leader 经验 · 从一线攻坚到带队放大 (Warm Bone #FAF9F5)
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
   STAGE 03 · 标杆客户攻坚与架构取舍 (Midnight Charcoal #17161E)
   Unifies Enterprise Private AI (Pengni + GL.iNet) & RAG/Multi-Agent (Bailu + Yifangwei/Haixing)
   into ONE knockout 4-Client Architectural Console!
   ============================================================================ */
const STAGE03_CLIENTS = [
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
    stack: '飞书/钉钉双端应用 · Python 中转 · IT 工单 · 1h 财税复刻套件',
    metrics: [
      { value: '616', label: '跨生态套件月活' },
      { value: '500+', unit: '人', label: '双向审批覆盖' },
      { value: '只读', label: '代码层防写回' },
    ],
  },
  {
    id: 'bailu' as const,
    name: '白鹿会 RAG',
    summary: 'V1 自研 Go+pgvector 上线后，因客户无专职 IT 果断迁回零运维飞书空间，V3 再以 MCP 桥接补齐多端边界。',
    guardrail: '不为炫技硬撑自研运维，方案始终对齐客户团队真实承载力',
    stack: 'Go 1.25 + pgvector + Rerank → 飞书知识空间 + 三轨路由 → MCP',
    metrics: [
      { value: 'V1→V3', label: '三代架构务实演进' },
      { value: '0', unit: '运维', label: 'V2 释放服务器成本' },
      { value: 'MCP', label: 'V3 单库轻桥接' },
    ],
  },
  {
    id: 'multiagent' as const,
    name: '一方蔚 & 氦星',
    summary: '一方蔚前置认证/侵权硬红线 + 10 组盲测准确率翻倍至 60%；氦星拆 4 万字 Prompt 为四角色圆桌盲审，选品压至 10–15 分钟。',
    guardrail: '用硬规则熔断与多角色盲审取代纯自主 Agent 死循环和幻觉',
    stack: 'Multi-Agent · Skill/MCP · 多维表中枢 · 白盒主图止损 · RPA 95%+',
    metrics: [
      { value: '30→60', unit: '%', label: '一方蔚盲测准确率' },
      { value: '10–15', unit: '分', label: '氦星选品决策耗时' },
      { value: '12', unit: '项', label: '研究院双审课题' },
    ],
  },
] as const

function FlagshipClientsStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter
  const [caseIdx, setCaseIdx] = useState(0)
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null)
  const activeCase = STAGE03_CLIENTS[caseIdx]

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
        <div className="flex items-end justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[12.5px] tracking-[0.14em]" style={{ color: theme.accent }}>
              03 · FLAGSHIP CLIENT ARCHITECTURES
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
            <span>查看完整客户图签与决策卡</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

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
          <div
            className="col-span-12 grid grid-cols-4 border-b divide-x"
            style={{ borderColor: theme.ruleStrong, backgroundColor: theme.terminalBg }}
          >
            {STAGE03_CLIENTS.map((c, idx) => {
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
                      layoutId="stage03-client-ridge"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[2px]"
                      style={{ backgroundColor: theme.accent }}
                    />
                  ) : null}
                </button>
              )
            })}
          </div>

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
                      核心工程取舍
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
   STAGE 04 · 上一份工作 · 智能笔尖与五大中台 (French Porcelain Blue-Mist #E6ECF2)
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
              04 · 2025 COMMERCIAL SAAS · 知墨觉醒 AI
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

        <div className="flex-1 grid grid-cols-12 border bg-white/46 backdrop-blur-xs" style={{ borderColor: theme.ruleStrong }}>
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
   STAGE 05 · 做事风格与构建底色 (Pure Matte Obsidian #111113 + Surgical Terracotta)
   Unifies Engineering Restraint + Independent Craft Proof (BeanBridge / 17+ Skills / 31 UI)
   ============================================================================ */
const PRINCIPLE_CODES = [
  'OPS == 0',
  'BIG.RAT · READ-ONLY',
  'SDK 100% · 58 KITS',
  'SWIFT · 17+ SKILLS',
] as const

function CraftPrinciplesStage({ chapter, onOpenChapter }: StageProps) {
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] w-[56vw] h-[56vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(216, 114, 78, 0.13) 0%, rgba(216, 114, 78, 0.03) 38%, transparent 68%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-6">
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
            05 · CRAFT & PRINCIPLES
          </div>
        </motion.div>

        <div className="flex-1 grid grid-cols-12 gap-8 lg:gap-10 items-stretch">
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
                      layoutId="stage05-matrix-edge"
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
                <span>打开宣言板与独立造物</span>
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
   DISPATCHER (4 Deep Monograph Main Stages; Beat 2 is FdeReelStage)
   ============================================================================ */
export function ChapterStageDispatcher(props: StageProps) {
  switch (props.chapter.id) {
    case 'fde-engine':
      return <DeliveryBroadsheetStage {...props} />
    case 'flagship-clients':
      return <FlagshipClientsStage {...props} />
    case 'smart-nib-matrix':
      return <SwissBentoPanoramaStage {...props} />
    case 'builder-craft':
      return <CraftPrinciplesStage {...props} />
    default:
      return <DeliveryBroadsheetStage {...props} />
  }
}
