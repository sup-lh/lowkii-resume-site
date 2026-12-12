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
        <span className="text-[var(--ink-faint)]">三维画像派单评分</span>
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
          SAP 只读安全红线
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

/** Interactive 5 Mid-Platforms Inspector for Vol.03 Ch.03 */
const MIDPLATFORMS = [
  {
    code: '01',
    name: '用户中心',
    short: '多租户 · businessId 隔离',
    detail: '承接单账号多店铺、单店铺多应用权限模型与 businessId 行级隔离，封装统一 SDK 供 5 站直调。',
  },
  {
    code: '02',
    name: '支付中心',
    short: '单向状态机 · 幂等防超扣',
    detail: '「平台币 + 会员 + 积分」三级计费，配合单向支付状态机、回调幂等校验与原子扣减防并发超扣。',
  },
  {
    code: '03',
    name: '笔尖数据（兼第 5 站）',
    short: '独立数据站 · 全站中台',
    detail: '兼具独立域名数据站（bijiandata.com）与全站数据中台双重角色，沉淀跨平台爆款内容与业务流水。',
  },
  {
    code: '04',
    name: 'SSO 单点登录',
    short: 'JWE 令牌 · 5 站互通',
    detail: '基于 JWE 统一令牌实现 5 个独立域名站点的统一登录态与鉴权限流。',
  },
  {
    code: '05',
    name: 'AI 创作网关',
    short: '多模型路由 · B 端 APIKey',
    detail: '中心化 AI 创作网关，统一多模型路由降级、Key 管控与成本监控，对外开放 B 端 APIKey。',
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
      <div className="font-mono-tech text-[10.5px] tracking-[0.04em] text-[var(--ink-faint)]">
        {label}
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
          <div className="font-mono-tech text-[10px] text-[var(--ink-faint)] inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-faint)]/45" />
            {beforeLabel}
          </div>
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
      <div className="font-mono-tech text-[10.5px] tracking-[0.04em] text-[var(--ember)] font-semibold">
        可核实产出总览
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
        <div className="font-mono-tech text-[10.5px] tracking-[0.04em] text-[var(--ink-faint)]">
          技术栈与交付物
        </div>
        <h3 className="font-display-serif text-[24px] leading-tight text-[var(--ink)]">
          {project.shortTitle}
        </h3>
        <p className="text-[13px] leading-[1.72] text-[var(--ink-secondary)]">{project.summary}</p>

        <div className="pt-3 border-t border-[var(--rule)] space-y-2">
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
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          01 · 一线实践与标准套件
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          先在一线打通 P0，再沉淀全队标准套件
        </h3>
        <div className="flex flex-wrap items-end gap-3 pt-1">
          <DotMatrixNumber value="137" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            案例（主笔 39）· 58 标准套件 · 61 方案
          </span>
        </div>
        <PortfolioLampMatrix />
      </div>
    )
    const ch1Right = (
      <StandardRightChapter
        label="执行链路与机制对照"
        steps={[
          '先亲手完成澎尼内网 Dify、广联智通跨端审批与财税交付，摸清真实边界',
          '抽离 58 套标准套件（含 1 小时财税套件，落地 5+ 企业）与 137 项 FFCC 案例',
          '批量沉淀 61 份对客方案，让新人直接复用已验证的架构红线',
        ]}
        beforeLabel="机制建立前"
        before="单客经验留在个人手里，换一个客户同类需求仍需从零试错"
        afterLabel="落地机制"
        after="FFCC 案例库 + 58 套标准套件 + 61 份方案，团队交付方差大幅收敛"
        principle="一线实战打底，标准套件与架构红线全部来自现场实测。"
      />
    )

    const ch2Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          02 · 跨角色协同与派单门禁
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          三维画像自动拉群派单与升级兜底
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="91.8%" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            官方留痕（168/183）· 评分 ≥50 自动拉群
          </span>
        </div>
        <DispatchScoreSandbox />
      </div>
    )
    const ch2Right = (
      <StandardRightChapter
        label="全销售组织线上流转"
        steps={[
          '销售建单先过两阶段质量审核，缺项一次退回补齐',
          '全量案例库精排匹配，按企业体量、痛点与窗口期三维打分',
          '贡献者画像 ≥50 分自动拉群立项，疑难单触发四级技术升级兜底',
        ]}
        beforeLabel="机制建立前"
        before="142 家老客盘下销售、售前与 FDE 跨群口头喊人，需求缺项且责任不清"
        afterLabel="落地机制"
        after="跨角色协同收口至线上可追踪流程，官方有效服务留痕达 91.8%（168/183）"
        principle="把协作规则写进派单门禁与升级机制，减少跨部门口头扯皮。"
      />
    )

    const ch3Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          03 · 梯队带教与数字同事减负
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          实战手册、主副带教与常规督办自动化
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="1.2W" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            字实战手册 · Lowkii / Lulon 日常巡检
          </span>
        </div>
        <div className="space-y-2 pt-3 border-t border-[var(--rule-subtle)] font-mono-tech text-[11px]">
          <div className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <span className="text-[var(--ember)] font-semibold">Lowkii</span> · 自动扫描会议纪要，私聊提醒工作坊筹备进度
          </div>
          <div className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <span className="text-[var(--ink)] font-semibold">Lulon</span> · 新人带教巡检，及时定位 FDE 认证卡点
          </div>
          <div className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <span className="text-[var(--ink)] font-semibold">Action Tag</span> · 飞书协同指令联动本地 Codex 深度执行
          </div>
        </div>
      </div>
    )
    const ch3Right = (
      <StandardRightChapter
        label="带教体系与工具减负"
        steps={[
          '编写 1.2 万字《Tag 能力全景与实战》作为全员必修底稿',
          '通过主副带教、双周实战工作坊与架构评审带新人进入复杂项目',
          '自建 Lowkii / Lulon 数字同事承接常规督办，释放架构评审精力',
        ]}
        beforeLabel="机制建立前"
        before="新人直接进复杂项目上手慢，日常纪要与催办持续挤占评审时间"
        afterLabel="落地机制"
        after="标准化教材配合主副带教，常规巡检交给数字同事处理"
        principle="把重复督办交给工具，管理精力集中在架构评审与关键卡点。"
      />
    )

    const ch4Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          04 · 双轨考核与商业结果
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          从 1→9 人梯队到 866 万 ARR 交付
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="11/11" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            累计带教全员通过飞书官方 FDE 认证
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[var(--rule-subtle)]">
          {[
            { k: '广深在岗梯队', v: '1 → 9 人' },
            { k: '官方 FDE 认证', v: '11 / 11' },
            { k: '统筹服务盘', v: '142 家 / 866 万' },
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
        label="组织机制与商业指标"
        steps={[
          '负责广深两地招聘一面、任务调度与转正答辩评估',
          '落地「一线交付实绩 + 案例反哺沉淀」双轨量化考核 SOP',
          '推动区域 AI 日消耗由 8.8 万提至 30 万（+240%，累计 1,448 万+）',
        ]}
        beforeLabel="单兵瓶颈"
        before="仅靠个人救火存在带宽上限，难以支撑 142 家企业盘持续增耗"
        afterLabel="团队结果"
        after="11/11 全员持证，统筹 142 家老客 / 866 万 ARR，达成 Q4 NDR 106.65%"
        principle="带团队是为了将已验证的工程方案放大为组织级产能。"
      />
    )

    return [
      { id: 'fde-1', chLabel: '01', tabTitle: '标准套件', leftPage: ch1Left, rightPage: ch1Right, mobilePage: <div className="space-y-5">{ch1Left}<div className="pt-4 border-t border-[var(--rule)]">{ch1Right}</div></div> },
      { id: 'fde-2', chLabel: '02', tabTitle: '自动派单', leftPage: ch2Left, rightPage: ch2Right, mobilePage: <div className="space-y-5">{ch2Left}<div className="pt-4 border-t border-[var(--rule)]">{ch2Right}</div></div> },
      { id: 'fde-3', chLabel: '03', tabTitle: '带教减负', leftPage: ch3Left, rightPage: ch3Right, mobilePage: <div className="space-y-5">{ch3Left}<div className="pt-4 border-t border-[var(--rule)]">{ch3Right}</div></div> },
      { id: 'fde-4', chLabel: '04', tabTitle: '双轨考核', leftPage: ch4Left, rightPage: ch4Right, mobilePage: <div className="space-y-5">{ch4Left}<div className="pt-4 border-t border-[var(--rule)]">{ch4Right}</div></div> },
      ColophonSpread(project, onNextVolume, onClose),
    ]
  }

  if (project.id === 'enterprise-ai-systems') {
    const ch1Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          01 · 内网隔离与异步审批
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          澎尼科技 · 内网私有化 Dify 重构
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="156" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            AI 峰值月活（月均 146）· 消耗率 68.43%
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
        label="内网私有化拆解"
        steps={[
          '内网 Docker 私有化部署 Dify，直连企业自研 ERP 业务库',
          '通过 OpenAPI 接入豆包工作伙伴，仅在关键推理节点调用模型',
          '长连接异步 PDF 审批与长上下文校验，并配套报关预制单机器人',
        ]}
        beforeLabel="现场约束"
        before="纯云端工作流排队慢、Token 消耗高，且数据不出内网"
        afterLabel="生产结果"
        after="内网稳定运行，AI 月活 146（峰值 156），场景实际消耗率 68.43%"
        principle="在数据合规与成本边界内，把大模型收敛到最有价值的推理节点。"
      />
    )

    const ch2Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          02 · 跨生态审批与只读红线
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          广联智通 · 500+ 人跨端与 SAP 只读对账
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="616" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            套件月活 · AI 月活 83 · 零写回事故
          </span>
        </div>
        <SapGuardrailTester />
      </div>
    )
    const ch2Right = (
      <StandardRightChapter
        label="跨端集成与财税复刻"
        steps={[
          '放弃脆弱 iframe 嵌入，落地飞书统一入口 + 双端应用 + Python 中转',
          '打通 500+ 人双向审批与 IT 自助工单，代码层锁死 SAP 只读红线',
          '同期沉淀 1 小时财税套件复用于柯达尔（99.50%）与什方（97.97%）',
        ]}
        beforeLabel="现场约束"
        before="钉钉与飞书双生态审批割裂，财务严禁 AI 直接写回核心 SAP 库"
        afterLabel="生产结果"
        after="套件月活 616 且零写回事故，配套莎诺 199 表零损迁移与 A888 返图"
        principle="先用代码层只读红线建起财务与 IT 信任，系统才推得动。"
      />
    )

    const ch3Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          03 · RAG 三代务实演进
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          白鹿会 · 弃自研转零运维，再以 MCP 补齐边界
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="01→03" size="sm" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            Go+pgvector → 飞书零运维 → MCP 桥接
          </span>
        </div>
        <div className="space-y-2 pt-3 border-t border-[var(--rule-subtle)] text-[12px] leading-[1.65]">
          <div className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <strong className="text-[var(--ink)]">V1 自研站：</strong>Go 1.25 (Gin) + pgvector + Redis + Next.js（双协程检索、Rerank 门控与单设备互斥）。
          </div>
          <div className="p-2.5 rounded-[6px] bg-[#FFF5EE] border border-[var(--ember)]/35">
            <strong className="text-[var(--ember)]">V2→V3 演进：</strong>因客户无专职 IT 主动停掉独立服务器迁回零运维飞书空间，再以单库复用 + MCP 补齐原图检索与小程序边界。
          </div>
        </div>
      </div>
    )
    const ch3Right = (
      <StandardRightChapter
        label="按组织运维能力做取舍"
        steps={[
          'V1 交付 ai.bailuclub.com，跑通语义命题切片与微信白名单访问',
          'V2 识别客户缺少专职运维，迁回飞书知识空间 + 三轨意图路由与毛利 BI',
          'V3 避免维护双库，规划单知识库复用 + MCP / OpenAPI 轻桥接',
        ]}
        beforeLabel="核心权衡"
        before="自研独立站虽功能完整，但缺乏专职 IT 难以承担长期运维与更新"
        afterLabel="架构演进"
        after="V2 释放独立服务器维护成本，V3 保留多模态与小程序扩展路径"
        principle="架构服从客户的真实运维承载力，必要时敢于停掉自己的代码。"
      />
    )

    const ch4Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          04 · Multi-Agent 盲审与研究院课题
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          一方蔚、氦星、云泽 & 研究院 12 项课题
        </h3>
        <div className="space-y-3 pt-2">
          {[
            { title: '一方蔚选品盲测准确率', before: '30%', after: '60%', pct: 60, color: 'var(--butter)' },
            { title: '氦星选品决策耗时', before: '2–3 小时', after: '10–15 分钟', pct: 12, color: 'var(--ember)' },
            { title: '云泽主图 Prompt 调优', before: '2 周', after: '2 天', pct: 15, color: 'var(--ember)' },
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
    const ch4Right = (
      <StandardRightChapter
        label="硬红线熔断与课题沉淀"
        steps={[
          '一方蔚（v0→v4.2）前置认证/侵权硬红线与 10 组盲测，移交客户 6–10 人研发',
          '氦星拆解 4 万字 Prompt 为五段流水线 + 四角色圆桌盲审，竞品压至 38 分钟',
          '云泽引入白底主图止损阀与 95%+ RPA 采数；研究院双审上架 12 项课题',
        ]}
        beforeLabel="现场瓶颈"
        before="超长单条提示词易漂移，缺乏硬规则与量化盲测难以稳定交付"
        afterLabel="生产结果"
        after="准确率翻倍、耗时压至分钟级，形成 Browser Harness / Hook 溯源等 12 项课题"
        principle="把红线判定与状态控制放回确定性代码，把评估交给离线盲测。"
      />
    )

    return [
      { id: 'ent-1', chLabel: '01', tabTitle: '澎尼内网', leftPage: ch1Left, rightPage: ch1Right, mobilePage: <div className="space-y-5">{ch1Left}<div className="pt-4 border-t border-[var(--rule)]">{ch1Right}</div></div> },
      { id: 'ent-2', chLabel: '02', tabTitle: '广联智通', leftPage: ch2Left, rightPage: ch2Right, mobilePage: <div className="space-y-5">{ch2Left}<div className="pt-4 border-t border-[var(--rule)]">{ch2Right}</div></div> },
      { id: 'ent-3', chLabel: '03', tabTitle: '白鹿 RAG', leftPage: ch3Left, rightPage: ch3Right, mobilePage: <div className="space-y-5">{ch3Left}<div className="pt-4 border-t border-[var(--rule)]">{ch3Right}</div></div> },
      { id: 'ent-4', chLabel: '04', tabTitle: '盲审课题', leftPage: ch4Left, rightPage: ch4Right, mobilePage: <div className="space-y-5">{ch4Left}<div className="pt-4 border-t border-[var(--rule)]">{ch4Right}</div></div> },
      ColophonSpread(project, onNextVolume, onClose),
    ]
  }

  if (project.id === 'aibijian') {
    const ch1Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          01 · L3 前台主营收应用
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          智能笔尖（aibijian.com）图文创作平台
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="20W+" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            月均 GMV · 1.5 万+ 注册 · 千级日活
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 py-2.5 px-3 rounded-[8px] bg-[#FAF9F4] border border-[var(--rule-subtle)] font-mono-tech text-[11.5px] text-[var(--ink-secondary)]">
          {['热点选题', 'AI 写作', '配图与排版', '多平台分发 (<1 分钟)'].map((s, i, arr) => (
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
        label="L3 三端应用落地"
        steps={[
          '知墨觉醒架构部 3 人核心团队，独立主导分布式架构与商业化上线',
          '智能笔尖单篇图文成稿压至 1 分钟内，落地会员订阅、风格商城与优惠券',
          '超级图图以 RocketMQ 解耦异步生图峰值，觉醒学院承接学习留存',
        ]}
        beforeLabel="业务约束"
        before="图文生产链路分散，AI 生图耗时波动大，同步阻塞易拖垮主站响应"
        afterLabel="商业结果"
        after="1.5 万+ 注册用户与千级日活，贡献团队 20W+/月主营收 GMV"
        principle="异步解耦与完整工作流体验并重，撑住商业化站点日常流量。"
      />
    )

    const ch2Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          02 · 5 站三层矩阵架构
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          L3 三端 + L2 应用商城 + L1 笔尖数据站
        </h3>
        <div className="divide-y divide-[var(--rule-subtle)] border-y border-[var(--rule)]">
          {[
            { name: 'L3 · 三大前台应用', domain: 'aibijian / tutu / jxxy', desc: '图文创作、AI 作图与学习中心，支持域名直达或商城进入' },
            { name: 'L2 · 应用商城（第 4 站）', domain: 'aiawaken.com', desc: '多租户控制面，businessId 行级隔离与三级分销结算' },
            { name: 'L1 · 笔尖数据（第 5 站）', domain: 'bijiandata.com', desc: '兼具独立数据站点与全站数据中台双重角色' },
          ].map((p, i) => (
            <div key={p.name} className="py-2.5 space-y-0.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-semibold text-[var(--ink)]">
                  <span className="font-mono-tech text-[10px] text-[var(--ember)] mr-1.5">0{i + 1}</span>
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
        label="多租户控制面治理"
        steps={[
          '应用商城（第 4 站）集中管理入口分发、权限配置与三级分销结算',
          '通过 businessId 实现单账号多店铺行级隔离，前台三端零重复建后台',
          '笔尖数据（第 5 站）同时服务外部数据查询与全站内容选题',
        ]}
        beforeLabel="单站局限"
        before="多站点各自维护账号、权限、计费与后台会导致口径割裂与重复开发"
        afterLabel="矩阵结构"
        after="三层职责清晰，3 人核心团队一年内支撑 5 个独立域名站点持续迭代"
        principle="把多租户控制面与共享数据下沉，小团队才能稳步扩站。"
      />
    )

    const ch3Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          03 · 五大共享底座与统一 SDK
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          五大公共能力封装统一 SDK
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <DotMatrixNumber value="3→1" size="md" revealOnScroll={false} />
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
            新站研发上线周期由 3–4 个月压至 1 个月
          </span>
        </div>
        <MidPlatformInteractivePage />
      </div>
    )
    const ch3Right = (
      <StandardRightChapter
        label="分布式基建与统一 SDK"
        steps={[
          'SpringBoot + Nacos + RocketMQ + OpenResty + Docker 分布式底座',
          '沉淀用户、支付、笔尖数据、JWE SSO 与 AI 创作网关五大中台',
          '封装统一 SDK 供 5 站直接依赖接入，统一维护升级与监控告警',
        ]}
        beforeLabel="工程约束"
        before="3 人核心团队需连续上线 5 个独立站点并独立承接运维"
        afterLabel="工程结果"
        after="新站无需重写底层基建，上线周期由 3–4 个月压缩至 1 个月"
        principle="克制的中台抽象只抽真正跨站共用的能力，避免过度设计。"
      />
    )

    const ch4Left = (
      <div className="space-y-4">
        <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
          04 · 支付状态机与创作网关
        </div>
        <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
          三级计费幂等防超扣 & 中心化 AI 网关
        </h3>
        <div className="grid grid-cols-3 gap-2 pt-2">
          {[
            { k: 'L1', v: '平台币', sub: '跨站通用余额' },
            { k: 'L2', v: '会员订阅', sub: '权益与周期' },
            { k: 'L3', v: '应用积分', sub: '按量消耗配额' },
          ].map((b) => (
            <div key={b.v} className="p-3 rounded-[8px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
              <div className="font-mono-tech text-[9.5px] text-[var(--ember)]">{b.k}</div>
              <div className="mt-1 text-[14px] font-bold text-[var(--ink)]">{b.v}</div>
              <div className="mt-0.5 text-[11px] text-[var(--ink-faint)]">{b.sub}</div>
            </div>
          ))}
        </div>
        <div className="p-3 rounded-[8px] bg-[#FFFDF2] border border-[var(--butter)] text-[12px] leading-[1.65] text-[var(--ink-secondary)]">
          <strong className="text-[var(--ink)]">中心化 AI 创作网关：</strong>统一多模型路由降级、密钥管控与成本监控，并对外开放 B 端 <code className="font-mono-tech">APIKey</code> 接入。
        </div>
      </div>
    )
    const ch4Right = (
      <StandardRightChapter
        label="账务一致性与模型治理"
        steps={[
          '三级计费配合单向支付状态机，避免状态回退与重复通知记账',
          '引入回调幂等校验与原子扣减，防止高并发下的余额超扣',
          '通过中心化 AI 网关统一控本、容灾切换并对外输出 B 端 APIKey',
        ]}
        beforeLabel="生产风险"
        before="异步回调重复通知、并发超扣与多模型密钥分散直接威胁账务安全"
        afterLabel="工程兜底"
        after="订单、退款与三级分销账务一致，多模型路由与调用成本实时可控"
        principle="商业化底座必须先守住账务幂等与成本可见。"
      />
    )

    return [
      { id: 'saas-1', chLabel: '01', tabTitle: '智能笔尖', leftPage: ch1Left, rightPage: ch1Right, mobilePage: <div className="space-y-5">{ch1Left}<div className="pt-4 border-t border-[var(--rule)]">{ch1Right}</div></div> },
      { id: 'saas-2', chLabel: '02', tabTitle: '5 站矩阵', leftPage: ch2Left, rightPage: ch2Right, mobilePage: <div className="space-y-5">{ch2Left}<div className="pt-4 border-t border-[var(--rule)]">{ch2Right}</div></div> },
      { id: 'saas-3', chLabel: '03', tabTitle: '五大底座', leftPage: ch3Left, rightPage: ch3Right, mobilePage: <div className="space-y-5">{ch3Left}<div className="pt-4 border-t border-[var(--rule)]">{ch3Right}</div></div> },
      { id: 'saas-4', chLabel: '04', tabTitle: '计费网关', leftPage: ch4Left, rightPage: ch4Right, mobilePage: <div className="space-y-5">{ch4Left}<div className="pt-4 border-t border-[var(--rule)]">{ch4Right}</div></div> },
      ColophonSpread(project, onNextVolume, onClose),
    ]
  }

  // VOL.04: Builder Craft (5 Independently Architected Systems + 1 Engineering Toolchain)
  const ch1Left = (
    <div className="space-y-4">
      <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
        01 · REEYO 经营决策工作台（在线）
      </div>
      <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
        Go 1.27 + big.Rat 精确验算与 AST 权限测试
      </h3>
      <div className="flex flex-wrap items-end gap-3">
        <DotMatrixNumber value="23" size="md" revealOnScroll={false} />
        <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
          项 OKR 自动核算 · M1–M7 · tkpanel.exonflow.com
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[var(--rule-subtle)]">
        {['OpenAPI 3.0 + sqlc', 'Go AST 行级权限锁', 'big.Rat 防幻觉验算', 'S3 age + NAS 三副本'].map((m, i) => (
          <div key={m} className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <div className="font-mono-tech text-[9.5px] text-[var(--ember)]">0{i + 1}</div>
            <div className="mt-0.5 text-[12px] font-semibold text-[var(--ink)]">{m}</div>
          </div>
        ))}
      </div>
    </div>
  )
  const ch1Right = (
    <StandardRightChapter
      label="确定性财务与权限边界"
      steps={[
        'Go 1.27 单仓双进程（api/worker）+ OpenAPI 3.0 契约优先（oapi-codegen）与 sqlc',
        '用 Go AST 静态测试锁死 permission.Scope SQL 行级权限隔离',
        'AI 归因经 math/big.Rat 有理数逐数验算，不通过自动降级确定性 LMDI',
      ]}
      beforeLabel="业务约束"
      before="多店铺经营数据分散，外挂聊天式 AI 易编造数字且存在越权风险"
      afterLabel="线上运行"
      after="在线运行于 tkpanel.exonflow.com，三态数据隔离并完成三副本灾备演练"
      principle="财务与归因数字必须经确定性代码验算，绝不裸奔输出模型推测。"
    />
  )

  const ch2Left = (
    <div className="space-y-4">
      <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
        02 · Miutenn 海外增长工作台（在线）
      </div>
      <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
        本地 PG17 毫秒直读 × 韩国执行节点 × Meta API
      </h3>
      <div className="flex flex-wrap items-end gap-3">
        <DotMatrixNumber value="10/10" size="md" revealOnScroll={false} />
        <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
          Meta API v25.0 探活 · 读库 &lt;5ms · 韩国 7 Cron
        </span>
      </div>
      <div className="space-y-2 pt-3 border-t border-[var(--rule-subtle)] text-[12px] leading-[1.65]">
        <div className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
          <strong className="text-[var(--ink)]">双区架构：</strong>Node 22 边缘网关直连本地 PG17，联动韩国节点 7 条 systemd Cron。
        </div>
        <div className="p-2.5 rounded-[6px] bg-[#FFF5EE] border border-[var(--ember)]/35">
          <strong className="text-[var(--ember)]">在线与开源：</strong>运行于 miutenn.exonflow.com，同步开源 miutenn-social-playbook 工程手册。
        </div>
      </div>
    </div>
  )
  const ch2Right = (
    <StandardRightChapter
      label="海外投放与排期自动化"
      steps={[
        '本地 PG17 承接低延迟读取（<5ms），韩国节点定时执行海外发布与拉数',
        '打通 Meta Graph & Marketing API v25.0 10/10 端点与飞书 6 表双向同步',
        '支撑 4 素材广告赛马预算裁决与 41 条视频 14 天 07:00 FB/IG 自动双发',
      ]}
      beforeLabel="现场痛点"
      before="海外社媒排期、广告调预算与飞书表台账割裂，跨区接口维护成本高"
      afterLabel="线上结果"
      after="10/10 端点探活稳定，海外内容分发与广告赛马台账统一收口"
      principle="把跨区网络与复杂 API 封装在稳定执行节点里，业务只面对清晰台账。"
    />
  )

  const ch3Left = (
    <div className="space-y-4">
      <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
        03 · Go DDD 集群与异步编排（私有）
      </div>
      <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
        DoudouAI 8 服务、TK 视频编译与飞书知识官
      </h3>
      <div className="flex flex-wrap items-end gap-3">
        <DotMatrixNumber value="08" size="md" revealOnScroll={false} />
        <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
          Go DDD 微服务 · gRPC Stream · Asynq · OTel
        </span>
      </div>
      <div className="divide-y divide-[var(--rule-subtle)] border-y border-[var(--rule)] text-[12px]">
        {[
          { k: 'DoudouAI', v: '8 微服务 DDD + Consul + RabbitMQ + Wire + OTel' },
          { k: 'TK 视频平台', v: '4–6 Shot DSL 强校验 + Asynq 回调幂等与死信追踪' },
          { k: '飞书知识官', v: 'Go 1.23 + Next.js 14 多租户 Wiki 体检与溯源问答' },
        ].map((r) => (
          <div key={r.k} className="py-2 flex items-baseline justify-between gap-3">
            <span className="font-semibold text-[var(--ink)] shrink-0">{r.k}</span>
            <span className="text-[var(--ink-muted)] text-right">{r.v}</span>
          </div>
        ))}
      </div>
    </div>
  )
  const ch3Right = (
    <StandardRightChapter
      label="分布式后端工程储备"
      steps={[
        'DoudouAI 拆分 Gateway、Auth、User、Billing、Creation、Flow 等 8 大服务',
        'TK AI 视频平台以 LLM 编译 Shot DSL + Asynq 异步调度 Kling 与成本看板',
        '飞书 AI 知识官前置 Wiki 结构体检与质量分级，支持原文段落精准溯源',
      ]}
      beforeLabel="工程难点"
      before="计费权益耦合、长耗时生成回调重复记账与企业过期知识污染检索"
      afterLabel="系统沉淀"
      after="沉淀可复用的 Go 微服务骨架、确定性异步管线与多租户治理模型"
      principle="异步任务必须有强 Schema 校验、回调幂等与死信可观测。"
    />
  )

  const ch4Left = (
    <div className="space-y-4">
      <div className="font-mono-tech text-[10.5px] text-[var(--ember)] font-semibold">
        04 · 原生端侧与工程工具链（开源）
      </div>
      <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--ink)]">
        豆桥 Swift 端侧转写、CDP 聚类与 17+ Skills
      </h3>
      <div className="flex flex-wrap items-end gap-3">
        <DotMatrixNumber value="65" size="md" revealOnScroll={false} />
        <span className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] pb-0.5">
          项端侧自动化测试 · 17+ Skills · 10 支演示片
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[var(--rule-subtle)]">
        {['豆桥 Swift 5.10', '纯内存 whisper.cpp', 'CDP 公开话题聚类', 'StillCast 10 支实拍'].map((t, i) => (
          <div key={t} className="p-2.5 rounded-[6px] bg-[#FAF9F4] border border-[var(--rule-subtle)]">
            <div className="font-mono-tech text-[9.5px] text-[var(--ember)]">0{i + 1}</div>
            <div className="mt-0.5 text-[12px] font-semibold text-[var(--ink)]">{t}</div>
          </div>
        ))}
      </div>
    </div>
  )
  const ch4Right = (
    <StandardRightChapter
      label="端侧原生与自动化工具"
      steps={[
        'Apache-2.0 开源「豆桥」：macOS Swift 5.10 + CoreBluetooth + 纯内存 whisper.cpp',
        '基于 CDP 驱动本机浏览器完成社媒公开话题 VOC 采集清洗与语义聚类',
        '沉淀 17+ 渐进披露生产 Skills 与 StillCast 多平台发布台',
      ]}
      beforeLabel="日常瓶颈"
      before="高频语音输入延迟、第三方采集接口失稳与多平台分发重复耗力"
      afterLabel="工具产出"
      after="豆桥开源且含 65 项测试，CDP 工具零第三方 API 依赖，支撑 10 部实拍短片"
      principle="高频重复的工程步骤值得做成轻量化、可测试的长期工具。"
    />
  )

  return [
    { id: 'craft-1', chLabel: '01', tabTitle: 'REEYO', leftPage: ch1Left, rightPage: ch1Right, mobilePage: <div className="space-y-5">{ch1Left}<div className="pt-4 border-t border-[var(--rule)]">{ch1Right}</div></div> },
    { id: 'craft-2', chLabel: '02', tabTitle: 'Miutenn', leftPage: ch2Left, rightPage: ch2Right, mobilePage: <div className="space-y-5">{ch2Left}<div className="pt-4 border-t border-[var(--rule)]">{ch2Right}</div></div> },
    { id: 'craft-3', chLabel: '03', tabTitle: 'Go DDD', leftPage: ch3Left, rightPage: ch3Right, mobilePage: <div className="space-y-5">{ch3Left}<div className="pt-4 border-t border-[var(--rule)]">{ch3Right}</div></div> },
    { id: 'craft-4', chLabel: '04', tabTitle: '工具链', leftPage: ch4Left, rightPage: ch4Right, mobilePage: <div className="space-y-5">{ch4Left}<div className="pt-4 border-t border-[var(--rule)]">{ch4Right}</div></div> },
    ColophonSpread(project, onNextVolume, onClose),
  ]
}
