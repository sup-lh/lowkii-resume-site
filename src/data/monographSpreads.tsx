import { useState, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, ShieldAlert, CheckCircle2 } from 'lucide-react'
import type { ResumeProject } from './resumeData'
import { DotMatrixNumber } from '../components/DotMatrixNumber'

export interface BookSpread {
  id: string
  chLabel: string
  tabTitle: string
  leftPage: ReactNode
  rightPage: ReactNode
  mobilePage: ReactNode
}

/* ==================== INTERACTIVE BOOK WIDGETS (100% NATIVE DOM, ZERO SVG FLOWCHARTS) ==================== */

/** 142-Enterprise Portfolio Lamp Matrix for Vol.01 Ch.01 */
function PortfolioLampMatrix() {
  const [filter, setFilter] = useState<'qualified' | 'doubao' | 'all'>('qualified')
  const litCount = filter === 'all' ? 142 : filter === 'qualified' ? 45 : 48
  const litColor = filter === 'doubao' ? 'var(--butter)' : 'var(--ember)'

  return (
    <div className="space-y-3 pt-4 border-t border-[var(--rule-subtle)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] text-[var(--ink-faint)]">
          142 家服务盘灯珠矩阵
        </span>
        <div className="flex items-center gap-1 font-mono-tech text-[10px]">
          {(
            [
              { id: 'qualified', label: 'AI 达标 45' },
              { id: 'doubao', label: '豆包 48' },
              { id: 'all', label: '全盘 142' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setFilter(f.id)
              }}
              className={`px-1.5 py-0.5 rounded-[4px] border cursor-pointer transition-colors ${
                filter === f.id
                  ? 'border-[var(--ink)] bg-[#FFFDF4] text-[var(--ink)] font-semibold'
                  : 'border-[var(--rule)] text-[var(--ink-faint)] hover:text-[var(--ink)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="grid gap-[4px]"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(7px, 1fr))' }}
        aria-label={`142 家企业中点亮 ${litCount} 家`}
      >
        {Array.from({ length: 142 }).map((_, i) => (
          <span
            key={i}
            className="w-[6px] h-[6px] rounded-full transition-colors duration-300"
            style={{
              backgroundColor:
                i < litCount
                  ? filter === 'all'
                    ? 'rgba(20, 20, 20, 0.55)'
                    : litColor
                  : 'rgba(20, 20, 20, 0.09)',
            }}
          />
        ))}
      </div>
    </div>
  )
}

/** Tactile 3-Slider Pre-Sales FDE Dispatch Scorer for Vol.01 Ch.02 */
function DispatchScoreSandbox() {
  const [scale, setScale] = useState(22)
  const [pain, setPain] = useState(18)
  const [windowScore, setWindowScore] = useState(16)
  const total = scale + pain + windowScore
  const triggered = total >= 50

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="space-y-3 pt-4 border-t border-[var(--rule-subtle)]"
    >
      <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px]">
        <span className="text-[var(--ink-faint)]">DISPATCH SIMULATOR · 拖动测试派单</span>
        <span
          className={`font-bold whitespace-nowrap shrink-0 ${triggered ? 'text-[var(--ember)]' : 'text-[var(--ink-muted)]'}`}
        >
          {total} / 100
        </span>
      </div>

      <div className="space-y-2">
        {[
          { label: '企业体量', val: scale, max: 35, set: setScale },
          { label: 'AI 痛点强度', val: pain, max: 35, set: setPain },
          { label: '交付窗口期', val: windowScore, max: 30, set: setWindowScore },
        ].map((s) => (
          <label key={s.label} className="block space-y-1">
            <div className="flex justify-between text-[11px] font-mono-tech text-[var(--ink-muted)]">
              <span>{s.label}</span>
              <span className="text-[var(--ink)] font-semibold">{s.val}</span>
            </div>
            <input
              type="range"
              min={5}
              max={s.max}
              value={s.val}
              onChange={(e) => s.set(Number(e.target.value))}
              className="w-full h-1.5 accent-[#FF6B1A] cursor-pointer"
            />
          </label>
        ))}
      </div>

      <div
        className={`px-3 py-2 rounded-[6px] border text-[11.5px] font-mono-tech flex items-center justify-between gap-2 transition-colors ${
          triggered
            ? 'bg-[#FFF5EE] border-[var(--ember)] text-[var(--ink)]'
            : 'bg-[#F8F7F2] border-[var(--rule)] text-[var(--ink-muted)]'
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          {triggered ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ember)] shrink-0" />
          ) : (
            <ShieldAlert className="w-3.5 h-3.5 text-[var(--ink-faint)] shrink-0" />
          )}
          <span>{triggered ? '≥50 达标：自动拉群派单 + 卡片留痕' : '<50 分：缺项一次退回补齐'}</span>
        </span>
      </div>
    </div>
  )
}

/** Interactive Read-Only SAP Guardrail Test for Vol.02 Ch.02 */
function SapGuardrailTester() {
  const [tested, setTested] = useState(false)

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="space-y-2.5 pt-4 border-t border-[var(--rule-subtle)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] text-[var(--ink-faint)]">
          SECURITY REDLINE · 试试触发写回拦截
        </span>
        <button
          type="button"
          onClick={() => setTested((v) => !v)}
          className="px-2.5 py-1 rounded-[5px] border border-[var(--ink)] text-[11px] font-mono-tech text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors cursor-pointer"
        >
          {tested ? '重置测试' : '模拟 AI 写回 SAP'}
        </button>
      </div>
      <div
        className={`p-3 rounded-[6px] border font-mono-tech text-[11px] leading-[1.6] transition-all ${
          tested
            ? 'bg-[#FFF3EC] border-[var(--ember)] text-[var(--ink)]'
            : 'bg-[#F9F8F3] border-[var(--rule-subtle)] text-[var(--ink-muted)]'
        }`}
      >
        {tested ? (
          <>
            <div className="text-[var(--ember)] font-semibold">
              [BLOCKED] WRITE_SAP_LEDGER_DENIED
            </div>
            <div>只读隔离网关已拦截写回请求 · 仅输出差异对账单供财务人工复核。</div>
          </>
        ) : (
          <div>[READY] 电商-SAP 只读对账模式运行中 · 严守绝不写回 ERP/SAP 安全红线。</div>
        )}
      </div>
    </div>
  )
}

/** Interactive 5 Mid-Platforms Inspector for Vol.04 Ch.03 */
const MIDPLATFORMS = [
  {
    code: '01',
    name: '用户中心',
    short: '多租户 · businessId 隔离',
    detail: '承接单账号多店铺、单店铺多应用权限体系与 businessId 业务隔离，封装统一 SDK 供 5 站直调。',
  },
  {
    code: '02',
    name: '支付中心',
    short: '三级计费 · 支付状态机',
    detail: '「平台币 + 会员 + 应用积分」三级计费与严格支付状态机，打通订单、会员与分销结算对齐财务。',
  },
  {
    code: '03',
    name: '数据中心',
    short: '媒体文章与交易流水',
    detail: '统一沉淀各平台媒体文章、用户使用记录与购买流水，反哺矩阵产品热点选题与运营决策。',
  },
  {
    code: '04',
    name: 'SSO 单点登录',
    short: 'JWE 令牌 · 5 站互通',
    detail: '基于 SSO / JWE 统一令牌与鉴权限流，实现 aibijian / tutu / jxxy / bijiandata / aiawaken 无缝互通。',
  },
  {
    code: '05',
    name: '创作中心',
    short: 'AI 网关 · 开放 apikey',
    detail: '中心化 AI 创作网关，统一多模型调度、Key 管控与成本监控，对外开放 B 端/第三方 apikey。',
  },
] as const

function MidPlatformInteractivePage() {
  const [idx, setIdx] = useState(1)
  const active = MIDPLATFORMS[idx]

  return (
    <div onClick={(e) => e.stopPropagation()} className="space-y-3">
      <div className="divide-y divide-[var(--rule-subtle)] border-y border-[var(--rule)]">
        {MIDPLATFORMS.map((mp, i) => {
          const selected = i === idx
          return (
            <button
              key={mp.code}
              type="button"
              onClick={() => setIdx(i)}
              className={`w-full text-left py-2 px-2 -mx-2 rounded-[5px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                selected ? 'bg-[#FFFDF0]' : 'hover:bg-[#FAF9F4]'
              }`}
            >
              <div className="flex items-baseline gap-2 min-w-0">
                <span
                  className={`font-mono-tech text-[10.5px] shrink-0 ${
                    selected ? 'text-[var(--ember)] font-semibold' : 'text-[var(--ink-faint)]'
                  }`}
                >
                  {mp.code}
                </span>
                <span className="text-[13px] font-semibold text-[var(--ink)] truncate">
                  {mp.name}
                </span>
              </div>
              <span className="font-mono-tech text-[10.5px] text-[var(--ink-faint)] shrink-0">
                {mp.short}
              </span>
            </button>
          )
        })}
      </div>

      <div className="p-3 rounded-[8px] bg-[#FAF8F1] border border-[var(--rule-subtle)] space-y-1">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          中台 {active.code} · {active.name}
        </div>
        <p className="text-[12.5px] leading-[1.66] text-[var(--ink-secondary)]">{active.detail}</p>
      </div>
    </div>
  )
}

/* ==================== SHARED PAGE LAYOUT HELPERS ==================== */
function StandardRightChapter({
  label,
  steps,
  beforeLabel,
  before,
  afterLabel,
  after,
  principle,
}: {
  label: string
  steps: string[]
  beforeLabel: string
  before: string
  afterLabel: string
  after: string
  principle: string
}) {
  return (
    <div className="space-y-4">
      <div className="font-mono-tech text-[10px] tracking-[0.06em] text-[var(--ink-faint)]">
        [ {label} ]
      </div>

      <ol className="divide-y divide-[var(--rule-subtle)] border-y border-[var(--rule)]">
        {steps.map((s, i) => (
          <li key={s} className="py-2 flex items-baseline gap-2.5 text-[13px] leading-[1.6]">
            <span className="font-mono-tech text-[10.5px] font-semibold text-[var(--ember)] shrink-0">
              0{i + 1}
            </span>
            <span className="text-[var(--ink)]">{s}</span>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-0.5">
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-faint)]">--- {beforeLabel}</div>
          <p className="mt-1 text-[12.5px] leading-[1.66] text-[var(--ink-muted)]">{before}</p>
        </div>
        <div className="sm:border-l sm:border-[var(--rule-subtle)] sm:pl-3.5">
          <div className="font-mono-tech text-[10px] text-[var(--ink)] font-semibold inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--ember)]" />
            {afterLabel}
          </div>
          <p className="mt-1 text-[12.5px] leading-[1.66] text-[var(--ink)] font-medium">
            {after}
          </p>
        </div>
      </div>

      <p className="text-[12px] leading-[1.66] text-[var(--ink-muted)] border-l-2 border-[var(--butter)] pl-3">
        {principle}
      </p>
    </div>
  )
}

function ColophonSpread(
  project: ResumeProject,
  onNextVolume: () => void,
  onClose: () => void,
): BookSpread {
  const left = (
    <div className="space-y-4">
      <div className="font-mono-tech text-[10px] tracking-[0.06em] text-[var(--ember)] font-semibold">
        [ VERIFIED OUTCOMES · 可验证产出总表 ]
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {project.proofPoints.map((pt, i) => (
          <div
            key={pt.title}
            className="p-3.5 rounded-[8px] bg-[#FAF9F4] border border-[var(--rule-subtle)] space-y-1"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[18px] font-bold tracking-[-0.03em] text-[var(--ink)] tabular-nums">
                {pt.metric}
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--ember)]">0{i + 1}</span>
            </div>
            <div className="text-[13px] font-semibold text-[var(--ink)]">{pt.title}</div>
            <p className="text-[12px] leading-[1.6] text-[var(--ink-muted)]">{pt.detail}</p>
          </div>
        ))}
      </div>
    </div>
  )

  const right = (
    <div className="h-full flex flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] tracking-[0.06em] text-[var(--ink-faint)]">
          [ COLOPHON · 技术底座与版权页 ]
        </div>
        <h3 className="font-display-serif text-[24px] leading-tight text-[var(--ink)]">
          {project.shortTitle}
        </h3>
        <p className="text-[13px] leading-[1.72] text-[var(--ink-secondary)]">{project.summary}</p>

        <div className="pt-3 border-t border-[var(--rule)] space-y-2">
          <div className="font-mono-tech text-[10px] text-[var(--ink-faint)]">TECH STACK & MECHANISMS</div>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-[4px] bg-[#F7F6F0] border border-[var(--rule)] font-mono-tech text-[11px] text-[var(--ink-secondary)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {project.links && project.links.length > 0 && (
          <div className="pt-2 flex flex-wrap gap-3">
            {project.links.map((lk) => (
              <a
                key={lk.url}
                href={lk.url}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[var(--ink)] hover:text-[var(--ember)] transition-colors"
              >
                <span>{lk.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        )}
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="pt-4 border-t border-[var(--rule)] flex items-center justify-between gap-3"
      >
        <button
          type="button"
          onClick={onClose}
          className="font-mono-tech text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          合上专著
        </button>
        <button
          type="button"
          onClick={onNextVolume}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-[var(--ink)] text-white text-[12px] font-medium hover:bg-[var(--ember)] transition-colors cursor-pointer"
        >
          <span>翻阅下一册专著</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )

  return {
    id: `${project.id}-colophon`,
    chLabel: '封底',
    tabTitle: '产出与版权页',
    leftPage: left,
    rightPage: right,
    mobilePage: (
      <div className="space-y-5">
        {left}
        <div className="pt-4 border-t border-[var(--rule)]">{right}</div>
      </div>
    ),
  }
}

/* ==================== BUILD SPREADS FOR EACH OF THE 4 VOLUMES ==================== */
export function buildMonographSpreads(
  project: ResumeProject,
  onNextVolume: () => void,
  onClose: () => void,
): BookSpread[] {
  if (project.id === 'fde-delivery-engine') {
    const ch1Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.01 · 资产工业化 ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          把一线交付沉淀成标准弹药库
        </h3>
        <div className="flex flex-wrap items-end gap-3 pt-1">
          <DotMatrixNumber value="137" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            案例 · 58 弹药 · 61 旗舰方案
          </span>
        </div>
        <PortfolioLampMatrix />
      </div>
    )
    const ch1Right = (
      <StandardRightChapter
        label="执行链路与机制对照"
        steps={[
          '发起并主导 FFCC 案例中心扩至 137 项（个人直接署名 39 项）',
          '抽象 58 套标准复刻弹药（13 套 10m 演示 + 37 套 1–2 天部署）',
          '批量输出 61 份旗舰级对客方案，新人交付质量脱离个人方差',
        ]}
        beforeLabel="机制建立前"
        before="单兵咨询靠个人经验从零写方案，新人与实习生交付质量方差大"
        afterLabel="落地机制"
        after="FFCC 案例中心 + 58 套标准弹药库 + 61 份旗舰方案，让一线即开即用"
        principle="把单次攻坚沉淀成团队复用资产，不把经验锁在个人脑子里。"
      />
    )

    const ch2Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.02 · 自动派单智能体 ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          三维画像自动拉群派单机制
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="50+" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            评分 ≥50 自动拉群 · 91.8% 有效服务
          </span>
        </div>
        <DispatchScoreSandbox />
      </div>
    )
    const ch2Right = (
      <StandardRightChapter
        label="全销售组织上线闭环"
        steps={[
          '销售建单进入两阶段质量审核（缺项一次退回补齐）',
          '全量案例库粗筛精排，按企业体量 × 痛点 × 窗口期三维打分',
          '贡献者画像 ≥50 分自动拉群立项派单 + 卡片留痕（168/183）',
        ]}
        beforeLabel="机制建立前"
        before="售前线索靠跨群口头喊人分配，高潜大客户响应慢、跟进断层"
        afterLabel="落地机制"
        after="上线「售前 FDE 派单智能体」，终结口头派单混乱，有效留痕率 91.8%"
        principle="机制跑在流程里，不靠主管肉眼盯群，把好钢精准派给高潜商机。"
      />
    )

    const ch3Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.03 · 数字同事管团队 ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          用 Lowkii / Lulon 亲自督办团队日常
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="24/7" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            Lowkii · Lulon 双引擎协同
          </span>
        </div>
        <div className="space-y-2 pt-3 border-t border-[var(--rule-subtle)] font-mono-tech text-[11px]">
          <div className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <span className="text-[var(--ember)] font-semibold">[Lowkii]</span> 自动扫描会议纪要 → 私聊催办工作坊筹备进度
          </div>
          <div className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <span className="text-[var(--ink)] font-semibold">[Lulon]</span> 新人带教巡检 → 实时排查 FDE 认证卡点
          </div>
          <div className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <span className="text-[var(--ink)] font-semibold">[Action Tag]</span> 飞书协同指令 ⇄ 本地 Codex 深度执行
          </div>
        </div>
      </div>
    )
    const ch3Right = (
      <StandardRightChapter
        label="实战管理 → 全员布道"
        steps={[
          '自建 Lowkii（进度督办）与 Lulon（新人带教）数字同事',
          '以 Action Tag + 本地 Codex/Claude 跑通“飞书协同 + 本地深度执行”',
          '主笔主讲 1.2 万字《Tag 能力全景与实战》纳入全公司必修考核',
        ]}
        beforeLabel="机制建立前"
        before="广深双城 9 人团队与多场工作坊筹备靠主管逐个私聊催进度"
        afterLabel="落地机制"
        after="自己先用数字同事管团队，再将一线实战沉淀成全公司标准课程"
        principle="管理杠杆来自把日常督办封装进数字同事，而非主管无限加班。"
      />
    )

    const ch4Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.04 · 双轨量化考核 ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          从 1 人扩编广深 9 人 · 100% 官方认证
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="100%" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            11 / 11 累计带教全员通关
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[var(--rule-subtle)]">
          {[
            { k: '广深在岗', v: '1 → 9 人' },
            { k: '官方 FDE 认证', v: '11 / 11' },
            { k: '服务企业盘', v: '142 家 / 866 万' },
            { k: 'Q4 实际 NDR', v: '106.65%' },
          ].map((m) => (
            <div key={m.k} className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
              <div className="font-mono-tech text-[10px] text-[var(--ink-faint)]">{m.k}</div>
              <div className="mt-0.5 text-[14px] font-bold text-[var(--ink)]">{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    )
    const ch4Right = (
      <StandardRightChapter
        label="梯队建设与考核体系"
        steps={[
          '亲自把关广深两地招聘一面、任务调度与转正答辩拍板',
          '独立制定实习生（6 个月）与试用期双轨量化考核 SOP',
          '将客户 AI 消耗达标与成长阶梯直接挂钩，推动 45 家客户达标',
        ]}
        beforeLabel="机制建立前"
        before="实习生与试用期成员成长路径模糊，难以衡量独当一面的进度"
        afterLabel="落地机制"
        after="透明双轨量化标尺：11 名带教成员全员通过官方认证，稳托 866 万 ARR"
        principle="梯队靠透明标尺长出来，好机制让新人也能稳定交付大客户。"
      />
    )

    return [
      { id: 'fde-1', chLabel: '01', tabTitle: '资产工业化', leftPage: ch1Left, rightPage: ch1Right, mobilePage: <div className="space-y-5">{ch1Left}<div className="pt-4 border-t border-[var(--rule)]">{ch1Right}</div></div> },
      { id: 'fde-2', chLabel: '02', tabTitle: '自动派单', leftPage: ch2Left, rightPage: ch2Right, mobilePage: <div className="space-y-5">{ch2Left}<div className="pt-4 border-t border-[var(--rule)]">{ch2Right}</div></div> },
      { id: 'fde-3', chLabel: '03', tabTitle: '数字同事', leftPage: ch3Left, rightPage: ch3Right, mobilePage: <div className="space-y-5">{ch3Left}<div className="pt-4 border-t border-[var(--rule)]">{ch3Right}</div></div> },
      { id: 'fde-4', chLabel: '04', tabTitle: '双轨考核', leftPage: ch4Left, rightPage: ch4Right, mobilePage: <div className="space-y-5">{ch4Left}<div className="pt-4 border-t border-[var(--rule)]">{ch4Right}</div></div> },
      ColophonSpread(project, onNextVolume, onClose),
    ]
  }

  if (project.id === 'enterprise-ai-systems') {
    const ch1Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.01 · INTRANET ISOLATION ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          澎尼科技 · 内网私有化 Dify 重构
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="156" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            AI 峰值月活 · 消耗率 68.43%
          </span>
        </div>
        <div className="space-y-2 pt-3 border-t border-[var(--rule-subtle)] font-mono-tech text-[11px]">
          <div className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-dashed border-[var(--rule-strong)]">
            <span className="text-[var(--ink)] font-semibold">内网区：</span>自研 ERP + Docker Dify + 长连接异步服务
          </div>
          <div className="p-2.5 rounded-[6px] bg-[#FFF5EE] border border-[var(--ember)]/40">
            <span className="text-[var(--ember)] font-semibold">安全边界：</span>OpenAPI 接入豆包工作伙伴（仅关键节点调 AI）
          </div>
        </div>
      </div>
    )
    const ch1Right = (
      <StandardRightChapter
        label="内网私有化落地拆解"
        steps={[
          '内网 Docker 私有化部署 Dify 引擎，直连企业自研 ERP 业务库',
          '通过 OpenAPI 接入豆包工作伙伴 + 一键部署 Skill 稳定降本',
          '长连接异步 PDF 审批 + 长上下文校验，后续上线报关预制单机器人',
        ]}
        beforeLabel="现场瓶颈"
        before="纯云端工作流排队延迟、Token 损耗高，且安全红线禁止内网系统暴露公网"
        afterLabel="生产架构"
        after="内网 Docker Dify + OpenAPI 接豆包，AI 月活 146（峰值 156），消耗率 68.4%"
        principle="仅关键决策节点调用 AI，用长上下文规则校验突破原生审批条件分支上限。"
      />
    )

    const ch2Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.02 · READ-ONLY REDLINE ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          广联智通 GL.iNet · 跨生态与 SAP 只读对账
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="616" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            500+ 人 · 套件 MAU 616 / AI 月活 83
          </span>
        </div>
        <SapGuardrailTester />
      </div>
    )
    const ch2Right = (
      <StandardRightChapter
        label="跨生态协同与财务红线"
        steps={[
          '放弃脆弱页面嵌入，落地飞书统一发起 + 双端应用 + Python 中转同步',
          '打通 500+ 员工钉钉-飞书双向审批 + IT 工单 4 步自助闭环',
          '上线电商-SAP 只读零幻觉对账助手 + 举办豆包专场工作坊',
        ]}
        beforeLabel="现场瓶颈"
        before="钉钉与飞书双生态并存审批割裂，财务严禁 AI 直接写回核心 SAP 库"
        afterLabel="生产架构"
        after="接口级 Python 中转同步 + SAP 只读安全红线，先建财务与 IT 信任再推广"
        principle="先用确定性只读边界赢下组织信任，比盲目全自动更能真正上线。"
      />
    )

    const ch3Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.03 · 1-HOUR REPLICATION KIT ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          多模态财税 1 小时复刻 · 多客户满耗
        </h3>
        <div className="space-y-2.5 pt-2">
          {[
            { name: '柯达尔', pct: 99.5, note: '财税 + 广告/报关/质检' },
            { name: '什方智造', pct: 97.97, note: '79% → 97.97%' },
            { name: '新引力', pct: 92.27, note: '1 小时跨企复刻' },
            { name: '两三事', pct: 85.55, note: '多模态财税落地' },
          ].map((g) => (
            <div key={g.name} className="space-y-1">
              <div className="flex items-baseline justify-between text-[12.5px]">
                <span className="font-semibold text-[var(--ink)]">
                  {g.name}
                  <span className="ml-1.5 font-normal text-[11px] text-[var(--ink-faint)]">
                    {g.note}
                  </span>
                </span>
                <span className="font-mono-tech font-bold text-[var(--ink)] tabular-nums">
                  {g.pct.toFixed(2)}%
                </span>
              </div>
              <div className="h-1.5 bg-[var(--surface-muted)] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${g.pct}%`,
                    backgroundColor: g.pct >= 95 ? 'var(--ember)' : 'var(--butter)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
    const ch3Right = (
      <StandardRightChapter
        label="财税套件复刻 & 莎诺 A888"
        steps={[
          '用原生多模态 AI + 发票查重池替代高成本外采 OCR，1 小时配置复刻',
          '批量复刻至 5+ 企业，柯达尔 99.50%、什方智造 97.97% 稳定跑满',
          '莎诺 199 张 WPS 报表零损迁移 + A888 返图 Skill（2 分 49 秒实测）',
        ]}
        beforeLabel="现场瓶颈"
        before="外采 OCR 成本高且不稳；客户采购 AI 点数后缺少高频刚需抓手"
        afterLabel="生产架构"
        after="原生多模态标准套件 1 小时跨企复刻，同步覆盖跨境服装返图协同"
        principle="高频刚需标准套件比炫技大定制更能稳定跑出满耗与续费。"
      />
    )

    const ch4Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.04 · 10/10 META API & TAG ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          Miutenn 海外赛马 & 翰林 3 大 Tag 闭环
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="10/10" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            Meta v25.0 绿灯 · 翰林 100% 消耗
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--rule-subtle)]">
          {['业财一体核算', '详情页审批前置', '店铺合规守夜人'].map((t, i) => (
            <div key={t} className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
              <div className="font-mono-tech text-[9.5px] text-[var(--ember)]">TAG 0{i + 1}</div>
              <div className="mt-1 text-[12px] font-semibold text-[var(--ink)] leading-snug">{t}</div>
            </div>
          ))}
        </div>
      </div>
    )
    const ch4Right = (
      <StandardRightChapter
        label="外部增长与内部协同贯通"
        steps={[
          '翰林 4 部门 94 项需求收敛为 3 大可复用 Tag 闭环（AI 消耗率 100%）',
          'Miutenn 搭建飞书 4 表中控台，直连 Meta Graph & Marketing API v25.0',
          '10/10 权限实测绿灯，$10→$50 四素材广告赛马手册已开源至 GitHub',
        ]}
        beforeLabel="现场瓶颈"
        before="跨部门需求散乱；海外品牌社媒发帖与广告测款割裂在多套后台"
        afterLabel="生产架构"
        after="把外部增长 API 与内部协同多维表接成一张实时看板，业务直接掌控"
        principle="把复杂 API 封装进业务团队每天打开的表格，自动化才真正活起来。"
      />
    )

    return [
      { id: 'ent-1', chLabel: '01', tabTitle: '澎尼内网', leftPage: ch1Left, rightPage: ch1Right, mobilePage: <div className="space-y-5">{ch1Left}<div className="pt-4 border-t border-[var(--rule)]">{ch1Right}</div></div> },
      { id: 'ent-2', chLabel: '02', tabTitle: 'GL.iNet', leftPage: ch2Left, rightPage: ch2Right, mobilePage: <div className="space-y-5">{ch2Left}<div className="pt-4 border-t border-[var(--rule)]">{ch2Right}</div></div> },
      { id: 'ent-3', chLabel: '03', tabTitle: '财税满耗', leftPage: ch3Left, rightPage: ch3Right, mobilePage: <div className="space-y-5">{ch3Left}<div className="pt-4 border-t border-[var(--rule)]">{ch3Right}</div></div> },
      { id: 'ent-4', chLabel: '04', tabTitle: 'Miutenn', leftPage: ch4Left, rightPage: ch4Right, mobilePage: <div className="space-y-5">{ch4Left}<div className="pt-4 border-t border-[var(--rule)]">{ch4Right}</div></div> },
      ColophonSpread(project, onNextVolume, onClose),
    ]
  }

  if (project.id === 'rag-multiagent-craft') {
    const ch1Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.01 · BAILU RAG V1 ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          V1 自研全栈 RAG 平台（ai.bailuclub.com）
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="01" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            Go(Gin) + pgvector + Redis + Next.js
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[var(--rule-subtle)]">
          {['向量/联网双协程', 'Rerank 阈值门控', 'PDF 语义命题切片', '单设备会话互斥'].map((m, i) => (
            <div key={m} className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
              <div className="font-mono-tech text-[9.5px] text-[var(--ember)]">MOD 0{i + 1}</div>
              <div className="mt-0.5 text-[12px] font-semibold text-[var(--ink)]">{m}</div>
            </div>
          ))}
        </div>
      </div>
    )
    const ch1Right = (
      <StandardRightChapter
        label="从零交付与边界洞察"
        steps={[
          '面向 6 年跨境头部社群（原系统仅支持标题搜索、会员使用率 <10%）',
          '独立交付查询改写 → 向量与联网双协程 → Rerank 门控 → SSE 时间线溯源',
          '落地微信扫码零门槛访问、四级权限与单设备会话互斥防共享风控',
        ]}
        beforeLabel="触发演进的边界"
        before="客户缺乏专职 IT 运维，自研独立站服务器成本与日常文档更新门槛高"
        afterLabel="架构克制决策"
        after="不恋战自己写的代码，V2 果断亲手推翻重来切换至零运维飞书底座"
        principle="好的架构从不为炫技服务，而永远服从客户组织的真实运维承载力。"
      />
    )

    const ch2Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.02 · BAILU RAG V2 → V3 ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          零运维第二大脑 & MCP 小程序混合桥接
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="02→03" size="sm" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            服务器成本 → 0 · 杜绝双库维护
          </span>
        </div>
        <div className="space-y-2 pt-3 border-t border-[var(--rule-subtle)] text-[12px] leading-[1.65]">
          <div className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <strong className="text-[var(--ink)]">V2 零运维迁移：</strong>飞书知识空间 + Aily 智能体，对内/对外隔离 + 三轨意图路由与元数据防注入熔断。
          </div>
          <div className="p-2.5 rounded-[6px] bg-[#FFF5EE] border border-[var(--ember)]/35">
            <strong className="text-[var(--ember)]">V3 混合扩展：</strong>精准诊断“文档图片检索”与“微信小程序登录态”两大边界，规划单库复用 + MCP/OpenAPI 桥接。
          </div>
        </div>
      </div>
    )
    const ch2Right = (
      <StandardRightChapter
        label="零运维与多端演进"
        steps={[
          '彻底释放独立服务器运维成本，运营人员零代码维护知识库更新',
          '同期交付白鹿会电商学院全流程多维表格与全局毛利 BI 看板',
          'V3 规划单一知识空间复用 + MCP/OpenAPI + 多模态后端回传小程序',
        ]}
        beforeLabel="V2 原生边界"
        before="原生文本切片难以检索文档内图片；Web SDK 强绑定登录态难嵌小程序"
        afterLabel="V3 混合演进"
        after="避免维护两套知识库，用 MCP/OpenAPI 桥接平滑打通多模态与微信触达"
        principle="既敢做减法退回零运维，也能精准定位平台天花板做外科手术式补齐。"
      />
    )

    const ch3Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.03 · CROSS-BORDER MULTI-AGENT ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          氦星四角色圆桌盲审 & 一方蔚硬红线熔断
        </h3>
        <div className="space-y-3 pt-2">
          {[
            { title: '氦星选品决策耗时', before: '2–3 小时', after: '10–15 分钟', pct: 12, color: 'var(--ember)' },
            { title: '氦星通用竞品流水线', before: '3–4 小时', after: '38 分钟', pct: 20, color: 'var(--ember)' },
            { title: '一方蔚选品判断成功率', before: '30%', after: '60%', pct: 60, color: 'var(--butter)' },
          ].map((r) => (
            <div key={r.title} className="space-y-1">
              <div className="flex justify-between text-[12px]">
                <span className="font-semibold text-[var(--ink)]">{r.title}</span>
                <span className="font-mono-tech">
                  <span className="line-through text-[var(--ink-faint)] mr-1.5">{r.before}</span>
                  <strong className="text-[var(--ink)]">{r.after}</strong>
                </span>
              </div>
              <div className="h-1.5 bg-[var(--surface-muted)] rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${r.pct}%`, backgroundColor: r.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
    const ch3Right = (
      <StandardRightChapter
        label="确定性护栏锁死幻觉"
        steps={[
          '氦星：拆解 4 万字超长 Prompt 为五段流水线 + 多维表状态中枢 + 四角色圆桌盲审',
          '一方蔚（v0→v4.2）：题材雷达/赛道分析双 Skill + 认证/侵权硬红线熔断 + 10 组盲测',
          '覆盖英国站 9 大品类，完整架构与评估规范移交客户 6–10 人研发团队',
        ]}
        beforeLabel="纯自主 Agent 陷阱"
        before="纯自主 Agent 易陷入死循环与算力损耗；4 万字长 Prompt 引发上下文失真"
        afterLabel="务实工程收敛"
        after="用硬规则熔断、双 AI 博弈与离线盲测把准确率翻倍（30%→60%）"
        principle="让大模型只做最擅长的一步，把红线和状态控制交回确定性工程。"
      />
    )

    const ch4Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
          [ CH.04 · WHITE-BOX & AI INSTITUTE ]
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          云泽白盒生图 & 内部 AI 研究院 12 课题
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="12" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            已发布核心课题 · 云泽调优 2 周 → 2 天
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[var(--rule-subtle)]">
          {['Browser Harness', 'Hook 调用溯源台账', 'Codex 多智能体', 'Tag + Codex 双引擎'].map((t, i) => (
            <div key={t} className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
              <div className="font-mono-tech text-[9.5px] text-[var(--ember)]">TOPIC 0{i + 1}</div>
              <div className="mt-0.5 text-[12px] font-semibold text-[var(--ink)]">{t}</div>
            </div>
          ))}
        </div>
      </div>
    )
    const ch4Right = (
      <StandardRightChapter
        label="视觉止损阀与研究院沉淀"
        steps={[
          '云泽 Beelink：设立“白底主图止损阀门” + 物理属性硬约束，调优 2 周 → 2 天',
          '配套 Python + 浏览器 RPA 采集 6 类亚马逊运营数据（准确度 95%+）',
          '从 0 筹建内部 AI 方案研究院，制定“业务 + 技术双审上架”机制发布 12 课题',
        ]}
        beforeLabel="黑盒抽卡痛点"
        before="全量黑盒生图损耗高、硬件商品合规幻觉频发；前沿方案散落难复用"
        afterLabel="闭环与底座"
        after="白盒止损阀 + 95% RPA 采数，跨部门沟通提效 50%；12 课题沉淀团队底座"
        principle="把一线打出来的确定性套路沉淀成研究院课题，团队才不会重复踩坑。"
      />
    )

    return [
      { id: 'rag-1', chLabel: '01', tabTitle: 'RAG V1', leftPage: ch1Left, rightPage: ch1Right, mobilePage: <div className="space-y-5">{ch1Left}<div className="pt-4 border-t border-[var(--rule)]">{ch1Right}</div></div> },
      { id: 'rag-2', chLabel: '02', tabTitle: 'V2 → V3', leftPage: ch2Left, rightPage: ch2Right, mobilePage: <div className="space-y-5">{ch2Left}<div className="pt-4 border-t border-[var(--rule)]">{ch2Right}</div></div> },
      { id: 'rag-3', chLabel: '03', tabTitle: '选品盲审', leftPage: ch3Left, rightPage: ch3Right, mobilePage: <div className="space-y-5">{ch3Left}<div className="pt-4 border-t border-[var(--rule)]">{ch3Right}</div></div> },
      { id: 'rag-4', chLabel: '04', tabTitle: '12 项课题', leftPage: ch4Left, rightPage: ch4Right, mobilePage: <div className="space-y-5">{ch4Left}<div className="pt-4 border-t border-[var(--rule)]">{ch4Right}</div></div> },
      ColophonSpread(project, onNextVolume, onClose),
    ]
  }

  // VOL.04: Aibijian SaaS Matrix
  const ch1Left = (
    <div className="space-y-4">
      <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
        [ CH.01 · FLAGSHIP SAAS ]
      </div>
      <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
        智能笔尖（aibijian.com）主营收闭环
      </h3>
      <div className="flex flex-wrap items-end gap-3">
        <DotMatrixNumber value="20W+" size="md" revealOnScroll={false} />
        <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
          月均 GMV · 1.5 万+ 注册 · 千级日活
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 py-2.5 px-3 rounded-[8px] bg-[#FAF9F4] border border-[var(--rule-subtle)] font-mono-tech text-[11.5px] text-[var(--ink-secondary)]">
        {['热榜选题', 'AI 写作', '自动配图 & 排版', '多平台分发 (<1 分钟)'].map((s, i, arr) => (
          <span key={s} className="inline-flex items-center gap-1.5">
            <span className={i === arr.length - 1 ? 'font-semibold text-[var(--ink)]' : undefined}>
              {s}
            </span>
            {i < arr.length - 1 && <span className="text-[var(--ember)]">→</span>}
          </span>
        ))}
      </div>
    </div>
  )
  const ch1Right = (
    <StandardRightChapter
      label="0→1 全栈与商业化"
      steps={[
        '3 人核心团队中独立负责产品规划、前后端全栈开发与商业化闭环',
        '把自媒体「选题 → 写作 → 配图 → 排版 → 多平台发布」压缩至 1 分钟内',
        '完整落地多平台账号管理、会员订阅、风格商城、优惠券与成就体系',
      ]}
      beforeLabel="创作者痛点"
      before="自媒体与中小企业内容生产跨多工具切换，单篇图文耗时半天、成本高"
      afterLabel="商业验证"
      after="沉淀 1.5 万+ 注册用户与千级日活，贡献团队 20W+/月主营收"
      principle="商业化产品不只拼模型效果，更拼端到端工作流体验与变现闭环。"
    />
  )

  const ch2Left = (
    <div className="space-y-4">
      <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
        [ CH.02 · 5 LIVE SAAS MATRIX ]
      </div>
      <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
        同期 0→1 上线的 4 款矩阵产品
      </h3>
      <div className="divide-y divide-[var(--rule-subtle)] border-y border-[var(--rule)]">
        {[
          { name: '超级图图', domain: 'tutu.aismrti.com', desc: 'AI 图像创作 · 提示工程 · 异步排程 · 版权校验' },
          { name: '觉醒学院', domain: 'jxxy.aismrti.com', desc: '内容学习平台 · 架构与中台服务对接' },
          { name: '笔尖数据', domain: 'bijiandata.com', desc: '跨平台媒体文章数据中心 · 反哺矩阵选题' },
          { name: '应用商城 / 平台中心', domain: 'aiawaken.com', desc: '多租户店铺 · 单账号多站点 · businessId 隔离' },
        ].map((p, i) => (
          <div key={p.name} className="py-2 space-y-0.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[13px] font-semibold text-[var(--ink)]">
                <span className="font-mono-tech text-[10px] text-[var(--ember)] mr-1.5">0{i + 2}</span>
                {p.name}
              </span>
              <span className="font-mono-tech text-[10.5px] text-[var(--ink-faint)]">{p.domain}</span>
            </div>
            <div className="text-[11.5px] text-[var(--ink-muted)] pl-5">{p.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
  const ch2Right = (
    <StandardRightChapter
      label="多租户平台化扩展"
      steps={[
        '平台中心采用多租户数据模型，支持单账号多店铺、单店铺多应用上架',
        '依托 businessId 统一管理使用记录、购买记录、令牌、平台币与分销隔离',
        '新业务平台研发上线周期由 3–4 个月压缩至 1 个月，3 人独立运维',
      ]}
      beforeLabel="单品局限"
      before="每做一个新 AI 工具都从零重写账号、支付、分销与后台，迭代极慢"
      afterLabel="矩阵复利"
      after="以平台中心为底座孵化 5 款独立域名商业产品，研发效率提升 3–4 倍"
      principle="小团队打赢矩阵战的唯一解法，是把多租户与公共能力下沉成底座。"
    />
  )

  const ch3Left = (
    <div className="space-y-4">
      <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
        [ CH.03 · FIVE SHARED MID-PLATFORMS ]
      </div>
      <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
        五大通用中台与统一 SDK（点选细看）
      </h3>
      <div className="flex flex-wrap items-end gap-3">
        <DotMatrixNumber value="100%" size="md" revealOnScroll={false} />
        <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
          核心模块跨 5 站 100% 复用
        </span>
      </div>
      <MidPlatformInteractivePage />
    </div>
  )
  const ch3Right = (
    <StandardRightChapter
      label="分布式微服务底座"
      steps={[
        'Java（SpringBoot）+ Nacos 服务治理 + RocketMQ 削峰填谷 + OpenResty 网关',
        '沉淀用户 / 支付 / 数据 / SSO 单点登录 / 创作五大中台并封装统一 SDK',
        '落地 Docker 容器化、Git 分支规范与 Webhook 监控告警，支撑万级并发',
      ]}
      beforeLabel="运维挑战"
      before="3 人极小创业团队要同时扛住 5 个线上站点的高并发与日常迭代"
      afterLabel="工程结果"
      after="统一 SDK + 容器化监控告警，3 人团队稳定承接万级并发与月度上新"
      principle="克制而扎实的中台抽象，让 3 个人跑出 15 人团队的产品交付速度。"
    />
  )

  const ch4Left = (
    <div className="space-y-4">
      <div className="font-mono-tech text-[10px] text-[var(--ember)] font-semibold">
        [ CH.04 · BILLING & AI GATEWAY ]
      </div>
      <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
        三级计费状态机 & 中心化 AI 创作网关
      </h3>
      <div className="grid grid-cols-3 gap-2 pt-2">
        {[
          { k: 'LEVEL 01', v: '平台币', sub: '跨站通用余额' },
          { k: 'LEVEL 02', v: '会员订阅', sub: '权益与周期' },
          { k: 'LEVEL 03', v: '应用积分', sub: '按量消耗配额' },
        ].map((b) => (
          <div key={b.v} className="p-3 rounded-[8px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <div className="font-mono-tech text-[9.5px] text-[var(--ember)]">{b.k}</div>
            <div className="mt-1 text-[14px] font-bold text-[var(--ink)]">{b.v}</div>
            <div className="mt-0.5 text-[11px] text-[var(--ink-faint)]">{b.sub}</div>
          </div>
        ))}
      </div>
      <div className="p-3 rounded-[8px] bg-[#FFFDF2] border border-[var(--butter)] text-[12px] leading-[1.65] text-[var(--ink-secondary)]">
        <strong className="text-[var(--ink)]">中心化 AI 创作网关：</strong>统一多模型调度、密钥管控、配额与成本监控，并对外开放产品 <code className="font-mono-tech">apikey</code> 支持第三方与 B 端接口包装。
      </div>
    </div>
  )
  const ch4Right = (
    <StandardRightChapter
      label="账务强一致与模型治理"
      steps={[
        '设计「平台币 + 会员 + 应用积分」三级计费体系与严格支付状态机',
        '确保订单、会员与多店铺分销结算全链路账务严格对齐财务',
        '通过中心化 AI 网关统一控本并开放 B 端 API 变现通道',
      ]}
      beforeLabel="商业化风险"
      before="多模型 API 费用失控、多租户分账易出坏账、重复扣费客诉风险高"
      afterLabel="系统兜底"
      after="严格支付状态机保账务一致，中心化网关统一降本并拓展 B 端 API"
      principle="商业化底座必须先守住账务一致与成本可见，增长才没有后顾之忧。"
    />
  )

  return [
    { id: 'saas-1', chLabel: '01', tabTitle: '智能笔尖', leftPage: ch1Left, rightPage: ch1Right, mobilePage: <div className="space-y-5">{ch1Left}<div className="pt-4 border-t border-[var(--rule)]">{ch1Right}</div></div> },
    { id: 'saas-2', chLabel: '02', tabTitle: '矩阵产品', leftPage: ch2Left, rightPage: ch2Right, mobilePage: <div className="space-y-5">{ch2Left}<div className="pt-4 border-t border-[var(--rule)]">{ch2Right}</div></div> },
    { id: 'saas-3', chLabel: '03', tabTitle: '五大中台', leftPage: ch3Left, rightPage: ch3Right, mobilePage: <div className="space-y-5">{ch3Left}<div className="pt-4 border-t border-[var(--rule)]">{ch3Right}</div></div> },
    { id: 'saas-4', chLabel: '04', tabTitle: '计费网关', leftPage: ch4Left, rightPage: ch4Right, mobilePage: <div className="space-y-5">{ch4Left}<div className="pt-4 border-t border-[var(--rule)]">{ch4Right}</div></div> },
    ColophonSpread(project, onNextVolume, onClose),
  ]
}
