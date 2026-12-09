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
   STAGE 05 · 做事风格与构建底色 (Pure Matte Obsidian #111113 + Surgical Terracotta)
   UI Vault Fusion: `swiss-grid-redaction` (Strikethrough Contrast Rhythm)
                  × `still-quiet-precision` (Asymmetric 5/7 Editorial Proof Ledger)
   ============================================================================ */
interface CraftProofSheet {
  reject: string
  practice: string
  proofs: ReadonlyArray<{ stat: string; project: string; note: string }>
}

const STAGE05_PROOF_SHEETS: readonly CraftProofSheet[] = [
  {
    reject: '为了炫技硬上自研重运维，把服务器包袱留给客户',
    practice: '先算清客户 IT 承载力与运维账，再决定自研、下沉或退回生态。',
    proofs: [
      { stat: '零运维', project: '白鹿会 RAG', note: '停掉自研 Go+pgvector，迁回零运维飞书知识空间' },
      { stat: '内网容器', project: '澎尼科技', note: '放弃云端排队流，下沉内网 Docker Dify（峰值月活 156）' },
      { stat: 'MCP 桥接', project: '多端边界', note: '单库复用不维护双库，轻协议补齐原图与小程序' },
    ],
  },
  {
    reject: '把资金核算、ERP 写回与合规红线交给模型自由发挥',
    practice: '确定性代码锁死底线，把大模型留在推理与理解最擅长的一步。',
    proofs: [
      { stat: '只读锁死', project: '广联智通 SAP', note: '网关代码层严禁写回 ERP，500+ 人对账零风险' },
      { stat: 'big.Rat', project: 'Reeyo 经营账', note: 'Go 精确分数核算 + 数据三态隔离，杜绝 AI 编数' },
      { stat: '30→60%', project: '一方蔚 / 氦星', note: '认证侵权前置熔断 + 四角色盲审，选品压至 10–15m' },
    ],
  },
  {
    reject: '每次进场都 1v1 救火重搭，交付结束只剩聊天记录',
    practice: '单客打通后顺手抽成标准套件、SDK 与数字同事，复利放大团队产能。',
    proofs: [
      { stat: '58 套', project: 'FFCC 弹药库', note: '从 137 项案例抽离 13 演示套件 + 37 快速复刻套件' },
      { stat: '100% SDK', project: '知墨五大底座', note: '核心模块全站复用，新站周期 3–4 个月压至 1 个月' },
      { stat: '91.8%', project: '协同自动化', note: '售前智能派单留痕 168/183，配套 Lowkii/Lulon 数字同事' },
    ],
  },
  {
    reject: '脱离一线只画概念图，靠二手资讯维持技术体感',
    practice: '业余持续手写原生工具与开源项目，保持从硬件到 AI 的一线手感。',
    proofs: [
      { stat: 'Swift 5.10', project: '豆桥 BeanBridge', note: 'macOS 原生蓝牙语音键，本地 whisper.cpp（65 测试）' },
      { stat: '31 套', project: 'Skills & UI Vault', note: '17+ 渐进披露 Skills、31 套界面总库与本地发布中枢' },
      { stat: '开源 / 科研', project: 'SalesUp & 科研', note: '全栈开源项目、企业双备案手册与 YOLO×8Hz IMU 研究' },
    ],
  },
] as const

function CraftPrinciplesStage({ chapter, onOpenChapter }: StageProps) {
  const [pIdx, setPIdx] = useState(0)
  const activePrinciple = chapter.records[pIdx]
  const activeSheet = STAGE05_PROOF_SHEETS[pIdx] ?? STAGE05_PROOF_SHEETS[0]
  const obsidianBg = '#111113'
  const inkText = '#F4F1EA'
  const inkBody = 'rgba(244, 241, 234, 0.80)'
  const inkMuted = 'rgba(244, 241, 234, 0.46)'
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
        </motion.div>

        <div className="flex-1 grid grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* LEFT 5 COLS: Quiet Obsidian 2×2 Principle Matrix */}
          <div
            className="col-span-5 grid grid-cols-2 grid-rows-2 border"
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

                  <div>
                    <span
                      className="font-display-serif italic text-[36px] leading-none"
                      style={{ color: active ? terracotta : 'rgba(244,241,234,0.26)' }}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-serif-cn text-[clamp(18px,1.35vw,22px)] font-semibold leading-snug">
                      {rec.indexTag}
                    </div>
                    <div className="text-[12.5px] line-clamp-2 leading-relaxed" style={{ color: active ? inkBody : inkMuted }}>
                      {rec.heading}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* RIGHT 7 COLS: Swiss Contrast Proof Sheet (2-Col Split Contrast + Full-Height 3-Row Proof Ledger) */}
          <div
            className="col-span-7 border-y py-6 lg:py-7 flex flex-col justify-between gap-5"
            style={{ borderColor: ruleStrong }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activePrinciple.heading}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                className="flex-1 flex flex-col gap-5"
              >
                {/* Zone 1: Aphorism + Giant Quiet Index */}
                <div className="flex items-start justify-between gap-6">
                  <h3 className="font-serif-cn text-[clamp(26px,2.3vw,36px)] font-semibold leading-[1.2] tracking-[-0.015em]">
                    {activePrinciple.heading}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="font-display-serif italic text-[48px] leading-none select-none shrink-0"
                    style={{
                      color: 'transparent',
                      WebkitTextStroke: '1px rgba(244, 241, 234, 0.22)',
                    }}
                  >
                    0{pIdx + 1}
                  </span>
                </div>

                {/* Zone 2: 2-Column Swiss Contrast Split (`拒绝` vs `落地` — Zero dead middle void!) */}
                <div
                  className="grid grid-cols-2 border-y divide-x"
                  style={{ borderColor: ruleStrong }}
                >
                  <div className="py-4 pr-6 space-y-1.5" style={{ borderColor: rule }}>
                    <div className="text-[12px]" style={{ color: inkMuted }}>
                      拒绝
                    </div>
                    <p
                      className="text-[14px] leading-[1.7] line-through decoration-[#D8724E]/65 decoration-[1.5px]"
                      style={{ color: inkMuted }}
                    >
                      {activeSheet.reject}
                    </p>
                  </div>

                  <div
                    className="relative py-4 pl-6 space-y-1.5"
                    style={{ borderColor: rule, backgroundColor: 'rgba(216, 114, 78, 0.055)' }}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[2px]"
                      style={{ backgroundColor: terracotta }}
                    />
                    <div className="text-[12px] font-medium" style={{ color: terracotta }}>
                      落地
                    </div>
                    <p className="text-[14.5px] leading-[1.7]" style={{ color: inkText }}>
                      {activeSheet.practice}
                    </p>
                  </div>
                </div>

                {/* Zone 3: Full-Height 3-Row Architectural Proof Specimen Ledger */}
                <div className="flex-1 grid grid-rows-3 border-b divide-y" style={{ borderColor: rule }}>
                  {activeSheet.proofs.map((row) => (
                    <div
                      key={row.project}
                      className="py-3 grid grid-cols-12 gap-4 items-center"
                      style={{ borderColor: rule }}
                    >
                      <div
                        className="col-span-3 font-display-serif text-[23px] lg:text-[26px] leading-none tracking-[-0.01em] whitespace-nowrap"
                        style={{ color: terracotta }}
                      >
                        {row.stat}
                      </div>
                      <div className="col-span-3 font-serif-cn text-[14.5px] font-semibold truncate" style={{ color: inkText }}>
                        {row.project}
                      </div>
                      <div className="col-span-6 text-[13.5px] leading-snug" style={{ color: inkBody }}>
                        {row.note}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Zone 4: Quiet Anchored Action Bar */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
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
      return <TwoInkStrataStage {...props} />
    case 'builder-craft':
      return <CraftPrinciplesStage {...props} />
    default:
      return <DeliveryBroadsheetStage {...props} />
  }
}
