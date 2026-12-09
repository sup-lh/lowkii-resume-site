import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  EDITORIAL_CHAPTERS,
  type EditorialChapter,
} from '../data/editorialChapters'
import type { RevealOrigin } from '../App'
import { AnimatedMetricValue } from './AnimatedMetricValue'
import { ChapterEditorialBand } from './ChapterEditorialBands'
import { LowkiiSignature } from './LowkiiSignature'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

function getRelativeTop(scroller: HTMLElement, target: HTMLElement): number {
  return target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
}

interface EditorialDetailViewProps {
  chapter: EditorialChapter
  revealOrigin?: RevealOrigin | null
  onClose: () => void
  onSelectChapter: (slug: string, origin?: RevealOrigin) => void
}

export function EditorialDetailView({
  chapter,
  revealOrigin,
  onClose,
  onSelectChapter,
}: EditorialDetailViewProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const [activeAnchor, setActiveAnchor] = useState<string>('overview')
  const [readProgress, setReadProgress] = useState(0)

  // MicroCraft Origin-Aware Circular Wavefront Radius (`clip-path: circle()`)
  const wavefront = useMemo(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1440
    const h = typeof window !== 'undefined' ? window.innerHeight : 900
    const x = revealOrigin?.x ?? Math.round(w * 0.5)
    const y = revealOrigin?.y ?? Math.round(h * 0.5)
    const maxRadius = Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 24)
    return { x, y, maxRadius }
  }, [revealOrigin])

  const { theme } = chapter
  const currentIdx = EDITORIAL_CHAPTERS.findIndex((c) => c.id === chapter.id)
  const prevChapter = currentIdx > 0 ? EDITORIAL_CHAPTERS[currentIdx - 1] : null
  const nextChapter =
    currentIdx < EDITORIAL_CHAPTERS.length - 1 ? EDITORIAL_CHAPTERS[currentIdx + 1] : null

  // Reset scroll to top on chapter change
  useEffect(() => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = 0
      setActiveAnchor('overview')
      setReadProgress(0)
    }
  }, [chapter.id])

  // ESC closes detail view cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const registerSectionRef = useCallback((id: string, el: HTMLElement | null) => {
    sectionRefs.current[id] = el
  }, [])

  // Track smooth native scroll position & active reading anchor (accurate across nested relative bands)
  const handleScroll = () => {
    const el = scrollerRef.current
    if (!el) return
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight)
    setReadProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)))

    const probeY = el.scrollTop + 210
    const orderedIds = ['overview', 'rec-0', 'rec-1', 'rec-2', 'rec-3', 'colophon']
    let current = 'overview'
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) {
      current = 'colophon'
    } else {
      for (const id of orderedIds) {
        const target = sectionRefs.current[id]
        if (target && getRelativeTop(el, target) <= probeY) {
          current = id
        }
      }
    }
    setActiveAnchor(current)
  }

  const jumpToAnchor = (id: string) => {
    const scroller = scrollerRef.current
    const target = sectionRefs.current[id]
    if (!scroller || !target) return
    hapticSound.tick(640)
    scroller.scrollTo({
      top: Math.max(0, getRelativeTop(scroller, target) - 84),
      behavior: 'smooth',
    })
  }

  return (
    <motion.div
      key={`detail-${chapter.id}`}
      ref={scrollerRef}
      onScroll={handleScroll}
      data-detail-scroller="true"
      initial={{ clipPath: `circle(0px at ${wavefront.x}px ${wavefront.y}px)` }}
      animate={{ clipPath: `circle(${wavefront.maxRadius}px at ${wavefront.x}px ${wavefront.y}px)` }}
      exit={{ clipPath: `circle(0px at ${wavefront.x}px ${wavefront.y}px)` }}
      transition={{ duration: 0.62, ease: EASE_EDITORIAL }}
      className="fixed inset-0 z-40 overflow-y-auto overscroll-y-contain will-change-[clip-path]"
      style={{
        backgroundColor: theme.bg,
        backgroundImage: theme.paperWash,
        color: theme.text,
      }}
    >
      {/* Expanding Origin Wavefront Halo Ring (`microcraft-six-interactions`) */}
      <motion.div
        aria-hidden="true"
        initial={{
          width: 18,
          height: 18,
          x: wavefront.x - 9,
          y: wavefront.y - 9,
          opacity: 0.85,
          scale: 1,
        }}
        animate={{
          scale: (wavefront.maxRadius * 2) / 18,
          opacity: 0,
        }}
        transition={{ duration: 0.62, ease: EASE_EDITORIAL }}
        style={{ borderColor: theme.accent }}
        className="pointer-events-none fixed top-0 left-0 z-50 rounded-full border-2"
      />
      {/* Top chapter pigment hairline + reading progress bar */}
      <div className="fixed top-0 inset-x-0 z-50 h-[2px] pointer-events-none">
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${(readProgress * 100).toFixed(1)}%`,
            backgroundColor: theme.accent,
          }}
        />
      </div>

      {/* Sticky Minimal Top Navigation */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: theme.isDark ? `${theme.bg}E6` : `${theme.bg}EC`,
          borderColor: theme.rule,
        }}
      >
        <div className="max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-12 h-15 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer inline-flex items-center gap-2 text-[clamp(13px,0.9vw,14.5px)] transition-opacity hover:opacity-65"
            style={{ color: theme.text }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回展厅</span>
          </button>

          <div
            className="hidden md:flex items-center gap-2 font-mono-tech text-[clamp(11.5px,0.82vw,13px)] tracking-[0.06em]"
            style={{ color: theme.muted }}
          >
            <span style={{ color: theme.accent }}>✳</span>
            <span>{chapter.code}</span>
            <span className="opacity-40">/</span>
            <span style={{ color: theme.text }}>{chapter.title}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {EDITORIAL_CHAPTERS.map((c) => {
              const active = c.id === chapter.id
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={(e) => onSelectChapter(c.id, { x: e.clientX, y: e.clientY })}
                  aria-label={`切换到 ${c.code} ${c.title}`}
                  className="cursor-pointer font-mono-tech text-[12px] px-2.5 py-1 rounded transition-opacity hover:opacity-100"
                  style={{
                    color: active ? theme.text : theme.muted,
                    opacity: active ? 1 : 0.58,
                    backgroundColor: active ? theme.terminalBg : 'transparent',
                  }}
                >
                  {c.index}
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* ========================================================================
          MONOPRINT TWO-TRACK SHELL:
          Left Sticky Margin TOC (xl) + Right Generous Editorial Reading Measure
         ======================================================================== */}
      <div className="max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-12 pb-28 xl:grid xl:grid-cols-12 xl:gap-16 items-start">
        {/* Left Sticky Reading Margin Rail (xl only — clean architectural index) */}
        <aside className="hidden xl:block xl:col-span-2 sticky top-24 pt-2 space-y-8">
          <div className="space-y-1">
            <div
              className="font-display-serif italic text-[clamp(44px,3.4vw,56px)] leading-none"
              style={{ color: theme.accent }}
            >
              {chapter.index}
            </div>
            <div
              className="font-mono-tech text-[11px] tracking-[0.12em] uppercase"
              style={{ color: theme.muted }}
            >
              {chapter.code}
            </div>
          </div>

          <nav aria-label="本章阅读目录" className="relative space-y-3 border-l pl-4" style={{ borderColor: theme.rule }}>
            {[
              { id: 'overview', num: '00', label: '本章导语' },
              ...chapter.records.map((r, i) => ({
                id: `rec-${i}`,
                num: `0${i + 1}`,
                label: r.indexTag,
              })),
              { id: 'colophon', num: '—', label: '机制与沉淀' },
            ].map((navItem) => {
              const isAct = activeAnchor === navItem.id
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => jumpToAnchor(navItem.id)}
                  className="relative cursor-pointer block w-full text-left py-0.5 transition-opacity hover:opacity-100"
                  style={{ opacity: isAct ? 1 : 0.48 }}
                >
                  {isAct ? (
                    <motion.span
                      layoutId="detail-toc-ridge"
                      transition={{ type: 'spring', stiffness: 460, damping: 36, mass: 0.7 }}
                      className="absolute -left-[17px] top-0.5 bottom-0.5 w-[2px]"
                      style={{ backgroundColor: theme.accent }}
                    />
                  ) : null}
                  <div className="flex items-baseline gap-2 text-[12.5px] leading-snug">
                    <span
                      className="font-mono-tech text-[11px] shrink-0"
                      style={{ color: isAct ? theme.accent : theme.muted }}
                    >
                      {navItem.num}
                    </span>
                    <span className={isAct ? 'font-medium' : ''}>{navItem.label}</span>
                  </div>
                </button>
              )
            })}
          </nav>

          <div className="pt-4 border-t space-y-2 font-mono-tech text-[12px]" style={{ borderColor: theme.rule }}>
            {prevChapter ? (
              <button
                type="button"
                onClick={(e) => onSelectChapter(prevChapter.id, { x: e.clientX, y: e.clientY })}
                className="cursor-pointer block text-left opacity-60 hover:opacity-100 transition-opacity"
              >
                ← {prevChapter.code}
              </button>
            ) : null}
            {nextChapter ? (
              <button
                type="button"
                onClick={(e) => onSelectChapter(nextChapter.id, { x: e.clientX, y: e.clientY })}
                className="cursor-pointer block text-left opacity-80 hover:opacity-100 transition-opacity"
                style={{ color: theme.accent }}
              >
                → {nextChapter.code}
              </button>
            ) : null}
          </div>
        </aside>

        {/* Main Reading Column */}
        <main className="xl:col-span-10 min-w-0">
          {/* ====================================================================
              BAND 1: Asymmetric Monograph Masthead (Zero Duplicate Illustration!)
             ==================================================================== */}
          <section
            ref={(el) => {
              sectionRefs.current['overview'] = el
            }}
            className="pt-12 sm:pt-16 pb-14 sm:pb-18 border-b"
            style={{ borderColor: theme.rule }}
          >
            {/* Full-Measure Editorial Title Header */}
            <div className="pb-9 sm:pb-11 border-b space-y-3" style={{ borderColor: theme.rule }}>
              <div
                className="inline-flex items-center gap-2 font-mono-tech text-[clamp(11.5px,0.85vw,13px)] tracking-[0.12em] uppercase"
                style={{ color: theme.accent }}
              >
                <span>✳</span>
                <span>{chapter.code}</span>
              </div>

              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 md:gap-8">
                <h1 className="font-serif-cn text-[clamp(34px,3.2vw,54px)] font-semibold leading-[1.16] tracking-[-0.02em] [text-wrap:balance]">
                  {chapter.title}
                </h1>
                <div
                  className="font-display-serif italic text-[clamp(22px,1.8vw,30px)] shrink-0"
                  style={{ color: theme.muted }}
                >
                  {chapter.englishTitle}
                </div>
              </div>
            </div>

            {/* Asymmetric 7/5 Dossier: Left Prose + KPIs | Right Claude Code Trace + Quick-Jump Index */}
            <div className="pt-9 sm:pt-11 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-8">
                <p
                  className="text-[clamp(16px,1.15vw,19px)] leading-[1.9]"
                  style={{ color: theme.body }}
                >
                  {chapter.longDescription}
                </p>

                {chapter.id === 'fde-engine' ? (
                  <div
                    className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t"
                    style={{ borderColor: theme.rule }}
                  >
                    {[
                      { k: '职责定位', v: '广深 FDE 团队负责人' },
                      { k: '所在坐标', v: '华南 T0 飞书生态伙伴' },
                      { k: '履职区间', v: '2026.08 — 至今' },
                    ].map((meta) => (
                      <div key={meta.k}>
                        <div
                          className="text-[11.5px] mb-1.5"
                          style={{ color: theme.muted }}
                        >
                          {meta.k}
                        </div>
                        <div className="font-serif-cn text-[16px] font-medium leading-snug">
                          {meta.v}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    className="grid grid-cols-3 gap-6 pt-6 border-t"
                    style={{ borderColor: theme.rule }}
                  >
                    {chapter.heroFigures.map((fig) => (
                      <div key={fig.label}>
                        <AnimatedMetricValue metric={fig} roll size="detail" />
                        <div
                          className="text-[clamp(12px,0.85vw,13.5px)] leading-[1.45]"
                          style={{ color: theme.muted }}
                        >
                          {fig.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right 5 Cols: Authentic Claude Code Dispatch + 4-Item Quick-Jump Ledger */}
              <div className="lg:col-span-5 space-y-6">
                <div
                  className="rounded-[4px] border px-4 py-3.5 font-mono-tech text-[clamp(11.5px,0.82vw,13px)] leading-[1.72] space-y-1"
                  style={{
                    backgroundColor: theme.terminalBg,
                    borderColor: theme.terminalBorder,
                  }}
                >
                  <div style={{ color: theme.muted }}>
                    <span style={{ color: theme.accent }}>$</span> {chapter.traceCmd}
                  </div>
                  {chapter.traceLines.map((line) => (
                    <div key={line} style={{ color: theme.body }}>
                      {line}
                    </div>
                  ))}
                </div>

                {/* Compact Quick-Jump Record Index (click any line to scroll straight to that plate) */}
                <div className="divide-y border-y" style={{ borderColor: theme.rule }}>
                  {chapter.records.map((rec, i) => (
                    <button
                      key={`qj-${rec.heading}`}
                      type="button"
                      onClick={() => jumpToAnchor(`rec-${i}`)}
                      className="cursor-pointer w-full py-3 flex items-center justify-between gap-3 text-left text-[clamp(13px,0.92vw,14.5px)] transition-opacity hover:opacity-65"
                      style={{ borderColor: theme.rule }}
                    >
                      <span className="flex items-baseline gap-2.5 min-w-0">
                        <span
                          className="font-mono-tech text-[11.5px] shrink-0"
                          style={{ color: theme.accent }}
                        >
                          0{i + 1}
                        </span>
                        <span className="truncate">{rec.heading}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-45" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================================
              BAND 2: Chapter-Native Editorial Archetype (One Mother-Body, Six Native Orders)
              All 4 illustrations appear FRESH here (Zero duplicate, Zero SVG, Zero hover)
             ==================================================================== */}
          <ChapterEditorialBand
            chapter={chapter}
            registerSectionRef={registerSectionRef}
          />

          {/* ====================================================================
              BAND 3: Architectural Spec Ledger + Visual Next-Chapter Color Banner
             ==================================================================== */}
          <section
            ref={(el) => {
              sectionRefs.current['colophon'] = el
            }}
            className="mt-6 pt-14 border-t grid grid-cols-1 md:grid-cols-3 gap-12"
            style={{ borderColor: theme.ruleStrong }}
          >
            {[
              { label: '架构机制', rows: chapter.specs.architecture },
              { label: '关键实绩', rows: chapter.specs.metrics },
              { label: '交付沉淀', rows: chapter.specs.deliverables },
            ].map((col) => (
              <div key={col.label}>
                <div
                  className="text-[12.5px] font-medium tracking-[0.04em] mb-4"
                  style={{ color: theme.muted }}
                >
                  {col.label}
                </div>
                <ul
                  className="space-y-3 text-[clamp(14px,0.95vw,15.5px)] leading-[1.72]"
                  style={{ color: theme.body }}
                >
                  {col.rows.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Visual Next-Chapter Swatch Band (0px Swiss hairline, zero card lift) */}
          {nextChapter ? (
            <button
              type="button"
              onClick={(e) => onSelectChapter(nextChapter.id, { x: e.clientX, y: e.clientY })}
              style={{
                backgroundColor: nextChapter.theme.bg,
                color: nextChapter.theme.text,
                borderColor: nextChapter.theme.ruleStrong,
              }}
              className="group mt-14 cursor-pointer w-full text-left border px-6 sm:px-8 py-6 flex items-center justify-between gap-6"
            >
              <div className="space-y-1.5 min-w-0">
                <div
                  className="font-mono-tech text-[11px] tracking-[0.10em]"
                  style={{ color: nextChapter.theme.accent }}
                >
                  下一章 · {nextChapter.code}
                </div>
                <div className="font-serif-cn text-[22px] sm:text-[26px] font-semibold leading-snug">
                  {nextChapter.title}
                </div>
                <div
                  className="text-[13.5px] line-clamp-1"
                  style={{ color: nextChapter.theme.muted }}
                >
                  {nextChapter.oneLiner}
                </div>
              </div>

              <div className="flex items-center gap-5 shrink-0">
                <img
                  src={nextChapter.heroPlate}
                  alt={nextChapter.heroPlateAlt}
                  draggable={false}
                  className="hidden sm:block w-[78px] h-[78px] object-contain select-none pointer-events-none"
                />
                <ArrowRight className="w-5 h-5 opacity-75 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </button>
          ) : null}

          {/* Quiet Footer Row */}
          <footer
            className="mt-12 pt-7 border-t flex flex-wrap items-center justify-between gap-4"
            style={{ borderColor: theme.rule }}
          >
            <div className="flex items-center gap-4">
              <LowkiiSignature className="w-[62px] h-[19px]" />
              <a
                href="/llms.txt"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono-tech text-[11.5px] opacity-65 hover:opacity-100 transition-opacity"
              >
                <span>/llms.txt</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer inline-flex items-center gap-2 font-mono-tech text-[12px] opacity-75 hover:opacity-100 transition-opacity"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>返回六章展厅</span>
            </button>
          </footer>
        </main>
      </div>
    </motion.div>
  )
}
