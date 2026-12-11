import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

export interface RealBuiltProject {
  id: string
  name: string
  visibility: '在线' | '私有' | '开源'
  stack: string
  tagline: string
  problem: string
  decision: string
  outcome: string
  proof: string
  highlights: readonly [
    { value: string; label: string },
    { value: string; label: string },
    { value: string; label: string },
  ]
  linkUrl?: string
  linkLabel?: string
}

export const REAL_BUILT_PROJECTS: readonly RealBuiltProject[] = [
  {
    id: 'reeyo',
    name: 'REEYO 经营决策工作台',
    visibility: '在线',
    stack: 'Go 1.27 · React 19',
    tagline: 'big.Rat 精确验算 × 行级权限',
    problem: '多店铺经营数据分散，外挂聊天式 AI 易编造数字且存在行级越权风险。',
    decision: 'Go 1.27 双进程 + OpenAPI 3.0 契约优先（oapi-codegen）与 sqlc，Go AST 锁死 SQL 权限，AI 归因经 math/big.Rat 逐数验算并支持 LMDI 降级。',
    outcome: '在线覆盖 M1–M7 七大模块与 23 项 OKR，实现三态数据诚实隔离与三副本灾备恢复演练。',
    proof: 'Go 1.27 双进程 (api/worker) · 三态数据诚实隔离 · 云库 + S3 age 加密 + NAS 三副本灾备',
    highlights: [
      { value: 'big.Rat', label: '有理数精确验算防幻觉' },
      { value: 'M1–M7', label: '全链路经营与 23 项 OKR' },
      { value: 'Go AST', label: '静态测试锁死权限边界' },
    ],
    linkUrl: 'https://tkpanel.exonflow.com',
    linkLabel: 'tkpanel.exonflow.com',
  },
  {
    id: 'miutenn',
    name: 'Miutenn 海外增长工作台',
    visibility: '在线',
    stack: 'Node 22 · PG17 · Meta',
    tagline: '海外广告赛马 × 韩国机自动双发',
    problem: '海外排期、广告调预算与飞书表台账割裂，跨区接口与发布链路维护成本高。',
    decision: '本地 PG17 毫秒直读联动韩国执行节点（7 条 Cron），打通 Meta API v25.0 与飞书 6 表双向互通。',
    outcome: '读库延迟 <5ms，Meta 10/10 端点探活稳定，支撑 41 条视频 14 天排期与 07:00 FB/IG 双发。',
    proof: 'Meta API v25.0 10/10 实测探活 · 韩国海外执行节点 · 开源 miutenn-social-playbook',
    highlights: [
      { value: '<5ms', label: '本地 PG17 毫秒级直读' },
      { value: '10/10', label: 'Meta API v25.0 探活' },
      { value: '7 Cron', label: '韩国节点全自动巡航' },
    ],
    linkUrl: 'https://miutenn.exonflow.com',
    linkLabel: 'miutenn.exonflow.com',
  },
  {
    id: 'doudouai',
    name: 'DoudouAI 微服务集群',
    visibility: '私有',
    stack: 'Go · gRPC · Consul',
    tagline: '8 微服务 DDD × gRPC 事件总线',
    problem: '多模态创作平台横跨鉴权、权益、计费与流程编排，单体服务耦合过重。',
    decision: '按 DDD 用 Go 拆分 Gateway、Auth、User、Entitlement、Billing、Creation、Flow 与 gRPC Stream EventBus 8 大服务。',
    outcome: '完整落地 Consul、RabbitMQ、Wire 与 OpenTelemetry 链路追踪，配套 Next.js 与管理台。',
    proof: 'Go + Gin + gRPC-Gateway + Consul + RabbitMQ + OpenTelemetry',
    highlights: [
      { value: '8 服务', label: '完整 DDD 领域边界拆分' },
      { value: 'gRPC', label: 'Stream 事件总线与网关' },
      { value: 'OTel', label: '全链路追踪 + Wire 注入' },
    ],
  },
  {
    id: 'video-compiler',
    name: 'TK AI 视频编排平台',
    visibility: '私有',
    stack: 'Go · Asynq · Kling',
    tagline: 'Shot DSL 编译 × 异步幂等生成',
    problem: 'AI 视频生成任务耗时长、结构输出不稳定且异步回调容易重复记账或丢单。',
    decision: '由 LLM 编译 4–6 Shot DSL 做强结构化校验，经 Asynq 异步调度 Kling API 并落盘回调幂等与死信队列。',
    outcome: '沉淀资产中心、审核交付包与单任务成功率/成本看板，故障可精确定位重试。',
    proof: 'Go + PostgreSQL + Redis + Asynq + S3 + Kling API',
    highlights: [
      { value: 'Shot DSL', label: 'LLM 编译结构化强校验' },
      { value: 'Asynq', label: '回调幂等与死信精准定位' },
      { value: '成本板', label: '单任务成功率与耗时追踪' },
    ],
  },
  {
    id: 'knowledge-officer',
    name: '飞书 AI 知识官 SaaS',
    visibility: '私有',
    stack: 'Go 1.23 · Next.js',
    tagline: '企业 Wiki 治理 × 可追溯多租户',
    problem: '企业知识库文档分散、过期内容难排查，传统问答缺乏原文溯源难以信任。',
    decision: '以 Go 1.23 (Gin) + Next.js 14 + PostgreSQL + Redis 构建多租户治理平台，前置 Wiki 结构体检与质量分级。',
    outcome: '支持跨租户知识质量盘点与精准定位原文段落的可追溯问答闭环。',
    proof: '多租户企业知识治理架构 · 结构化质量分析 · 原文可追溯问答',
    highlights: [
      { value: '多租户', label: '面向企业级知识库治理' },
      { value: '质量检', label: 'Wiki 结构分析与分级' },
      { value: '可追溯', label: '问答结果精准定位原文' },
    ],
  },
  {
    id: 'agent-toolchain',
    name: '原生 Agent 与自动化工具链',
    visibility: '开源',
    stack: 'Swift · CDP · Skills',
    tagline: '蓝牙端侧转写 × CDP 真实浏览器',
    problem: '高频开发协作中的语音输入延迟、采集接口不稳定与多平台视频分发步骤冗长。',
    decision: 'Swift 5.10 + 纯内存 whisper.cpp 打造开源语音键「豆桥」；基于 CDP 驱动本机浏览器做社媒公开话题 VOC 聚类；沉淀 17+ Skills 与 StillCast 发布台。',
    outcome: '豆桥开源（Apache-2.0，65 项自动化测试），CDP 插件零第三方 API 依赖，StillCast 支撑 10 部作品集短片。',
    proof: 'Apache-2.0 豆桥 (65 测试) · CDP 公开话题聚类 · 17+ 生产 Skills',
    highlights: [
      { value: '65 项', label: 'Swift / Py 端侧自动化测试' },
      { value: 'CDP', label: '本机浏览器公开话题聚类' },
      { value: '17+ 套', label: '渐进披露生产级 Skills' },
    ],
    linkUrl: 'https://github.com/sup-lh/beanbridge',
    linkLabel: 'github.com/sup-lh/beanbridge',
  },
] as const

export const CAREER_TIMELINE = [
  {
    period: '2026.02 — 至今',
    org: '深圳市数智玄策科技',
    role: 'AI 咨询架构师 → AI 方案研究院核心负责人 → 广深 9 人 FDE 负责人',
  },
  {
    period: '2025.01 — 2026.01',
    org: '深圳市知墨觉醒 AI',
    role: '架构部 AI 应用工程师（3 人核心团队 · 5 站矩阵 · 20W+/月 GMV）',
  },
  {
    period: '2025.06',
    org: '广州商学院（黄埔）',
    role: '全日制本科 · 软件工程与 AI 应用实践',
  },
] as const

export const PRODUCTION_STACK = [
  { group: '后端与架构', items: 'Go (Gin · gRPC · sqlc · big.Rat) · Java (SpringBoot) · Node 22 · Python' },
  { group: '数据与分布式', items: 'PostgreSQL / pgvector · Redis · Consul · RabbitMQ · RocketMQ · Asynq · OTel' },
  { group: 'AI 与交付', items: 'Multi-Agent · RAG / Rerank · Dify 私有化 · 飞书 OpenAPI · Meta API · CDP' },
  { group: '前端与端侧', items: 'TypeScript · React 19 · Next.js · Vue 3 · TanStack · Swift 5.10 (whisper.cpp)' },
] as const

interface BuilderProjectsBenchProps {
  compact?: boolean
}

export function BuilderProjectsBench({ compact = false }: BuilderProjectsBenchProps) {
  const [activeId, setActiveId] = useState<string>(REAL_BUILT_PROJECTS[0].id)
  const activeProject =
    REAL_BUILT_PROJECTS.find((p) => p.id === activeId) ?? REAL_BUILT_PROJECTS[0]

  const inkText = '#141413'
  const inkBody = '#48423B'
  const inkMuted = '#756D63'
  const terracotta = '#C8552E'
  const rule = 'rgba(20, 20, 19, 0.09)'

  return (
    <div className={`flex flex-col ${compact ? 'gap-7' : 'justify-between gap-8 h-full'}`}>
      {/* 2×3 Borderless Tonal Architectural System Tiles (KVART Inverse Highlight!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {REAL_BUILT_PROJECTS.map((proj, idx) => {
          const isSelected = proj.id === activeProject.id
          const isHighlightTag = proj.visibility === '在线' || proj.visibility === '开源'
          return (
            <button
              key={proj.id}
              type="button"
              onMouseEnter={() => {
                if (!isSelected) {
                  hapticSound.tick(520 + idx * 45)
                  setActiveId(proj.id)
                }
              }}
              onFocus={() => setActiveId(proj.id)}
              onClick={() => {
                hapticSound.tick(520 + idx * 45)
                setActiveId(proj.id)
              }}
              className={`relative cursor-pointer text-left rounded-[20px] transition-all duration-300 flex flex-col justify-between ${
                compact ? 'px-5 py-4 gap-3' : 'p-5 sm:p-6 gap-4'
              }`}
              style={{
                backgroundColor: isSelected ? '#141413' : 'rgba(230, 223, 213, 0.62)',
                color: isSelected ? '#F4EFE6' : inkText,
              }}
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span
                  className="font-mono-tech shrink-0 whitespace-nowrap"
                  style={{
                    color: isSelected
                      ? '#DFB27C'
                      : isHighlightTag
                        ? terracotta
                        : inkMuted,
                  }}
                >
                  {proj.visibility}
                </span>
                <span
                  className="font-mono-tech truncate"
                  style={{ color: isSelected ? 'rgba(244, 239, 230, 0.58)' : inkMuted }}
                >
                  {proj.stack}
                </span>
              </div>

              <div>
                <div
                  className={`font-archivo font-bold leading-snug ${
                    compact ? 'text-[16px] whitespace-nowrap' : 'text-[17px]'
                  }`}
                >
                  {proj.name}
                </div>
                {!compact ? (
                  <div
                    className="text-[12.5px] mt-1 leading-snug whitespace-nowrap overflow-hidden text-ellipsis"
                    style={{ color: isSelected ? 'rgba(244, 239, 230, 0.68)' : inkMuted }}
                  >
                    {proj.tagline}
                  </div>
                ) : null}
              </div>
            </button>
          )
        })}
      </div>

      {/* Stationary Focal Project Detail Vessel (Open-Air Tonal Plinth, Zero Borders!) */}
      <div className="rounded-[24px] bg-[#E6DFD5]/58 p-6 sm:p-8 flex flex-col justify-between gap-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h3
                    className="font-archivo text-[clamp(22px,2vw,30px)] font-extrabold leading-tight tracking-[-0.02em]"
                    style={{ color: inkText }}
                  >
                    {activeProject.name}
                  </h3>
                  <span
                    className="font-mono-tech text-[12px]"
                    style={{
                      color:
                        activeProject.visibility === '在线' || activeProject.visibility === '开源'
                          ? terracotta
                          : inkMuted,
                    }}
                  >
                    {activeProject.visibility} · {activeProject.stack}
                  </span>
                </div>

                {activeProject.linkUrl ? (
                  <a
                    href={activeProject.linkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#141413] text-[#FAF8F4] font-mono-tech text-[12px] hover:bg-[#C8552E] transition-colors"
                  >
                    <span>{activeProject.linkLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : null}
              </div>

              <div className="space-y-2.5 text-[14px] sm:text-[14.5px] leading-[1.76] max-w-[68ch] pt-1">
                <div className="grid grid-cols-[36px_1fr] gap-3 items-baseline">
                  <span className="font-mono-tech text-[11px]" style={{ color: inkMuted }}>问题</span>
                  <span style={{ color: inkBody }}>{activeProject.problem}</span>
                </div>
                <div className="grid grid-cols-[36px_1fr] gap-3 items-baseline">
                  <span className="font-mono-tech text-[11px] font-medium" style={{ color: terracotta }}>决策</span>
                  <span style={{ color: inkText }}>{activeProject.decision}</span>
                </div>
                <div className="grid grid-cols-[36px_1fr] gap-3 items-baseline">
                  <span className="font-mono-tech text-[11px]" style={{ color: inkMuted }}>结果</span>
                  <span style={{ color: inkBody }}>{activeProject.outcome}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t"
                style={{ borderColor: rule }}
              >
                {activeProject.highlights.map((h) => (
                  <div key={h.label}>
                    <div
                      className="font-archivo font-black text-[26px] leading-none tracking-[-0.02em]"
                      style={{ color: inkText }}
                    >
                      {h.value}
                    </div>
                    <div className="text-[12.5px] mt-1.5 leading-snug" style={{ color: inkMuted }}>
                      {h.label}
                    </div>
                  </div>
                ))}
              </div>

              {!compact ? (
                <div className="text-[12.5px] font-mono-tech" style={{ color: inkMuted }}>
                  {activeProject.proof}
                </div>
              ) : null}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
