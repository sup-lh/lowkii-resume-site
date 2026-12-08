import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  EDITORIAL_CHAPTERS,
  type EditorialChapter,
  type RecordMetric,
} from '../data/editorialChapters'
import { LowkiiSignature } from './LowkiiSignature'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

function MetricValue({ metric }: { metric: RecordMetric }) {
  const arrowParts = metric.value.includes('→') ? metric.value.split('→') : null
  return (
    <div className="font-display-serif text-[28px] sm:text-[32px] leading-[1.1] tracking-[-0.01em] mb-1">
      {metric.prefix ? (
        <span className="font-sans text-[18px] font-normal opacity-65 mr-0.5 align-[2px]">
          {metric.prefix}
        </span>
      ) : null}
      {arrowParts ? (
        <>
          {arrowParts[0]}
          <span className="font-sans text-[17px] font-light opacity-45 mx-1 align-[2px]">→</span>
          {arrowParts[1]}
        </>
      ) : (
        metric.value
      )}
      {metric.unit ? (
        <span className="font-sans text-[13.5px] font-medium opacity-75 ml-0.5">
          {metric.unit}
        </span>
      ) : null}
    </div>
  )
}

interface EditorialDetailViewProps {
  chapter: EditorialChapter
  onClose: () => void
  onSelectChapter: (slug: string) => void
}

export function EditorialDetailView({
  chapter,
  onClose,
  onSelectChapter,
}: EditorialDetailViewProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const [activeAnchor, setActiveAnchor] = useState<string>('overview')
  const [readProgress, setReadProgress] = useState(0)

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

  // Track smooth native scroll position & active reading anchor
  const handleScroll = () => {
    const el = scrollerRef.current
    if (!el) return
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight)
    setReadProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)))

    const probeY = el.scrollTop + 210
    const orderedIds = ['overview', 'rec-0', 'rec-1', 'rec-2', 'rec-3', 'colophon']
    let current = 'overview'
    for (const id of orderedIds) {
      const target = sectionRefs.current[id]
      if (target && target.offsetTop <= probeY) {
        current = id
      }
    }
    setActiveAnchor(current)
  }

  const jumpToAnchor = (id: string) => {
    const scroller = scrollerRef.current
    const target = sectionRefs.current[id]
    if (!scroller || !target) return
    scroller.scrollTo({
      top: Math.max(0, target.offsetTop - 80),
      behavior: 'smooth',
    })
  }

  return (
    <motion.div
      key={`detail-${chapter.id}`}
      ref={scrollerRef}
      onScroll={handleScroll}
      data-detail-scroller="true"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
      className="fixed inset-0 z-40 overflow-y-auto overscroll-y-contain"
      style={{
        backgroundColor: theme.bg,
        backgroundImage: theme.paperWash,
        color: theme.text,
      }}
    >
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
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer inline-flex items-center gap-2 text-[13px] transition-opacity hover:opacity-65"
            style={{ color: theme.text }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回展厅</span>
            <span className="hidden sm:inline font-mono-tech text-[11px] opacity-50 ml-1">
              [ESC]
            </span>
          </button>

          <div
            className="hidden md:flex items-center gap-2 font-mono-tech text-[11.5px] tracking-[0.06em]"
            style={{ color: theme.muted }}
          >
            <span style={{ color: theme.accent }}>✳</span>
            <span>{chapter.code}</span>
            <span className="opacity-40">/</span>
            <span style={{ color: theme.text }}>{chapter.title}</span>
          </div>

          <div className="flex items-center gap-1">
            {EDITORIAL_CHAPTERS.map((c) => {
              const active = c.id === chapter.id
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectChapter(c.id)}
                  aria-label={`切换到 ${c.code} ${c.title}`}
                  className="cursor-pointer font-mono-tech text-[11px] px-2 py-1 rounded transition-opacity hover:opacity-100"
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
          Left Sticky Margin TOC (xl) + Right Editorial Reading Measure
         ======================================================================== */}
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 pb-28 xl:grid xl:grid-cols-12 xl:gap-12 items-start">
        {/* Left Sticky Reading Margin Rail (xl only — clean architectural index) */}
        <aside className="hidden xl:block xl:col-span-2 sticky top-24 pt-2 space-y-8">
          <div className="space-y-1">
            <div
              className="font-display-serif italic text-[42px] leading-none"
              style={{ color: theme.accent }}
            >
              {chapter.index}
            </div>
            <div
              className="font-mono-tech text-[10.5px] tracking-[0.12em] uppercase"
              style={{ color: theme.muted }}
            >
              {chapter.code} · VOL.{chapter.roman}
            </div>
          </div>

          <nav aria-label="本章阅读目录" className="space-y-2.5 border-l pl-3.5" style={{ borderColor: theme.rule }}>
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
                  className="cursor-pointer block w-full text-left py-0.5 transition-opacity hover:opacity-100"
                  style={{ opacity: isAct ? 1 : 0.48 }}
                >
                  <div className="flex items-baseline gap-2 text-[12px] leading-snug">
                    <span
                      className="font-mono-tech text-[10.5px] shrink-0"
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

          <div className="pt-4 border-t space-y-2 font-mono-tech text-[11px]" style={{ borderColor: theme.rule }}>
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChapter.id)}
                className="cursor-pointer block text-left opacity-60 hover:opacity-100 transition-opacity"
              >
                ← {prevChapter.code}
              </button>
            ) : null}
            {nextChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChapter.id)}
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
            <div className="pb-8 sm:pb-10 border-b space-y-3" style={{ borderColor: theme.rule }}>
              <div
                className="inline-flex items-center gap-2.5 font-mono-tech text-[11.5px] tracking-[0.11em] uppercase"
                style={{ color: theme.accent }}
              >
                <span>✳</span>
                <span>
                  {chapter.code} · {chapter.subtitle}
                </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 md:gap-8">
                <h1 className="font-serif-cn text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.16] tracking-[-0.02em] [text-wrap:balance]">
                  {chapter.title}
                </h1>
                <div
                  className="font-display-serif italic text-[22px] sm:text-[26px] shrink-0"
                  style={{ color: theme.muted }}
                >
                  {chapter.englishTitle}
                </div>
              </div>
            </div>

            {/* Asymmetric 7/5 Dossier: Left Prose + KPIs | Right Claude Code Trace + Quick-Jump Index */}
            <div className="pt-8 sm:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-8">
                <p
                  className="text-[16px] sm:text-[17px] leading-[1.9]"
                  style={{ color: theme.body }}
                >
                  {chapter.longDescription}
                </p>

                <div
                  className="grid grid-cols-3 gap-5 pt-6 border-t"
                  style={{ borderColor: theme.rule }}
                >
                  {chapter.heroFigures.map((fig) => (
                    <div key={fig.label}>
                      <MetricValue metric={fig} />
                      <div className="text-[12px] leading-[1.45]" style={{ color: theme.muted }}>
                        {fig.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Authentic Claude Code Dispatch + 4-Item Quick-Jump Ledger */}
              <div className="lg:col-span-5 space-y-6">
                <div
                  className="rounded-[9px] border px-4 py-3.5 font-mono-tech text-[11.5px] leading-[1.72] space-y-1"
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
                      className="cursor-pointer w-full py-2.5 flex items-center justify-between gap-3 text-left text-[13px] transition-opacity hover:opacity-65"
                      style={{ borderColor: theme.rule }}
                    >
                      <span className="flex items-baseline gap-2.5 min-w-0">
                        <span
                          className="font-mono-tech text-[11px] shrink-0"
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
              BAND 2: 4 Alternating Handcrafted Editorial Plates
              All 4 illustrations appear FRESH here (Zero duplicate, Zero SVG, Zero hover)
             ==================================================================== */}
          <section data-band="editorial-records" className="pt-12 sm:pt-16" aria-label="关键交付记录">
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <h2 className="font-serif-cn text-[20px] sm:text-[22px] font-semibold tracking-[-0.01em]">
                关键交付记录
              </h2>
              <span className="text-[12.5px] tracking-[0.03em]" style={{ color: theme.muted }}>
                四组一线实录 · 真实可核对指标
              </span>
            </div>

            <div className="flex flex-col">
              {chapter.records.map((item, rIdx) => {
                const isReversed = rIdx % 2 === 1
                return (
                  <motion.article
                    key={item.heading}
                    ref={(el) => {
                      sectionRefs.current[`rec-${rIdx}`] = el
                    }}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
                    className={`grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center py-14 sm:py-18 lg:py-20 ${
                      rIdx < chapter.records.length - 1 ? 'border-b' : ''
                    }`}
                    style={{ borderColor: theme.rule }}
                  >
                    {/* Copy Column (7 cols — generous reading rhythm) */}
                    <div
                      className={`md:col-span-7 max-w-[520px] ${
                        isReversed ? 'md:order-2 md:pl-4' : 'md:order-1'
                      }`}
                    >
                      <div className="inline-flex items-center gap-2.5 text-[12.5px] mb-3.5">
                        <span
                          className="font-mono-tech tracking-[0.08em] font-medium"
                          style={{ color: theme.accent }}
                        >
                          0{rIdx + 1}
                        </span>
                        <span style={{ color: theme.muted }}>{item.indexTag}</span>
                      </div>

                      <h3 className="font-serif-cn text-[24px] sm:text-[27px] lg:text-[30px] font-semibold leading-[1.3] tracking-[-0.015em] mb-4 [text-wrap:balance]">
                        {item.heading}
                      </h3>

                      <p className="text-[15px] leading-[1.88] mb-7" style={{ color: theme.body }}>
                        {item.body}
                      </p>

                      <div
                        className="flex flex-wrap gap-x-7 gap-y-4 pt-5 border-t"
                        style={{ borderColor: theme.rule }}
                      >
                        {item.metrics.map((m) => (
                          <div key={`${item.heading}-${m.label}`} className="min-w-[92px]">
                            <MetricValue metric={m} />
                            <div
                              className="text-[12px] leading-[1.4]"
                              style={{ color: theme.muted }}
                            >
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Visual Plate Column (5 cols — quiet museum watermark numeral + zero-box transparent WebP) */}
                    <div
                      className={`md:col-span-5 relative flex items-center justify-center py-4 ${
                        isReversed ? 'md:order-1' : 'md:order-2'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute -top-2 right-2 font-display-serif italic text-[84px] leading-none opacity-[0.06]"
                        style={{ color: theme.text }}
                      >
                        0{rIdx + 1}
                      </span>
                      <img
                        src={item.illustration}
                        alt={item.illustrationAlt}
                        loading={rIdx < 2 ? 'eager' : 'lazy'}
                        draggable={false}
                        className="relative z-10 block w-full max-w-[240px] sm:max-w-[285px] lg:max-w-[320px] aspect-square object-contain select-none pointer-events-none"
                      />
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </section>

          {/* ====================================================================
              BAND 3: Architectural Spec Ledger + Visual Next-Chapter Color Banner
             ==================================================================== */}
          <section
            ref={(el) => {
              sectionRefs.current['colophon'] = el
            }}
            className="mt-6 pt-12 border-t grid grid-cols-1 md:grid-cols-3 gap-10"
            style={{ borderColor: theme.ruleStrong }}
          >
            {[
              { label: '架构机制 · ARCHITECTURE', rows: chapter.specs.architecture },
              { label: '关键实绩 · METRICS', rows: chapter.specs.metrics },
              { label: '交付沉淀 · DELIVERABLES', rows: chapter.specs.deliverables },
            ].map((col) => (
              <div key={col.label}>
                <div
                  className="font-mono-tech text-[11px] tracking-[0.10em] uppercase mb-4"
                  style={{ color: theme.muted }}
                >
                  {col.label}
                </div>
                <ul
                  className="space-y-2.5 text-[14px] leading-[1.68]"
                  style={{ color: theme.body }}
                >
                  {col.rows.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Visual Next-Chapter Swatch Preview Card (Feels like turning into the next paper world) */}
          {nextChapter ? (
            <button
              type="button"
              onClick={() => onSelectChapter(nextChapter.id)}
              style={{
                backgroundColor: nextChapter.theme.bg,
                color: nextChapter.theme.text,
                borderColor: nextChapter.theme.rule,
              }}
              className="mt-14 cursor-pointer w-full text-left rounded-[12px] border px-6 sm:px-8 py-6 flex items-center justify-between gap-6 transition-transform duration-300 ease-out hover:-translate-y-0.5"
            >
              <div className="space-y-1.5 min-w-0">
                <div
                  className="font-mono-tech text-[11px] tracking-[0.12em] uppercase"
                  style={{ color: nextChapter.theme.accent }}
                >
                  NEXT CHAPTER · {nextChapter.code}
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
                <ArrowRight className="w-5 h-5 opacity-75" />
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
