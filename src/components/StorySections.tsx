import { ArrowRight } from 'lucide-react'
import {
  RESUME_EXPERIENCES,
  RESUME_PROFILE,
  RESUME_PROJECTS,
  type ResumeExperience,
  type ResumeProject,
} from '../data/resumeData'
import { BoyBikeScene } from './BoyBikeScenes'
import { CurvedSection } from './CurvedViewportFrame'
import { DotMatrixNumber } from './DotMatrixNumber'

interface StorySectionsProps {
  onOpenProject: (project: ResumeProject) => void
  onOpenExperience: (experience: ResumeExperience) => void
}

const CAPABILITY_ROWS = [
  {
    area: '后端与分布式',
    detail: 'Go (Gin) · Java (SpringBoot) · Nacos · RocketMQ · 多租户与支付状态机',
  },
  {
    area: 'RAG 与 Agent 工程',
    detail: 'pgvector 混合检索 · Rerank · Multi-Agent · Skill / MCP · Dify 私有化',
  },
  {
    area: '企业集成与运维',
    detail: 'Docker · OpenAPI / FaaS · 多模态 OCR · Python RPA · ERP / SAP',
  },
  {
    area: '全栈与带队交付',
    detail: 'Next.js / React / Vue3 · ROI 架构权衡 · 标准套件沉淀 · 9 人 FDE 团队',
  },
] as const

const KEY_STATS = [
  { dotValue: '132', unit: '家', label: '统筹企业客户 · 802 万 ARR' },
  { dotValue: '+240%', unit: '', label: '区域 AI 日消耗 8.8 万 → 30 万' },
  { dotValue: '20W+', unit: '', label: '独立交付 AI SaaS 月均 GMV' },
] as const

export function StorySections({
  onOpenProject,
  onOpenExperience,
}: StorySectionsProps) {
  return (
    <div className="relative z-10">
      {/* ==================== ACT 1: STATEMENT & DOT-MATRIX NUMBERS ==================== */}
      <CurvedSection className="pt-10 sm:pt-12 pb-20 sm:pb-24 px-5 sm:px-4">
        <div className="max-w-[780px] mx-auto">
          <p className="text-[22px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-[1.5] text-[var(--ink)] max-w-[700px]">
            从 0→1 独立交付 5 款商业化 AI SaaS，
            <span className="text-[var(--ink-muted)] font-normal">
              到带队 <span className="whitespace-nowrap">9 人</span> FDE 团队，把复杂 Agent 做进{' '}
              <span className="whitespace-nowrap">132 家</span>企业生产闭环。
            </span>
          </p>

          {/* 5x7 Dot-Matrix Numerals adapted from diffused-dot-dashboard */}
          <div className="mt-10 sm:mt-14 pt-8 sm:pt-9 border-t border-[var(--rule)] grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-6">
            {KEY_STATS.map((stat) => (
              <div key={stat.dotValue}>
                <div className="flex items-end gap-2">
                  <DotMatrixNumber
                    value={stat.dotValue}
                    size="lg"
                    revealOnScroll={true}
                  />
                  {stat.unit && (
                    <span className="text-[15px] font-semibold text-[var(--ink)] leading-none pb-[2px] whitespace-nowrap">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <div className="mt-3 text-[13.5px] sm:text-[14px] text-[var(--ink-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CurvedSection>

      {/* ==================== ACT 2: 01 SELECTED WORKS (BOY & BIKE SCENES) ==================== */}
      <CurvedSection id="works" className="scroll-mt-20 sm:scroll-mt-24 pt-12 sm:pt-16 pb-20 sm:pb-24 px-5 sm:px-4">
        <div className="relative max-w-[780px] mx-auto">
          <span
            aria-hidden="true"
            className="oil-outline-num-lg hidden sm:block absolute -top-12 right-0 text-[152px] z-0"
          >
            01
          </span>

          <div className="relative z-10 mb-10 flex items-baseline gap-4">
            <h2 className="text-[32px] sm:text-[38px] font-bold tracking-[-0.03em] text-[var(--ink)] oil-tab-active inline-block leading-none pb-1">
              代表作
            </h2>
          </div>

          <div className="relative z-10 border-t border-[var(--rule)]">
            {RESUME_PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                data-cursor-label="READ"
                onClick={() => onOpenProject(project)}
                className="cursor-target group relative overflow-visible w-full text-left py-8 sm:py-9 border-b border-[var(--rule)] flex flex-col md:flex-row md:items-center justify-between gap-5 transition-colors hover:bg-[var(--surface)]/45 px-2 -mx-2 cursor-pointer"
              >
                <div className="min-w-0 flex-1 relative z-10">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tech text-[13px] text-[var(--ink-faint)] shrink-0">
                      {project.index}
                    </span>
                    <h3 className="text-[21px] sm:text-[23px] font-bold tracking-[-0.025em] text-[var(--ink)] leading-snug">
                      {project.shortTitle}
                    </h3>
                  </div>

                  <p className="mt-2 md:pl-7 text-[14.5px] leading-[1.72] text-[var(--ink-muted)] max-w-[345px]">
                    {project.oneLiner}
                  </p>
                </div>

                {/* Miniature Window Frame + Physical Subject Breakout (zero float, scene comes alive in place on hover) */}
                <div className="relative z-20 flex items-center justify-between md:justify-end gap-3 sm:gap-5 shrink-0">
                  <div className="pointer-events-none shrink-0 md:-my-4">
                    <BoyBikeScene
                      id={project.id}
                      framed={true}
                      className="w-[178px] sm:w-[224px] lg:w-[238px] h-auto"
                    />
                  </div>

                  <div className="text-right min-w-[92px] sm:min-w-[104px]">
                    <div className="text-[20px] sm:text-[24px] font-bold tracking-[-0.03em] text-[var(--ink)] leading-none tabular-nums">
                      {project.heroMetric}
                    </div>
                    <div className="mt-1.5 text-[12px] sm:text-[13px] text-[var(--ink-faint)]">
                      {project.heroMetricLabel}
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-[var(--ink-faint)] group-hover:text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </CurvedSection>

      {/* ==================== ACT 3: 02 JOURNEY & CAPABILITIES ==================== */}
      <CurvedSection id="journey" className="scroll-mt-20 sm:scroll-mt-24 pt-12 sm:pt-16 pb-16 sm:pb-20 px-5 sm:px-4">
        <div className="relative max-w-[780px] mx-auto">
          <span
            aria-hidden="true"
            className="oil-outline-num-lg hidden sm:block absolute -top-12 right-0 text-[152px] z-0"
          >
            02
          </span>

          <div className="relative z-10 mb-10">
            <h2 className="text-[32px] sm:text-[38px] font-bold tracking-[-0.03em] text-[var(--ink)] oil-tab-active inline-block leading-none pb-1">
              经历
            </h2>
          </div>

          <div className="relative z-10 border-t border-[var(--rule)]">
            {RESUME_EXPERIENCES.map((exp) => {
              const isCurrent = exp.badge === '现在'
              return (
                <div
                  key={exp.id}
                  className="py-10 sm:py-12 border-b border-[var(--rule)] grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
                >
                  <div className="md:col-span-7">
                    <div className="flex items-center gap-2.5 text-[14px] text-[var(--ink-faint)] font-mono-tech">
                      {isCurrent && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--ember)]" />
                      )}
                      <span>{exp.period}</span>
                    </div>

                    <h3 className="mt-2.5 text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] text-[var(--ink)] leading-snug">
                      {exp.shortCompany}
                    </h3>

                    <div className="mt-1 text-[15px] font-medium text-[var(--ink-secondary)]">
                      {exp.position}
                    </div>

                    <p className="mt-3.5 text-[15px] leading-[1.8] text-[var(--ink-muted)]">
                      {exp.summary}
                    </p>

                    <button
                      type="button"
                      data-cursor-label="READ"
                      onClick={() => onOpenExperience(exp)}
                      className="cursor-target group mt-5 inline-flex items-center gap-1.5 py-1 px-1.5 -ml-1.5 text-[14px] font-medium text-[var(--ink)] hover:text-[var(--ink-secondary)] transition-colors cursor-pointer"
                    >
                      <span>查看阶段明细</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>

                  {/* Boy & Dahon P10 vignette — zero float */}
                  <div className="md:col-span-5 flex justify-center md:justify-end overflow-visible">
                    <BoyBikeScene
                      id={exp.doodle}
                      framed={false}
                      className="w-full max-w-[270px] sm:max-w-[340px] md:max-w-none md:w-[340px] lg:w-[376px] md:-mr-14 lg:-mr-28 md:-my-8"
                    />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Clean 4-line capabilities ledger */}
          <div className="relative z-10 mt-14">
            <div className="border-t border-[var(--rule)]">
              {CAPABILITY_ROWS.map((row) => (
                <div
                  key={row.area}
                  className="py-5 border-b border-[var(--rule)] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-8"
                >
                  <span className="text-[16px] font-semibold text-[var(--ink)] shrink-0">
                    {row.area}
                  </span>
                  <span className="text-[14.5px] text-[var(--ink-muted)] sm:text-right leading-relaxed">
                    {row.detail}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-[14px] text-[var(--ink-faint)]">
              <span>
                {RESUME_PROFILE.education.school} · {RESUME_PROFILE.education.degree}
              </span>
              <span className="font-mono-tech">{RESUME_PROFILE.education.graduated}</span>
            </div>
          </div>
        </div>
      </CurvedSection>
    </div>
  )
}
