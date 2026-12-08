import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  EDITORIAL_CHAPTERS,
  type EditorialChapter,
  type RecordMetric,
} from '../data/editorialChapters'
import { LowkiiSignature } from './LowkiiSignature'

const TOTAL_BEATS = 7 // 0 = Opening, 1..6 = 6 Chapters, 7 = 6-Col Gallery Wall
const EASE_CURTAIN: [number, number, number, number] = [0.22, 1, 0.36, 1]
const CURTAIN_DURATION = 0.68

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
   BEAT 0: Opening Archival Curtain + Handwritten Fountain-Pen Signature
   ============================================================================ */
function OpeningSlide({
  onGoNext,
  playSignature,
}: {
  onGoNext: () => void
  playSignature: boolean
}) {
  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center px-8 lg:px-14"
      style={{ backgroundColor: '#FAF9F5', color: '#141413' }}
    >
      <div
        className="pointer-events-none absolute inset-x-10 top-14 h-[1px]"
        style={{ backgroundColor: 'rgba(20, 20, 19, 0.06)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.08, ease: EASE_CURTAIN }}
        className="mb-7 inline-flex items-center gap-2.5 font-mono-tech text-[11.5px] tracking-[0.14em] uppercase text-[#78756E]"
      >
        <span className="text-[#C46444]">✳</span>
        <span>LOWKII · FIELD NOTES · 2025 — 2026</span>
      </motion.div>

      <LowkiiSignature
        animated={playSignature}
        className="w-[240px] sm:w-[300px] lg:w-[340px] h-auto"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.16, ease: EASE_CURTAIN }}
        className="mt-8 text-center max-w-[740px] space-y-4"
      >
        <h1 className="font-serif-cn text-[24px] sm:text-[28px] lg:text-[31px] font-semibold tracking-[-0.015em] leading-[1.35]">
          AI 应用架构师 · FDE 团队负责人 · Agent 系统构建者
        </h1>
        <p className="text-[15px] sm:text-[16px] leading-[1.85] text-[#55534E] max-w-[54ch] mx-auto">
          过去两年横跨 3 人 C 端 AI SaaS 与 142 家 B 端企业交付，把一线系统架构、取舍与组织机制整理成六篇实录。
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.28, ease: EASE_CURTAIN }}
        style={{ borderColor: 'rgba(20, 20, 19, 0.08)' }}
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
          onClick={onGoNext}
          className="cursor-pointer inline-flex items-center gap-2 text-[#141413] hover:opacity-65 transition-opacity"
        >
          <span>轻滚一下启幕</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </div>
  )
}

/* ============================================================================
   BEATS 1..6: Full-Commitment Chapter Paper Stage (Zero Half-States)
   ============================================================================ */
function ChapterSlide({
  chapter,
  onOpenChapter,
}: {
  chapter: EditorialChapter
  onOpenChapter: (slug: string) => void
}) {
  const { theme } = chapter

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        backgroundImage: theme.paperWash,
        color: theme.text,
      }}
    >
      {/* Subtle curated chapter pigment spine strip on far left edge */}
      <div
        className="pointer-events-none absolute left-0 inset-y-0 w-[3px]"
        style={{ backgroundColor: theme.accent, opacity: 0.55 }}
      />
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px]"
        style={{ backgroundColor: theme.ruleStrong }}
      />

      <div className="relative w-full max-w-[1180px] mx-auto pl-8 pr-16 lg:pl-14 lg:pr-24 pt-12 pb-6">
        {/* Background Giant Ghost Numeral */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 0.045, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: EASE_CURTAIN }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-12 right-12 lg:right-20 font-display-serif italic text-[220px] xl:text-[280px] leading-none"
          style={{ color: theme.text }}
        >
          {chapter.index}
        </motion.div>

        <div className="relative z-10 grid grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.14, ease: EASE_CURTAIN }}
            className="col-span-7 space-y-5 lg:space-y-6"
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
              <h2 className="font-serif-cn text-[32px] lg:text-[38px] xl:text-[42px] font-semibold leading-[1.2] tracking-[-0.02em] [text-wrap:balance]">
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

            {/* 3-Column Serif Figures */}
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

            {/* Quiet Claude Code Monospace Trace */}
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

            {/* Single Editorial CTA */}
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

          {/* Right Bespoke Claude Editorial Art Plate */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.58, delay: 0.18, ease: EASE_CURTAIN }}
            className="col-span-5 flex flex-col items-center justify-center"
          >
            <img
              src={chapter.heroPlate}
              alt={chapter.heroPlateAlt}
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
      </div>
    </div>
  )
}

/* ============================================================================
   BEAT 7: Staggered Wave-Rise 6-Column Claude Gallery Wall
   ============================================================================ */
function GalleryWallSlide({ onOpenChapter }: { onOpenChapter: (slug: string) => void }) {
  return (
    <div
      className="relative w-full h-full flex flex-col justify-between pl-8 pr-16 lg:pl-14 lg:pr-24 pt-20 pb-8 overflow-hidden"
      style={{ backgroundColor: '#FAF9F5', color: '#141413' }}
    >
      <div className="max-w-[1160px] w-full mx-auto flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.1, ease: EASE_CURTAIN }}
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

        {/* Crisp Staggered Wave-Rise 6-Column Exhibition Wall */}
        <div className="grid grid-cols-3 xl:grid-cols-6 gap-3.5 lg:gap-4">
          {EDITORIAL_CHAPTERS.map((chapter, idx) => (
            <motion.button
              key={chapter.id}
              type="button"
              onClick={() => onOpenChapter(chapter.id)}
              initial={{ opacity: 0, y: 46, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.54,
                delay: 0.14 + idx * 0.055,
                ease: EASE_CURTAIN,
              }}
              style={{
                backgroundColor: chapter.theme.bg,
                color: chapter.theme.text,
                borderColor: chapter.theme.isDark
                  ? 'rgba(255,255,255,0.08)'
                  : 'rgba(20,20,19,0.10)',
              }}
              className="group cursor-pointer text-left rounded-[12px] border p-4 lg:p-5 flex flex-col justify-between h-[370px] lg:h-[420px] transition-transform duration-300 ease-out hover:-translate-y-1.5"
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
                  draggable={false}
                  className="w-[120px] lg:w-[144px] aspect-square object-contain select-none pointer-events-none"
                />
              </div>

              <div
                className="space-y-1.5 pt-3 border-t"
                style={{ borderColor: chapter.theme.rule }}
              >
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
          ))}
        </div>
      </div>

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
    </div>
  )
}

/* ============================================================================
   DISCRETE CURTAIN TRANSITION VARIANTS (Forward: Sweep Up / Backward: Peel Down)
   ============================================================================ */
const curtainVariants = {
  enter: (dir: number) =>
    dir >= 0
      ? {
          clipPath: 'inset(100% 0% 0% 0% round 28px 28px 0px 0px)',
          scale: 1,
          y: 0,
          opacity: 1,
          zIndex: 20,
        }
      : {
          clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
          scale: 0.96,
          y: -26,
          opacity: 0.6,
          zIndex: 10,
        },
  center: {
    clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
    scale: 1,
    y: 0,
    opacity: 1,
    zIndex: 15,
    transition: {
      duration: CURTAIN_DURATION,
      ease: EASE_CURTAIN,
    },
  },
  exit: (dir: number) =>
    dir >= 0
      ? {
          clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
          scale: 0.96,
          y: -26,
          opacity: 0.55,
          zIndex: 10,
          transition: {
            duration: CURTAIN_DURATION,
            ease: EASE_CURTAIN,
          },
        }
      : {
          clipPath: 'inset(100% 0% 0% 0% round 28px 28px 0px 0px)',
          scale: 1,
          y: 0,
          opacity: 1,
          zIndex: 20,
          transition: {
            duration: CURTAIN_DURATION,
            ease: EASE_CURTAIN,
          },
        },
}

/* ============================================================================
   MAIN COMPONENT: Discrete Full-Beat Desktop Deck + Clean Mobile Flow
   ============================================================================ */
interface EditorialScrollExhibitionProps {
  detailOpen: boolean
  onOpenChapter: (slug: string) => void
  onControllerRef?: (ctrl: {
    jumpToBeat: (beat: number) => void
    getBeat: () => number
  }) => void
}

export function EditorialScrollExhibition({
  detailOpen,
  onOpenChapter,
  onControllerRef,
}: EditorialScrollExhibitionProps) {
  const [[activeBeat, direction], setBeatState] = useState<[number, number]>([0, 1])
  const [hasLeftOpening, setHasLeftOpening] = useState(false)

  // Trackpad momentum-tail & transition guard refs (zero accidental double-jumps!)
  const beatRef = useRef(0)
  const lockUntilRef = useRef(0)
  const wheelGuardRef = useRef({
    lastEventTime: 0,
    prevAbsDelta: 0,
    lastDir: 0,
    inInertiaTail: false,
    accumDelta: 0,
  })
  const touchStartYRef = useRef<number | null>(null)

  const goToBeat = useCallback((target: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_BEATS, Math.round(target)))
    const prev = beatRef.current
    if (clamped === prev) return
    const dir = clamped > prev ? 1 : -1
    beatRef.current = clamped
    if (prev === 0 && clamped > 0) setHasLeftOpening(true)
    setBeatState([clamped, dir])
    lockUntilRef.current = performance.now() + 660
  }, [])

  const stepBeat = useCallback(
    (delta: number) => {
      goToBeat(beatRef.current + delta)
    },
    [goToBeat],
  )

  useEffect(() => {
    onControllerRef?.({
      jumpToBeat: goToBeat,
      getBeat: () => beatRef.current,
    })
  }, [goToBeat, onControllerRef])

  // Desktop (>= 768px) discrete wheel + keyboard + swipe navigation (ZERO mid-state limbo!)
  useEffect(() => {
    if (detailOpen) return
    const mq = window.matchMedia('(min-width: 768px)')

    const onWheel = (e: WheelEvent) => {
      if (!mq.matches) return
      e.preventDefault()

      const now = performance.now()
      const g = wheelGuardRef.current
      const dy = e.deltaY
      const absDy = Math.abs(dy)
      if (absDy < 1) return

      const dir = dy > 0 ? 1 : -1
      const gap = now - g.lastEventTime
      g.lastEventTime = now

      // Silence gap > 130ms guarantees user lifted fingers -> clean fresh gesture!
      if (gap > 130) {
        g.inInertiaTail = false
        g.accumDelta = 0
      }

      // Direction reversal is always an intentional new gesture
      if (dir !== g.lastDir) {
        g.inInertiaTail = false
        g.accumDelta = 0
      }

      // While locked during curtain transition, absorb decaying trackpad momentum
      if (now < lockUntilRef.current) {
        g.prevAbsDelta = absDy
        g.lastDir = dir
        return
      }

      // After lock expires, absorb remaining MacBook inertia tail until user makes a new flick
      if (g.inInertiaTail) {
        const isFreshPush = absDy > g.prevAbsDelta * 1.45 && absDy >= 16
        g.prevAbsDelta = absDy
        g.lastDir = dir
        if (!isFreshPush) return
        g.inInertiaTail = false
        g.accumDelta = 0
      }

      g.prevAbsDelta = absDy
      g.lastDir = dir
      g.accumDelta += dy

      if (Math.abs(g.accumDelta) >= 22) {
        const step = g.accumDelta > 0 ? 1 : -1
        g.accumDelta = 0
        g.inInertiaTail = true
        stepBeat(step)
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (!mq.matches) return
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault()
        if (performance.now() >= lockUntilRef.current) stepBeat(1)
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        if (performance.now() >= lockUntilRef.current) stepBeat(-1)
      } else if (e.key === 'Home') {
        e.preventDefault()
        goToBeat(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        goToBeat(TOTAL_BEATS)
      }
    }

    const onTouchStart = (e: TouchEvent) => {
      if (!mq.matches || e.touches.length !== 1) return
      touchStartYRef.current = e.touches[0].clientY
    }

    const onTouchEnd = (e: TouchEvent) => {
      if (!mq.matches || touchStartYRef.current === null) return
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current
      const diff = touchStartYRef.current - endY
      touchStartYRef.current = null
      if (Math.abs(diff) >= 44 && performance.now() >= lockUntilRef.current) {
        stepBeat(diff > 0 ? 1 : -1)
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [detailOpen, stepBeat, goToBeat])

  const activeChapter =
    activeBeat >= 1 && activeBeat <= 6 ? EDITORIAL_CHAPTERS[activeBeat - 1] : null
  const navIsDark = activeChapter ? activeChapter.theme.isDark : false

  return (
    <>
      {/* ====================================================================
          DESKTOP PERSISTENT MINIMAL TOP BAR (Auto-adapts Light <-> Dark)
         ==================================================================== */}
      {!detailOpen ? (
        <header
          className="hidden md:flex fixed top-0 inset-x-0 z-30 h-14 px-8 lg:px-10 items-center justify-between transition-colors duration-400"
          style={{
            color: navIsDark ? '#F2EFE6' : '#141413',
          }}
        >
          <motion.button
            type="button"
            onClick={() => goToBeat(0)}
            aria-label="回到开场顶部"
            initial={false}
            animate={{
              opacity: activeBeat > 0 ? 1 : 0,
              y: activeBeat > 0 ? 0 : -6,
            }}
            transition={{ duration: 0.35, ease: EASE_CURTAIN }}
            style={{ pointerEvents: activeBeat > 0 ? 'auto' : 'none' }}
            className="cursor-pointer inline-flex items-center py-1 hover:opacity-70"
          >
            <LowkiiSignature className="w-[70px] h-[21px]" />
          </motion.button>

          <div
            className="hidden md:flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.09em] uppercase transition-opacity duration-300"
            style={{ opacity: activeChapter ? 0.65 : 0 }}
          >
            <span style={{ color: activeChapter?.theme.accent ?? '#C46444' }}>✳</span>
            <span>
              {activeChapter ? `${activeChapter.code} · ${activeChapter.englishTitle}` : ''}
            </span>
          </div>

          <nav className="flex items-center gap-5 lg:gap-6 font-mono-tech text-[11.5px] tracking-[0.06em]">
            <button
              type="button"
              onClick={() => goToBeat(TOTAL_BEATS)}
              className="cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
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
          DESKTOP RIGHT-EDGE PROGRESS RULER (Click to jump cleanly to any beat)
         ==================================================================== */}
      {!detailOpen ? (
        <aside
          aria-label="章节滚动刻度"
          className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 transition-colors duration-400"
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
                onClick={() => goToBeat(stop.beat)}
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
          DESKTOP & TABLET (>= 768px): LOCKED 100svh FULL-BEAT PAPER CURTAIN STAGE
          One flick = one complete paper curtain transition. Zero stuck half-states!
         ==================================================================== */}
      <div className="hidden md:block fixed inset-0 w-full h-[100svh] overflow-hidden bg-[#FAF9F5]">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={`beat-${activeBeat}`}
            custom={direction}
            variants={curtainVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 will-change-[clip-path,transform,opacity]"
          >
            {activeBeat === 0 ? (
              <OpeningSlide
                onGoNext={() => goToBeat(1)}
                playSignature={!hasLeftOpening}
              />
            ) : activeBeat === TOTAL_BEATS ? (
              <GalleryWallSlide onOpenChapter={onOpenChapter} />
            ) : (
              <ChapterSlide
                chapter={EDITORIAL_CHAPTERS[activeBeat - 1]}
                onOpenChapter={onOpenChapter}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ====================================================================
          MOBILE (< 768px): Clean Natural Vertical Editorial Flow
         ==================================================================== */}
      <div className="md:hidden w-full">
        <section className="min-h-[88svh] bg-[#FAF9F5] text-[#141413] px-6 pt-6 pb-14 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#78756E]">
            <span>LOWKII · 2025—2026</span>
            <div className="flex items-center gap-4">
              <a href="/llms.txt" target="_blank" rel="noreferrer" className="text-[#141413]">
                [ /LLMS.TXT ]
              </a>
              <a
                href="https://resume.exonflow.com"
                target="_blank"
                rel="noreferrer"
                className="text-[#141413]"
              >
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

        {EDITORIAL_CHAPTERS.map((chapter) => (
          <motion.section
            key={`mob-${chapter.id}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_CURTAIN }}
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
                          <span className="font-sans text-[14px] font-light opacity-50 mx-0.5">
                            →
                          </span>
                          {arrowParts[1]}
                        </>
                      ) : (
                        fig.value
                      )}
                      {fig.unit ? (
                        <span className="font-sans text-[12px] ml-0.5">{fig.unit}</span>
                      ) : null}
                    </div>
                    <div
                      className="text-[11px] leading-[1.35]"
                      style={{ color: chapter.theme.muted }}
                    >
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
