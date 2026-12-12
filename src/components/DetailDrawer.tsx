import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { RESUME_EXPERIENCES, type ResumeExperience } from '../data/resumeData'
import { BoyBikeScene } from './BoyBikeScenes'

export type DrawerItem = { kind: 'experience'; experience: ResumeExperience }

interface DetailDrawerProps {
  item: DrawerItem | null
  onClose: () => void
  onSelectExperienceItem?: (experience: ResumeExperience) => void
}

/**
 * Wide bottom architectural folio sheet for Experience stage-by-stage project archives.
 * Works (`01`–`04`) now open directly via the unified 3D Flipbook Monograph in MonographStage.tsx.
 */
export function DetailDrawer({
  item,
  onClose,
  onSelectExperienceItem,
}: DetailDrawerProps) {
  const scrollBodyRef = useRef<HTMLDivElement>(null)
  const dragStartY = useRef<number | null>(null)
  const [dragOffsetY, setDragOffsetY] = useState(0)

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0
    }
  }, [item])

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

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartY.current = e.clientY
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return
    setDragOffsetY(Math.max(0, e.clientY - dragStartY.current))
  }

  const handleDragEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return
    const dy = e.clientY - dragStartY.current
    dragStartY.current = null
    setDragOffsetY(0)
    if (dy > 76) onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.experience.shortCompany}
      className="fixed inset-0 z-[70] flex flex-col justify-end items-center"
    >
      <div
        onClick={onClose}
        className="drawer-backdrop fixed inset-0 bg-[#141414]/28 backdrop-blur-[3px]"
      />

      <aside
        data-lenis-prevent
        style={
          dragOffsetY > 0
            ? { transform: `translateY(${dragOffsetY}px)`, transition: 'none' }
            : undefined
        }
        className="drawer-sheet relative z-10 w-full sm:w-[calc(100%-32px)] max-w-[1120px] h-[88dvh] sm:h-[85vh] bg-[#FDFDFB] rounded-t-[24px] sm:rounded-t-[28px] border-t border-x border-[var(--rule-strong)] shadow-[0_-24px_80px_rgba(20,20,20,0.14)] flex flex-col overflow-hidden"
      >
        <div
          onPointerDown={handleDragStart}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragEnd}
          className="shrink-0 pt-2.5 pb-1.5 flex justify-center cursor-grab active:cursor-grabbing touch-none select-none"
          aria-hidden="true"
        >
          <span className="w-11 h-1 rounded-full bg-[var(--rule-strong)]" />
        </div>

        <div className="shrink-0 px-5 sm:px-9 pb-3.5 border-b border-[var(--rule)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-5 overflow-x-auto ribbon-scroll">
            <span className="hidden sm:inline-block font-mono-tech text-[11.5px] text-[var(--ink-faint)]">
              轨迹档案
            </span>
            <span className="hidden sm:inline-block w-px h-3.5 bg-[var(--rule-strong)]" />
            {RESUME_EXPERIENCES.map((exp) => {
              const active = exp.id === item.experience.id
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => onSelectExperienceItem?.(exp)}
                  className={`cursor-target shrink-0 pb-0.5 text-[13px] transition-colors cursor-pointer ${
                    active
                      ? 'oil-tab-active font-semibold text-[var(--ink)]'
                      : 'text-[var(--ink-faint)] hover:text-[var(--ink)]'
                  }`}
                >
                  {exp.shortCompany}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭阅读层"
            data-cursor-label="ESC"
            className="cursor-target inline-flex items-center gap-1.5 px-2 py-1 font-mono-tech text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer shrink-0"
          >
            <span className="hidden sm:inline text-[var(--ink-faint)]">Esc</span>
            <span>关闭</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          ref={scrollBodyRef}
          key={item.experience.id}
          data-lenis-prevent
          className="folio-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-9 py-6 sm:py-7 pb-[max(2rem,env(safe-area-inset-bottom))] tab-panel-settle"
        >
          <ExperienceFolioSpread experience={item.experience} />
        </div>
      </aside>
    </div>
  )
}

function ExperienceFolioSpread({ experience }: { experience: ResumeExperience }) {
  const [stageFilter, setStageFilter] = useState<number>(-1)

  useEffect(() => {
    setStageFilter(-1)
  }, [experience.id])

  const totalProjects = experience.stages.reduce((acc, s) => acc + s.projects.length, 0)
  const visibleStages =
    stageFilter === -1 ? experience.stages : [experience.stages[stageFilter]].filter(Boolean)

  return (
    <div className="space-y-7">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[var(--rule)]">
        <div className="space-y-2 max-w-[660px]">
          <div className="font-mono-tech text-[12.5px] text-[var(--ink-faint)]">
            {experience.period}
          </div>
          <h2 className="text-[22px] sm:text-[32px] font-bold tracking-[-0.03em] text-[var(--ink)] leading-tight">
            {experience.company}
          </h2>
          <p className="text-[14.5px] font-medium text-[var(--ink-secondary)]">
            {experience.position}
          </p>
          <p className="pt-1 text-[15px] leading-[1.8] text-[var(--ink-muted)]">
            {experience.summary}
          </p>
        </div>

        <BoyBikeScene id={experience.doodle} className="w-[210px] sm:w-[240px] shrink-0" />
      </div>

      <div className="border-y border-[var(--rule)] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--rule-subtle)]">
        {experience.keyMetrics.map((m, i) => (
          <div
            key={m}
            className="py-3 px-1 lg:px-4 first:lg:pl-0 last:lg:pr-0"
          >
            <div className="font-mono-tech text-[10.5px] text-[var(--ember)]">0{i + 1}</div>
            <div className="mt-1 text-[13.5px] font-semibold text-[var(--ink)] leading-snug">
              {m}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-3 border-b border-[var(--rule)]">
        <button
          type="button"
          onClick={() => setStageFilter(-1)}
          className={`cursor-target text-[13.5px] pb-1 transition-colors cursor-pointer ${
            stageFilter === -1
              ? 'oil-tab-active font-semibold text-[var(--ink)]'
              : 'text-[var(--ink-faint)] hover:text-[var(--ink)]'
          }`}
        >
          全部阶段 ({totalProjects})
        </button>
        {experience.stages.map((stage, i) => (
          <button
            key={stage.title}
            type="button"
            onClick={() => setStageFilter(i)}
            className={`cursor-target text-[13.5px] pb-1 transition-colors cursor-pointer ${
              stageFilter === i
                ? 'oil-tab-active font-semibold text-[var(--ink)]'
                : 'text-[var(--ink-faint)] hover:text-[var(--ink)]'
            }`}
          >
            {stage.title.split('·')[0].trim()} · {stage.period.split('–')[0].trim()} (
            {stage.projects.length})
          </button>
        ))}
      </div>

      <div key={`${experience.id}-${stageFilter}`} className="space-y-8 tab-panel-settle">
        {visibleStages.map((stage) => (
          <div key={stage.title} className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[16px] font-bold text-[var(--ink)]">{stage.title}</h3>
              <span className="font-mono-tech text-[12px] text-[var(--ink-faint)]">
                {stage.period}
              </span>
            </div>

            <p className="text-[14px] leading-[1.75] text-[var(--ink-muted)] border-l-2 border-[var(--butter)] pl-3.5 max-w-[820px]">
              {stage.summary}
            </p>

            <div className="border-t border-[var(--rule)] grid grid-cols-1 md:grid-cols-2 gap-x-8">
              {stage.projects.map((p, idx) => (
                <div
                  key={p.name}
                  className="py-4 border-b border-[var(--rule-subtle)] space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span className="font-mono-tech text-[11px] text-[var(--ember)] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[14.5px] font-semibold text-[var(--ink)] leading-snug">
                        {p.name}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[var(--ink-faint)] shrink-0">
                      {p.tag}
                    </span>
                  </div>
                  <p className="text-[13.5px] leading-[1.68] text-[var(--ink-secondary)] pl-5">
                    {p.outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
