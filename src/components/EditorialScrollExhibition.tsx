import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { EDITORIAL_CHAPTERS, type EditorialChapter } from '../data/editorialChapters'
import { AnimatedMetricValue } from './AnimatedMetricValue'
import { LowkiiSignature } from './LowkiiSignature'

const TOTAL_BEATS = 7 // 0 = Opening, 1..6 = 6 Chapters, 7 = 6-Col Gallery Wall
const EASE_CURTAIN: [number, number, number, number] = [0.22, 1, 0.36, 1]
const CURTAIN_DURATION = 0.68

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

      <LowkiiSignature
        animated={playSignature}
        className="w-[clamp(260px,26vw,480px)] h-auto"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.16, ease: EASE_CURTAIN }}
        className="mt-10 text-center max-w-[1040px] space-y-5"
      >
        <h1 className="font-serif-cn text-[clamp(26px,2.5vw,48px)] font-semibold tracking-[-0.015em] leading-[1.3] [text-wrap:balance]">
          AI 应用架构师 · FDE 负责人 · 独立构建者
        </h1>
        <p className="text-[clamp(16px,1.18vw,20px)] leading-[1.85] text-[#55534E] max-w-[44ch] mx-auto [text-wrap:balance]">
          兼顾 0→1 商业化 AI 产品与 142 家企业生产交付，用六篇实录记下这两年的架构与取舍。
        </p>
      </motion.div>

      {/* Quiet 3-Second Executive Proof Strip (Zero cards, 1px hairline anchor) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.24, ease: EASE_CURTAIN }}
        style={{ borderColor: 'rgba(20, 20, 19, 0.10)' }}
        className="mt-11 pt-7 border-t w-full max-w-[780px] grid grid-cols-3 gap-6 text-center"
      >
        {[
          { value: '142 家', label: '866 万 ARR 老客服务盘' },
          { value: '20W+/月', label: '3 人 0→1 五款 AI SaaS' },
          { value: '1→9 人', label: '广深 FDE 认证梯队' },
        ].map((item) => (
          <div key={item.label}>
            <div className="font-display-serif text-[clamp(24px,2vw,34px)] leading-tight text-[#141413] tabular-nums">
              {item.value}
            </div>
            <div className="mt-1 text-[clamp(12px,0.84vw,13.5px)] text-[#78756E]">
              {item.label}
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.3, ease: EASE_CURTAIN }}
        style={{ borderColor: 'rgba(20, 20, 19, 0.08)' }}
        className="absolute bottom-9 inset-x-10 max-w-[1720px] mx-auto pt-4 border-t flex items-center justify-between gap-6 font-mono-tech text-[clamp(12px,0.85vw,13.5px)] text-[#78756E]"
      >
        <span>林辉 · Lowkii · 深圳</span>

        <button
          type="button"
          onClick={onGoNext}
          className="cursor-pointer inline-flex items-center gap-2 text-[#141413] hover:opacity-65 transition-opacity"
        >
          <span>轻滚启幕</span>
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
  const stageRef = useRef<HTMLDivElement>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyStageEmail = async () => {
    try {
      await navigator.clipboard.writeText('suplin00001@gmail.com')
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = 'mailto:suplin00001@gmail.com'
    }
  }

  // Subtle 3-Plane Counter-Parallax inspired by Awwwards SOTM (-0.65x / +0.2x / +0.6x)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 })
  const py = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 })

  const ghostX = useTransform(px, (v) => v * -14)
  const ghostY = useTransform(py, (v) => v * -10)
  const copyX = useTransform(px, (v) => v * 3)
  const copyY = useTransform(py, (v) => v * 2.5)
  const artX = useTransform(px, (v) => v * 11)
  const artY = useTransform(py, (v) => v * 8)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2)
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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

      <div className="relative w-full max-w-[1720px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 2xl:pl-20 2xl:pr-28 pt-12 pb-6">
        {/* Plane 1: Background Giant Ghost Numeral (Counter-drifts opposite foreground) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 0.045, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: EASE_CURTAIN }}
          style={{ x: ghostX, y: ghostY, color: theme.text }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-20 right-14 lg:right-24 font-display-serif italic text-[clamp(240px,22vw,420px)] leading-none will-change-transform"
        >
          {chapter.index}
        </motion.div>

        <div className="relative z-10 grid grid-cols-12 gap-10 lg:gap-14 2xl:gap-20 items-center">
          {/* Plane 2: Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.14, ease: EASE_CURTAIN }}
            style={{ x: copyX, y: copyY }}
            className="col-span-7 space-y-6 2xl:space-y-8 will-change-transform"
          >
            <div
              className="inline-flex items-center gap-2 font-mono-tech text-[clamp(12px,0.88vw,14px)] tracking-[0.14em]"
              style={{ color: theme.accent }}
            >
              <span>✳</span>
              <span>{chapter.index} / 06</span>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-serif-cn text-[clamp(36px,3.5vw,68px)] font-semibold leading-[1.16] tracking-[-0.02em] [text-wrap:balance]">
                {chapter.title}
              </h2>
              <div
                className="font-display-serif italic text-[clamp(22px,1.9vw,34px)] leading-snug"
                style={{ color: theme.muted }}
              >
                {chapter.englishTitle}
              </div>
            </div>

            <p
              className="text-[clamp(16px,1.2vw,21px)] leading-[1.88] max-w-[42ch]"
              style={{ color: theme.body }}
            >
              {chapter.oneLiner}
            </p>

            {/* 3-Column Serif Figures with quiet roll-in */}
            <div
              className="grid grid-cols-3 gap-6 2xl:gap-10 pt-6 border-t max-w-[740px]"
              style={{ borderColor: theme.rule }}
            >
              {chapter.heroFigures.map((fig) => (
                <div key={fig.label}>
                  <AnimatedMetricValue metric={fig} roll size="stage" />
                  <div
                    className="text-[clamp(12px,0.88vw,14.5px)] leading-[1.45]"
                    style={{ color: theme.muted }}
                  >
                    {fig.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Single Quiet Editorial CTA (+ Direct 1-Click Copy Email on Contact Finale Beat 6) */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenChapter(chapter.id)}
                className="group cursor-pointer inline-flex items-center gap-2.5 px-6 py-3 2xl:px-7 2xl:py-3.5 rounded-[4px] text-[clamp(14px,1vw,16.5px)] font-medium transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: theme.text,
                  color: theme.bg,
                }}
              >
                <span>{chapter.id === 'builder-manifesto' ? '阅读四条工程判断' : '阅读完整实录'}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>

              {chapter.id === 'builder-manifesto' ? (
                <button
                  type="button"
                  onClick={handleCopyStageEmail}
                  className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 2xl:px-6 2xl:py-3.5 rounded-[4px] border font-mono-tech text-[clamp(12.5px,0.9vw,14.5px)] transition-opacity hover:opacity-80"
                  style={{
                    borderColor: theme.ruleStrong,
                    color: copiedEmail ? theme.accent : theme.text,
                  }}
                >
                  <span>{copiedEmail ? '已复制邮箱 ✓' : 'suplin00001@gmail.com'}</span>
                </button>
              ) : null}
            </div>
          </motion.div>

          {/* Plane 3: Right Bespoke Editorial Art Plate (Soft forward parallax, zero caption clutter) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 1.04 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.62, delay: 0.16, ease: EASE_CURTAIN }}
            style={{ x: artX, y: artY }}
            className="col-span-5 flex items-center justify-center will-change-transform"
          >
            <img
              src={chapter.heroPlate}
              alt={chapter.heroPlateAlt}
              draggable={false}
              className="block w-full max-w-[clamp(340px,32vw,620px)] aspect-square object-contain select-none pointer-events-none"
            />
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
  const [copiedFooterEmail, setCopiedFooterEmail] = useState(false)

  const handleCopyFooterEmail = async () => {
    try {
      await navigator.clipboard.writeText('suplin00001@gmail.com')
      setCopiedFooterEmail(true)
      window.setTimeout(() => setCopiedFooterEmail(false), 2000)
    } catch {
      window.location.href = 'mailto:suplin00001@gmail.com'
    }
  }

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between pl-10 pr-16 lg:pl-16 lg:pr-24 2xl:pl-20 2xl:pr-28 pt-20 pb-8 overflow-hidden"
      style={{ backgroundColor: '#FAF9F5', color: '#141413' }}
    >
      <div className="max-w-[1740px] w-full mx-auto flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.1, ease: EASE_CURTAIN }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 font-mono-tech text-[clamp(11.5px,0.85vw,13.5px)] tracking-[0.14em] text-[#C46444] mb-2">
            <span>✳</span>
            <span>01 — 06</span>
          </div>
          <h2 className="font-serif-cn text-[clamp(28px,2.5vw,44px)] font-semibold tracking-[-0.015em]">
            六章工程实录
          </h2>
        </motion.div>

        {/* Seamless 0px Hairline 6-Column Exhibition Wall (Zero hover float/lift, in-place quiet feedback) */}
        <div
          className="grid grid-cols-3 xl:grid-cols-6 border"
          style={{ borderColor: 'rgba(20, 20, 19, 0.12)' }}
        >
          {EDITORIAL_CHAPTERS.map((chapter, idx) => (
            <motion.button
              key={chapter.id}
              type="button"
              onClick={() => onOpenChapter(chapter.id)}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.52,
                delay: 0.12 + idx * 0.05,
                ease: EASE_CURTAIN,
              }}
              style={{
                backgroundColor: chapter.theme.bg,
                color: chapter.theme.text,
                borderColor: 'rgba(20, 20, 19, 0.10)',
              }}
              className={`group cursor-pointer text-left p-5 lg:p-6 2xl:p-7 flex flex-col justify-between h-[clamp(390px,54vh,620px)] ${
                idx > 0 ? 'xl:border-l' : ''
              } ${idx % 3 !== 0 ? 'border-l xl:border-l' : ''} ${
                idx >= 3 ? 'border-t xl:border-t-0' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono-tech text-[12px] tracking-[0.10em]"
                  style={{ color: chapter.theme.accent }}
                >
                  {chapter.index}
                </span>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-70 group-hover:translate-x-0" />
              </div>

              <div className="my-auto py-4 flex items-center justify-center">
                <img
                  src={chapter.heroPlate}
                  alt={chapter.heroPlateAlt}
                  draggable={false}
                  className="w-[clamp(124px,11.2vw,216px)] aspect-square object-contain select-none pointer-events-none"
                />
              </div>

              <div
                className="pt-4 border-t"
                style={{ borderColor: chapter.theme.rule }}
              >
                <div className="font-serif-cn text-[clamp(14.5px,1vw,18px)] font-semibold leading-[1.42] transition-opacity duration-200 group-hover:opacity-75">
                  {chapter.title}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <footer
        className="max-w-[1740px] w-full mx-auto pt-5 border-t flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[clamp(12px,0.85vw,13.5px)] text-[#78756E]"
        style={{ borderColor: 'rgba(20, 20, 19, 0.10)' }}
      >
        <div>林辉 · Lowkii · 深圳</div>
        <div className="flex flex-wrap items-center gap-6">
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
            href="https://github.com/sup-lh"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#141413] hover:opacity-65 transition-opacity"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/llms.txt"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#78756E] hover:text-[#141413] transition-colors"
          >
            <span>/llms.txt</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={handleCopyFooterEmail}
            className="cursor-pointer text-[#141413] hover:opacity-65 transition-opacity"
          >
            {copiedFooterEmail ? '已复制邮箱 ✓' : 'suplin00001@gmail.com'}
          </button>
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
          className="hidden md:flex fixed top-0 inset-x-0 z-30 h-16 px-10 lg:px-14 2xl:px-16 items-center justify-between transition-colors duration-400"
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
            <LowkiiSignature className="w-[76px] 2xl:w-[86px] h-auto" />
          </motion.button>

          <nav className="flex items-center gap-7 lg:gap-8 text-[clamp(12.5px,0.85vw,13.5px)] tracking-[0.02em]">
            <button
              type="button"
              onClick={() => goToBeat(TOTAL_BEATS)}
              className="cursor-pointer opacity-65 hover:opacity-100 transition-opacity"
            >
              目录
            </button>
            <a
              href="https://resume.exonflow.com"
              target="_blank"
              rel="noreferrer"
              className="opacity-65 hover:opacity-100 transition-opacity"
            >
              经典简历
            </a>
            <button
              type="button"
              onClick={() => goToBeat(6)}
              className="cursor-pointer opacity-80 hover:opacity-100 transition-opacity font-medium"
            >
              联系我
            </button>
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
          <div className="flex items-center justify-between text-[12px] text-[#78756E]">
            <span>林辉 · 深圳</span>
            <div className="flex items-center gap-5">
              <a
                href="https://resume.exonflow.com"
                target="_blank"
                rel="noreferrer"
                className="text-[#141413]"
              >
                经典简历
              </a>
              <a href="#mob-contact" className="text-[#141413] font-medium">
                联系我
              </a>
            </div>
          </div>

          <div className="my-auto py-10 flex flex-col items-center text-center">
            <LowkiiSignature animated className="w-[216px] h-auto mb-7" />
            <h1 className="font-serif-cn text-[23px] font-semibold leading-[1.35] mb-3 [text-wrap:balance]">
              AI 应用架构师 · 独立构建者
            </h1>
            <p className="text-[14.5px] leading-[1.82] text-[#55534E] max-w-[32ch] [text-wrap:balance]">
              兼顾 0→1 商业化 AI 产品与 142 家企业生产交付，用六篇实录记下这两年的架构与取舍。
            </p>
            <div className="mt-7 pt-5 border-t border-black/10 w-full grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="font-display-serif text-[20px]">142 家</div>
                <div className="text-[11px] text-[#78756E]">866 万 ARR</div>
              </div>
              <div>
                <div className="font-display-serif text-[20px]">20W+/月</div>
                <div className="text-[11px] text-[#78756E]">5 款 SaaS</div>
              </div>
              <div>
                <div className="font-display-serif text-[20px]">1→9 人</div>
                <div className="text-[11px] text-[#78756E]">FDE 梯队</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-black/10 flex items-center justify-between font-mono-tech text-[11px] text-[#78756E]">
            <span>2025 — 2026</span>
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

        <footer
          id="mob-contact"
          className="bg-[#FAF9F5] text-[#141413] px-6 py-10 border-t border-black/10 space-y-4 font-mono-tech text-[12px]"
        >
          <div className="flex items-center justify-between">
            <LowkiiSignature className="w-[68px] h-[21px]" />
            <span className="text-[#78756E]">林辉 · 深圳</span>
          </div>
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
