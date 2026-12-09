import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { EditorialChapter } from '../data/editorialChapters'
import type { RevealOrigin } from '../App'
import { AnimatedMetricValue } from './AnimatedMetricValue'
import { ParticleCopyButton } from './vault/ParticleCopyButton'
import {
  EnterpriseTopologyInstrument,
  FdeEngineInstrument,
} from './StageInstruments'
import { SaasStrataArchitecture } from './SaasStrataArchitecture'
import {
  BuilderProjectsBench,
  CAREER_TIMELINE,
  PRODUCTION_STACK,
} from './BuilderProjectsBench'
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
            <div className="font-mono-tech text-[13px] tracking-[0.10em]" style={{ color: theme.accent }}>
              01 · 团队管理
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] w-[46vw] h-[46vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(223, 148, 112, 0.10) 0%, rgba(223, 148, 112, 0.02) 44%, transparent 72%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-6">
        <div className="flex items-end justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[12.5px] tracking-[0.10em]" style={{ color: theme.accent }}>
              03 · 标杆客户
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

              <AnimatePresence mode="wait">
                <motion.div
                  key={`spec-${activeCase.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-3.5 pt-5 border-t"
                  style={{ borderColor: theme.rule }}
                >
                  <div className="text-[14.5px] leading-relaxed" style={{ color: theme.text }}>
                    <span className="inline-block w-1.5 h-1.5 rounded-full mr-2.5 align-middle" style={{ backgroundColor: theme.accent }} />
                    {activeCase.guardrail}
                  </div>
                  <div className="font-mono-tech text-[12.5px] leading-relaxed" style={{ color: theme.muted }}>
                    {activeCase.stack}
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
   STAGE 04 · 上一份工作 · 知墨觉醒 AI（2025）
   UI Vault Fusion: `two-ink-infographic` (Porcelain Blueprint + 90° Orthogonal Strata)
                  × `still-quiet-precision` (Borderless Stationary Focal Inspector)
   True 3-Tier Topology:
     L3 前台应用（作文 · 作图 · 学习中心）
     L2 平台枢纽（应用商城·多租户中心 × 笔尖数据·数据中台）
     L1 共享基建（用户 · 支付 · 数据 · SSO · 创作网关）
   ============================================================================ */
function TwoInkStrataStage({ chapter, onOpenChapter }: StageProps) {
  const { theme } = chapter

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        backgroundImage:
          'linear-gradient(to right, rgba(30, 77, 140, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 77, 140, 0.04) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        color: theme.text,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-[14%] w-[48vw] h-[48vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.78) 0%, rgba(30, 77, 140, 0.05) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-6">
        <div className="flex items-end justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[12.5px] tracking-[0.10em]" style={{ color: theme.accent }}>
              04 · 知墨觉醒 AI（2025）
            </div>
            <h2 className="font-serif-cn text-[clamp(34px,3.3vw,54px)] font-semibold leading-none tracking-[-0.02em]">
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

        <div className="flex-1 flex items-center">
          <SaasStrataArchitecture variant="stage" />
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   STAGE 05 · 个人底盘与自造项目 (Pure Matte Obsidian #111113 + Surgical Terracotta)
   Honest, zero-hype executive dossier:
     Left 5 cols : Career Timeline + Production Full-Stack Matrix + Direct Fit & Contact
     Right 7 cols: 6 Real Curated Open-Source & Private Self-Built Projects (`BuilderProjectsBench`)
   ============================================================================ */
function BuilderFoundationStage({ chapter, onOpenChapter }: StageProps) {
  const obsidianBg = '#111113'
  const inkText = '#F4F1EA'
  const inkBody = 'rgba(244, 241, 234, 0.80)'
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
          'linear-gradient(to right, rgba(244, 241, 234, 0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 241, 234, 0.028) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        color: inkText,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] w-[54vw] h-[54vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(216, 114, 78, 0.11) 0%, rgba(216, 114, 78, 0.02) 40%, transparent 68%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-6">
        {/* Top Row: Grounded Chinese Header + Detail CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE_EDITORIAL }}
          className="flex items-end justify-between gap-8 border-b pb-5"
          style={{ borderColor: rule }}
        >
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[12.5px] tracking-[0.10em]" style={{ color: terracotta }}>
              05 · 个人底盘与自造项目
            </div>
            <h2 className="font-serif-cn text-[clamp(30px,3vw,50px)] font-semibold leading-none tracking-[-0.02em]">
              履历、技术栈与工作之外写的项目
            </h2>
          </div>

          <button
            type="button"
            onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
            className="group cursor-pointer inline-flex items-center gap-2.5 px-5 py-3 rounded-[2px] text-[14px] font-medium transition-opacity hover:opacity-85 shrink-0"
            style={{ backgroundColor: inkText, color: obsidianBg }}
          >
            <span>查看完整履历与工程习惯</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </motion.div>

        {/* Main 5 / 7 Split */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* LEFT 5 COLS: Career Timeline + Production Stack + Direct Fit & Contact */}
          <div
            className="col-span-5 flex flex-col justify-between gap-5 lg:border-r lg:pr-10"
            style={{ borderColor: ruleStrong }}
          >
            {/* Block 1: Career & Education Timeline */}
            <div className="space-y-3">
              <div className="text-[12.5px] font-medium" style={{ color: terracotta }}>
                履历时间线
              </div>
              <div className="border-y divide-y" style={{ borderColor: rule }}>
                {CAREER_TIMELINE.map((item) => (
                  <div key={item.org} className="py-3 space-y-0.5" style={{ borderColor: rule }}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-serif-cn text-[16px] font-semibold" style={{ color: inkText }}>
                        {item.org}
                      </span>
                      <span className="font-mono-tech text-[11.5px] shrink-0" style={{ color: inkMuted }}>
                        {item.period}
                      </span>
                    </div>
                    <div className="text-[13px] leading-snug" style={{ color: inkBody }}>
                      {item.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Block 2: Grounded Production Tech Stack */}
            <div className="space-y-2.5">
              <div className="text-[12.5px] font-medium" style={{ color: inkMuted }}>
                生产级技术盘子
              </div>
              <div className="divide-y border-y" style={{ borderColor: rule }}>
                {PRODUCTION_STACK.map((row) => (
                  <div
                    key={row.group}
                    className="py-2.5 grid grid-cols-12 gap-3 items-baseline text-[12.5px]"
                    style={{ borderColor: rule }}
                  >
                    <span className="col-span-3 shrink-0" style={{ color: inkMuted }}>
                      {row.group}
                    </span>
                    <span className="col-span-9 font-mono-tech leading-snug" style={{ color: inkBody }}>
                      {row.items}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Block 3: Honest Role Fit + Contact */}
            <div className="space-y-3 pt-1">
              <div className="text-[13px] leading-relaxed" style={{ color: inkBody }}>
                适合承接：<span style={{ color: inkText }}>AI 应用架构师 · FDE / 交付负责人 · 0→1 技术合伙</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <ParticleCopyButton
                  compact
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
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] transition-opacity hover:opacity-100"
                  style={{ color: inkBody }}
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: 6 Real Curated Open-Source & Private Self-Built Projects */}
          <div className="col-span-7 flex flex-col gap-3 min-h-0">
            <div className="text-[12.5px] font-medium" style={{ color: terracotta }}>
              开源与私有自研项目（6 项代表）
            </div>

            <div className="flex-1 min-h-0">
              <BuilderProjectsBench compact />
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
      return <TwoInkStrataStage {...props} />
    case 'builder-craft':
      return <BuilderFoundationStage {...props} />
    default:
      return <DeliveryBroadsheetStage {...props} />
  }
}
