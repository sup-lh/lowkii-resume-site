import { useState } from 'react'
import { motion } from 'motion/react'
import type { EditorialChapter, EditorialRecord } from '../data/editorialChapters'
import { AnimatedMetricValue } from './AnimatedMetricValue'
import { DotMatrixNumber } from './vault/DotMatrixNumber'
import { StackedDecisionDeck } from './vault/StackedDecisionDeck'
import { ParticleCopyButton } from './vault/ParticleCopyButton'
import { EnterpriseTopologyInstrument } from './StageInstruments'
import { SaasStrataArchitecture } from './SaasStrataArchitecture'
import { BuilderProjectsBench, CAREER_TIMELINE, PRODUCTION_STACK } from './BuilderProjectsBench'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface ChapterBandProps {
  chapter: EditorialChapter
  registerSectionRef: (id: string, el: HTMLElement | null) => void
}

function RecordNarrativeBlock({
  item,
  bodyColor,
  textColor,
  accentColor,
  mutedColor,
  compact = false,
}: {
  item: EditorialRecord
  bodyColor: string
  textColor: string
  accentColor: string
  mutedColor: string
  compact?: boolean
}) {
  return (
    <div className={`space-y-3 ${compact ? 'text-[14px] leading-[1.76]' : 'text-[14.5px] sm:text-[15.5px] leading-[1.8]'}`}>
      <div className="grid grid-cols-[36px_1fr] gap-3 items-baseline">
        <span className="font-mono-tech text-[11px]" style={{ color: mutedColor }}>
          问题
        </span>
        <p style={{ color: bodyColor }}>{item.problem}</p>
      </div>
      <div className="grid grid-cols-[36px_1fr] gap-3 items-baseline">
        <span className="font-mono-tech text-[11px] font-medium" style={{ color: accentColor }}>
          决策
        </span>
        <p style={{ color: textColor }}>{item.decision}</p>
      </div>
      <div className="grid grid-cols-[36px_1fr] gap-3 items-baseline">
        <span className="font-mono-tech text-[11px]" style={{ color: mutedColor }}>
          结果
        </span>
        <p style={{ color: bodyColor }}>{item.outcome}</p>
      </div>
    </div>
  )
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
    label: '一线打样',
    matrix: '39',
    unit: '项',
    metricTitle: '一线主笔 P0 标杆 · 署名实战案例',
    metricSub: '澎尼内网 Dify · 广联智通跨端审批 · 什方/柯达尔财税 · 1 小时复刻套件源头',
    input: '先在一线解决内网隔离、跨生态审批与多模态财税交付，摸清真实工程边界。',
    mechanism: '将单客经验抽离为「1 小时财税套件」（复用 5+ 企业），牵头沉淀 137 项 FFCC 案例与 58 套标准套件。',
    output: '架构红线与交付标准建立在一线实测之上，团队成员可直接拿来复用。',
  },
  {
    id: 'dispatch',
    code: '02',
    label: '跨角色协同',
    matrix: '91.8%',
    unit: '',
    metricTitle: '跨部门协同与智能派单官方留痕',
    metricSub: '168 / 183 线上留痕 · 覆盖广联智通 / 莎诺 199 表 / 目心智能等复杂项目',
    input: '142 家老客盘下销售、售前与 FDE 跨群口头派单，需求缺项且责任边界不清。',
    mechanism: '落地两阶段质量审核、案例精排、三维画像 ≥50 分自动拉群与四级技术升级兜底。',
    output: '跨角色协同收口至线上可追踪流程，官方有效服务留痕达 91.8%（168/183）。',
  },
  {
    id: 'mentoring',
    code: '03',
    label: '梯队带教',
    matrix: '1→9',
    unit: '人',
    metricTitle: '广深在岗 FDE 梯队（11/11 持证）',
    metricSub: '1.2 万字《Tag 实战手册》+ 主副带教 + 双周工作坊 + Lowkii / Lulon 数字同事',
    input: '新人直接进复杂项目上手慢，日常督办与巡检持续挤占架构评审时间。',
    mechanism: '编写 1.2 万字必修手册，配合主副带教与双周工作坊进实战，重复督办交给数字同事。',
    output: '团队从 1 人成长至 9 人在岗，累计带教 11 人全部通过飞书官方 FDE 认证。',
  },
  {
    id: 'scale',
    code: '04',
    label: '机制复利',
    matrix: '142',
    unit: '家',
    metricTitle: '标准复刻放大交付价值 · 866 万 ARR',
    metricSub: 'Q4 NDR 106.65% · 45 家 AI 达标 · 日耗 8.8 万 → 30 万（+240%）',
    input: '仅靠个人救火存在带宽上限，需要用组织机制将单客解法转化为团队产出。',
    mechanism: '推行「一线交付实绩 + 案例反哺沉淀」双轨量化考核 SOP，引导全队转向标准复刻。',
    output: '统筹 142 家老客 / 866 万 ARR，达成 Q4 实际 NDR 106.65% 与区域日耗 +240%。',
  },
] as const

function StillPrecisionBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const [activeVesselIdx, setActiveVesselIdx] = useState(3)
  const { theme } = chapter
  const activeStep = STILL_LOOP_STEPS[activeVesselIdx]

  return (
    <section data-band="editorial-records" className="pt-8 sm:pt-12" aria-label="关键交付记录">
      {/* Open-Canvas Architectural Proof Field (Zero Nested Rounded Boxes, Zero Fake Progress Bars!) */}
      <div
        className="mb-14 py-8 border-y grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        style={{ borderColor: theme.ruleStrong }}
      >
        {/* Left 5 Cols: Interactive 5×7 DotMatrix Hero Anchor + Single Honest NDR Baseline */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-7">
          <div>
            <div className="text-[13px] font-medium mb-3 text-[#C8552E]">
              {activeStep.metricTitle}
            </div>
            <div className="inline-flex items-end gap-2.5 my-1">
              <DotMatrixNumber
                value={activeStep.matrix}
                size="xl"
                activeColor={activeVesselIdx === 1 ? theme.accent : theme.text}
                inactiveColor="rgba(20, 20, 19, 0.075)"
              />
              {activeStep.unit ? (
                <span className="font-display-serif italic text-[20px] text-[#C8552E] mb-0.5">
                  {activeStep.unit}
                </span>
              ) : null}
            </div>
            <div className="text-[13.5px] mt-3.5 leading-relaxed" style={{ color: theme.body }}>
              {activeStep.metricSub}
            </div>
          </div>

          <div className="pt-4 border-t space-y-2" style={{ borderColor: theme.rule }}>
            <div className="flex items-center justify-between font-mono-tech text-[11.5px]" style={{ color: theme.muted }}>
              <span>Q4 实际净留存率 NDR</span>
              <span style={{ color: theme.text }} className="font-semibold">
                106.65%
              </span>
            </div>
            <div className="relative h-[3px] w-full overflow-hidden" style={{ backgroundColor: theme.rule }}>
              <div
                className="h-full"
                style={{ width: '92%', backgroundColor: theme.accent }}
              />
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Borderless Hairline Metric Ledger (Zero Boxes, Clear Scale Contrast!) */}
        <div
          className="lg:col-span-7 lg:border-l lg:pl-10 grid grid-cols-2 gap-x-10 gap-y-8"
          style={{ borderColor: theme.rule }}
        >
          {[
            { value: '1→9', unit: '人', label: '广深在岗梯队（11/11 认证）', major: true },
            { value: '137', unit: '项', label: 'FFCC 案例 · 58 套标准套件', major: true },
            { value: '91.8', unit: '%', label: '售前派单留痕（168/183）', major: false },
            { value: '+240', unit: '%', label: '区域日消耗 8.8 万 → 30 万', major: false },
          ].map((cell, idx) => (
            <div
              key={cell.label}
              className={idx >= 2 ? 'pt-6 border-t' : ''}
              style={{ borderColor: theme.rule }}
            >
              <div className="flex items-baseline gap-1">
                <span
                  className={
                    cell.major
                      ? 'font-archivo font-black text-[clamp(32px,3.2vw,46px)] leading-none tracking-[-0.04em] text-[#141413]'
                      : 'font-display-serif italic text-[clamp(30px,3vw,42px)] leading-none text-[#C8552E]'
                  }
                >
                  {cell.value}
                </span>
                <span className="font-sans text-[13.5px] font-medium" style={{ color: theme.muted }}>
                  {cell.unit}
                </span>
              </div>
              <div className="text-[13px] leading-snug mt-2" style={{ color: theme.body }}>
                {cell.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Step Switcher + Borderless Open-Canvas Readout (Zero 3-Col Card Wall!) */}
      <div className="mb-16 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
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
                className="cursor-pointer px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200"
                style={{
                  backgroundColor: isSel ? '#141413' : 'rgba(20, 20, 19, 0.06)',
                  color: isSel ? '#FAF8F4' : '#524B43',
                }}
              >
                <span className="font-mono-tech text-[11px] mr-1.5" style={{ color: isSel ? '#DFB27C' : '#C8552E' }}>
                  {st.code}
                </span>
                <span>{st.label}</span>
              </button>
            )
          })}
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t items-start"
          style={{ borderColor: theme.rule }}
        >
          <div className="md:col-span-4 space-y-1.5">
            <div className="font-mono-tech text-[11.5px]" style={{ color: theme.muted }}>
              问题与约束
            </div>
            <p className="text-[14.5px] leading-[1.78]" style={{ color: theme.body }}>
              {activeStep.input}
            </p>
          </div>
          <div className="md:col-span-5 md:border-l-2 md:border-[#C8552E] md:pl-6 space-y-1.5">
            <div className="font-mono-tech text-[11.5px] font-medium text-[#C8552E]">
              机制与决策
            </div>
            <p className="text-[15px] leading-[1.78] font-medium text-[#141413]">
              {activeStep.mechanism}
            </p>
          </div>
          <div className="md:col-span-3 md:border-l md:pl-6 space-y-1.5" style={{ borderColor: theme.rule }}>
            <div className="font-mono-tech text-[11.5px]" style={{ color: theme.muted }}>
              落地结果
            </div>
            <p className="text-[14px] leading-[1.78]" style={{ color: theme.body }}>
              {activeStep.output}
            </p>
          </div>
        </div>
      </div>

      {/* 4 Alternating Editorial Plates */}
      <div className="mb-2">
        <h2 className="font-archivo text-[clamp(22px,1.8vw,30px)] font-extrabold tracking-[-0.02em]">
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
                <h3 className="font-archivo text-[clamp(22px,2vw,32px)] font-extrabold leading-[1.24] tracking-[-0.02em] mb-5 [text-wrap:balance]">
                  {item.heading}
                </h3>
                <RecordNarrativeBlock
                  item={item}
                  bodyColor={theme.body}
                  textColor={theme.text}
                  accentColor={theme.accent}
                  mutedColor={theme.muted}
                />
              </div>

              <div
                className={`md:col-span-5 ${
                  isReversed ? 'md:order-1 md:border-r md:pr-10' : 'md:order-2 md:border-l md:pl-10'
                }`}
                style={{ borderColor: theme.rule }}
              >
                <div className="flex flex-col justify-between gap-7 py-2">
                  {item.metrics[0] ? (
                    <div>
                      <div className="font-display-serif text-[clamp(52px,4.4vw,76px)] leading-none tracking-[-0.02em]">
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

                  <div className="grid grid-cols-2 gap-6 pt-5 border-t" style={{ borderColor: theme.rule }}>
                    {item.metrics.slice(1).map((m) => (
                      <div key={m.label}>
                        <div className="font-display-serif text-[28px] leading-tight">
                          {m.prefix ?? ''}
                          {m.value}
                          {m.unit ? <span className="font-sans text-[12px] ml-0.5">{m.unit}</span> : null}
                        </div>
                        <div className="text-[12.5px] mt-1 leading-snug" style={{ color: theme.muted }}>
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
      className="relative pt-8 sm:pt-12"
      aria-label="关键交付记录"
    >
      <div className="mb-8">
        <h2 className="font-archivo text-[clamp(22px,1.8vw,30px)] font-extrabold tracking-[-0.02em]">
          标杆客户拓扑实录
        </h2>
      </div>

      {/* Open-Air Architectural Case Studies (Zero Spreadsheet Borders!) */}
      <div className="space-y-8">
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
              className="rounded-[28px] bg-[#E6DFD5]/55 p-7 sm:p-10 transition-colors"
              style={{
                backgroundImage: activeSpot
                  ? `radial-gradient(260px circle at ${activeSpot.x}px ${activeSpot.y}px, rgba(200, 85, 46, 0.07), transparent 72%)`
                  : undefined,
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div
                  className={`md:col-span-7 ${
                    isReversed ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <div className="inline-flex items-center gap-2.5 text-[12.5px] mb-3.5">
                    <span className="font-mono-tech font-medium" style={{ color: theme.accent }}>
                      {tag.dwg}
                    </span>
                    <span className="opacity-35">·</span>
                    <span style={{ color: theme.muted }}>{item.indexTag}</span>
                  </div>

                  <h3 className="font-archivo text-[clamp(22px,2vw,32px)] font-extrabold leading-[1.22] tracking-[-0.02em] mb-5 [text-wrap:balance]">
                    {item.heading}
                  </h3>

                  <div className="mb-7">
                    <RecordNarrativeBlock
                      item={item}
                      bodyColor={theme.body}
                      textColor={theme.text}
                      accentColor={theme.accent}
                      mutedColor={theme.muted}
                    />
                  </div>

                  <RecordMetricsRow item={item} ruleColor={theme.rule} mutedColor={theme.muted} />
                </div>

                <div
                  className={`md:col-span-5 relative flex items-center justify-center rounded-[20px] bg-[#EFEAE2]/85 p-5 ${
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

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-[20px] bg-[#E6DFD5]/55 p-6">
          <div className="font-mono-tech text-[11px] mb-1.5" style={{ color: theme.accent }}>
            1 小时多模态财税复刻套件
          </div>
          <div className="font-archivo text-[19px] font-bold mb-1.5">柯达尔 99.5% · 什方 97.97%</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            原生多模态 + 发票查重池替代外采 OCR，1 小时级复刻落地 5+ 企业。
          </div>
        </div>
        <div className="rounded-[20px] bg-[#E6DFD5]/55 p-6">
          <div className="font-mono-tech text-[11px] mb-1.5" style={{ color: theme.accent }}>
            大规模迁移与自动化 Skill
          </div>
          <div className="font-archivo text-[19px] font-bold mb-1.5">莎诺 199 表 · A888 2m49s</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            零损迁移 199 张 WPS 业务表，A888 审图返图 Skill 端到端 2 分 49 秒。
          </div>
        </div>
        <div className="rounded-[20px] bg-[#E6DFD5]/55 p-6">
          <div className="font-mono-tech text-[11px] mb-1.5" style={{ color: theme.accent }}>
            内部 AI 方案研究院
          </div>
          <div className="font-archivo text-[19px] font-bold mb-1.5">12 项双审上架课题</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            覆盖 Browser Harness、Hook 调用溯源与 Codex Multi-Agent 工程底座。
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================================
   NOTE.04 · 知墨觉醒 AI 三层架构（前台三端 × 双枢纽 × 五大基建中台）
   UI Vault Inspiration: `two-ink-infographic` × `still-quiet-precision`
   ============================================================================ */
function TwoInkStrataBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const { theme } = chapter

  return (
    <section data-band="editorial-records" className="pt-8 sm:pt-12" aria-label="关键交付记录">
      <div className="mb-8">
        <h2 className="font-archivo text-[clamp(22px,1.8vw,30px)] font-extrabold tracking-[-0.02em]">
          三层架构叠层：前台三端 · 租户平台 · 五大共享底座
        </h2>
      </div>

      {/* Full-Width Interactive 3-Tier Architectural Cross-Section on Soft Tonal Plinth */}
      <div className="mb-14 rounded-[28px] bg-[#F7F3EC] p-6 sm:p-9">
        <SaasStrataArchitecture variant="detail" />
      </div>

      {/* 4 Architectural Records in Clean Open-Air 2-Col Plinths */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {chapter.records.map((item, rIdx) => (
          <motion.article
            key={item.heading}
            ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: (rIdx % 2) * 0.06, ease: EASE_EDITORIAL }}
            className="rounded-[24px] bg-[#E6DFD5]/55 p-7 sm:p-9 flex flex-col justify-between gap-7"
          >
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <span className="font-mono-tech text-[12px] font-medium" style={{ color: theme.accent }}>
                  0{rIdx + 1} · {item.indexTag}
                </span>
                {item.metrics[0] ? (
                  <span className="font-archivo font-black text-[30px] leading-none" style={{ color: theme.text }}>
                    {item.metrics[0].prefix ?? ''}
                    {item.metrics[0].value}
                    {item.metrics[0].unit ? (
                      <span className="font-display-serif italic text-[16px] font-normal ml-0.5 text-[#C8552E]">
                        {item.metrics[0].unit}
                      </span>
                    ) : null}
                  </span>
                ) : null}
              </div>

              <h3 className="font-archivo text-[22px] sm:text-[25px] font-extrabold leading-[1.26] mb-4 [text-wrap:balance]">
                {item.heading}
              </h3>
              <RecordNarrativeBlock
                item={item}
                bodyColor={theme.body}
                textColor={theme.text}
                accentColor={theme.accent}
                mutedColor={theme.muted}
                compact
              />
            </div>

            <div className="grid grid-cols-2 gap-5 pt-5 border-t" style={{ borderColor: theme.rule }}>
              {item.metrics.slice(1).map((m) => (
                <div key={`${item.heading}-${m.label}`}>
                  <AnimatedMetricValue metric={m} size="detail" />
                  <div className="text-[12px] leading-snug" style={{ color: theme.muted }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

/* ============================================================================
   NOTE.05 · 个人底盘与自造项目（开源 + 私有真实项目台 × 4 条务实工作习惯 × 履历联络）
   ============================================================================ */
function BuilderDossierBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const { theme } = chapter

  return (
    <section data-band="editorial-records" className="pt-8 sm:pt-12" aria-label="关键交付记录">
      {/* Grounded 6-System Architectural Bench */}
      <div className="mb-16">
        <div className="mb-6">
          <h2 className="font-archivo text-[clamp(22px,1.8vw,30px)] font-extrabold tracking-[-0.02em]">
            5 套独立架构系统与 1 套工程工具链（在线 + 私有 + 开源）
          </h2>
        </div>

        <BuilderProjectsBench />
      </div>

      <div className="mb-6">
        <h2 className="font-archivo text-[clamp(22px,1.8vw,30px)] font-extrabold tracking-[-0.02em]">
          核心系统架构拆解
        </h2>
      </div>

      {/* Open-Canvas Architectural Breakdown Ledger (Zero Gray Card Boxes!) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-12">
        {chapter.records.map((item, rIdx) => (
          <motion.article
            key={item.heading}
            ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.54, delay: (rIdx % 2) * 0.08, ease: EASE_EDITORIAL }}
            className="pt-8 border-t flex flex-col justify-between gap-8"
            style={{ borderColor: theme.ruleStrong }}
          >
            <div>
              <div className="flex items-baseline gap-3.5 mb-4">
                <span
                  className="font-display-serif italic text-[42px] leading-none"
                  style={{ color: theme.accent }}
                >
                  0{rIdx + 1}
                </span>
                <span className="text-[12.5px]" style={{ color: theme.muted }}>
                  {item.indexTag}
                </span>
              </div>

              <h3 className="font-archivo text-[clamp(21px,1.9vw,26px)] font-extrabold leading-[1.26] tracking-[-0.02em] mb-5 [text-wrap:balance]">
                {item.heading}
              </h3>

              <RecordNarrativeBlock
                item={item}
                bodyColor={theme.body}
                textColor={theme.text}
                accentColor={theme.accent}
                mutedColor={theme.muted}
                compact
              />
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

      {/* Borderless Production Full-Stack Spec Matrix */}
      <div
        className="mt-16 border-y divide-y"
        style={{ borderColor: theme.ruleStrong }}
      >
        {PRODUCTION_STACK.map((row) => (
          <div
            key={row.group}
            className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            style={{ borderColor: theme.rule }}
          >
            <div className="md:col-span-3 text-[13px] font-semibold text-[#C8552E]">
              {row.group}
            </div>
            <div className="md:col-span-9 font-mono-tech text-[13px] leading-relaxed" style={{ color: theme.body }}>
              {row.items}
            </div>
          </div>
        ))}
      </div>

      {/* Borderless Career & Education Hairline Track */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        {CAREER_TIMELINE.map((c, idx) => (
          <div
            key={c.org}
            className="pt-5 border-t"
            style={{ borderColor: idx === 0 ? theme.accent : theme.ruleStrong }}
          >
            <div
              className="font-mono-tech text-[12px] mb-1.5"
              style={{ color: idx < 2 ? theme.accent : theme.muted }}
            >
              {c.period}
            </div>
            <div className="font-archivo text-[18px] font-bold mb-1">{c.org}</div>
            <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
              {c.role}
            </div>
          </div>
        ))}
      </div>

      {/* Tactile Obsidian Direct Contact Strip */}
      <div className="mt-8 rounded-[24px] bg-[#11100F] text-[#F4EFE6] p-7 sm:p-9 flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="text-[12px] text-[#DFB27C]">当前关注</div>
          <div className="font-archivo text-[20px] sm:text-[22px] font-bold">
            AI 应用架构师 · FDE 负责人 · 0→1 技术合伙
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ParticleCopyButton
            pill
            textToCopy="suplin00001@gmail.com"
            idleLabel="suplin00001@gmail.com"
            copiedLabel="已复制邮箱 ✓"
            accentColor="#E57A4F"
            textColor="#FAF8F4"
            doneTextColor="#141413"
            borderColor="#C8552E"
            bgColor="#C8552E"
            doneBgColor="#EFEAE2"
          />
          <a
            href="https://github.com/sup-lh"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-full bg-[#EFEAE2]/10 hover:bg-[#EFEAE2]/20 text-[14px] font-medium transition-colors"
          >
            <span>github.com/sup-lh ↗</span>
          </a>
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
      return <TwoInkStrataBand {...props} />
    case 'builder-craft':
      return <BuilderDossierBand {...props} />
    default:
      return <StillPrecisionBand {...props} />
  }
}
