import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { ResumeExperience, ResumeProject } from '../data/resumeData'
import { BoyBikeScene } from './BoyBikeScenes'
import { DotMatrixNumber } from './DotMatrixNumber'
import { RichText } from './RichText'

export type DrawerItem =
  | { kind: 'project'; project: ResumeProject }
  | { kind: 'experience'; experience: ResumeExperience }

interface DetailDrawerProps {
  item: DrawerItem | null
  onClose: () => void
  onSelectProject?: (indexDelta: number) => void
}

/**
 * Serene slide-over reading sheet with bespoke architectural visualization
 * tailored uniquely to each of the 4 flagship projects.
 */
export function DetailDrawer({ item, onClose, onSelectProject }: DetailDrawerProps) {
  useEffect(() => {
    if (!item) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        item.kind === 'project' ? item.project.shortTitle : item.experience.shortCompany
      }
      className="fixed inset-0 z-[70] flex justify-end"
    >
      {/* Calm smoked gallery backdrop */}
      <div
        onClick={onClose}
        className="drawer-backdrop fixed inset-0 bg-[#141414]/25 backdrop-blur-[2px]"
      />

      {/* Pure-white editorial reading sheet */}
      <aside
        data-lenis-prevent
        className="drawer-sheet relative z-10 w-full max-w-[640px] h-full bg-white border-l border-[var(--rule)] flex flex-col"
      >
        {/* Quiet top bar */}
        <div className="shrink-0 h-14 sm:h-16 px-5 sm:px-10 border-b border-[var(--rule-subtle)] flex items-center justify-between">
          <span className="font-mono-tech text-[13px] text-[var(--ink-faint)]">
            {item.kind === 'project'
              ? `代表作 · ${item.project.index}`
              : `经历 · ${item.experience.index}`}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭阅读层"
            data-cursor-label="ESC"
            className="cursor-target inline-flex items-center gap-1.5 px-2 py-1 text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <span>关闭</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable reading body (data-lenis-prevent lets native wheel & touch scroll work cleanly) */}
        <div
          key={item.kind === 'project' ? item.project.id : item.experience.id}
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-10 py-7 sm:py-9 space-y-7 sm:space-y-8 tab-panel-settle"
        >
          {item.kind === 'project' ? (
            <ProjectReaderBody project={item.project} />
          ) : (
            <ExperienceReaderBody experience={item.experience} />
          )}
        </div>

        {/* Bottom monograph pagination for projects */}
        {item.kind === 'project' && onSelectProject && (
          <div className="shrink-0 px-5 sm:px-10 py-3.5 sm:py-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-[var(--rule-subtle)] flex items-center justify-between text-[13px] text-[var(--ink-muted)]">
            <button
              type="button"
              onClick={() => onSelectProject(-1)}
              className="cursor-target inline-flex items-center gap-1.5 px-2 py-1 hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>上一项</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(1)}
              className="cursor-target inline-flex items-center gap-1.5 px-2 py-1 hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <span>下一项</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}

/* ==================== BESPOKE MODULE 01: ENTERPRISE TOPOLOGY COMPARE ==================== */
const ENTERPRISE_TOPO = [
  {
    id: 'pengni',
    tab: '澎尼科技',
    dotNum: '156',
    dotUnit: 'AI 月活',
    before: '纯云端工作流排队延迟、Token 损耗高且无法触达内网自研系统',
    after: '内网 Docker Dify + OpenAPI 接入豆包工作伙伴 + 长连接异步审批',
    tradeoff: '仅关键决策节点调用 AI，用长上下文规则校验突破原生分支上限。',
  },
  {
    id: 'glinet',
    tab: 'GL.iNet',
    dotNum: '616',
    dotUnit: 'MAU · 500+ 人',
    before: '前期页面嵌入方案因底层不兼容受阻，钉钉与飞书审批割裂',
    after: '飞书统一发起 + 双端自建应用 + Python 中转同步 + SAP 自动对账',
    tradeoff: '以中转解耦代替脆弱的前端嵌入，同步跑通 IT 工单检索→建单→反哺闭环。',
  },
  {
    id: 'shifang',
    tab: '什方 / 套件',
    dotNum: '79%',
    dotUnit: '消耗率 · 5+ 企业',
    before: '外采传统 OCR 准确率与边际成本难兼顾，单客重定制交付周期长',
    after: '原生多模态 AI + 发票查重池 → 抽象为 1 小时级标准复刻套件',
    tradeoff: '结合莎诺 199 表迁移与主流 ERP 30 分钟级同步，把单点攻坚沉淀为复刻底座。',
  },
] as const

function EnterpriseTopologyModule() {
  const [idx, setIdx] = useState(0)
  const item = ENTERPRISE_TOPO[idx]

  return (
    <div className="pt-6 border-t border-[var(--rule)] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-5">
          {ENTERPRISE_TOPO.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`cursor-target text-[14px] pb-1 transition-colors cursor-pointer ${
                i === idx
                  ? 'oil-tab-active font-semibold'
                  : 'text-[var(--ink-faint)] hover:text-[var(--ink)]'
              }`}
            >
              {t.tab}
            </button>
          ))}
        </div>

        <div className="flex items-end gap-2 shrink-0">
          <DotMatrixNumber value={item.dotNum} size="md" revealOnScroll={false} />
          <span className="text-[12.5px] text-[var(--ink-muted)] leading-none pb-0.5 whitespace-nowrap">
            {item.dotUnit}
          </span>
        </div>
      </div>

      {/* Before -> After Topology Contrast */}
      <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-[var(--rule)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--rule)]">
        <div className="py-4 sm:pr-5">
          <div className="flex items-center gap-2 text-[12.5px] text-[var(--ink-faint)]">
            <span className="w-3 border-t border-dashed border-[var(--ink-faint)]" />
            <span>原方案瓶颈</span>
          </div>
          <p className="mt-2 text-[14px] leading-[1.7] text-[var(--ink-muted)]">
            {item.before}
          </p>
        </div>
        <div className="py-4 sm:pl-5">
          <div className="flex items-center gap-2 text-[12.5px] font-medium text-[var(--ink)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--ember)]" />
            <span>私有化重构方案</span>
          </div>
          <p className="mt-2 text-[14px] leading-[1.7] text-[var(--ink)] font-medium">
            {item.after}
          </p>
        </div>
      </div>

      <p className="text-[14px] leading-[1.75] text-[var(--ink-muted)] pl-3.5 border-l-2 border-[var(--butter)]">
        {item.tradeoff}
      </p>
    </div>
  )
}

/* ==================== BESPOKE MODULE 02: V1 -> V2 -> V3 HAIRLINE TIMELINE ==================== */
const BAILU_GENS = [
  {
    gen: 'V1',
    name: '自研全栈站',
    dotNum: '01',
    why: '满足会员微信扫码零门槛访问与防账号共享诉求，独立交付 Go (Gin) + pgvector + Redis + Next.js 生产系统。',
    boundary: '客户缺乏专职 IT 运维团队，独立服务器与日常内容更新维护成本过高。',
    steps: ['Query 改写', '向量/联网双协程', 'Rerank 阈值门控', '时间线溯源 SSE'],
  },
  {
    gen: 'V2',
    name: '零运维迁移',
    dotNum: '02',
    why: '不为技术而自研，果断切换至飞书知识空间 + Aily 智能体，彻底释放独立服务器成本，运营零代码维护。',
    boundary: '原生知识空间仅文本切片难以检索文档配图，且 Web SDK 无法直嵌微信小程序。',
    steps: ['三轨意图路由', '内外空间隔离', '元数据防注入熔断', '运营零代码更新'],
  },
  {
    gen: 'V3',
    name: '混合扩展架构',
    dotNum: '03',
    why: '单一知识空间复用 + 小程序侧 MCP / OpenAPI 桥接 + 多模态后端回传，避免双库维护同时补齐多端触达。',
    boundary: '在零运维成本与多端能力之间取得最优 ROI 平衡。',
    steps: ['单一知识空间', 'MCP / OpenAPI 桥接', '多模态图片回传', '微信小程序触达'],
  },
] as const

function RagTimelineModule() {
  const [idx, setIdx] = useState(0)
  const current = BAILU_GENS[idx]

  return (
    <div className="pt-6 border-t border-[var(--rule)] space-y-6">
      {/* Hairline & Dot Timeline Scrubber (from diffused-dot-dashboard) */}
      <div className="relative pt-2 pb-1">
        <div className="absolute left-4 right-4 top-[15px] h-px bg-[var(--rule-strong)]" />
        <div
          className="absolute left-4 top-[15px] h-px bg-[var(--ink)] transition-all duration-300"
          style={{ width: `calc(${(idx / (BAILU_GENS.length - 1)) * 100}% - ${idx === 0 ? 0 : 16}px)` }}
        />

        <div className="relative flex items-start justify-between">
          {BAILU_GENS.map((g, i) => {
            const active = i === idx
            return (
              <button
                key={g.gen}
                type="button"
                onClick={() => setIdx(i)}
                className="cursor-target group flex flex-col items-center gap-2 px-2 py-0.5 cursor-pointer"
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border transition-all duration-200 flex items-center justify-center ${
                    active
                      ? 'border-[var(--ink)] bg-[var(--butter)] scale-110'
                      : i < idx
                        ? 'border-[var(--ink)] bg-[var(--ink)]'
                        : 'border-[var(--rule-strong)] bg-white group-hover:border-[var(--ink)]'
                  }`}
                >
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[var(--ember)]" />}
                </span>
                <span
                  className={`text-[13px] transition-colors ${
                    active ? 'text-[var(--ink)] font-semibold' : 'text-[var(--ink-faint)]'
                  }`}
                >
                  {g.gen} · {g.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Why vs Boundary Split */}
      <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-[var(--rule)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--rule)]">
        <div className="py-4 sm:pr-5">
          <div className="text-[12.5px] font-medium text-[var(--ink)]">这一代的核心决策</div>
          <p className="mt-2 text-[14px] leading-[1.72] text-[var(--ink-secondary)]">
            {current.why}
          </p>
        </div>
        <div className="py-4 sm:pl-5">
          <div className="text-[12.5px] text-[var(--ink-faint)]">识别到的边界</div>
          <p className="mt-2 text-[14px] leading-[1.72] text-[var(--ink-muted)]">
            {current.boundary}
          </p>
        </div>
      </div>

      {/* Crisp inline 4-step path */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13.5px] text-[var(--ink)]">
        {current.steps.map((s, sIdx) => (
          <span key={s} className="inline-flex items-center gap-2">
            {sIdx > 0 && <span className="text-[var(--ink-faint)]">→</span>}
            <span className={sIdx === 3 ? 'font-semibold' : ''}>{s}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ==================== BESPOKE MODULE 03: BEFORE / AFTER SPECTRUM BARS ==================== */
const CROSSBORDER_BARS = [
  {
    id: 'yifangwei',
    label: '一方蔚 · 选品判断成功率',
    dotNum: '30→60%',
    beforeLabel: 'v0 宽泛否决 30%',
    afterLabel: 'v4.2 硬规则 + 盲测 60%',
    beforePct: 30,
    afterPct: 60,
    note: '放弃让 AI 直接下结论，收敛为认证/侵权硬红线熔断 + 10 组离线盲测 + 属性占位矩阵人机协同，移交 6–10 人研发团队。',
  },
  {
    id: 'haixing',
    label: '氦星科技 · 单次选品决策耗时',
    dotNum: '15',
    dotSuffix: 'min',
    beforeLabel: '人工调研 2-3 小时',
    afterLabel: '五阶段 + 四角色 AI 盲审 10-15 分钟',
    beforePct: 100,
    afterPct: 10,
    note: '规避纯自主 Agent 死循环，拆解单环节 4 万字符超长 Prompt 失真，通用竞品流水线同步压至 38 分钟。',
  },
  {
    id: 'beelink',
    label: '云泽电子 · 商品图 Prompt 调优',
    dotNum: '2',
    dotSuffix: '天',
    beforeLabel: '黑盒全量生图 14 天',
    afterLabel: '白底止损阀 + 物理硬约束 2 天',
    beforePct: 100,
    afterPct: 14,
    note: '配套 Python + 浏览器 RPA 采集 6 类亚马逊运营数据（准确度 95%+），跨部门沟通提效 50%。',
  },
] as const

function CrossBorderSpectrumModule() {
  const [idx, setIdx] = useState(0)
  const active = CROSSBORDER_BARS[idx]

  return (
    <div className="pt-6 border-t border-[var(--rule)] space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="text-[14px] font-semibold text-[var(--ink)]">{active.label}</div>
        <div className="flex items-end gap-1.5 shrink-0">
          <DotMatrixNumber value={active.dotNum} size="md" revealOnScroll={false} />
          {'dotSuffix' in active && (
            <span className="text-[13px] font-medium text-[var(--ink-muted)] leading-none pb-0.5 whitespace-nowrap">
              {active.dotSuffix}
            </span>
          )}
        </div>
      </div>

      {/* Interactive Comparative Spectrum Bars (quiet-precision-workbench style) */}
      <div className="space-y-3">
        {CROSSBORDER_BARS.map((bar, i) => {
          const isSelected = i === idx
          return (
            <button
              key={bar.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`cursor-target w-full text-left py-3 px-3.5 rounded-[8px] border transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[var(--ink)]/30 bg-[var(--paper)]'
                  : 'border-[var(--rule-subtle)] hover:border-[var(--rule-strong)]'
              }`}
            >
              <div className="flex items-center justify-between text-[13px] mb-2">
                <span className={isSelected ? 'font-semibold text-[var(--ink)]' : 'text-[var(--ink-muted)]'}>
                  {bar.label}
                </span>
                <span className="font-mono-tech text-[12px] text-[var(--ink-faint)]">
                  {bar.afterLabel}
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-[5px] w-full bg-[var(--rule-subtle)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D0CFC9] rounded-full"
                    style={{ width: `${bar.beforePct}%` }}
                  />
                </div>
                <div className="h-[5px] w-full bg-[var(--rule-subtle)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--ink)] rounded-full transition-all duration-300"
                    style={{ width: `${bar.afterPct}%` }}
                  />
                </div>
              </div>
            </button>
          )
        })}
      </div>

      <p className="text-[14px] leading-[1.75] text-[var(--ink-muted)] pl-3.5 border-l-2 border-[var(--butter)]">
        {active.note}
      </p>
    </div>
  )
}

/* ==================== BESPOKE MODULE 04: 5 SAAS MATRIX + MIDPLATFORM FOUNDATION ==================== */
const SAAS_PRODUCTS = [
  {
    name: '智能笔尖',
    domain: 'aibijian.com',
    desc: '一站式 AI 选题 / 写作 / 配图 / 排版 / 多平台分发，1 分钟产出，贡献 20w+/月 主营收。',
    layers: [0, 1, 2, 3, 4],
  },
  {
    name: '超级图图',
    domain: 'tutu.aismrti.com',
    desc: 'AI 图像创作 SaaS，提示词编排、异步绘图调度与版权校验。',
    layers: [0, 1, 3, 4],
  },
  {
    name: '觉醒学院 & 笔尖数据',
    domain: 'jxxy / bijiandata',
    desc: '内容学习平台与媒体文章数据中心，支撑用户留存与选题数据决策。',
    layers: [0, 2, 3],
  },
  {
    name: '应用中心 & 平台中心',
    domain: 'aiawaken / platform',
    desc: '多租户店铺底座，统一多站点、多应用、平台币与分销结算。',
    layers: [0, 1, 2, 3],
  },
] as const

const MIDPLATFORMS = ['用户中台', '支付状态机', '数据中台', '统一 SSO', 'AI 创作网关'] as const

function SaasMatrixModule() {
  const [selected, setSelected] = useState(0)
  const product = SAAS_PRODUCTS[selected]

  return (
    <div className="pt-6 border-t border-[var(--rule)] space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3.5">
        <div>
          <div className="text-[14px] font-semibold text-[var(--ink)]">
            线上产品矩阵 × 五大中台底座
          </div>
          <div className="text-[13px] text-[var(--ink-faint)] mt-0.5">
            点击任意产品查看复用的中台能力
          </div>
        </div>
        <div className="flex items-end gap-2 shrink-0">
          <DotMatrixNumber value="100%" size="md" revealOnScroll={false} />
          <span className="text-[12.5px] text-[var(--ink-muted)] leading-none pb-0.5 whitespace-nowrap">
            复用
          </span>
        </div>
      </div>

      {/* 4 Product Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {SAAS_PRODUCTS.map((item, i) => {
          const active = i === selected
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setSelected(i)}
              className={`cursor-target text-left p-3.5 rounded-[8px] border transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--ink)] bg-[var(--butter-soft)]/55'
                  : 'border-[var(--rule)] hover:border-[var(--rule-strong)]'
              }`}
            >
              <div>
                <div className="text-[14px] font-semibold text-[var(--ink)]">
                  {item.name}
                </div>
                <div className="font-mono-tech text-[11px] text-[var(--ink-faint)] mt-0.5">
                  {item.domain}
                </div>
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-muted)]">
                {item.desc}
              </p>
            </button>
          )
        })}
      </div>

      {/* Shared 5-Midplatform Foundation Bar (wraps cleanly on mobile, 5 columns on sm+) */}
      <div className="pt-3 border-t border-[var(--rule)]">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-center">
          {MIDPLATFORMS.map((layer, lIdx) => {
            const lit = (product.layers as readonly number[]).includes(lIdx)
            return (
              <div
                key={layer}
                className={`py-2 px-1 rounded-[6px] border text-[11.5px] transition-all duration-200 ${
                  lit
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-white font-medium'
                    : 'border-[var(--rule-subtle)] bg-[var(--surface-muted)] text-[var(--ink-faint)]'
                }`}
              >
                {layer}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ==================== SHARED READER SHELLS ==================== */
function ProjectReaderBody({ project }: { project: ResumeProject }) {
  return (
    <>
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 className="text-[26px] sm:text-[30px] font-bold tracking-[-0.03em] text-[var(--ink)] leading-tight">
            {project.shortTitle}
          </h2>
          <p className="mt-2.5 text-[14px] text-[var(--ink-muted)]">{project.roleTag}</p>
        </div>
        <BoyBikeScene id={project.id} framed={false} alwaysLit={true} className="w-36 shrink-0 hidden sm:block" />
      </div>

      <p className="text-[15.5px] leading-[1.85] text-[var(--ink-secondary)]">
        {project.summary}
      </p>

      {/* Project-specific bespoke interactive module */}
      {project.id === 'enterprise-private-integration' && <EnterpriseTopologyModule />}
      {project.id === 'bailu-rag-platform' && <RagTimelineModule />}
      {project.id === 'crossborder-ai-system' && <CrossBorderSpectrumModule />}
      {project.id === 'aibijian' && <SaasMatrixModule />}

      {/* Full Architecture & Trade-off Bullets */}
      <div className="pt-6 border-t border-[var(--rule)] space-y-4">
        <h3 className="text-[14px] font-semibold text-[var(--ink)]">完整架构与权衡</h3>
        <ul className="space-y-4">
          {project.bullets.map((b, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[15px] leading-[1.85] text-[var(--ink-secondary)]"
            >
              <span className="mt-[11px] w-1.5 h-1.5 rounded-full bg-[var(--ember)] shrink-0" />
              <RichText text={b} />
            </li>
          ))}
        </ul>
      </div>

      {/* Clean technical colophon */}
      <div className="pt-5 border-t border-[var(--rule-subtle)] text-[13px] text-[var(--ink-muted)] leading-relaxed">
        {project.techStack.join('  ·  ')}
      </div>
    </>
  )
}

function ExperienceReaderBody({ experience }: { experience: ResumeExperience }) {
  return (
    <>
      <div>
        <div className="font-mono-tech text-[13px] text-[var(--ink-faint)]">
          {experience.period}
        </div>
        <h2 className="mt-2 text-[26px] sm:text-[30px] font-bold tracking-[-0.03em] text-[var(--ink)] leading-tight">
          {experience.company}
        </h2>
        <p className="mt-2 text-[15px] text-[var(--ink-secondary)]">
          {experience.position}
        </p>
      </div>

      <div className="py-1 flex justify-start">
        <BoyBikeScene id={experience.doodle} className="w-[240px]" />
      </div>

      <p className="text-[15.5px] leading-[1.85] text-[var(--ink-secondary)]">
        {experience.summary}
      </p>

      <div className="pt-6 border-t border-[var(--rule)] divide-y divide-[var(--rule-subtle)]">
        {experience.stages.map((stage) => (
          <div key={stage.title} className="py-5 first:pt-0 last:pb-0 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[16px] font-semibold text-[var(--ink)]">{stage.title}</h3>
              <span className="font-mono-tech text-[13px] text-[var(--ink-faint)]">
                {stage.period}
              </span>
            </div>
            <ul className="space-y-3">
              {stage.bullets.map((b, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-[15px] leading-[1.85] text-[var(--ink-secondary)]"
                >
                  <span className="mt-[11px] w-1.5 h-1.5 rounded-full bg-[var(--ember)] shrink-0" />
                  <RichText text={b} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  )
}
