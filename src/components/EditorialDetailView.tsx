import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  EDITORIAL_CHAPTERS,
  type EditorialChapter,
  type RecordMetric,
} from '../data/editorialChapters'
import { LowkiiSignature } from './LowkiiSignature'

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
          <span className="font-sans text-[17px] font-light opacity-45 mx-1 align-[2px]">
            →
          </span>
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
  const { theme } = chapter

  const currentIdx = EDITORIAL_CHAPTERS.findIndex((c) => c.id === chapter.id)
  const prevChapter = currentIdx > 0 ? EDITORIAL_CHAPTERS[currentIdx - 1] : null
  const nextChapter =
    currentIdx < EDITORIAL_CHAPTERS.length - 1 ? EDITORIAL_CHAPTERS[currentIdx + 1] : null

  useEffect(() => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = 0
    }
  }, [chapter.id])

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

  return (
    <motion.div
      key={`detail-${chapter.id}`}
      ref={scrollerRef}
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 28 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 overflow-y-auto overscroll-contain"
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
      }}
    >
      {/* Sticky Minimal Top Navigation */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: theme.isDark
            ? `${theme.bg}E6`
            : `${theme.bg}EB`,
          borderColor: theme.rule,
        }}
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer inline-flex items-center gap-2 text-[13px] transition-opacity hover:opacity-65"
            style={{ color: theme.text }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回滚动展厅</span>
            <span
              className="hidden sm:inline font-mono-tech text-[11px] opacity-50 ml-1"
            >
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

          <div className="flex items-center gap-1.5">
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
                    opacity: active ? 1 : 0.62,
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

      <main className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 pb-28">
        {/* ========================================================================
            BAND 1: Unified Claude Editorial Chapter Opening (Zero 3D, Seamless Paper)
           ======================================================================== */}
        <section
          className="pt-14 sm:pt-20 pb-16 sm:pb-20 border-b grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
          style={{ borderColor: theme.rule }}
        >
          <div className="lg:col-span-7 space-y-6">
            <div
              className="inline-flex items-center gap-2.5 font-mono-tech text-[12px] tracking-[0.10em] uppercase"
              style={{ color: theme.accent }}
            >
              <span>✳</span>
              <span>
                {chapter.code} · {chapter.subtitle}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="font-serif-cn text-[34px] sm:text-[44px] lg:text-[48px] font-semibold leading-[1.18] tracking-[-0.02em] [text-wrap:balance]">
                {chapter.title}
              </h1>
              <div
                className="font-display-serif italic text-[22px] sm:text-[26px] leading-tight"
                style={{ color: theme.muted }}
              >
                {chapter.englishTitle}
              </div>
            </div>

            <p
              className="text-[15.5px] sm:text-[16.5px] leading-[1.88] max-w-[56ch]"
              style={{ color: theme.body }}
            >
              {chapter.longDescription}
            </p>

            {/* Headline 3-Column Metrics */}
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

            {/* Quiet Claude Code Terminal Trace */}
            <div
              className="rounded-[8px] border px-4 py-3 font-mono-tech text-[11.5px] sm:text-[12px] leading-[1.7] space-y-0.5"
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
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <img
              src={chapter.heroPlate}
              alt={chapter.heroPlateAlt}
              draggable={false}
              className="block w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[390px] aspect-square object-contain select-none pointer-events-none"
            />
            <div
              className="mt-3 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase"
              style={{ color: theme.muted }}
            >
              {chapter.heroPlateCaption}
            </div>
          </div>
        </section>

        {/* ========================================================================
            BAND 2: 4 Alternating 2-Column Editorial Records (Zero SVG · Zero Hover)
           ======================================================================== */}
        <section
          data-band="editorial-records"
          className="pt-14 sm:pt-18"
          aria-label="关键交付记录"
        >
          <div className="flex items-baseline justify-between gap-4 mb-2">
            <h2 className="font-serif-cn text-[20px] sm:text-[22px] font-semibold tracking-[-0.01em]">
              关键交付记录
            </h2>
            <span
              className="text-[12.5px] tracking-[0.03em]"
              style={{ color: theme.muted }}
            >
              四组一线实录 · 真实可核对指标
            </span>
          </div>

          <div className="flex flex-col">
            {chapter.records.map((item, rIdx) => {
              const isReversed = rIdx % 2 === 1
              return (
                <article
                  key={item.heading}
                  className={`grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-center py-14 sm:py-18 lg:py-20 ${
                    rIdx < chapter.records.length - 1 ? 'border-b' : ''
                  }`}
                  style={{ borderColor: theme.rule }}
                >
                  <div className={`max-w-[490px] ${isReversed ? 'md:order-2' : 'md:order-1'}`}>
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

                    <p
                      className="text-[15px] leading-[1.88] mb-7"
                      style={{ color: theme.body }}
                    >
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

                  <div
                    className={`flex items-center justify-center py-2 ${
                      isReversed ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <img
                      src={item.illustration}
                      alt={item.illustrationAlt}
                      loading={rIdx < 2 ? 'eager' : 'lazy'}
                      draggable={false}
                      className="block w-full max-w-[250px] sm:max-w-[300px] lg:max-w-[356px] aspect-square object-contain select-none pointer-events-none"
                    />
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* ========================================================================
            BAND 3: Quiet 3-Column Colophon Ledger + Next/Prev Navigation
           ======================================================================== */}
        <section
          className="mt-8 pt-12 border-t grid grid-cols-1 md:grid-cols-3 gap-10"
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
              <ul className="space-y-2.5 text-[14px] leading-[1.68]" style={{ color: theme.body }}>
                {col.rows.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Bottom Chapter Continuity Bar */}
        <footer
          className="mt-16 pt-8 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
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

          <div className="flex flex-wrap items-center gap-5">
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChapter.id)}
                className="cursor-pointer inline-flex items-center gap-2 text-[13.5px] opacity-75 hover:opacity-100 transition-opacity"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>
                  {prevChapter.code} {prevChapter.title}
                </span>
              </button>
            ) : null}

            {nextChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChapter.id)}
                className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-[6px] text-[13.5px] font-medium transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: theme.text,
                  color: theme.bg,
                }}
              >
                <span>
                  下一章 · {nextChapter.code} {nextChapter.title}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-[6px] text-[13.5px] font-medium transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: theme.text,
                  color: theme.bg,
                }}
              >
                <span>返回六章展厅</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </footer>
      </main>
    </motion.div>
  )
}
