import { useState } from 'react'
import { motion } from 'motion/react'
import type { EditorialChapter, EditorialRecord } from '../data/editorialChapters'
import { AnimatedMetricValue } from './AnimatedMetricValue'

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
      className="flex flex-wrap gap-x-8 gap-y-4 pt-6 border-t"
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
    id: 'kits',
    code: '01',
    label: '案例与弹药沉淀',
    input: '高频一线客户定制交付与实战项目',
    mechanism: '统一 FFCC 框架归档 137 项案例，抽离 58 套 10 分钟演示 / 1–2 天部署标准套件',
    output: '61 份对客方案由自研 Skill 输出，新人复用起手速度成倍提升',
  },
  {
    id: 'dispatch',
    code: '02',
    label: '质量门禁与派单',
    input: '销售建单发起的售前与交付支持请求',
    mechanism: '两阶段质量审核（缺项一次退回）→ 全量案例精排 → 贡献者三维画像 ≥50 分自动拉群',
    output: '替代跨群口头喊人，官方有效服务留痕达 168/183（91.8%）',
  },
  {
    id: 'coworker',
    code: '03',
    label: '数字同事与双引擎',
    input: '1.2 万字《Tag 能力全景与实战》必修体系 + 日常会议纪要',
    mechanism: 'Lowkii 督办 + Lulon 新人带教自动扫纪要催办，Action Tag 联动本地 Codex/Claude',
    output: '把重复性进度追踪与新人巡检交由数字同事闭环运转',
  },
  {
    id: 'growth',
    code: '04',
    label: '双轨考核与复利',
    input: '广深 1→9 人在岗梯队（11/11 飞书官方认证）与 142 家老客服务盘',
    mechanism: '6 个月实习与试用期双轨量化考核 SOP：一线交付指标与案例反哺并重',
    output: '866 万 ARR · Q4 NDR 106.65% · 区域 AI 日消耗 8.8 万 → 30 万（+240%）',
  },
] as const

function StillPrecisionBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const [activeVesselIdx, setActiveVesselIdx] = useState(0)
  const { theme } = chapter
  const activeStep = STILL_LOOP_STEPS[activeVesselIdx]

  return (
    <section data-band="editorial-records" className="pt-14 sm:pt-18" aria-label="关键交付记录">
      {/* Still Tier 1: 1+4 Asymmetric Hairline Ledger (Zero card walls, 1px crosshairs only) */}
      <div className="mb-12">
        <div className="flex items-baseline justify-between gap-4 mb-5">
          <div className="font-mono-tech text-[11.5px] tracking-[0.12em] uppercase" style={{ color: theme.accent }}>
            OPERATIONAL LEDGER · 1+4 细线体征
          </div>
          <span className="font-mono-tech text-[11.5px]" style={{ color: theme.muted }}>
            华南 T0 飞书伙伴 · 广深交付盘
          </span>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-12 border-y"
          style={{ borderColor: theme.ruleStrong }}
        >
          {/* Left North-Star Metric (0.95fr -> 5 cols) */}
          <div
            className="lg:col-span-5 py-7 lg:pr-8 lg:border-r flex flex-col justify-between gap-5"
            style={{ borderColor: theme.rule }}
          >
            <div>
              <div className="font-mono-tech text-[11px] tracking-[0.08em] uppercase mb-2" style={{ color: theme.muted }}>
                ACTIVE PORTFOLIO · 统筹老客服务盘
              </div>
              <AnimatedMetricValue
                metric={{ value: '142', unit: '家', label: '统筹老客服务盘' }}
                roll
                size="hero"
              />
              <div className="text-[14px] mt-1" style={{ color: theme.body }}>
                866 万 ARR · 45 家 AI 达标 · 48 家豆包付费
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
                onClick={() => setActiveVesselIdx(idx)}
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
            <div className="font-mono-tech text-[10.5px] tracking-[0.10em] uppercase mb-2" style={{ color: theme.muted }}>
              INPUT · 面对瓶颈
            </div>
            <p className="text-[14px] leading-[1.72]" style={{ color: theme.body }}>
              {activeStep.input}
            </p>
          </div>
          <div className="p-5 sm:p-6 min-h-[118px]" style={{ borderColor: theme.rule }}>
            <div className="font-mono-tech text-[10.5px] tracking-[0.10em] uppercase mb-2" style={{ color: theme.accent }}>
              MECHANISM · 运转机制
            </div>
            <p className="text-[14px] leading-[1.72]" style={{ color: theme.text }}>
              {activeStep.mechanism}
            </p>
          </div>
          <div className="p-5 sm:p-6 min-h-[118px]" style={{ borderColor: theme.rule }}>
            <div className="font-mono-tech text-[10.5px] tracking-[0.10em] uppercase mb-2" style={{ color: theme.muted }}>
              OUTCOME · 实测闭环
            </div>
            <p className="text-[14px] leading-[1.72]" style={{ color: theme.body }}>
              {activeStep.output}
            </p>
          </div>
        </div>
      </div>

      {/* 4 Alternating Editorial Plates */}
      <div className="flex items-baseline justify-between gap-4 mb-2">
        <h2 className="font-serif-cn text-[clamp(21px,1.5vw,26px)] font-semibold tracking-[-0.01em]">
          关键交付记录
        </h2>
        <span className="text-[13px]" style={{ color: theme.muted }}>
          四组一线实录 · 真实可核对指标
        </span>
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
                className={`md:col-span-5 relative flex items-center justify-center py-4 ${
                  isReversed ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-3 right-2 font-display-serif italic text-[clamp(84px,6.5vw,120px)] leading-none opacity-[0.06]"
                  style={{ color: theme.text }}
                >
                  0{rIdx + 1}
                </span>
                <img
                  src={item.illustration}
                  alt={item.illustrationAlt}
                  loading="eager"
                  draggable={false}
                  className="relative z-10 block w-full max-w-[clamp(260px,26vw,440px)] aspect-square object-contain select-none pointer-events-none"
                />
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
  { dwg: 'DWG.01 · AIR-GAPPED DOCKER', scope: 'PENGNI TECH · P0', constraint: 'INTRANET ONLY' },
  { dwg: 'DWG.02 · CROSS-ECOSYSTEM BRIDGE', scope: 'GL.INET · 500+ STAFF', constraint: 'SAP READ-ONLY' },
  { dwg: 'DWG.03 · 1H MULTIMODAL SUITE', scope: '5+ ENTERPRISES · SHANO', constraint: 'ZERO-LOSS 199 TABLES' },
  { dwg: 'DWG.04 · TAG LOOP & META v25.0', scope: 'HANLIN · MIUTENN', constraint: '10/10 API PASS' },
] as const

function IsoBlueprintBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const { theme } = chapter

  return (
    <section
      data-band="editorial-records"
      className="relative pt-14 sm:pt-18"
      aria-label="关键交付记录"
    >
      <div className="flex items-baseline justify-between gap-4 mb-8">
        <div>
          <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-1.5" style={{ color: theme.accent }}>
            ISO ENGINEERING SCHEMATIC · 0PX ORTHOGONAL SPEC
          </div>
          <h2 className="font-serif-cn text-[clamp(21px,1.5vw,26px)] font-semibold tracking-[-0.01em]">
            关键交付工程图签
          </h2>
        </div>
        <span className="hidden sm:inline font-mono-tech text-[11px] tracking-[0.08em]" style={{ color: theme.muted }}>
          UNIT: PRODUCTION · 4 FIELD SHEETS
        </span>
      </div>

      {/* Subtle 40px Orthogonal Drafting Sheet Container */}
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
          return (
            <motion.article
              key={item.heading}
              ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
              style={{ borderColor: theme.ruleStrong }}
            >
              {/* 0px Sharp ISO Engineering Title Strip */}
              <div
                className="grid grid-cols-2 sm:grid-cols-3 border-b font-mono-tech text-[10.5px] sm:text-[11px] tracking-[0.09em] uppercase divide-x"
                style={{
                  borderColor: theme.rule,
                  backgroundColor: theme.terminalBg,
                }}
              >
                <div className="px-4 sm:px-6 py-2.5" style={{ color: theme.accent, borderColor: theme.rule }}>
                  {tag.dwg}
                </div>
                <div className="px-4 sm:px-6 py-2.5" style={{ color: theme.muted, borderColor: theme.rule }}>
                  {tag.scope}
                </div>
                <div
                  className="hidden sm:block px-4 sm:px-6 py-2.5 text-right"
                  style={{ color: theme.text, borderColor: theme.rule }}
                >
                  {tag.constraint}
                </div>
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
                  className={`md:col-span-5 relative p-8 sm:p-10 flex flex-col items-center justify-center ${
                    isReversed ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <img
                    src={item.illustration}
                    alt={item.illustrationAlt}
                    loading="eager"
                    draggable={false}
                    className="block w-full max-w-[clamp(230px,22vw,370px)] aspect-square object-contain select-none pointer-events-none"
                  />
                  <div
                    className="mt-4 font-mono-tech text-[10px] tracking-[0.14em] uppercase"
                    style={{ color: theme.muted }}
                  >
                    FIG.0{rIdx + 1} · {tag.constraint}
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
   NOTE.03 · RAG 三代演进与多智能体选品
   UI Vault Inspiration: `two-ink-infographic` (Tier 2)
   - Strict Two-Ink discipline (#1E1916 charcoal + #C66642 burnt clay)
   - Top 3-Gen Architecture Evolution Strip (V1 -> V2 -> V3)
   - Continuous Vertical Evolution Spine with 90° orthogonal L-connectors
   ============================================================================ */
const EVOLUTION_STAGES = [
  { badge: 'STAGE V1 → V3', note: '从自研退回零运维，再做混合桥接' },
  { badge: 'CALIBRATION v0 → v4.2', note: '硬红线前置熔断 + 10 组离线盲测' },
  { badge: '5-STAGE BLIND REVIEW', note: '拆 4 万字 Prompt 为四角色圆桌盲审' },
  { badge: 'RESEARCH · 12 TOPICS', note: '业务 + 技术双审上架工程课题底座' },
] as const

function TwoInkSpineBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const { theme } = chapter

  return (
    <section data-band="editorial-records" className="pt-14 sm:pt-18" aria-label="关键交付记录">
      {/* Top Two-Ink 3-Gen Evolution Profile Strip */}
      <div className="mb-14">
        <div className="flex items-baseline justify-between gap-4 mb-5">
          <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase" style={{ color: theme.accent }}>
            TWO-INK EVOLUTION PROFILE · 白鹿会三代取舍剖面
          </div>
          <span className="font-mono-tech text-[11px]" style={{ color: theme.muted }}>
            V1 → V2 → V3
          </span>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 border-y divide-y md:divide-y-0 md:divide-x"
          style={{ borderColor: theme.ruleStrong }}
        >
          {[
            {
              gen: 'V1 · 自研全栈',
              stack: 'Go (Gin) + pgvector + Redis + Next.js',
              verdict: '独立上线 ai.bailuclub.com，含双协程检索、Rerank 门控与 PDF 命题切片。',
            },
            {
              gen: 'V2 · 主动退回零运维',
              stack: '飞书知识空间 + 三轨意图路由 + 毛利 BI',
              verdict: '客户无专职 IT，果断停掉自研服务迁回零运维生态，对齐组织承载力。',
            },
            {
              gen: 'V3 · 单库混合桥接',
              stack: '单知识库复用 + MCP / OpenAPI 桥接',
              verdict: '精准诊断原图检索与小程序接入边界，用轻桥接补齐最后一公里。',
            },
          ].map((col, i) => (
            <div key={col.gen} className="py-6 md:px-6 first:md:pl-0 last:md:pr-0" style={{ borderColor: theme.rule }}>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="inline-block w-2 h-2 rounded-full"
                  style={{ backgroundColor: i === 1 ? theme.accent : theme.text }}
                />
                <span className="font-serif-cn text-[17px] font-semibold">{col.gen}</span>
              </div>
              <div className="font-mono-tech text-[11.5px] mb-2" style={{ color: theme.accent }}>
                {col.stack}
              </div>
              <p className="text-[13.5px] leading-[1.72]" style={{ color: theme.body }}>
                {col.verdict}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Continuous Vertical Narrative Spine connecting all 4 records with 90° L-connectors */}
      <div className="flex items-baseline justify-between gap-4 mb-6">
        <h2 className="font-serif-cn text-[clamp(21px,1.5vw,26px)] font-semibold tracking-[-0.01em]">
          演进与多智能体实录主脊
        </h2>
        <span className="text-[13px]" style={{ color: theme.muted }}>
          按技术复杂度与验证闭环递进
        </span>
      </div>

      <div className="relative pl-6 sm:pl-10">
        {/* Vertical Continuous Two-Ink Spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[7px] sm:left-[11px] top-6 bottom-6 w-[1.5px]"
          style={{ backgroundColor: theme.accent, opacity: 0.45 }}
        />

        <div className="flex flex-col">
          {chapter.records.map((item, rIdx) => {
            const st = EVOLUTION_STAGES[rIdx]
            return (
              <motion.article
                key={item.heading}
                ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
                className={`relative py-12 sm:py-16 ${
                  rIdx < chapter.records.length - 1 ? 'border-b' : ''
                }`}
                style={{ borderColor: theme.rule }}
              >
                {/* Solid Burnt-Clay Node + 90° Orthogonal Horizontal Leader Tick */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[22px] sm:-left-[34px] top-[58px] sm:top-[74px] w-[9px] h-[9px] rounded-full"
                  style={{ backgroundColor: theme.accent }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -left-[25px] top-[78px] w-[20px] h-[1px]"
                  style={{ backgroundColor: theme.accent, opacity: 0.6 }}
                />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div className="md:col-span-7 max-w-[660px]">
                    <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11.5px] mb-4">
                      <span className="tracking-[0.10em] font-medium" style={{ color: theme.accent }}>
                        {st.badge}
                      </span>
                      <span className="opacity-35">/</span>
                      <span style={{ color: theme.muted }}>{st.note}</span>
                    </div>

                    <h3 className="font-serif-cn text-[clamp(25px,2.2vw,37px)] font-semibold leading-[1.28] tracking-[-0.015em] mb-4 [text-wrap:balance]">
                      {item.heading}
                    </h3>

                    <p className="text-[clamp(15.5px,1.1vw,18.5px)] leading-[1.88] mb-8" style={{ color: theme.body }}>
                      {item.body}
                    </p>

                    <RecordMetricsRow item={item} ruleColor={theme.rule} mutedColor={theme.muted} />
                  </div>

                  <div className="md:col-span-5 flex items-center justify-center py-2">
                    <img
                      src={item.illustration}
                      alt={item.illustrationAlt}
                      loading="eager"
                      draggable={false}
                      className="block w-full max-w-[clamp(240px,24vw,400px)] aspect-square object-contain select-none pointer-events-none"
                    />
                  </div>
                </div>
              </motion.article>
            )
          })}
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
  { name: '超级图图', domain: 'tutu.aismrti.com', role: 'AI 图像异步排程 · 版权校验' },
  { name: '觉醒学院', domain: 'jxxy.aismrti.com', role: '创作者体系化课程与留存' },
  { name: '笔尖数据', domain: 'bijiandata.com', role: '跨平台媒体文章数据中心' },
  { name: '应用商城', domain: 'aiawaken.com', role: 'businessId 多租户多店铺平台' },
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

  return (
    <section data-band="editorial-records" className="pt-14 sm:pt-18" aria-label="关键交付记录">
      <div className="flex items-baseline justify-between gap-4 mb-6">
        <div>
          <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-1.5" style={{ color: theme.accent }}>
            SWISS COMPARTMENT MATRIX · 5 LIVE SAAS × 5 MID-PLATFORMS
          </div>
          <h2 className="font-serif-cn text-[clamp(21px,1.5vw,26px)] font-semibold tracking-[-0.01em]">
            产品矩阵与中台隔舱总览
          </h2>
        </div>
        <span className="hidden sm:inline font-mono-tech text-[11px]" style={{ color: theme.muted }}>
          0PX HAIRLINE · 100% SDK REUSE
        </span>
      </div>

      {/* 0px Sharp Swiss Bento Compartment Grid (Area = Hierarchy, zero drop shadow) */}
      <div
        ref={(el) => registerSectionRef('rec-0', el)}
        className="border mb-16"
        style={{ borderColor: theme.ruleStrong }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left 7 Cols: Flagship Product Compartment (智能笔尖 + saas-01.webp) */}
          <div
            className="lg:col-span-7 p-6 sm:p-9 lg:p-10 lg:border-r flex flex-col justify-between gap-8"
            style={{ borderColor: theme.ruleStrong }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 space-y-3">
                <div className="font-mono-tech text-[11px] tracking-[0.10em] uppercase" style={{ color: theme.accent }}>
                  01 · FLAGSHIP SAAS · AIBIJIAN.COM
                </div>
                <h3 className="font-serif-cn text-[clamp(22px,1.8vw,31px)] font-semibold leading-[1.28] [text-wrap:balance]">
                  {flagship.heading}
                </h3>
                <p className="text-[14.5px] leading-[1.82]" style={{ color: theme.body }}>
                  {flagship.body}
                </p>
              </div>
              <div className="sm:col-span-5 flex items-center justify-center">
                <img
                  src={flagship.illustration}
                  alt={flagship.illustrationAlt}
                  draggable={false}
                  className="block w-full max-w-[230px] aspect-square object-contain select-none pointer-events-none"
                />
              </div>
            </div>

            <RecordMetricsRow item={flagship} ruleColor={theme.rule} mutedColor={theme.muted} />
          </div>

          {/* Right 5 Cols: 2×2 Sister Products Compartments (One fact per compartment) */}
          <div className="lg:col-span-5 grid grid-cols-2 border-t lg:border-t-0" style={{ borderColor: theme.ruleStrong }}>
            {SISTER_PRODUCTS.map((prod, idx) => (
              <div
                key={prod.name}
                className={`p-5 sm:p-6 flex flex-col justify-between gap-4 ${
                  idx % 2 === 1 ? 'border-l' : ''
                } ${idx >= 2 ? 'border-t' : ''}`}
                style={{
                  borderColor: theme.ruleStrong,
                  backgroundColor: idx === 0 || idx === 3 ? theme.bgSubtle : 'transparent',
                }}
              >
                <div className="font-mono-tech text-[10.5px] tracking-[0.08em]" style={{ color: theme.accent }}>
                  0{idx + 2} · LIVE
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
              </div>
            ))}
          </div>
        </div>

        {/* Full-Width Shared Mid-Platforms Foundation Slab (5 Equal Architectural Columns) */}
        <div
          className="border-t grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x"
          style={{
            borderColor: theme.ruleStrong,
            backgroundColor: theme.terminalBg,
          }}
        >
          {FIVE_MIDPLATFORMS.map((mp) => (
            <div key={mp.code} className="p-4 sm:p-5" style={{ borderColor: theme.rule }}>
              <div className="flex items-center justify-between font-mono-tech text-[10.5px] mb-1.5">
                <span style={{ color: theme.accent }}>{mp.code}</span>
                <span style={{ color: theme.muted }}>SDK 100%</span>
              </div>
              <div className="font-serif-cn text-[15.5px] font-semibold mb-0.5">{mp.name}</div>
              <div className="text-[12px] leading-snug" style={{ color: theme.muted }}>
                {mp.spec}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Remaining 3 Fresh Alternating Illustrated Records (saas-02, saas-03, saas-04) */}
      <div className="flex flex-col">
        {restRecords.map((item, offsetIdx) => {
          const rIdx = offsetIdx + 1
          const isReversed = rIdx % 2 === 1
          return (
            <motion.article
              key={item.heading}
              ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
              className={`grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center py-14 sm:py-18 ${
                offsetIdx < restRecords.length - 1 ? 'border-b' : ''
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
                <h3 className="font-serif-cn text-[clamp(25px,2.2vw,37px)] font-semibold leading-[1.28] tracking-[-0.015em] mb-4 [text-wrap:balance]">
                  {item.heading}
                </h3>
                <p className="text-[clamp(15.5px,1.1vw,18.5px)] leading-[1.88] mb-8" style={{ color: theme.body }}>
                  {item.body}
                </p>
                <RecordMetricsRow item={item} ruleColor={theme.rule} mutedColor={theme.muted} />
              </div>

              <div
                className={`md:col-span-5 relative flex items-center justify-center py-4 ${
                  isReversed ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-3 right-2 font-display-serif italic text-[clamp(84px,6.5vw,120px)] leading-none opacity-[0.06]"
                  style={{ color: theme.text }}
                >
                  0{rIdx + 1}
                </span>
                <img
                  src={item.illustration}
                  alt={item.illustrationAlt}
                  loading="eager"
                  draggable={false}
                  className="relative z-10 block w-full max-w-[clamp(250px,25vw,420px)] aspect-square object-contain select-none pointer-events-none"
                />
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

/* ============================================================================
   NOTE.05 · 职业轨迹年鉴（25 项交付实录）
   UI Vault Inspiration: `microcraft` side timeline + `swiss-paper-editorial` chronicle
   - Calibrated left date-axis column (2026.08 / 2026.02 / 2025.01)
   - Botanical sage archival timeline with two-company 25-delivery verification strip
   ============================================================================ */
const CHRONICLE_DATES = [
  { range: '2026.08 — NOW', company: '数智玄策科技', count: '8 项实录' },
  { range: '2026.02 — 2026.08', company: '数智玄策科技', count: '6 项实录' },
  { range: '2025.01 — 2026.01', company: '知墨觉醒 AI', count: '5 款产品' },
  { range: '2025.01 — 2026.01', company: '知墨觉醒 AI', count: '6 项中台' },
] as const

function ChronicleTimelineBand({ chapter, registerSectionRef }: ChapterBandProps) {
  const { theme } = chapter

  return (
    <section data-band="editorial-records" className="pt-14 sm:pt-18" aria-label="关键交付记录">
      <div className="flex items-baseline justify-between gap-4 mb-10">
        <div>
          <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-1.5" style={{ color: theme.accent }}>
            CHRONICLE TIMELINE · 2025.01 — PRESENT
          </div>
          <h2 className="font-serif-cn text-[clamp(21px,1.5vw,26px)] font-semibold tracking-[-0.01em]">
            两段履历 · 四阶段编年实录
          </h2>
        </div>
        <span className="hidden sm:inline font-mono-tech text-[11.5px]" style={{ color: theme.muted }}>
          数智玄策 14 项 × 知墨觉醒 11 项 = 25 项
        </span>
      </div>

      {/* Calibrated Editorial Chronicle Rows */}
      <div className="border-t" style={{ borderColor: theme.ruleStrong }}>
        {chapter.records.map((item, rIdx) => {
          const meta = CHRONICLE_DATES[rIdx]
          return (
            <motion.article
              key={item.heading}
              ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-14 sm:py-16 border-b items-start"
              style={{ borderColor: theme.rule }}
            >
              {/* Left Calibrated Date Axis (3 cols) */}
              <div className="lg:col-span-3 lg:pt-1.5 space-y-1.5">
                <div className="inline-flex items-center gap-2 font-mono-tech text-[12px] tracking-[0.06em]" style={{ color: theme.accent }}>
                  <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: theme.accent }} />
                  <span>{meta.range}</span>
                </div>
                <div className="font-serif-cn text-[17px] font-semibold pl-4">{meta.company}</div>
                <div className="font-mono-tech text-[11px] pl-4" style={{ color: theme.muted }}>
                  {meta.count}
                </div>
              </div>

              {/* Middle Narrative & Metrics (6 cols) */}
              <div className="lg:col-span-6">
                <h3 className="font-serif-cn text-[clamp(23px,2vw,33px)] font-semibold leading-[1.3] tracking-[-0.015em] mb-4 [text-wrap:balance]">
                  {item.heading}
                </h3>
                <p className="text-[clamp(15px,1.06vw,18px)] leading-[1.88] mb-7" style={{ color: theme.body }}>
                  {item.body}
                </p>
                <RecordMetricsRow item={item} ruleColor={theme.rule} mutedColor={theme.muted} />
              </div>

              {/* Right Quiet Botanical/Stationery Art Plate (3 cols) */}
              <div className="lg:col-span-3 flex items-center justify-center lg:pt-2">
                <img
                  src={item.illustration}
                  alt={item.illustrationAlt}
                  loading="eager"
                  draggable={false}
                  className="block w-full max-w-[210px] lg:max-w-[240px] aspect-square object-contain select-none pointer-events-none"
                />
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Two-Company Verification Summary Bar */}
      <div
        className="mt-10 grid grid-cols-1 md:grid-cols-3 border divide-y md:divide-y-0 md:divide-x"
        style={{
          borderColor: theme.ruleStrong,
          backgroundColor: theme.bgSubtle,
        }}
      >
        <div className="p-6" style={{ borderColor: theme.rule }}>
          <div className="font-mono-tech text-[11px] uppercase mb-1.5" style={{ color: theme.accent }}>
            COMPANY 02 · 2026.02 — 至今
          </div>
          <div className="font-serif-cn text-[19px] font-semibold mb-1">数智玄策科技 · 14 项实录</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            AI 咨询架构师 → AI 方案研究院主 R → 广深 FDE 团队负责人
          </div>
        </div>
        <div className="p-6" style={{ borderColor: theme.rule }}>
          <div className="font-mono-tech text-[11px] uppercase mb-1.5" style={{ color: theme.accent }}>
            COMPANY 01 · 2025.01 — 2026.01
          </div>
          <div className="font-serif-cn text-[19px] font-semibold mb-1">知墨觉醒 AI · 11 项实录</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            3 人核心全栈与产品负责人 · 5 款线上 AI SaaS × 五大共享中台
          </div>
        </div>
        <div className="p-6" style={{ borderColor: theme.rule }}>
          <div className="font-mono-tech text-[11px] uppercase mb-1.5" style={{ color: theme.muted }}>
            EDUCATION · 2025.06
          </div>
          <div className="font-serif-cn text-[19px] font-semibold mb-1">广州商学院（黄埔）</div>
          <div className="text-[13px] leading-relaxed" style={{ color: theme.body }}>
            全日制本科毕业 · 全部交付实录与 /llms.txt 严格一致
          </div>
        </div>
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
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('suplin00001@gmail.com')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = 'mailto:suplin00001@gmail.com'
    }
  }

  return (
    <section data-band="editorial-records" className="pt-14 sm:pt-18" aria-label="关键交付记录">
      <div className="flex items-baseline justify-between gap-4 mb-6">
        <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase" style={{ color: theme.accent }}>
          FOUR ENGINEERING PRINCIPLES · 66% NEGATIVE SPACE POSTERS
        </div>
        <span className="font-mono-tech text-[11px]" style={{ color: theme.muted }}>
          LOWKII · SHENZHEN
        </span>
      </div>

      {/* 4 High-Contrast DDB Negative-Space Poster Spreads */}
      <div className="flex flex-col">
        {chapter.records.map((item, rIdx) => {
          const isReversed = rIdx % 2 === 1
          return (
            <motion.article
              key={item.heading}
              ref={(el) => registerSectionRef(`rec-${rIdx}`, el)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.56, ease: EASE_EDITORIAL }}
              className="py-20 sm:py-24 lg:py-28 border-t grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center"
              style={{ borderColor: theme.rule }}
            >
              <div
                className={`md:col-span-7 space-y-6 ${
                  isReversed ? 'md:order-2 md:pl-6' : 'md:order-1'
                }`}
              >
                <div className="flex items-center gap-3 font-mono-tech text-[11.5px] tracking-[0.14em] uppercase">
                  <span style={{ color: theme.accent }}>PRINCIPLE 0{rIdx + 1}</span>
                  <span className="opacity-30">/</span>
                  <span style={{ color: theme.muted }}>{item.indexTag}</span>
                </div>

                <h3 className="font-serif-cn text-[clamp(30px,3vw,48px)] font-semibold leading-[1.2] tracking-[-0.02em] [text-wrap:balance]">
                  {item.heading}
                </h3>

                <p
                  className="text-[clamp(16px,1.15vw,19.5px)] leading-[1.92] max-w-[48ch]"
                  style={{ color: theme.body }}
                >
                  {item.body}
                </p>

                <div
                  className="flex flex-wrap gap-x-8 gap-y-4 pt-6 border-t"
                  style={{ borderColor: theme.rule }}
                >
                  {item.metrics.map((m) => (
                    <div key={`${item.heading}-${m.label}`}>
                      <AnimatedMetricValue metric={m} size="detail" />
                      <div className="text-[12px]" style={{ color: theme.muted }}>
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`md:col-span-5 flex items-center justify-center py-6 ${
                  isReversed ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <img
                  src={item.illustration}
                  alt={item.illustrationAlt}
                  loading="eager"
                  draggable={false}
                  className="block w-full max-w-[clamp(240px,25vw,420px)] aspect-square object-contain select-none pointer-events-none"
                />
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Swiss 0px Contact & Public Verification Nameplate (Zero SVGs!) */}
      <div className="mt-8 border" style={{ borderColor: theme.ruleStrong }}>
        <div
          className="px-6 py-3 border-b flex items-center justify-between font-mono-tech text-[11px] tracking-[0.12em] uppercase"
          style={{ borderColor: theme.rule, backgroundColor: theme.terminalBg }}
        >
          <span style={{ color: theme.accent }}>DIRECT CONTACT · 公开联络铭牌</span>
          <span style={{ color: theme.muted }}>SHENZHEN · UTC+8</span>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x"
          style={{ borderColor: theme.rule }}
        >
          <button
            type="button"
            onClick={handleCopyEmail}
            className="cursor-pointer p-6 text-left transition-opacity hover:opacity-80"
            style={{ borderColor: theme.rule }}
          >
            <div className="font-mono-tech text-[10.5px] uppercase mb-2" style={{ color: theme.muted }}>
              EMAIL · {copied ? '已复制 ✓' : '点击复制'}
            </div>
            <div className="font-mono-tech text-[13.5px] break-all" style={{ color: theme.accent }}>
              suplin00001@gmail.com
            </div>
          </button>

          <a
            href="https://github.com/sup-lh"
            target="_blank"
            rel="noreferrer"
            className="block p-6 transition-opacity hover:opacity-80"
            style={{ borderColor: theme.rule }}
          >
            <div className="font-mono-tech text-[10.5px] uppercase mb-2" style={{ color: theme.muted }}>
              GITHUB · 开源仓库 ↗
            </div>
            <div className="font-mono-tech text-[13.5px]">github.com/sup-lh</div>
          </a>

          <a
            href="https://resume.exonflow.com"
            target="_blank"
            rel="noreferrer"
            className="block p-6 transition-opacity hover:opacity-80"
            style={{ borderColor: theme.rule }}
          >
            <div className="font-mono-tech text-[10.5px] uppercase mb-2" style={{ color: theme.muted }}>
              CLASSIC RESUME · 单栏版 ↗
            </div>
            <div className="font-mono-tech text-[13.5px]">resume.exonflow.com</div>
          </a>

          <a
            href="/llms.txt"
            target="_blank"
            rel="noreferrer"
            className="block p-6 transition-opacity hover:opacity-80"
            style={{ borderColor: theme.rule }}
          >
            <div className="font-mono-tech text-[10.5px] uppercase mb-2" style={{ color: theme.muted }}>
              AGENT ARCHIVE · 纯文本 ↗
            </div>
            <div className="font-mono-tech text-[13.5px]">/llms.txt</div>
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
    case 'enterprise-private-ai':
      return <IsoBlueprintBand {...props} />
    case 'rag-multi-agent':
      return <TwoInkSpineBand {...props} />
    case 'smart-nib-matrix':
      return <SwissBentoBand {...props} />
    case 'career-chronicle':
      return <ChronicleTimelineBand {...props} />
    case 'builder-manifesto':
      return <ClassicDdbManifestoBand {...props} />
    default:
      return <StillPrecisionBand {...props} />
  }
}
