import { ArrowRight } from 'lucide-react'
import {
  HOW_I_BUILD,
  KEY_STATS,
  RESUME_EXPERIENCES,
  RESUME_PROFILE,
  RESUME_PROJECTS,
  type ResumeExperience,
} from '../data/resumeData'
import { BoyBikeScene } from './BoyBikeScenes'
import { CurvedSection } from './CurvedViewportFrame'
import { DotMatrixNumber } from './DotMatrixNumber'
import { MonographStage } from './MonographStage'

interface StorySectionsProps {
  onMonographOpenChange?: (isOpen: boolean) => void
  onOpenExperience: (experience: ResumeExperience) => void
}

export function StorySections({
  onMonographOpenChange,
  onOpenExperience,
}: StorySectionsProps) {
  return (
    <div className="relative z-10">
      {/* ==================== ACT 1: AI-ERA THESIS & VERIFIED DOT-MATRIX PROOF ==================== */}
      <CurvedSection className="pt-10 sm:pt-12 pb-20 sm:pb-24 px-5 sm:px-4">
        <div className="max-w-[780px] mx-auto">
          <p className="text-[22px] sm:text-[31px] font-semibold tracking-[-0.025em] leading-[1.52] text-[var(--ink)] max-w-[720px]">
            {RESUME_PROFILE.thesisLead}
            <span className="text-[var(--ink-muted)] font-normal">
              {RESUME_PROFILE.thesisSub}
            </span>
          </p>

          {/* Asymmetric Big × Medium × Small 5x7 Dot-Matrix Proof */}
          <div className="mt-10 sm:mt-14 pt-8 sm:pt-9 border-t border-[var(--rule)] grid grid-cols-1 sm:grid-cols-[1.35fr_1.15fr_0.9fr] gap-8 sm:gap-6 items-start">
            {KEY_STATS.map((stat, idx) => (
              <div
                key={stat.dotValue}
                className={
                  idx === 0
                    ? ''
                    : idx === 1
                      ? 'sm:border-l sm:border-[var(--rule)] sm:pl-6 sm:pt-3'
                      : 'sm:border-l sm:border-[var(--rule)] sm:pl-6 sm:pt-6'
                }
              >
                <div className="flex items-end gap-2">
                  <DotMatrixNumber
                    value={stat.dotValue}
                    size={stat.size}
                    revealOnScroll={false}
                  />
                  {stat.unit && (
                    <span
                      className={`font-semibold text-[var(--ink)] leading-none pb-[2px] whitespace-nowrap ${
                        idx === 0 ? 'text-[16px]' : idx === 1 ? 'text-[14.5px]' : 'text-[13.5px]'
                      }`}
                    >
                      {stat.unit}
                    </span>
                  )}
                </div>
                <div className="mt-3 text-[13.5px] sm:text-[14px] text-[var(--ink-muted)] leading-relaxed">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CurvedSection>

      {/* ==================== ACT 2: 01 SELECTED MONOGRAPHS (BORDERLESS 3D FLIPBOOK STAGE) ==================== */}
      <CurvedSection
        id="works"
        className="scroll-mt-20 sm:scroll-mt-24 pt-12 sm:pt-16 pb-20 sm:pb-24 px-5 sm:px-6 overflow-visible"
      >
        <div className="relative max-w-[780px] mx-auto">
          <span
            aria-hidden="true"
            className="oil-outline-num-lg hidden sm:block absolute -top-12 right-0 text-[152px] z-0"
          >
            01
          </span>

          <div className="relative z-10 mb-8">
            <h2 className="text-[32px] sm:text-[38px] font-bold tracking-[-0.03em] text-[var(--ink)] oil-tab-active inline-block leading-none pb-1">
              作品与机制
            </h2>
          </div>
        </div>

        <div className="relative z-10 max-w-[1140px] mx-auto">
          <MonographStage
            projects={RESUME_PROJECTS}
            onOpenChange={onMonographOpenChange}
          />
        </div>
      </CurvedSection>

      {/* ==================== ACT 3: 02 HOW I BUILD (AI-ERA JUDGMENT PRINCIPLES) ==================== */}
      <CurvedSection
        id="how-i-build"
        className="scroll-mt-20 sm:scroll-mt-24 pt-12 sm:pt-16 pb-20 sm:pb-24 px-5 sm:px-4"
      >
        <div className="relative max-w-[780px] mx-auto">
          <span
            aria-hidden="true"
            className="oil-outline-num-lg hidden sm:block absolute -top-12 right-0 text-[152px] z-0"
          >
            02
          </span>

          <div className="relative z-10 mb-10">
            <h2 className="text-[32px] sm:text-[38px] font-bold tracking-[-0.03em] text-[var(--ink)] oil-tab-active inline-block leading-none pb-1">
              构建观
            </h2>
          </div>

          <div className="relative z-10 border-t border-[var(--rule)]">
            {HOW_I_BUILD.map((item) => (
              <div
                key={item.index}
                className="group py-6 sm:py-7 border-b border-[var(--rule)] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
              >
                <div className="sm:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono-tech text-[12.5px] text-[var(--ember)] shrink-0">
                    {item.index}
                  </span>
                  <h3 className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] text-[var(--ink)] leading-snug">
                    {item.title}
                  </h3>
                </div>

                <div className="sm:col-span-7 sm:pl-2">
                  <p className="text-[14.5px] leading-[1.78] text-[var(--ink-secondary)]">
                    {item.judgment}
                  </p>
                  <div className="mt-2.5 font-mono-tech text-[12px] text-[var(--ink-faint)] leading-relaxed">
                    {item.stackNote}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CurvedSection>

      {/* ==================== ACT 4: 03 JOURNEY & PROJECT ARCHIVE ==================== */}
      <CurvedSection
        id="journey"
        className="scroll-mt-20 sm:scroll-mt-24 pt-12 sm:pt-16 pb-16 sm:pb-20 px-5 sm:px-4"
      >
        <div className="relative max-w-[780px] mx-auto">
          <span
            aria-hidden="true"
            className="oil-outline-num-lg hidden sm:block absolute -top-12 right-0 text-[152px] z-0"
          >
            03
          </span>

          <div className="relative z-10 mb-10">
            <h2 className="text-[32px] sm:text-[38px] font-bold tracking-[-0.03em] text-[var(--ink)] oil-tab-active inline-block leading-none pb-1">
              轨迹
            </h2>
          </div>

          <div className="relative z-10 border-t border-[var(--rule)]">
            {RESUME_EXPERIENCES.map((exp) => {
              const isCurrent = exp.badge === '现在'
              const projectCount = exp.stages.reduce((acc, s) => acc + s.projects.length, 0)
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

                    <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[14.5px] sm:text-[15px] font-medium text-[var(--ink-secondary)]">
                      {exp.position.split(' → ').map((role, rIdx, arr) => (
                        <span key={role} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <span>{role}</span>
                          {rIdx < arr.length - 1 && (
                            <span className="text-[var(--ink-faint)]">→</span>
                          )}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3.5 text-[15px] leading-[1.8] text-[var(--ink-muted)]">
                      {exp.summary}
                    </p>

                    <button
                      type="button"
                      data-cursor-label="ARCHIVE"
                      onClick={() => onOpenExperience(exp)}
                      className="cursor-target group mt-5 inline-flex items-center gap-1.5 py-1 px-1.5 -ml-1.5 text-[14px] font-medium text-[var(--ink)] hover:text-[var(--ink-secondary)] transition-colors cursor-pointer"
                    >
                      <span>查看 {exp.stages.length} 个阶段 · {projectCount} 项明细档案</span>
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

          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-2 text-[14px] text-[var(--ink-faint)]">
            <span>
              {RESUME_PROFILE.education.school} · {RESUME_PROFILE.education.degree}
            </span>
            <span className="font-mono-tech">{RESUME_PROFILE.education.graduated}</span>
          </div>
        </div>
      </CurvedSection>
    </div>
  )
}
