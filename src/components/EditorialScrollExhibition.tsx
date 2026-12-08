import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  EDITORIAL_CHAPTERS,
  type EditorialChapter,
  type RecordMetric,
} from '../data/editorialChapters'
import { LowkiiSignature } from './LowkiiSignature'

const TOTAL_BEATS = 7 // 0 = Opening, 1..6 = 6 Chapters, 7 = 6-Col Gallery Finale

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v
}

function easeOutPow(t: number, p = 2.2): number {
  const c = clamp01(t)
  return 1 - Math.pow(1 - c, p)
}

function InlineMetric({ metric }: { metric: RecordMetric }) {
  const arrowParts = metric.value.includes('→') ? metric.value.split('→') : null
  return (
    <div className="font-display-serif text-[28px] lg:text-[34px] leading-[1.08] tracking-[-0.015em] mb-1">
      {metric.prefix ? (
        <span className="font-sans text-[18px] font-normal opacity-60 mr-0.5 align-[2px]">
          {metric.prefix}
        </span>
      ) : null}
      {arrowParts ? (
        <>
          {arrowParts[0]}
          <span className="font-sans text-[18px] font-light opacity-45 mx-1 align-[2px]">→</span>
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

/* ============================================================================
   DESKTOP STICKY BEAT 0: Opening Archival Curtain + Flying Fountain-Pen Signature
   ============================================================================ */
function OpeningCurtainLayer({
  beat,
  isActive,
  onScrollToBeat,
}: {
  beat: MotionValue<number>
  isActive: boolean
  onScrollToBeat: (targetBeat: number) => void
}) {
  // Signature scales down and flies smoothly toward top-left navbar as user starts scrolling
  const sigScale = useTransform(beat, [0, 0.56], [1, 0.27])
  const sigY = useTransform(beat, [0, 0.56], ['0vh', '-38vh'])
  const sigX = useTransform(beat, [0, 0.56], ['0vw', '-36vw'])
  const sigOpacity = useTransform(beat, [0.40, 0.58], [1, 0])

  // Opening prose lifts smoothly out before Chapter 01 sweeps up
  const proseY = useTransform(beat, [0, 0.46], [0, -54])
  const proseOpacity = useTransform(beat, [0, 0.42], [1, 0])

  return (
    <div
      className="absolute inset-0 z-[1] flex flex-col items-center justify-center px-8 lg:px-14"
      style={{
        backgroundColor: '#FAF9F5',
        color: '#141413',
        pointerEvents: isActive ? 'auto' : 'none',
      }}
    >
      {/* Subtle top hairline seam below fixed header */}
      <div
        className="pointer-events-none absolute inset-x-10 top-14 h-[1px]"
        style={{ backgroundColor: 'rgba(20, 20, 19, 0.06)' }}
      />

      <motion.div
        style={{ opacity: proseOpacity, y: proseY }}
        className="mb-7 inline-flex items-center gap-2.5 font-mono-tech text-[11.5px] tracking-[0.14em] uppercase text-[#78756E]"
      >
        <span className="text-[#C46444]">✳</span>
        <span>LOWKII · FIELD NOTES · 2025 — 2026</span>
      </motion.div>

      {/* Centerpiece Handwritten Signature — scrubs directly into Top-Left Navbar Logo */}
      <motion.div
        style={{
          scale: sigScale,
          x: sigX,
          y: sigY,
          opacity: sigOpacity,
        }}
        className="will-change-transform origin-center"
      >
        <LowkiiSignature animated className="w-[240px] sm:w-[300px] lg:w-[340px] h-auto" />
      </motion.div>

      <motion.div
        style={{ opacity: proseOpacity, y: proseY }}
        className="mt-8 text-center max-w-[740px] space-y-4"
      >
        <h1 className="font-serif-cn text-[24px] sm:text-[28px] lg:text-[31px] font-semibold tracking-[-0.015em] leading-[1.35]">
          AI 应用架构师 · FDE 团队负责人 · Agent 系统构建者
        </h1>
        <p className="text-[15px] sm:text-[16px] leading-[1.85] text-[#55534E] max-w-[54ch] mx-auto">
          过去两年横跨 3 人 C 端 AI SaaS 与 142 家 B 端企业交付，把一线系统架构、取舍与组织机制整理成六篇实录。
        </p>
      </motion.div>

      {/* Quiet bottom factual strip & scroll prompt */}
      <motion.div
        style={{ opacity: proseOpacity, borderColor: 'rgba(20, 20, 19, 0.08)' }}
        className="absolute bottom-8 inset-x-10 max-w-[1120px] mx-auto pt-4 border-t flex items-center justify-between gap-6 font-mono-tech text-[11.5px] text-[#78756E]"
      >
        <div className="flex items-center gap-6">
          <span>广深 FDE 1→9 人</span>
          <span className="opacity-35">/</span>
          <span>142 家 · 866 万 ARR</span>
          <span className="opacity-35">/</span>
          <span>5 款线上 AI SaaS</span>
        </div>

        <button
          type="button"
          onClick={() => onScrollToBeat(1)}
          className="cursor-pointer inline-flex items-center gap-2 text-[#141413] hover:opacity-65 transition-opacity"
        >
          <span>向下滚动启幕</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </div>
  )
}

/* ============================================================================
   DESKTOP STICKY BEATS 1..6: Scrubbed Alternating Paper-Curtain Chapter Stage
   ============================================================================ */
function ScrubbedChapterCurtain({
  chapter,
  chapterIdx,
  beat,
  isActive,
  onOpenChapter,
}: {
  chapter: EditorialChapter
  chapterIdx: number
  beat: MotionValue<number>
  isActive: boolean
  onOpenChapter: (slug: string) => void
}) {
  const center = chapterIdx + 1 // 1..6
  const enterStart = center - 0.72
  const enterEnd = center - 0.04
  const exitStart = center + 0.28
  const exitEnd = center + 0.96

  // 1. Scrubbed Paper Curtain Wipe (curved archival cotton sheet sweeping smoothly up from bottom)
  const clipPath = useTransform(beat, (b) => {
    if (b <= enterStart) return 'inset(100% 0% 0% 0% round 34px 34px 0px 0px)'
    if (b >= enterEnd) return 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)'
    const eased = easeOutPow((b - enterStart) / (enterEnd - enterStart), 2.15)
    const topPct = (1 - eased) * 100
    const radius = Math.round((1 - eased) * 34)
    return `inset(${topPct.toFixed(2)}% 0% 0% 0% round ${radius}px ${radius}px 0px 0px)`
  })

  // 2. Outgoing receding depth as the next paper curtain sweeps over this chapter
  const stageScale = useTransform(beat, [exitStart, exitEnd], [1, 0.955])
  const stageY = useTransform(beat, [exitStart, exitEnd], [0, -34])
  const stageOpacity = useTransform(beat, [exitStart, exitEnd], [1, 0.42])

  // 3. Three-Layer Internal Scrubbed Parallax
  const numeralY = useTransform(beat, [enterStart, center, exitEnd], [68, 0, -68])
  const copyY = useTransform(beat, [enterStart, enterEnd, exitEnd], [36, 0, -24])
  const copyOpacity = useTransform(beat, [enterStart + 0.14, enterEnd], [0, 1])

  const artY = useTransform(beat, [enterStart, center, exitEnd], [72, 0, -36])
  const artScale = useTransform(beat, [enterStart, center, exitEnd], [0.91, 1, 0.96])
  const artRotate = useTransform(beat, [enterStart, center, exitEnd], [-2.2, 0, 1.4])

  const { theme } = chapter

  return (
    <motion.section
      aria-label={`${chapter.code} ${chapter.title}`}
      style={{
        clipPath,
        zIndex: 10 + chapterIdx,
        backgroundColor: theme.bg,
        color: theme.text,
        pointerEvents: isActive ? 'auto' : 'none',
      }}
      className="absolute inset-0 will-change-[clip-path] flex items-center justify-center overflow-hidden"
    >
      {/* Top subtle paper-edge highlight seam visible during wipe */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px]"
        style={{ backgroundColor: theme.ruleStrong }}
      />

      <motion.div
        style={{
          scale: stageScale,
          y: stageY,
          opacity: stageOpacity,
        }}
        className="relative w-full max-w-[1180px] mx-auto px-8 lg:px-14 pt-12 pb-6 will-change-transform"
      >
        {/* Layer 1: Giant Background Ghost Numeral (Slow Editorial Parallax) */}
        <motion.div
          style={{ y: numeralY, color: theme.text }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-12 right-6 lg:right-14 font-display-serif italic text-[220px] xl:text-[280px] leading-none opacity-[0.045]"
        >
          {chapter.index}
        </motion.div>

        <div className="relative z-10 grid grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Layer 2: Left Editorial Column (Copy + Serif Figures + Claude Code Trace + Single CTA) */}
          <motion.div
            style={{ y: copyY, opacity: copyOpacity }}
            className="col-span-7 space-y-5 lg:space-y-6 will-change-transform"
          >
            <div
              className="inline-flex items-center gap-2.5 font-mono-tech text-[11.5px] tracking-[0.11em] uppercase"
              style={{ color: theme.accent }}
            >
              <span>✳</span>
              <span>
                {chapter.index} / 06 · {chapter.subtitle}
              </span>
            </div>

            <div className="space-y-1.5">
              <h2 className="font-serif-cn text-[34px] lg:text-[42px] xl:text-[46px] font-semibold leading-[1.18] tracking-[-0.02em] [text-wrap:balance]">
                {chapter.title}
              </h2>
              <div
                className="font-display-serif italic text-[22px] lg:text-[25px] leading-snug"
                style={{ color: theme.muted }}
              >
                {chapter.englishTitle}
              </div>
            </div>

            <p
              className="text-[15px] lg:text-[16px] leading-[1.85] max-w-[48ch]"
              style={{ color: theme.body }}
            >
              {chapter.oneLiner}
            </p>

            {/* 3-Column Headline Serif Figures */}
            <div
              className="grid grid-cols-3 gap-5 pt-4 border-t max-w-[540px]"
              style={{ borderColor: theme.rule }}
            >
              {chapter.heroFigures.map((fig) => (
                <div key={fig.label}>
                  <InlineMetric metric={fig} />
                  <div className="text-[11.5px] leading-[1.4]" style={{ color: theme.muted }}>
                    {fig.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Quiet Claude Code Monospace Dispatch Trace */}
            <div
              className="max-w-[540px] rounded-[8px] border px-4 py-2.5 font-mono-tech text-[11.5px] leading-[1.68] space-y-0.5"
              style={{
                backgroundColor: theme.terminalBg,
                borderColor: theme.terminalBorder,
              }}
            >
              <div style={{ color: theme.muted }}>
                <span style={{ color: theme.accent }}>$</span> {chapter.traceCmd}
              </div>
              {chapter.traceLines.map((line) => (
                <div key={line} className="truncate" style={{ color: theme.body }}>
                  {line}
                </div>
              ))}
            </div>

            {/* Single Clean Editorial Action */}
            <div className="pt-1 flex items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenChapter(chapter.id)}
                className="cursor-pointer inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[7px] text-[13.5px] font-medium transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: theme.text,
                  color: theme.bg,
                }}
              >
                <span>阅读本章完整实录</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <span className="font-mono-tech text-[11.5px]" style={{ color: theme.muted }}>
                内含 4 组详录与定制插画
              </span>
            </div>
          </motion.div>

          {/* Layer 3: Right Bespoke Claude Editorial Centerpiece Art Plate */}
          <motion.div
            style={{
              y: artY,
              scale: artScale,
              rotate: artRotate,
            }}
            className="col-span-5 flex flex-col items-center justify-center will-change-transform"
          >
            <img
              src={chapter.heroPlate}
              alt={chapter.heroPlateAlt}
              loading={chapterIdx <= 1 ? 'eager' : 'lazy'}
              draggable={false}
              className="block w-full max-w-[320px] lg:max-w-[400px] xl:max-w-[430px] aspect-square object-contain select-none pointer-events-none"
            />
            <div
              className="mt-4 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase"
              style={{ color: theme.muted }}
            >
              {chapter.heroPlateCaption}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  )
}

/* ============================================================================
   DESKTOP STICKY BEAT 7: Staggered Wave-Rise 6-Column Claude Gallery Wall
   ============================================================================ */
function GalleryWaveCard({
  chapter,
  idx,
  beat,
  onOpenChapter,
}: {
  chapter: EditorialChapter
  idx: number
  beat: MotionValue<number>
  onOpenChapter: (slug: string) => void
}) {
  const start = 6.34 + idx * 0.048
  const end = Math.min(6.98, start + 0.34)
  const y = useTransform(beat, [start, end], [120, 0])
  const opacity = useTransform(beat, [start, end - 0.04], [0, 1])
  const scale = useTransform(beat, [start, end], [0.94, 1])

  return (
    <motion.button
      type="button"
      onClick={() => onOpenChapter(chapter.id)}
      style={{
        y,
        opacity,
        scale,
        backgroundColor: chapter.theme.bg,
        color: chapter.theme.text,
        borderColor: chapter.theme.isDark
          ? 'rgba(255,255,255,0.08)'
          : 'rgba(20,20,19,0.10)',
      }}
      className="group cursor-pointer text-left rounded-[12px] border p-4 lg:p-5 flex flex-col justify-between h-[370px] lg:h-[420px] will-change-transform transition-transform duration-300 ease-out hover:-translate-y-1.5"
    >
      <div className="flex items-baseline justify-between gap-2">
        <span
          className="font-mono-tech text-[11px] tracking-[0.10em]"
          style={{ color: chapter.theme.accent }}
        >
          {chapter.index}
        </span>
        <span
          className="font-display-serif italic text-[13px] opacity-60"
          style={{ color: chapter.theme.text }}
        >
          {chapter.roman}
        </span>
      </div>

      <div className="my-auto py-3 flex items-center justify-center">
        <img
          src={chapter.heroPlate}
          alt={chapter.heroPlateAlt}
          loading="lazy"
          draggable={false}
          className="w-[120px] lg:w-[144px] aspect-square object-contain select-none pointer-events-none"
        />
      </div>

      <div className="space-y-1.5 pt-3 border-t" style={{ borderColor: chapter.theme.rule }}>
        <div className="font-serif-cn text-[14.5px] lg:text-[15.5px] font-semibold leading-snug">
          {chapter.title}
        </div>
        <div
          className="font-mono-tech text-[11px] truncate"
          style={{ color: chapter.theme.muted }}
        >
          {chapter.heroFigures[0].value}
          {chapter.heroFigures[0].unit ?? ''} · {chapter.heroFigures[1].value}
          {chapter.heroFigures[1].unit ?? ''}
        </div>
      </div>
    </motion.button>
  )
}

function GalleryWallCurtain({
  beat,
  isActive,
  onOpenChapter,
}: {
  beat: MotionValue<number>
  isActive: boolean
  onOpenChapter: (slug: string) => void
}) {
  const enterStart = 6.26
  const enterEnd = 6.86

  const clipPath = useTransform(beat, (b) => {
    if (b <= enterStart) return 'inset(100% 0% 0% 0% round 34px 34px 0px 0px)'
    if (b >= enterEnd) return 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)'
    const eased = easeOutPow((b - enterStart) / (enterEnd - enterStart), 2.1)
    const topPct = (1 - eased) * 100
    const radius = Math.round((1 - eased) * 34)
    return `inset(${topPct.toFixed(2)}% 0% 0% 0% round ${radius}px ${radius}px 0px 0px)`
  })

  const headerOpacity = useTransform(beat, [6.42, 6.84], [0, 1])
  const headerY = useTransform(beat, [6.42, 6.84], [24, 0])

  return (
    <motion.section
      aria-label="全六章总览目录"
      style={{
        clipPath,
        zIndex: 20,
        backgroundColor: '#FAF9F5',
        color: '#141413',
        pointerEvents: isActive ? 'auto' : 'none',
      }}
      className="absolute inset-0 will-change-[clip-path] flex flex-col justify-between pl-8 pr-16 lg:pl-14 lg:pr-24 pt-20 pb-8 overflow-hidden"
    >
      <div className="max-w-[1160px] w-full mx-auto flex-1 flex flex-col justify-center">
        <motion.div
          style={{ opacity: headerOpacity, y: headerY }}
          className="flex items-end justify-between gap-6 mb-7"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#C46444] mb-2">
              <span>✳</span>
              <span>FIELD NOTES CATALOGUE · 01 — 06</span>
            </div>
            <h2 className="font-serif-cn text-[28px] lg:text-[34px] font-semibold tracking-[-0.015em]">
              六章工程实录总览
            </h2>
          </div>
          <p className="text-[13.5px] text-[#78756E]">
            点击任意一幅展板，直接进入该章完整图文交付实录
          </p>
        </motion.div>

        {/* 6-Column Staggered Wave-Rise Exhibition Strip */}
        <div className="grid grid-cols-3 xl:grid-cols-6 gap-3.5 lg:gap-4">
          {EDITORIAL_CHAPTERS.map((chapter, idx) => (
            <GalleryWaveCard
              key={chapter.id}
              chapter={chapter}
              idx={idx}
              beat={beat}
              onOpenChapter={onOpenChapter}
            />
          ))}
        </div>
      </div>

      {/* Quiet Editorial Footer Colophon */}
      <footer
        className="max-w-[1160px] w-full mx-auto pt-5 border-t flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11.5px] text-[#78756E]"
        style={{ borderColor: 'rgba(20, 20, 19, 0.10)' }}
      >
        <div>Lowkii · 深圳 · 2 家公司 · 25 项可核对一线交付实录</div>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="https://resume.exonflow.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#141413] hover:opacity-65 transition-opacity"
          >
            <span>经典单栏简历</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/llms.txt"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#141413] hover:opacity-65 transition-opacity"
          >
            <span>/llms.txt</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://github.com/sup-lh"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#141413] hover:opacity-65 transition-opacity"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="mailto:suplin00001@gmail.com"
            className="text-[#141413] hover:opacity-65 transition-opacity"
          >
            suplin00001@gmail.com
          </a>
        </div>
      </footer>
    </motion.section>
  )
}

/* ============================================================================
   MAIN COMPONENT: Desktop Scrubbed Sticky Theater + Mobile Clean Vertical Flow
   ============================================================================ */
interface EditorialScrollExhibitionProps {
  detailOpen: boolean
  onOpenChapter: (slug: string) => void
  onScrollToBeatRef?: (fn: (beat: number) => void) => void
}

export function EditorialScrollExhibition({
  detailOpen,
  onOpenChapter,
  onScrollToBeatRef,
}: EditorialScrollExhibitionProps) {
  const runwayRef = useRef<HTMLDivElement>(null)
  const [activeBeat, setActiveBeat] = useState(0)
  const [navIsDark, setNavIsDark] = useState(false)
  const [navSigVisible, setNavSigVisible] = useState(false)

  const isQaMode =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('qa') === '1'

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  })

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 175,
    damping: 29,
    mass: 0.42,
  })

  const effectiveProgress = isQaMode ? scrollYProgress : springProgress
  const beat = useTransform(effectiveProgress, [0, 1], [0, TOTAL_BEATS])

  useMotionValueEvent(beat, 'change', (b) => {
    const rounded = Math.max(0, Math.min(TOTAL_BEATS, Math.round(b)))
    if (rounded !== activeBeat) setActiveBeat(rounded)

    const showNavSig = b >= 0.44
    if (showNavSig !== navSigVisible) setNavSigVisible(showNavSig)

    // Determine exact paper polarity directly underneath the top navbar (y ~ 28px)
    // A chapter curtain covers the top navbar once its top edge reaches ~95% up (b >= center - 0.14)
    let dark = false
    for (let i = 0; i < EDITORIAL_CHAPTERS.length; i++) {
      const center = i + 1
      if (b >= center - 0.16) {
        dark = EDITORIAL_CHAPTERS[i].theme.isDark
      }
    }
    if (b >= 6.80) dark = false
    if (dark !== navIsDark) setNavIsDark(dark)
  })

  const scrollToBeat = (targetBeat: number) => {
    const el = runwayRef.current
    if (!el) return
    const maxScroll = el.offsetHeight - window.innerHeight
    const targetY = (Math.max(0, Math.min(TOTAL_BEATS, targetBeat)) / TOTAL_BEATS) * maxScroll
    window.scrollTo({
      top: targetY,
      behavior: isQaMode ? 'instant' : 'smooth',
    })
  }

  useEffect(() => {
    onScrollToBeatRef?.(scrollToBeat)
  }, [onScrollToBeatRef])

  const activeChapter =
    activeBeat >= 1 && activeBeat <= 6 ? EDITORIAL_CHAPTERS[activeBeat - 1] : null

  return (
    <>
      {/* ====================================================================
          PERSISTENT MINIMAL EDITORIAL TOP BAR (Adapts seamlessly Light <-> Dark)
         ==================================================================== */}
      {!detailOpen ? (
        <header
          className="hidden md:flex fixed top-0 inset-x-0 z-30 h-14 px-8 lg:px-10 items-center justify-between transition-colors duration-300"
          style={{
            color: navIsDark ? '#F2EFE6' : '#141413',
          }}
        >
          <button
            type="button"
            onClick={() => scrollToBeat(0)}
            aria-label="回到开场顶部"
            className="cursor-pointer inline-flex items-center py-1 transition-opacity duration-300 hover:opacity-70"
            style={{
              opacity: navSigVisible ? 1 : 0,
              pointerEvents: navSigVisible ? 'auto' : 'none',
            }}
          >
            <LowkiiSignature className="w-[70px] h-[21px]" />
          </button>

          {/* Subtle Claude Code center beat indicator on desktop */}
          <div
            className="hidden md:flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.09em] uppercase transition-opacity duration-300"
            style={{
              opacity: activeChapter ? 0.65 : 0,
            }}
          >
            <span style={{ color: activeChapter?.theme.accent ?? '#C46444' }}>✳</span>
            <span>
              {activeChapter ? `${activeChapter.code} · ${activeChapter.englishTitle}` : ''}
            </span>
          </div>

          <nav className="flex items-center gap-4 sm:gap-6 font-mono-tech text-[11.5px] tracking-[0.06em]">
            <button
              type="button"
              onClick={() => scrollToBeat(TOTAL_BEATS)}
              className="hidden md:inline-flex cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
            >
              [ 目录 ]
            </button>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              [ /LLMS.TXT ]
            </a>
            <a
              href="https://resume.exonflow.com"
              target="_blank"
              rel="noreferrer"
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              [ 经典简历 ]
            </a>
          </nav>
        </header>
      ) : null}

      {/* ====================================================================
          DESKTOP RIGHT-EDGE WHISPER PROGRESS RULER (Claude Code Rhythm)
         ==================================================================== */}
      {!detailOpen ? (
        <aside
          aria-label="章节滚动刻度"
          className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 transition-colors duration-300"
          style={{ color: navIsDark ? '#F2EFE6' : '#141413' }}
        >
          {[
            { beat: 0, label: '✳' },
            ...EDITORIAL_CHAPTERS.map((c, idx) => ({ beat: idx + 1, label: c.index })),
            { beat: TOTAL_BEATS, label: 'ALL' },
          ].map((stop) => {
            const isCurrent = activeBeat === stop.beat
            return (
              <button
                key={stop.label}
                type="button"
                onClick={() => scrollToBeat(stop.beat)}
                className="cursor-pointer group flex items-center gap-2 py-0.5"
                aria-label={`跳至第 ${stop.label} 节`}
              >
                <span
                  className="font-mono-tech text-[10px] tracking-[0.08em] transition-opacity duration-200"
                  style={{ opacity: isCurrent ? 0.92 : 0.34 }}
                >
                  {stop.label}
                </span>
                <span
                  className="block h-[1.5px] transition-all duration-300"
                  style={{
                    width: isCurrent ? '22px' : '8px',
                    backgroundColor: isCurrent
                      ? activeChapter?.theme.accent ?? '#C46444'
                      : 'currentColor',
                    opacity: isCurrent ? 1 : 0.3,
                  }}
                />
              </button>
            )
          })}
        </aside>
      ) : null}

      {/* ====================================================================
          DESKTOP & TABLET (>= 768px): 800vh SCRUBBED STICKY CINEMA STAGE
         ==================================================================== */}
      <div ref={runwayRef} className="hidden md:block relative w-full h-[800svh]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <OpeningCurtainLayer
            beat={beat}
            isActive={activeBeat === 0}
            onScrollToBeat={scrollToBeat}
          />

          {EDITORIAL_CHAPTERS.map((chapter, idx) => (
            <ScrubbedChapterCurtain
              key={chapter.id}
              chapter={chapter}
              chapterIdx={idx}
              beat={beat}
              isActive={activeBeat === idx + 1}
              onOpenChapter={onOpenChapter}
            />
          ))}

          <GalleryWallCurtain
            beat={beat}
            isActive={activeBeat === TOTAL_BEATS}
            onOpenChapter={onOpenChapter}
          />
        </div>
      </div>

      {/* ====================================================================
          MOBILE (< 768px): Clean Editorial Vertical Rhythm (Zero Clipping)
         ==================================================================== */}
      <div className="md:hidden w-full">
        {/* Mobile Opening */}
        <section className="min-h-[88svh] bg-[#FAF9F5] text-[#141413] px-6 pt-6 pb-14 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#78756E]">
            <span>LOWKII · 2025—2026</span>
            <div className="flex items-center gap-4">
              <a href="/llms.txt" target="_blank" rel="noreferrer" className="text-[#141413]">
                [ /LLMS.TXT ]
              </a>
              <a href="https://resume.exonflow.com" target="_blank" rel="noreferrer" className="text-[#141413]">
                [ 经典简历 ]
              </a>
            </div>
          </div>

          <div className="my-auto py-12 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.12em] text-[#78756E] mb-6">
              <span className="text-[#C46444]">✳</span>
              <span>LOWKII · FIELD NOTES</span>
            </div>
            <LowkiiSignature animated className="w-[210px] h-auto mb-7" />
            <h1 className="font-serif-cn text-[23px] font-semibold leading-[1.35] mb-3">
              AI 应用架构师 · FDE 负责人
            </h1>
            <p className="text-[14.5px] leading-[1.82] text-[#55534E] max-w-[34ch]">
              两年横跨 3 人 C 端 AI SaaS 与 142 家 B 端企业交付，把一线系统架构、取舍与组织机制整理成六篇实录。
            </p>
          </div>

          <div className="pt-4 border-t border-black/10 flex items-center justify-between font-mono-tech text-[11px] text-[#78756E]">
            <span>6 章实录 · 25 项交付</span>
            <span className="text-[#141413]">下滑浏览 ↓</span>
          </div>
        </section>

        {/* Mobile 6 Alternating Light/Dark Chapters */}
        {EDITORIAL_CHAPTERS.map((chapter) => (
          <motion.section
            key={`mob-${chapter.id}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              backgroundColor: chapter.theme.bg,
              color: chapter.theme.text,
            }}
            className="px-6 py-16 space-y-6"
          >
            <div
              className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.10em] uppercase"
              style={{ color: chapter.theme.accent }}
            >
              <span>✳</span>
              <span>
                {chapter.index} / 06 · {chapter.code}
              </span>
            </div>

            <div className="flex justify-center py-2">
              <img
                src={chapter.heroPlate}
                alt={chapter.heroPlateAlt}
                loading="lazy"
                className="w-[220px] aspect-square object-contain select-none pointer-events-none"
              />
            </div>

            <h2 className="font-serif-cn text-[26px] font-semibold leading-[1.28]">
              {chapter.title}
            </h2>

            <p className="text-[14.5px] leading-[1.82]" style={{ color: chapter.theme.body }}>
              {chapter.oneLiner}
            </p>

            <div
              className="grid grid-cols-3 gap-3 pt-4 border-t"
              style={{ borderColor: chapter.theme.rule }}
            >
              {chapter.heroFigures.map((fig) => {
                const arrowParts = fig.value.includes('→') ? fig.value.split('→') : null
                return (
                  <div key={fig.label}>
                    <div className="font-display-serif text-[23px] leading-tight">
                      {arrowParts ? (
                        <>
                          {arrowParts[0]}
                          <span className="font-sans text-[14px] font-light opacity-50 mx-0.5">→</span>
                          {arrowParts[1]}
                        </>
                      ) : (
                        fig.value
                      )}
                      {fig.unit ? <span className="font-sans text-[12px] ml-0.5">{fig.unit}</span> : null}
                    </div>
                    <div className="text-[11px] leading-[1.35]" style={{ color: chapter.theme.muted }}>
                      {fig.label}
                    </div>
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenChapter(chapter.id)}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-[7px] text-[13.5px] font-medium"
              style={{
                backgroundColor: chapter.theme.text,
                color: chapter.theme.bg,
              }}
            >
              <span>阅读本章完整实录</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.section>
        ))}

        {/* Mobile Footer */}
        <footer className="bg-[#FAF9F5] text-[#141413] px-6 py-10 border-t border-black/10 space-y-4 font-mono-tech text-[12px]">
          <LowkiiSignature className="w-[68px] h-[21px]" />
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[#55534E]">
            <a href="https://resume.exonflow.com" target="_blank" rel="noreferrer">
              经典单栏简历
            </a>
            <a href="/llms.txt" target="_blank" rel="noreferrer">
              /llms.txt
            </a>
            <a href="https://github.com/sup-lh" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="mailto:suplin00001@gmail.com">suplin00001@gmail.com</a>
          </div>
        </footer>
      </div>
    </>
  )
}
