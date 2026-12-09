import { useState } from 'react'
import { motion } from 'motion/react'
import type { EditorialChapter, EditorialRecord } from '../data/editorialChapters'
import { AnimatedMetricValue } from './AnimatedMetricValue'
import { DotMatrixNumber } from './vault/DotMatrixNumber'
import { StackedDecisionDeck } from './vault/StackedDecisionDeck'
import { SwissRedactionBoard } from './vault/SwissRedactionBoard'
import { ParticleCopyButton } from './vault/ParticleCopyButton'
import {
  CraftSpecimenInstrument,
  EnterpriseTopologyInstrument,
  SaasBusInstrument,
} from './StageInstruments'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface ChapterBandProps {
  chapter: EditorialChapter
  registerSectionRef: (id: string, el: HTMLElement | null) => void
}

function RecordMetricsRow({
  item,
  ruleColor,
  mutedColor,
}: {
  item: EditorialRecord
  ruleColor: string
  mutedColor: string
}) {
  return (
    <div
      className="grid grid-cols-3 gap-x-5 gap-y-4 pt-6 border-t"
      style={{ borderColor: ruleColor }}
    >
      {item.metrics.map((m) => (
        <div key={`${item.heading}-${m.label}`} className="min-w-[100px]">
          <AnimatedMetricValue metric={m} size="detail" />
          <div
            className="text-[clamp(12px,0.85vw,13.5px)] leading-[1.4]"
            style={{ color: mutedColor }}
          >
            {m.label}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ============================================================================
   NOTE.01 · FDE 交付引擎与数字同事
   UI Vault Inspiration: `still-quiet-precision` (Tier 1)
   - 1+4 Hairline Hero Ledger (0.95fr / 1.65fr) + quiet CSS BulletBars
   - Single Stationary Focal Vessel (2px static ridge + layoutId sliding tab)
   - Full 4 alternating Claude hand-inked plates below
   ============================================================================ */
const STILL_LOOP_STEPS = [
  {
    id: 'frontline',
    code: '01',
    label: '一线深耕打样',
    matrix: '39',
    unit: '项',
    metricTitle: '亲手啃下 P0 标杆 · 署名实战案例',
    metricSub: '澎尼内网 Dify · 广联智通跨端审批 · 什方/柯达尔财税 · 1 小时复刻套件源头',
    input: '不回避一线执行：先亲手解决内网隔离、跨生态审批与多模态财税硬骨头，摸清真实边界',
    mechanism: '把单客踩坑复盘抽离成「1 小时财税套件」（落地 5+ 企业），牵头沉淀 137 项 FFCC 案例与 58 套弹药',
    output: '因为自己打透过一线，定下的架构红线与交付标准才能让团队真正信服并直接复用',
  },
  {
    id: 'dispatch',
    code: '02',
    label: '跨角色统筹协调',
    matrix: '91.8%',
    unit: '',
    metricTitle: '跨部门协同与智能派单官方留痕',
    metricSub: '168 / 183 线上闭环 · 覆盖广联智通 / 莎诺 199 表 / 目心智能等复杂项目',
    input: '142 家老客盘下销售、售前与 FDE 跨群口头喊人，需求缺项、责任不清、难追进度',
    mechanism: '建立两阶段质量审核 + 案例精排 + 三维画像 ≥50 分自动拉群 + 四级技术升级兜底机制',
    output: '把跨角色协同收敛到可追踪闭环，官方有效服务留痕达 91.8%（168/183）',
  },
  {
    id: 'mentoring',
    code: '03',
    label: '一线带教成长',
    matrix: '1→9',
    unit: '人',
    metricTitle: '广深在岗 FDE 梯队（11/11 持证）',
    metricSub: '1.2 万字《Tag 实战手册》+ 主副带教 + 双周工作坊 + Lowkii / Lulon 数字同事',
    input: '新人上手慢、依赖老兵救火；管理层若被日常催办吞没，反而挤占架构评审时间',
    mechanism: '亲写 1.2 万字必修手册，用主副带教与双周工作坊带进项目实战，重复巡检交给数字同事',
    output: '团队从 1 人成长至 9 人在岗，累计带教 11 人 100% 通过飞书官方 FDE 认证',
  },
  {
    id: 'scale',
    code: '04',
    label: '放大价值拿结果',
    matrix: '142',
    unit: '家',
    metricTitle: '带队放大交付价值 · 866 万 ARR 老客盘',
    metricSub: 'Q4 NDR 106.65% · 45 家 AI 达标 · 日耗 8.8 万 → 30 万（+240%）',
    input: '职业动机明确：带团队不是为了逃避执行，而是把个人打透的解法复制成组织产能',
    mechanism: '落地「一线交付实绩 + 案例反哺沉淀」双轨量化考核 SOP，引导全队从救火转向复刻',
    output: '带团队共同拿下 866 万 ARR、106.65% 实际 NDR 与区域 AI 日消耗 +240% 业务结果',
  },
] as const

function StillPrecisionBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const [activeVesselIdx, setActiveVesselIdx] = useState(3)
  const { theme } = chapter
  const activeStep = STILL_LOOP_STEPS[activeVesselIdx]

  return (
    <section data-band="editorial-records" className="pt-14 sm:pt-18" aria-label="关键交付记录">
      {/* Still Tier 1 + Diffused-Dot 5×7 Interactive Diagonal Ripple North-Star Ledger */}
      <div className="mb-12">
        <div className="flex items-baseline justify-between gap-4 mb-5">
          <div className="text-[13.5px] font-medium tracking-[0.02em]" style={{ color: theme.accent }}>
            交付体征
          </div>
          <span className="text-[13px]" style={{ color: theme.muted }}>
            华南 T0 飞书伙伴 · 广深交付盘
          </span>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-12 border-y"
          style={{ borderColor: theme.ruleStrong }}
        >
          {/* Left North-Star Interactive 5×7 DotMatrix Metric */}
          <div
            className="lg:col-span-5 py-7 lg:pr-8 lg:border-r flex flex-col justify-between gap-5"
            style={{ borderColor: theme.rule }}
          >
            <div>
              <div className="text-[12px] mb-3" style={{ color: theme.muted }}>
                {activeStep.metricTitle}
              </div>
              <div className="inline-flex items-end gap-2 my-1">
                <DotMatrixNumber
                  value={activeStep.matrix}
                  size="xl"
                  activeColor={activeVesselIdx === 1 ? theme.accent : theme.text}
                  inactiveColor="rgba(20, 20, 19, 0.075)"
                />
                {activeStep.unit ? (
                  <span className="font-sans text-[15px] font-medium opacity-75 mb-0.5">
                    {activeStep.unit}
                  </span>
                ) : null}
              </div>
              <div className="text-[13.5px] mt-3 leading-relaxed" style={{ color: theme.body }}>
                {activeStep.metricSub}
              </div>
            </div>

            {/* Quiet CSS BulletBar for Q4 NDR 106.65% vs 100% baseline */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono-tech text-[11px]" style={{ color: theme.muted }}>
                <span>Q4 实际净留存率 NDR</span>
                <span style={{ color: theme.text }} className="font-medium">
                  106.65%
                </span>
              </div>
              <div className="relative h-[4px] w-full" style={{ backgroundColor: theme.rule }}>
                <div
                  className="h-full"
                  style={{ width: '92%', backgroundColor: theme.accent }}
                />
                <div
                  className="absolute top-[-3px] bottom-[-3px] w-[1.5px]"
                  style={{ left: '84%', backgroundColor: theme.text }}
                />
              </div>
            </div>
          </div>

          {/* Right 2×2 Crosshair Grid (1.65fr -> 7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-2">
            {[
              { value: '1→9', unit: '人', label: '广深在岗梯队（11/11 认证）', fill: 100 },
              { value: '137', unit: '项', label: 'FFCC 案例 · 58 套标准弹药', fill: 84 },
              { value: '91.8', unit: '%', label: '售前派单留痕（168/183）', fill: 91.8 },
              { value: '+240', unit: '%', label: '区域日消耗 8.8 万 → 30 万', fill: 88 },
            ].map((cell, idx) => (
              <div
                key={cell.label}
                className={`py-6 px-5 sm:px-7 flex flex-col justify-between gap-3 ${
                  idx % 2 === 1 ? 'border-l' : ''
                } ${idx >= 2 ? 'border-t' : ''}`}
                style={{ borderColor: theme.rule }}
              >
                <div>
                  <AnimatedMetricValue
                    metric={{ value: cell.value, unit: cell.unit, label: cell.label }}
                    roll
                    size="detail"
                  />
                  <div className="text-[12.5px] leading-snug" style={{ color: theme.muted }}>
                    {cell.label}
                  </div>
                </div>
                <div className="h-[2px] w-full" style={{ backgroundColor: theme.rule }}>
                  <div
                    className="h-full"
                    style={{
                      width: `${cell.fill}%`,
                      backgroundColor: idx === 2 ? theme.accent : theme.text,
                      opacity: idx === 2 ? 0.95 : 0.45,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Still Tier 2: Single Stationary Focal Vessel (Constant height, 2px top ridge, sliding underline) */}
      <div className="mb-16">
        <div
          className="flex flex-wrap items-center gap-x-7 gap-y-2 border-b"
          style={{ borderColor: theme.rule }}
        >
          {STILL_LOOP_STEPS.map((st, idx) => {
            const isSel = idx === activeVesselIdx
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  hapticSound.tick(560 + idx * 65)
                  setActiveVesselIdx(idx)
                }}
                className="relative cursor-pointer py-3 text-[13.5px] transition-opacity hover:opacity-100"
                style={{
                  color: isSel ? theme.text : theme.muted,
                  opacity: isSel ? 1 : 0.72,
                }}
              >
                <span className="font-mono-tech text-[11px] mr-2" style={{ color: theme.accent }}>
                  {st.code}
                </span>
                <span className={isSel ? 'font-medium' : ''}>{st.label}</span>
                {isSel ? (
                  <motion.span
                    layoutId="still-focal-ridge"
                    transition={{ type: 'spring', stiffness: 460, damping: 36, mass: 0.7 }}
                    className="absolute left-0 right-0 bottom-[-1px] h-[2px]"
                    style={{ backgroundColor: theme.accent }}
                  />
                ) : null}
              </button>
            )
          })}
        </div>

        {/* Stationary Focal Vessel Body — constant height, 1px hairline columns, zero nested cards */}
        <div
          className="border-x border-b grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
          style={{
            backgroundColor: theme.bgSubtle,
            borderColor: theme.ruleStrong,
          }}
        >
          <div className="p-5 sm:p-6 min-h-[118px]" style={{ borderColor: theme.rule }}>
            <div className="text-[11.5px] mb-2" style={{ color: theme.muted }}>
              一线起点与动机
            </div>
            <p className="text-[14px] leading-[1.72]" style={{ color: theme.body }}>
              {activeStep.input}
            </p>
          </div>
          <div className="p-5 sm:p-6 min-h-[118px]" style={{ borderColor: theme.rule }}>
            <div className="text-[11.5px] font-medium mb-2" style={{ color: theme.accent }}>
              统筹带教与复盘
            </div>
            <p className="text-[14px] leading-[1.72]" style={{ color: theme.text }}>
              {activeStep.mechanism}
            </p>
          </div>
          <div className="p-5 sm:p-6 min-h-[118px]" style={{ borderColor: theme.rule }}>
            <div className="text-[11.5px] mb-2" style={{ color: theme.muted }}>
              团队放大结果
            </div>
            <p className="text-[14px] leading-[1.72]" style={{ color: theme.body }}>
              {activeStep.output}
            </p>
          </div>
        </div>
      </div>

      {/* 4 Alternating Editorial Plates */}
      <div className="mb-2">
        <h2 className="font-serif-cn text-[clamp(21px,1.5vw,26px)] font-semibold tracking-[-0.01em]">
          关键交付记录
        </h2>
      </div>

      <div className="flex flex-col">
        {chapter.records.map((item, rIdx) => {
          const isReversed = rIdx % 2 === 1
          return (
            <motion.article
              key={item.heading}
              ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
              className={`grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center py-16 sm:py-20 ${
                rIdx < chapter.records.length - 1 ? 'border-b' : ''
              }`}
              style={{ borderColor: theme.rule }}
            >
              <div
                className={`md:col-span-7 max-w-[660px] ${
                  isReversed ? 'md:order-2 md:pl-4' : 'md:order-1'
                }`}
              >
                <div className="inline-flex items-center gap-2.5 text-[13px] mb-4">
                  <span className="font-mono-tech tracking-[0.08em] font-medium" style={{ color: theme.accent }}>
                    0{rIdx + 1}
                  </span>
                  <span style={{ color: theme.muted }}>{item.indexTag}</span>
                </div>
                <h3 className="font-serif-cn text-[clamp(25px,2.2vw,38px)] font-semibold leading-[1.26] tracking-[-0.015em] mb-5 [text-wrap:balance]">
                  {item.heading}
                </h3>
                <p className="text-[clamp(15.5px,1.12vw,18.5px)] leading-[1.88] mb-8" style={{ color: theme.body }}>
                  {item.body}
                </p>
                <RecordMetricsRow item={item} ruleColor={theme.rule} mutedColor={theme.muted} />
              </div>

              <div
                className={`md:col-span-5 ${
                  isReversed ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <div
                  className="border p-7 sm:p-8 flex flex-col justify-between gap-6"
                  style={{
                    borderColor: theme.ruleStrong,
                    backgroundColor: theme.bgSubtle,
                  }}
                >
                  <div className="flex items-baseline justify-between gap-4 border-b pb-4" style={{ borderColor: theme.rule }}>
                    <span className="font-mono-tech text-[11.5px] tracking-[0.08em]" style={{ color: theme.accent }}>
                      EVIDENCE 0{rIdx + 1}
                    </span>
                    <span className="font-mono-tech text-[11.5px]" style={{ color: theme.muted }}>
                      {item.indexTag}
                    </span>
                  </div>

                  {item.metrics[0] ? (
                    <div>
                      <div className="font-display-serif text-[clamp(48px,4.2vw,72px)] leading-none tracking-[-0.02em]">
                        {item.metrics[0].prefix ?? ''}
                        {item.metrics[0].value}
                        {item.metrics[0].unit ? (
                          <span className="font-sans text-[18px] font-medium ml-1" style={{ color: theme.accent }}>
                            {item.metrics[0].unit}
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-2.5 text-[14px]" style={{ color: theme.body }}>
                        {item.metrics[0].label}
                      </div>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t" style={{ borderColor: theme.rule }}>
                    {item.metrics.slice(1).map((m) => (
                      <div key={m.label}>
                        <div className="font-display-serif text-[26px] leading-tight">
                          {m.prefix ?? ''}
                          {m.value}
                          {m.unit ? <span className="font-sans text-[12px] ml-0.5">{m.unit}</span> : null}
                        </div>
                        <div className="text-[12px] mt-0.5 leading-snug" style={{ color: theme.muted }}>
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

/* ============================================================================
   NOTE.02 · 企业内网 AI 与办公协同系统
   UI Vault Inspiration: `iso-blueprint-cad` (Tier 2)
   - Whisper-subtle 3.5% 40px orthogonal drafting coordinate grid on dark obsidian
   - 0px sharp-cornered engineering title strips (DWG.01..04 · POLICY · SCALE)
   - Corner registration crosshairs (+) framing warm-ivory & terracotta plates
   ============================================================================ */
const BLUEPRINT_TAGS = [
  { dwg: '01 · 澎尼科技', constraint: '内网 Docker Dify' },
  { dwg: '02 · 广联智通', constraint: '500+ 人跨端 · SAP 严禁写回' },
  { dwg: '03 · 白鹿会 RAG', constraint: 'V1 自研 → V2 零运维 → V3 MCP' },
  { dwg: '04 · 一方蔚 & 氦星', constraint: '硬红线熔断 · 四角色圆桌盲审' },
] as const

function IsoBlueprintBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const { theme } = chapter
  const [spot, setSpot] = useState<{ idx: number; x: number; y: number } | null>(null)

  return (
    <section
      data-band="editorial-records"
      className="relative pt-14 sm:pt-18"
      aria-label="关键交付记录"
    >
      <div className="mb-8">
        <h2 className="font-serif-cn text-[clamp(21px,1.5vw,26px)] font-semibold tracking-[-0.01em]">
          关键交付工程图签
        </h2>
      </div>

      {/* Subtle 40px Orthogonal Drafting Sheet Container + ReactBits Cursor Spotlight Probe */}
      <div
        className="relative border divide-y"
        style={{
          borderColor: theme.ruleStrong,
          backgroundImage:
            'linear-gradient(to right, rgba(242,239,230,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,239,230,0.032) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      >
        {/* Corner Registration Crosshairs */}
        <span aria-hidden="true" className="pointer-events-none select-none absolute -top-2.5 -left-1.5 font-mono-tech text-[13px] opacity-35">+</span>
        <span aria-hidden="true" className="pointer-events-none select-none absolute -top-2.5 -right-1.5 font-mono-tech text-[13px] opacity-35">+</span>
        <span aria-hidden="true" className="pointer-events-none select-none absolute -bottom-2.5 -left-1.5 font-mono-tech text-[13px] opacity-35">+</span>
        <span aria-hidden="true" className="pointer-events-none select-none absolute -bottom-2.5 -right-1.5 font-mono-tech text-[13px] opacity-35">+</span>

        {chapter.records.map((item, rIdx) => {
          const tag = BLUEPRINT_TAGS[rIdx]
          const isReversed = rIdx % 2 === 1
          const activeSpot = spot && spot.idx === rIdx ? spot : null
          return (
            <motion.article
              key={item.heading}
              ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                setSpot({
                  idx: rIdx,
                  x: Math.round(e.clientX - rect.left),
                  y: Math.round(e.clientY - rect.top),
                })
              }}
              onMouseLeave={() => setSpot((prev) => (prev?.idx === rIdx ? null : prev))}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
              style={{
                borderColor: theme.ruleStrong,
                backgroundImage: activeSpot
                  ? `radial-gradient(240px circle at ${activeSpot.x}px ${activeSpot.y}px, rgba(223, 148, 112, 0.12), transparent 72%)`
                  : undefined,
              }}
            >
              {/* Clean Two-Sided Engineering Sheet Header (Zero cramped 10px English strips!) */}
              <div
                className="flex items-center justify-between border-b px-6 sm:px-8 py-3 text-[13px]"
                style={{
                  borderColor: theme.rule,
                  backgroundColor: theme.terminalBg,
                }}
              >
                <span className="font-medium" style={{ color: theme.accent }}>
                  {tag.dwg}
                </span>
                <span style={{ color: theme.muted }}>
                  {tag.constraint}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                <div
                  className={`md:col-span-7 p-6 sm:p-10 lg:p-12 ${
                    isReversed ? 'md:order-2 md:border-l' : 'md:order-1 md:border-r'
                  }`}
                  style={{ borderColor: theme.rule }}
                >
                  <div className="inline-flex items-center gap-2.5 text-[12.5px] mb-3.5">
                    <span className="font-mono-tech tracking-[0.08em]" style={{ color: theme.accent }}>
                      0{rIdx + 1}
                    </span>
                    <span style={{ color: theme.muted }}>{item.indexTag}</span>
                  </div>

                  <h3 className="font-serif-cn text-[clamp(24px,2.1vw,35px)] font-semibold leading-[1.28] tracking-[-0.015em] mb-4 [text-wrap:balance]">
                    {item.heading}
                  </h3>

                  <p className="text-[clamp(15px,1.08vw,18px)] leading-[1.88] mb-8" style={{ color: theme.body }}>
                    {item.body}
                  </p>

                  <RecordMetricsRow item={item} ruleColor={theme.rule} mutedColor={theme.muted} />
                </div>

                <div
                  className={`md:col-span-5 relative p-6 sm:p-8 flex items-center justify-center ${
                    isReversed ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <EnterpriseTopologyInstrument
                    caseId={(['pengni', 'glinet', 'bailu', 'multiagent'] as const)[rIdx] ?? 'pengni'}
                    accent={theme.accent}
                    text={theme.text}
                    muted={theme.muted}
                    rule={theme.rule}
                  />
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Merged Architecture Trade-Off Spring Stack + 1-Hour Multimodal Kit Companion Strip */}
      <div className="mt-14">
        <StackedDecisionDeck
          bgSurface={theme.bgSubtle}
          accentColor={theme.accent}
          textColor={theme.text}
          bodyColor={theme.body}
          mutedColor={theme.muted}
          ruleColor={theme.rule}
          ruleStrong={theme.ruleStrong}
        />
      </div>

      <div
        className="mt-8 grid grid-cols-1 md:grid-cols-3 border divide-y md:divide-y-0 md:divide-x"
        style={{ borderColor: theme.ruleStrong, backgroundColor: theme.bgSubtle }}
      >
        <div className="p-6" style={{ borderColor: theme.rule }}>
          <div className="font-mono-tech text-[11px] mb-1.5" style={{ color: theme.accent }}>
            1 小时多模态财税复刻套件
          </div>
          <div className="font-serif-cn text-[19px] font-semibold mb-1">柯达尔 99.5% · 什方 97.97%</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            原生多模态 + 发票查重池替代外采 OCR，1 小时级复刻落地 5+ 企业。
          </div>
        </div>
        <div className="p-6" style={{ borderColor: theme.rule }}>
          <div className="font-mono-tech text-[11px] mb-1.5" style={{ color: theme.accent }}>
            大规模迁移与自动化 Skill
          </div>
          <div className="font-serif-cn text-[19px] font-semibold mb-1">莎诺 199 表 · A888 2m49s</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            零损迁移 199 张 WPS 业务表，A888 审图返图 Skill 端到端 2 分 49 秒。
          </div>
        </div>
        <div className="p-6" style={{ borderColor: theme.rule }}>
          <div className="font-mono-tech text-[11px] mb-1.5" style={{ color: theme.accent }}>
            内部 AI 方案研究院
          </div>
          <div className="font-serif-cn text-[19px] font-semibold mb-1">12 项双审上架课题</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            覆盖 Browser Harness、Hook 调用溯源与 Codex Multi-Agent 工程底座。
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================================
   NOTE.04 · 智能笔尖 SaaS 矩阵与五大中台
   UI Vault Inspiration: `swiss-bento-compartment` (Tier 2)
   - Zero-radius (0px), zero-shadow, 1px hairline Swiss Railway Bento Matrix
   - Area = Hierarchy: Hero Compartment (rec-0 智能笔尖 + Nib Plate)
     + 2×2 Sister Products Compartments + 5-Column Shared Mid-Platforms Base
   - Remaining 3 fresh illustrated records cleanly below (zero duplicate saas-01!)
   ============================================================================ */
const SISTER_PRODUCTS = [
  { id: 'tutu', name: '超级图图', domain: 'tutu.aismrti.com', role: 'AI 图像异步排程 · 版权校验', deps: ['M1', 'M2', 'M4', 'M5'] },
  { id: 'jxxy', name: '觉醒学院', domain: 'jxxy.aismrti.com', role: '创作者体系化课程与留存', deps: ['M1', 'M2', 'M3', 'M4'] },
  { id: 'bijian-data', name: '笔尖数据', domain: 'bijiandata.com', role: '跨平台媒体文章数据中心', deps: ['M1', 'M3', 'M4'] },
  { id: 'mall', name: '应用商城', domain: 'aiawaken.com', role: 'businessId 多租户多店铺平台', deps: ['M1', 'M2', 'M3', 'M4', 'M5'] },
] as const

const FIVE_MIDPLATFORMS = [
  { code: 'M1', name: '用户中心', spec: 'businessId 多租户隔离' },
  { code: 'M2', name: '支付中心', spec: '三级计费严格状态机' },
  { code: 'M3', name: '数据中心', spec: '跨站文章与财务流水' },
  { code: 'M4', name: 'SSO 单点', spec: 'JWE 跨 5 站统一令牌' },
  { code: 'M5', name: '创作网关', spec: '多模型管控 · B 端 APIKey' },
] as const

function SwissBentoBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const { theme } = chapter
  const flagship = chapter.records[0]
  const restRecords = chapter.records.slice(1)
  const [selectedProdId, setSelectedProdId] = useState<string>('aibijian')

  const activeDeps: readonly string[] =
    selectedProdId === 'aibijian'
      ? ['M1', 'M2', 'M3', 'M4', 'M5']
      : SISTER_PRODUCTS.find((p) => p.id === selectedProdId)?.deps ?? ['M1', 'M2', 'M3', 'M4', 'M5']
  const activeProdName =
    selectedProdId === 'aibijian'
      ? '智能笔尖'
      : SISTER_PRODUCTS.find((p) => p.id === selectedProdId)?.name ?? '智能笔尖'

  return (
    <section data-band="editorial-records" className="pt-14 sm:pt-18" aria-label="关键交付记录">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
        <h2 className="font-serif-cn text-[clamp(21px,1.5vw,26px)] font-semibold tracking-[-0.01em]">
          产品矩阵与五大共享中台
        </h2>
        <span className="text-[13px] font-medium" style={{ color: theme.accent }}>
          当前透视：{activeProdName} · 复用 {activeDeps.length}/5 中台
        </span>
      </div>

      {/* Interactive 0px Hairline Swiss Bento Matrix */}
      <div
        ref={(el) => registerSectionRef('rec-0', el)}
        className="border mb-16"
        style={{ borderColor: theme.ruleStrong }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left 7 Cols: Flagship Product Compartment (Interactive Click!) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => {
              hapticSound.tick(580)
              setSelectedProdId('aibijian')
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setSelectedProdId('aibijian')
              }
            }}
            className="lg:col-span-7 p-6 sm:p-9 lg:p-10 lg:border-r flex flex-col justify-between gap-8 cursor-pointer transition-colors duration-200"
            style={{
              borderColor: theme.ruleStrong,
              backgroundColor:
                selectedProdId === 'aibijian' ? 'rgba(66, 107, 158, 0.055)' : 'transparent',
            }}
          >
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="font-mono-tech text-[11.5px] tracking-[0.06em]" style={{ color: theme.accent }}>
                  01 · aibijian.com {selectedProdId === 'aibijian' ? '●' : ''}
                </div>
                <h3 className="font-serif-cn text-[clamp(22px,1.8vw,31px)] font-semibold leading-[1.28] [text-wrap:balance]">
                  {flagship.heading}
                </h3>
                <p className="text-[14.5px] leading-[1.82]" style={{ color: theme.body }}>
                  {flagship.body}
                </p>
              </div>
              <div className="pt-4 border-t" style={{ borderColor: theme.rule }}>
                <SaasBusInstrument
                  activeProductName={activeProdName}
                  activeDeps={activeDeps}
                  accent={theme.accent}
                  text={theme.text}
                  muted={theme.muted}
                  rule={theme.rule}
                />
              </div>
            </div>

            <RecordMetricsRow item={flagship} ruleColor={theme.rule} mutedColor={theme.muted} />
          </div>

          {/* Right 5 Cols: 2×2 Interactive Sister Products Compartments */}
          <div className="lg:col-span-5 grid grid-cols-2 border-t lg:border-t-0" style={{ borderColor: theme.ruleStrong }}>
            {SISTER_PRODUCTS.map((prod, idx) => {
              const isSel = selectedProdId === prod.id
              return (
                <button
                  key={prod.name}
                  type="button"
                  onClick={() => {
                    hapticSound.tick(620 + idx * 50)
                    setSelectedProdId(prod.id)
                  }}
                  className={`cursor-pointer text-left p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors duration-200 ${
                    idx % 2 === 1 ? 'border-l' : ''
                  } ${idx >= 2 ? 'border-t' : ''}`}
                  style={{
                    borderColor: theme.ruleStrong,
                    backgroundColor: isSel
                      ? 'rgba(66, 107, 158, 0.12)'
                      : idx === 0 || idx === 3
                        ? theme.bgSubtle
                        : 'transparent',
                  }}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.08em]" style={{ color: theme.accent }}>
                    <span>0{idx + 2}</span>
                    {isSel ? <span>●</span> : null}
                  </div>
                  <div>
                    <div className="font-serif-cn text-[19px] font-semibold mb-1">{prod.name}</div>
                    <div className="font-mono-tech text-[11px] mb-2" style={{ color: theme.muted }}>
                      {prod.domain}
                    </div>
                    <div className="text-[12.5px] leading-snug" style={{ color: theme.body }}>
                      {prod.role}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Full-Width Shared Mid-Platforms Foundation Slab (Live Dependency Highlighting!) */}
        <div
          className="border-t grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x"
          style={{
            borderColor: theme.ruleStrong,
            backgroundColor: theme.terminalBg,
          }}
        >
          {FIVE_MIDPLATFORMS.map((mp) => {
            const linked = activeDeps.includes(mp.code)
            return (
              <div
                key={mp.code}
                className="relative p-4 sm:p-5 transition-all duration-300"
                style={{
                  borderColor: theme.rule,
                  opacity: linked ? 1 : 0.36,
                  backgroundColor: linked ? 'rgba(66, 107, 158, 0.08)' : 'transparent',
                }}
              >
                {linked ? (
                  <span
                    className="absolute inset-x-0 top-0 h-[2px]"
                    style={{ backgroundColor: theme.accent }}
                  />
                ) : null}
                <div className="font-mono-tech text-[11px] mb-1.5" style={{ color: theme.accent }}>
                  {mp.code}
                </div>
                <div className="font-serif-cn text-[16px] font-semibold mb-0.5">{mp.name}</div>
                <div className="text-[12.5px] leading-snug" style={{ color: theme.muted }}>
                  {mp.spec}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Remaining 3 Records in 3-Column 0px Swiss Architectural Exhibition Grid (Zero copy-paste alternating list!) */}
      <div
        className="grid grid-cols-1 lg:grid-cols-3 border divide-y lg:divide-y-0 lg:divide-x"
        style={{ borderColor: theme.ruleStrong }}
      >
        {restRecords.map((item, offsetIdx) => {
          const rIdx = offsetIdx + 1
          return (
            <motion.article
              key={item.heading}
              ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, delay: offsetIdx * 0.08, ease: EASE_EDITORIAL }}
              className="p-6 sm:p-8 flex flex-col justify-between gap-7"
              style={{
                borderColor: theme.ruleStrong,
                backgroundColor: offsetIdx === 1 ? theme.bgSubtle : 'transparent',
              }}
            >
              <div>
                <div className="flex items-center justify-between text-[12.5px] mb-5">
                  <span className="font-mono-tech tracking-[0.08em] font-medium" style={{ color: theme.accent }}>
                    0{rIdx + 1} · {item.indexTag}
                  </span>
                </div>

                {item.metrics[0] ? (
                  <div className="py-5 mb-5 border-y" style={{ borderColor: theme.rule }}>
                    <div className="font-display-serif text-[46px] leading-none tracking-[-0.02em]">
                      {item.metrics[0].prefix ?? ''}
                      {item.metrics[0].value}
                      {item.metrics[0].unit ? (
                        <span className="font-sans text-[16px] font-medium ml-1" style={{ color: theme.accent }}>
                          {item.metrics[0].unit}
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-1.5 text-[12.5px]" style={{ color: theme.muted }}>
                      {item.metrics[0].label}
                    </div>
                  </div>
                ) : null}

                <h3 className="font-serif-cn text-[22px] sm:text-[24px] font-semibold leading-[1.32] mb-3.5 [text-wrap:balance]">
                  {item.heading}
                </h3>
                <p className="text-[14.5px] leading-[1.82]" style={{ color: theme.body }}>
                  {item.body}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-5 border-t" style={{ borderColor: theme.rule }}>
                {item.metrics.map((m) => (
                  <div key={`${item.heading}-${m.label}`}>
                    <AnimatedMetricValue metric={m} size="detail" />
                    <div className="text-[11px] leading-snug" style={{ color: theme.muted }}>
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

/* ============================================================================
   NOTE.06 · 构建原则与联系方式
   UI Vault Inspiration: `classic-ddb-advertising` (66% negative space poster)
                         + `swiss-grid-redaction` (6-column contact nameplate)
   - Dramatic aphorism poster spreads with monumental negative space
   - Zero-radius Swiss contact nameplate with 1-click Copy Email
   ============================================================================ */
function ClassicDdbManifestoBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const { theme } = chapter
  const [craftIdx, setCraftIdx] = useState(0)
  const craftItems = [
    {
      id: 'beanbridge',
      label: '豆桥 BeanBridge',
      tag: 'macOS Swift 5.10 · Apache-2.0',
      summary: '把安克 AI 录音豆（D3200）接入 Mac，按一下说话、本地 whisper.cpp 实时转写并投递给 Codex / 豆包 / Paseo（49 Swift + 16 Python 测试）。',
    },
    {
      id: 'skills',
      label: 'Agent Skills & UI Vault',
      tag: '17+ Skills · 31 套界面总库',
      summary: '沉淀 17+ 生产级渐进披露 Skills、索引 31 套高审美界面体系的 UI Vault 与 StillCast 本地多平台视频发布中枢。',
    },
    {
      id: 'oss',
      label: 'SalesUp 与开源手册',
      tag: 'React · NestJS · PG · MinIO',
      summary: '开源全栈销售管理系统 github.com/sup-lh/salesup，以及企业 ICP/公安双备案、Miutenn 海外投流赛马等生产级实操手册。',
    },
    {
      id: 'goose',
      label: '马冈鹅双模态科研',
      tag: 'YOLO · ByteTrack · 8Hz IMU',
      summary: '顶视 YOLO + 双色颈环 ByteTrack 轨迹融合翅下 8Hz 三轴加速度计特征（ODBA/VeDBA），实现 7×24h 群体活跃度量化。',
    },
  ] as const
  const activeCraft = craftItems[craftIdx]

  return (
    <section data-band="editorial-records" className="pt-14 sm:pt-18" aria-label="关键交付记录">
      {/* Interactive Swiss 12-Column Rhythm Redaction Board (`swiss-grid-redaction`) */}
      <SwissRedactionBoard
        accentColor={theme.accent}
        ruleColor={theme.ruleStrong}
        textColor={theme.text}
        mutedColor={theme.muted}
      />

      <div className="mb-6">
        <h2 className="font-serif-cn text-[clamp(21px,1.5vw,26px)] font-semibold tracking-[-0.01em]">
          四条工程判断与构建习惯
        </h2>
      </div>

      {/* 2×2 Monumental Obsidian Cinema Poster Grid */}
      <div
        className="grid grid-cols-1 lg:grid-cols-2 border"
        style={{ borderColor: theme.ruleStrong }}
      >
        {chapter.records.map((item, rIdx) => (
          <motion.article
            key={item.heading}
            ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.54, delay: (rIdx % 2) * 0.08, ease: EASE_EDITORIAL }}
            className={`p-7 sm:p-10 flex flex-col justify-between gap-8 ${
              rIdx % 2 === 1 ? 'lg:border-l' : ''
            } ${rIdx >= 2 ? 'border-t' : ''} ${rIdx === 1 ? 'border-t lg:border-t-0' : ''}`}
            style={{
              borderColor: theme.ruleStrong,
              backgroundColor: rIdx === 0 || rIdx === 3 ? 'rgba(242, 238, 230, 0.025)' : 'transparent',
            }}
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-6 pb-5 border-b" style={{ borderColor: theme.rule }}>
                <div className="space-y-1">
                  <span
                    className="font-display-serif italic text-[46px] leading-none block"
                    style={{ color: theme.accent }}
                  >
                    0{rIdx + 1}
                  </span>
                  <span className="text-[12.5px] block" style={{ color: theme.muted }}>
                    {item.indexTag}
                  </span>
                </div>
                <span
                  className="font-mono-tech text-[11px] px-2.5 py-1 border tracking-[0.06em]"
                  style={{ borderColor: theme.ruleStrong, color: theme.accent }}
                >
                  {(['OPS == 0', 'BIG.RAT · READ-ONLY', 'SDK 100%', 'SWIFT · 17+ SKILLS'] as const)[rIdx]}
                </span>
              </div>

              <h3 className="font-serif-cn text-[clamp(24px,2.1vw,32px)] font-semibold leading-[1.28] tracking-[-0.015em] mb-4 [text-wrap:balance]">
                {item.heading}
              </h3>

              <p className="text-[15px] leading-[1.88]" style={{ color: theme.body }}>
                {item.body}
              </p>
            </div>

            <div
              className="grid grid-cols-3 gap-4 pt-5 border-t"
              style={{ borderColor: theme.rule }}
            >
              {item.metrics.map((m) => (
                <div key={`${item.heading}-${m.label}`}>
                  <AnimatedMetricValue metric={m} size="detail" />
                  <div className="text-[11.5px] leading-snug" style={{ color: theme.muted }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Compact Independent Craft Specimens Showcase (Absorbs old Ch 05 cleanly!) */}
      <div className="mt-14 border" style={{ borderColor: theme.ruleStrong, backgroundColor: theme.bgSubtle }}>
        <div
          className="px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: theme.rule }}
        >
          <span className="font-serif-cn text-[19px] font-semibold">独立造物与开源实证</span>
          <div className="flex flex-wrap gap-1.5">
            {craftItems.map((c, idx) => {
              const active = idx === craftIdx
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    hapticSound.tick(540 + idx * 60)
                    setCraftIdx(idx)
                  }}
                  className="cursor-pointer px-3 py-1.5 text-[12px] border transition-colors"
                  style={{
                    borderColor: active ? theme.accent : theme.rule,
                    backgroundColor: active ? 'rgba(216,114,78,0.14)' : 'transparent',
                    color: active ? theme.text : theme.muted,
                  }}
                >
                  {c.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="font-mono-tech text-[11.5px]" style={{ color: theme.accent }}>
              {activeCraft.tag}
            </div>
            <div className="font-serif-cn text-[24px] font-semibold">{activeCraft.label}</div>
            <p className="text-[14.5px] leading-[1.82]" style={{ color: theme.body }}>
              {activeCraft.summary}
            </p>
          </div>
          <div className="lg:col-span-7">
            <CraftSpecimenInstrument
              activeId={activeCraft.id}
              accent={theme.accent}
              text={theme.text}
              muted={theme.muted}
              rule={theme.rule}
            />
          </div>
        </div>
      </div>

      {/* Compact Career & Education Timeline Anchor */}
      <div
        className="mt-8 grid grid-cols-1 md:grid-cols-3 border divide-y md:divide-y-0 md:divide-x"
        style={{ borderColor: theme.ruleStrong, backgroundColor: theme.bgSubtle }}
      >
        <div className="p-6" style={{ borderColor: theme.rule }}>
          <div className="font-mono-tech text-[11px] mb-1.5" style={{ color: theme.accent }}>
            2026.02 — 至今
          </div>
          <div className="font-serif-cn text-[19px] font-semibold mb-1">数智玄策科技</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            AI 咨询架构师 → 方案研究院主 R → 广深 9 人 FDE 团队负责人
          </div>
        </div>
        <div className="p-6" style={{ borderColor: theme.rule }}>
          <div className="font-mono-tech text-[11px] mb-1.5" style={{ color: theme.accent }}>
            2025.01 — 2026.01
          </div>
          <div className="font-serif-cn text-[19px] font-semibold mb-1">知墨觉醒 AI</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            3 人核心全栈与产品负责人 · 5 款线上 SaaS × 五大中台
          </div>
        </div>
        <div className="p-6" style={{ borderColor: theme.rule }}>
          <div className="font-mono-tech text-[11px] mb-1.5" style={{ color: theme.muted }}>
            2025.06 · 教育背景
          </div>
          <div className="font-serif-cn text-[19px] font-semibold mb-1">广州商学院（黄埔）</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            全日制本科 · 软件工程与 AI 应用实践背景
          </div>
        </div>
      </div>

      {/* Swiss 0px Contact & Public Verification Nameplate (Zero SVGs!) */}
      <div className="mt-8 border" style={{ borderColor: theme.ruleStrong }}>
        <div
          className="px-6 py-3 border-b flex items-center justify-between text-[12px]"
          style={{ borderColor: theme.rule, backgroundColor: theme.terminalBg }}
        >
          <span style={{ color: theme.accent }}>联络与公开入口</span>
          <span style={{ color: theme.muted }}>深圳</span>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x"
          style={{ borderColor: theme.rule }}
        >
          <div className="p-6 flex flex-col justify-between gap-3" style={{ borderColor: theme.rule }}>
            <div className="text-[11.5px]" style={{ color: theme.muted }}>
              邮箱 · 点击触发粒子复制
            </div>
            <ParticleCopyButton
              compact
              textToCopy="suplin00001@gmail.com"
              idleLabel="suplin00001@gmail.com"
              copiedLabel="已复制邮箱 ✓"
              accentColor={theme.accent}
              textColor={theme.accent}
              borderColor={theme.ruleStrong}
              className="self-start"
            />
          </div>

          <a
            href="https://github.com/sup-lh"
            target="_blank"
            rel="noreferrer"
            className="block p-6 transition-opacity hover:opacity-80"
            style={{ borderColor: theme.rule }}
          >
            <div className="text-[11.5px] mb-2" style={{ color: theme.muted }}>
              GitHub ↗
            </div>
            <div className="font-mono-tech text-[13.5px]">github.com/sup-lh</div>
          </a>

          <div className="p-6" style={{ borderColor: theme.rule }}>
            <div className="text-[11.5px] mb-2" style={{ color: theme.muted }}>
              当前关注
            </div>
            <div className="text-[13.5px] leading-relaxed">AI 架构 · Agent 工程 · 0→1 技术合伙</div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================================
   DISPATCHER: Routes each chapter to its harmonious native layout archetype
   ============================================================================ */
export function ChapterEditorialBand(props: ChapterBandProps) {
  switch (props.chapter.id) {
    case 'fde-engine':
      return <StillPrecisionBand {...props} />
    case 'flagship-clients':
      return <IsoBlueprintBand {...props} />
    case 'smart-nib-matrix':
      return <SwissBentoBand {...props} />
    case 'builder-craft':
      return <ClassicDdbManifestoBand {...props} />
    default:
      return <StillPrecisionBand {...props} />
  }
}
