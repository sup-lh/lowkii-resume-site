import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  EDITORIAL_CHAPTERS,
  type EditorialChapter,
} from '../data/editorialChapters'
import type { RevealOrigin } from '../App'
import { ChapterEditorialBand } from './ChapterEditorialBands'
import { LowkiiSignature } from './LowkiiSignature'
import { PaperGrainOverlay } from './PaperStageBackdrop'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

const CHAPTER_SHORT_LABELS: Record<string, string> = {
  'fde-engine': '团队',
  'flagship-clients': '客户',
  'smart-nib-matrix': '架构',
  'builder-craft': '系统',
}

function getRelativeTop(scroller: HTMLElement, target: HTMLElement): number {
  return target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
}

interface EditorialDetailViewProps {
  chapter: EditorialChapter
  revealOrigin?: RevealOrigin | null
  onClose: () => void
  onSelectChapter: (slug: string, origin?: RevealOrigin) => void
  onOpenReel?: () => void
}

export function EditorialDetailView({
  chapter,
  revealOrigin,
  onClose,
  onSelectChapter,
  onOpenReel,
}: EditorialDetailViewProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const coverRef = useRef<HTMLElement>(null)
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const [activeAnchor, setActiveAnchor] = useState<string>('overview')
  const [readProgress, setReadProgress] = useState(0)
  const [navDark, setNavDark] = useState(true)

  // Origin-Aware Circular Wavefront Radius (`clip-path: circle()`)
  const wavefront = useMemo(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1440
    const h = typeof window !== 'undefined' ? window.innerHeight : 900
    const x = revealOrigin?.x ?? Math.round(w * 0.5)
    const y = revealOrigin?.y ?? Math.round(h * 0.5)
    const maxRadius = Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 24)
    return { x, y, maxRadius }
  }, [revealOrigin])

  const { theme } = chapter
  const showColophon = chapter.id !== 'builder-craft'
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
      setNavDark(true)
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

  // Track smooth native scroll position, active TOC anchor & floating nav polarity
  const handleScroll = () => {
    const el = scrollerRef.current
    if (!el) return
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight)
    setReadProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)))

    const coverH = coverRef.current?.offsetHeight ?? 440
    setNavDark(el.scrollTop < coverH - 60)

    const probeY = el.scrollTop + 220
    const orderedIds = [
      'overview',
      'rec-0',
      'rec-1',
      'rec-2',
      'rec-3',
      ...(showColophon ? ['colophon'] : []),
    ]
    let current = 'overview'
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) {
      current = showColophon ? 'colophon' : 'rec-3'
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
      top: Math.max(0, getRelativeTop(scroller, target) - 96),
      behavior: 'smooth',
    })
  }

  return (
    <motion.div
      key={`detail-${chapter.id}`}
      ref={scrollerRef}
      onScroll={handleScroll}
      data-lenis-prevent
      data-detail-scroller="true"
      initial={{ clipPath: `circle(0px at ${wavefront.x}px ${wavefront.y}px)` }}
      animate={{ clipPath: `circle(${wavefront.maxRadius}px at ${wavefront.x}px ${wavefront.y}px)` }}
      exit={{ clipPath: `circle(0px at ${wavefront.x}px ${wavefront.y}px)` }}
      transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-y-contain will-change-[clip-path]"
      style={{
        backgroundColor: '#EFEAE2',
        color: '#141413',
      }}
    >
      {/* Subtle Universal Film Grain */}
      <div className="pointer-events-none fixed inset-0 z-[55] overflow-hidden">
        <PaperGrainOverlay opacity={0.032} />
      </div>

      {/* Expanding Origin Wavefront Halo Ring */}
      <motion.div
        aria-hidden="true"
        initial={{
          width: 18,
          height: 18,
          x: wavefront.x - 9,
          y: wavefront.y - 9,
          opacity: 0.8,
          scale: 1,
        }}
        animate={{
          scale: (wavefront.maxRadius * 2) / 18,
          opacity: 0,
        }}
        transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
        style={{ borderColor: '#C8552E' }}
        className="pointer-events-none fixed top-0 left-0 z-[60] rounded-full border-2"
      />

      {/* Whisper-thin Top Reading Progress Bar */}
      <div className="fixed top-0 inset-x-0 z-[60] h-[2px] pointer-events-none">
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${(readProgress * 100).toFixed(1)}%`,
            backgroundColor: '#C8552E',
          }}
        />
      </div>

      {/* ========================================================================
          UNIFIED GEODE-STYLE FLOATING GLASS ISLAND NAVIGATION
         ======================================================================== */}
      <nav
        aria-label="详情页导航"
        className="fixed top-[max(1rem,env(safe-area-inset-top))] sm:top-5 left-1/2 -translate-x-1/2 z-[56] px-2 sm:px-3 py-1.5 rounded-full backdrop-blur-xl transition-all duration-500 flex items-center gap-1 sm:gap-2 whitespace-nowrap shadow-[0_14px_40px_-14px_rgba(0,0,0,0.32)] max-w-[calc(100vw-1.5rem)]"
        style={{
          backgroundColor: navDark ? 'rgba(24, 22, 20, 0.78)' : 'rgba(249, 246, 240, 0.84)',
          border: navDark
            ? '1px solid rgba(244, 239, 230, 0.14)'
            : '1px solid rgba(20, 20, 19, 0.10)',
          color: navDark ? '#F4EFE6' : '#141413',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer shrink-0 inline-flex items-center gap-1 sm:gap-1.5 pl-2.5 sm:pl-3 pr-2 py-1.5 rounded-full text-[12px] sm:text-[12.5px] font-medium hover:opacity-75 transition-opacity"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">返回展厅</span>
          <span className="sm:hidden">返回</span>
        </button>

        <span className="w-[1px] h-4 opacity-15 bg-current shrink-0" />

        <div className="flex items-center gap-0.5 text-[11.5px] sm:text-[12px]">
          {EDITORIAL_CHAPTERS.map((c) => {
            const active = c.id === chapter.id
            return (
              <button
                key={c.id}
                type="button"
                onClick={(e) => onSelectChapter(c.id, { x: e.clientX, y: e.clientY })}
                aria-label={`切换到 ${c.index} ${c.title}`}
                className="cursor-pointer px-2 sm:px-3 py-1.5 rounded-full transition-all duration-200 font-medium"
                style={{
                  backgroundColor: active
                    ? navDark
                      ? 'rgba(244, 239, 230, 0.14)'
                      : 'rgba(20, 20, 19, 0.08)'
                    : 'transparent',
                  color: active ? (navDark ? '#DFB27C' : '#C8552E') : 'inherit',
                  opacity: active ? 1 : 0.64,
                }}
              >
                <span className="font-mono-tech text-[10.5px] sm:mr-1 opacity-85">{c.index}</span>
                <span className="hidden sm:inline">{CHAPTER_SHORT_LABELS[c.id] ?? c.title}</span>
              </button>
            )
          })}
        </div>

        {onOpenReel ? (
          <button
            type="button"
            onClick={onOpenReel}
            className="cursor-pointer shrink-0 inline-flex items-center gap-1 px-3 sm:px-3.5 py-1.5 rounded-full text-[11.5px] sm:text-[12px] font-medium transition-colors"
            style={{
              backgroundColor: navDark ? '#EFEAE2' : '#141413',
              color: navDark ? '#11100F' : '#FAF8F4',
            }}
          >
            <span>演示</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        ) : null}
      </nav>

      {/* ========================================================================
          BAND 1 · MONUMENTAL OBSIDIAN CASE STUDY COVER (#11100F)
         ======================================================================== */}
      <section
        ref={(el) => {
          coverRef.current = el
          sectionRefs.current['overview'] = el
        }}
        className="relative w-full bg-[#11100F] text-[#F4EFE6] pt-28 sm:pt-36 pb-16 sm:pb-24 px-6 sm:px-10 lg:px-16 overflow-hidden"
      >
        {/* Subtle Giant Low-Contrast Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-6 right-[-2vw] font-archivo font-black uppercase leading-none tracking-[-0.05em] whitespace-nowrap"
          style={{
            fontSize: 'clamp(120px, 21vw, 320px)',
            color: 'rgba(244, 239, 230, 0.032)',
          }}
        >
          {chapter.index}
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto space-y-12 sm:space-y-16">
          <div className="max-w-[980px] space-y-5">
            <div className="font-display-serif italic text-[clamp(26px,2.4vw,38px)] leading-none text-[#DFB27C]">
              {chapter.index}
            </div>

            <h1 className="font-archivo text-[clamp(34px,4.8vw,72px)] font-black leading-[1.06] tracking-[-0.03em] [text-wrap:balance]">
              {chapter.title}
            </h1>

            <p className="text-[clamp(15.5px,1.2vw,19px)] leading-[1.88] text-[#F4EFE6]/72 max-w-[64ch]">
              {chapter.longDescription}
            </p>
          </div>

          {/* Asymmetric Big × Medium × Small Open-Air Proof Figures (Zero Equal 3-Col Shelf!) */}
          <div className="relative pt-8 border-t border-[#F4EFE6]/12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end">
              {chapter.heroFigures.map((fig, idx) => {
                const isHero = idx === 0
                const isMid = idx === 1
                return (
                  <div
                    key={fig.label}
                    className={
                      isHero
                        ? 'md:col-span-5 space-y-2'
                        : isMid
                          ? 'md:col-span-4 md:border-l md:border-[#F4EFE6]/12 md:pl-8 space-y-1.5'
                          : 'md:col-span-3 md:border-l md:border-[#F4EFE6]/12 md:pl-7 space-y-1.5'
                    }
                  >
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span
                        className={
                          isHero
                            ? 'font-archivo font-black text-[clamp(48px,6vw,84px)] leading-[0.9] tracking-[-0.045em] text-[#F4EFE6]'
                            : isMid
                              ? 'font-display-serif italic font-normal text-[clamp(38px,4.2vw,60px)] leading-[0.94] tracking-[-0.025em] text-[#DFB27C]'
                              : 'font-archivo font-extrabold text-[clamp(28px,3vw,42px)] leading-none tracking-[-0.03em] text-[#F4EFE6]/90'
                        }
                      >
                        {fig.prefix ?? ''}
                        {fig.value}
                      </span>
                      {fig.unit ? (
                        <span
                          className={
                            isHero
                              ? 'font-display-serif italic text-[clamp(20px,2vw,28px)] text-[#DFB27C]'
                              : 'font-sans text-[14px] sm:text-[15px] text-[#F4EFE6]/65'
                          }
                        >
                          {fig.unit}
                        </span>
                      ) : null}
                    </div>
                    <div className="text-[12.5px] sm:text-[13.5px] text-[#F4EFE6]/58 leading-snug">
                      {fig.label}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          VENTRA ATMOSPHERIC MIST BRIDGE (#11100F -> #EFEAE2, Zero Hard Cut!)
         ======================================================================== */}
      <div
        aria-hidden="true"
        className="w-full h-[140px] sm:h-[190px]"
        style={{
          background:
            'linear-gradient(180deg, #11100F 0%, #24201C 26%, #887D70 60%, #EFEAE2 100%)',
        }}
      />

      {/* ========================================================================
          MONOPRINT TWO-TRACK SHELL ON WARM ALABASTER (#EFEAE2)
         ======================================================================== */}
      <div className="relative z-10 max-w-[1520px] mx-auto px-6 sm:px-10 lg:px-14 pb-24 xl:grid xl:grid-cols-12 xl:gap-14 items-start">
        {/* Left Sticky Reading Margin Rail (xl only — ultra-clean architectural anchor) */}
        <aside className="hidden xl:block xl:col-span-2 sticky top-28 pt-10 space-y-8">
          <nav aria-label="本章阅读目录" className="relative space-y-3 pl-4 border-l" style={{ borderColor: theme.rule }}>
            {[
              { id: 'overview', num: '00', label: '本章导语' },
              ...chapter.records.map((r, i) => ({
                id: `rec-${i}`,
                num: `0${i + 1}`,
                label: r.indexTag,
              })),
              ...(showColophon ? [{ id: 'colophon', num: '—', label: '技术与交付' }] : []),
            ].map((navItem) => {
              const isAct = activeAnchor === navItem.id
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => jumpToAnchor(navItem.id)}
                  className="relative cursor-pointer block w-full text-left py-0.5 transition-opacity hover:opacity-100"
                  style={{ opacity: isAct ? 1 : 0.45 }}
                >
                  {isAct ? (
                    <motion.span
                      layoutId="detail-toc-ridge"
                      transition={{ type: 'spring', stiffness: 460, damping: 36, mass: 0.7 }}
                      className="absolute -left-[17px] top-0.5 bottom-0.5 w-[2px]"
                      style={{ backgroundColor: '#C8552E' }}
                    />
                  ) : null}
                  <div className="flex items-baseline gap-2 text-[12.5px] leading-snug">
                    <span
                      className="font-mono-tech text-[10.5px] shrink-0"
                      style={{ color: isAct ? '#C8552E' : theme.muted }}
                    >
                      {navItem.num}
                    </span>
                    <span className={isAct ? 'font-medium text-[#141413]' : ''}>{navItem.label}</span>
                  </div>
                </button>
              )
            })}
          </nav>

          <div className="pt-4 space-y-2.5 text-[12.5px]">
            {prevChapter ? (
              <button
                type="button"
                onClick={(e) => onSelectChapter(prevChapter.id, { x: e.clientX, y: e.clientY })}
                className="cursor-pointer block text-left text-[#665E54] hover:text-[#141413] transition-colors"
              >
                ← 上一章
              </button>
            ) : null}
            {nextChapter ? (
              <button
                type="button"
                onClick={(e) => onSelectChapter(nextChapter.id, { x: e.clientX, y: e.clientY })}
                className="cursor-pointer block text-left text-[#C8552E] hover:opacity-75 transition-opacity font-medium"
              >
                → 下一章
              </button>
            ) : null}
          </div>
        </aside>

        {/* Main Reading Column */}
        <main className="xl:col-span-10 min-w-0">
          {/* ====================================================================
              BAND 2: Chapter-Native Interactive Evidence & Records
             ==================================================================== */}
          <ChapterEditorialBand
            chapter={chapter}
            registerSectionRef={registerSectionRef}
          />

          {/* ====================================================================
              BAND 3: Concise Tech Stack & Deliverables Index (Omitted on builder-craft which has dedicated Stack/Career/Contact cards, Zero Repetition!)
             ==================================================================== */}
          {showColophon ? (
            <section
              ref={(el) => {
                sectionRefs.current['colophon'] = el
              }}
              className="mt-16 pt-12 border-t grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16"
              style={{ borderColor: theme.ruleStrong }}
            >
              {[
                { label: '技术与架构要点', rows: chapter.specs.architecture },
                { label: '交付物索引', rows: chapter.specs.deliverables },
              ].map((col) => (
                <div key={col.label} className="space-y-4">
                  <div className="text-[12.5px] font-semibold tracking-[0.04em] text-[#C8552E]">
                    {col.label}
                  </div>
                  <ul className="space-y-2.5 text-[14px] leading-[1.78] text-[#48423B]">
                    {col.rows.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ) : null}

          {/* Sculpted Obsidian Next-Chapter Architectural Slab */}
          {nextChapter ? (
            <button
              type="button"
              onClick={(e) => onSelectChapter(nextChapter.id, { x: e.clientX, y: e.clientY })}
              className="group mt-16 cursor-pointer w-full text-left rounded-[28px] bg-[#11100F] text-[#F4EFE6] px-7 sm:px-10 py-8 sm:py-10 flex items-center justify-between gap-6 transition-transform duration-300 hover:-translate-y-0.5 shadow-[0_28px_70px_-24px_rgba(17,16,15,0.45)]"
            >
              <div className="space-y-2 min-w-0">
                <div className="font-mono-tech text-[11.5px] tracking-[0.1em] text-[#DFB27C]">
                  下一章 · {nextChapter.index}
                </div>
                <div className="font-archivo text-[clamp(22px,2.4vw,32px)] font-extrabold leading-tight tracking-[-0.02em]">
                  {nextChapter.title}
                </div>
                <div className="text-[13.5px] text-[#F4EFE6]/58 line-clamp-1 max-w-[58ch]">
                  {nextChapter.oneLiner}
                </div>
              </div>

              <div className="flex items-center gap-5 shrink-0">
                <span className="hidden sm:block font-display-serif italic text-[56px] leading-none text-[#DFB27C]/80">
                  {nextChapter.index}
                </span>
                <span className="w-11 h-11 rounded-full bg-[#EFEAE2]/10 group-hover:bg-[#C8552E] transition-colors flex items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-[#F4EFE6] transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ) : null}

          {/* Quiet Footer Row */}
          <footer
            className="mt-14 pt-8 border-t flex flex-wrap items-center justify-between gap-4"
            style={{ borderColor: theme.rule }}
          >
            <LowkiiSignature className="w-[62px] h-[19px]" />

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer inline-flex items-center gap-2 font-mono-tech text-[12px] text-[#665E54] hover:text-[#141413] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>返回展厅</span>
            </button>
          </footer>
        </main>
      </div>
    </motion.div>
  )
}
