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
  brief: string
  summary: string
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
    brief: '面向跨境多店铺的防幻觉经营 SaaS（M1–M7 + 23 项 OKR）：Go AST 锁死行级权限，AI 归因经 math/big.Rat 逐数验算，不通过即降级确定性 LMDI。',
    summary:
      '面向跨境多店铺经营的企业级小型 SaaS（M1–M7 七大模块 + 23 项 OKR 自动核算）：采用 OpenAPI 0.33 + sqlc 强契约、飞书 OAuth + permission.Scope 贯穿 SQL 与 Go AST 特权静态测试；所有 AI 归因经 math/big.Rat 逐数验算，不通过即降级确定性 LMDI 拆解。',
    proof: 'Go 1.27 双进程 (api/worker) · 三态数据诚实隔离 · 云库 + S3 age 加密 + NAS 三副本灾备演练',
    highlights: [
      { value: 'big.Rat', label: '有理数精确验算防编数' },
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
    brief: '本地 PG17 毫秒直读联动韩国执行节点（7 条 Cron），打通 Meta API v25.0 与飞书 6 表互通，覆盖广告赛马与 41 条视频自动双发。',
    summary:
      '服务端网关直连本地 PostgreSQL 17（<5ms 直读）并调度韩国海外执行节点（7 条 systemd Cron），打通 Meta Graph & Marketing API v25.0 与飞书 6 张多维表格双向互通，覆盖广告组调预算赛马、4 素材并排裁决与 41 条 Drive 视频自动排期双发。',
    proof: 'Meta API v25.0 10/10 实测探活 · 韩国海外执行节点 · 同步开源 miutenn-social-playbook',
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
    brief: '按 DDD 用 Go 从零拆分 Gateway、Auth、Billing、Creation、Flow 与 EventBus 等 8 大微服务，落地 Consul、RabbitMQ 与 OTel。',
    summary:
      '基于领域驱动设计（DDD）用 Go 从零构建的 AI 创作微服务集群：独立拆分 Gateway、Auth、User、Entitlement（权益）、Billing（计费）、Creation、Flow 编排与 gRPC Stream EventBus，完整落地 Consul 注册发现、RabbitMQ、Wire 注入与 OpenTelemetry 链路追踪。',
    proof: 'Go + Gin + gRPC-Gateway + Consul + RabbitMQ + OpenTelemetry · 配套 Next.js 与管理台',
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
    brief: '由 LLM 编译 4–6 Shot DSL 做强结构化校验，通过 Asynq 异步队列调度 Kling API，落盘回调幂等、死信定位与单任务成本看板。',
    summary:
      '把不稳定的 AI 视频生成改造成确定性编排管线：资产中心异步创建商品 Element，导演台由 LLM 编译 4–6 Shot DSL 并做强结构化校验，通过 Asynq 异步队列提交 Kling API，完整实现回调幂等、死信定位、审核交付包与单任务成本看板。',
    proof: 'Go + PostgreSQL + Redis + Asynq + S3 + Kling API · 导演台 DSL 强校验 + 回调幂等',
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
    brief: 'Go 1.23 + Next.js 构建的企业级多租户治理 SaaS，对飞书 Wiki 做结构化质量体检、分级治理与精准定位原文的可追溯问答。',
    summary:
      '直击企业知识库“文档杂乱、过期难查、问答不可追溯”痛点，以 Go 1.23 (Gin) + Next.js 14 + PostgreSQL + Redis 构建多租户治理平台，对飞书 Wiki 做结构化体检、质量分级治理与带来源定位的可追溯问答。',
    proof: '多租户企业知识治理架构 · 结构化质量分析 · 来源可追溯问答闭环',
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
    brief: '开源 Swift 蓝牙端侧转写硬件键「豆桥」（65 项测试）、CDP 真实浏览器小红书 VOC 聚类，以及 17+ 生产级 Agent Skills 与 6 平台发布中枢。',
    summary:
      '持续把高频工作流工具化：Swift 5.10 + 纯内存 whisper.cpp 打造开源硬件语音键「豆桥」（65 项测试）；用 CDP 驱动本机真实 Chrome 跑通小红书话题采集→清洗→语义聚类 VOC 闭环（xhs-ai-harness）；沉淀 17+ 生产级 Agent Skills 与 StillCast 6 平台发布中枢。',
    proof: 'Apache-2.0 豆桥 (65 测试) · CDP 无第三方 API 采集聚类 · 17+ 生产 Skills',
    highlights: [
      { value: '65 项', label: 'Swift / Py 端侧自动化测试' },
      { value: 'CDP', label: '本机真实 Chrome VOC 聚类' },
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
    role: 'AI 咨询架构师 → 研究院主 R → 广深 9 人 FDE 负责人',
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

              <p className="text-[15px] leading-[1.82] max-w-[64ch]" style={{ color: inkBody }}>
                {compact ? activeProject.brief : activeProject.summary}
              </p>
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
