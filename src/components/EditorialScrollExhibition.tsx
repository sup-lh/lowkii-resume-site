import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react'
import { EDITORIAL_CHAPTERS } from '../data/editorialChapters'
import type { RevealOrigin } from '../App'
import { ChapterStageDispatcher } from './ChapterStages'
import { ChapterPosterSpecimen } from './StageInstruments'
import { FdeReelStage } from './FdeReelStage'
import { LowkiiSignature } from './LowkiiSignature'
import { PaperGrainOverlay, PaperStageBackdrop } from './PaperStageBackdrop'
import { DotMatrixNumber } from './vault/DotMatrixNumber'
import { JedMetaballCanvas } from './vault/JedMetaballCanvas'
import { ParticleCopyButton } from './vault/ParticleCopyButton'
import { hapticSound } from '../utils/hapticSound'

export const REEL_BEAT = 2
const TOTAL_BEATS = 6 // 0 = Opening, 1 = Ch 01, 2 = FDE Video Reel, 3..5 = Ch 03..05, 6 = 5-Card 3D Wall / VIP

function chapterForBeat(beat: number) {
  if (beat === 1) return EDITORIAL_CHAPTERS[0]
  if (beat >= 3 && beat <= 5) return EDITORIAL_CHAPTERS[beat - 2]
  return null
}
const EASE_CURTAIN: [number, number, number, number] = [0.22, 1, 0.36, 1]
const EASE_SHEET_GLIDE: [number, number, number, number] = [0.74, 0, 0.22, 1]
const CURTAIN_DURATION = 0.72

/* ============================================================================
   BEAT 0: Jed Bridges WebGL1 Liquid Inverse Field + Lowkii Signature + 5x7 DotMatrix Proof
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
      className="relative w-full h-full flex flex-col items-center justify-center px-8 lg:px-14 overflow-hidden"
      style={{ backgroundColor: '#FAF9F5', color: '#141413' }}
    >
      {/* Real WebGL1 14-Orb Terracotta Metaball Fluid Inverse Field (`jed-bridges-metaball`) */}
      <JedMetaballCanvas />
      <PaperGrainOverlay opacity={0.028} />

      <div
        className="pointer-events-none absolute inset-x-10 top-14 h-[1px] z-10"
        style={{ backgroundColor: 'rgba(20, 20, 19, 0.08)' }}
      />

      {/* Crisp Central Editorial Island (Pointer-transparent outer shell so fluid reacts everywhere!) */}
      <div className="relative z-10 -mt-10 flex flex-col items-center text-center px-8 sm:px-12 py-8 rounded-[2px] bg-[#FAF9F5]/86 backdrop-blur-[6px] border border-[#141413]/[0.07]">
        <LowkiiSignature
          animated={playSignature}
          className="w-[clamp(230px,24vw,430px)] h-auto"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: EASE_CURTAIN }}
          className="mt-8 text-center max-w-[920px] space-y-4"
        >
          <h1 className="font-serif-cn text-[clamp(25px,2.35vw,44px)] font-semibold tracking-[-0.015em] leading-[1.3] [text-wrap:balance]">
            AI 应用架构师 · FDE 负责人 · 独立构建者
          </h1>
          <p className="text-[clamp(15px,1.12vw,18.5px)] leading-[1.82] text-[#55534E] max-w-[46ch] mx-auto">
            兼顾 0→1 商业化 AI 产品与 142 家企业交付，
            <br className="hidden sm:block" />
            用五维实录与短片记下这两年的架构与取舍。
          </p>
        </motion.div>

        {/* Diffused-Dot 5×7 Diagonal-Ripple Architectural Metric Proof Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: EASE_CURTAIN }}
          style={{ borderColor: 'rgba(20, 20, 19, 0.10)' }}
          className="mt-8 pt-6 border-t w-full max-w-[760px] grid grid-cols-3 gap-6 text-center"
        >
          {[
            { matrix: '142', unit: '家', label: '老客盘 · 866万 ARR', accent: '#141413' },
            { matrix: '20W+', unit: '/月', label: '5 款线上 AI SaaS', accent: '#C46444' },
            { matrix: '1→9', unit: '人', label: '广深 FDE 梯队', accent: '#141413' },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <div className="inline-flex items-end gap-1.5">
                <DotMatrixNumber
                  value={item.matrix}
                  size="md"
                  activeColor={item.accent}
                  inactiveColor="rgba(20, 20, 19, 0.08)"
                />
                <span className="font-sans text-[13px] font-medium text-[#78756E] mb-0.5">
                  {item.unit}
                </span>
              </div>
              <div className="mt-2.5 text-[13.5px] text-[#55534E]">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.3, ease: EASE_CURTAIN }}
        style={{ borderColor: 'rgba(20, 20, 19, 0.10)' }}
        className="absolute bottom-8 inset-x-10 z-20 max-w-[1720px] mx-auto pt-4 border-t flex items-center justify-end gap-6 font-mono-tech text-[clamp(11.5px,0.84vw,13px)] text-[#484743]"
      >
        <button
          type="button"
          onClick={onGoNext}
          className="cursor-pointer inline-flex items-center gap-2 bg-[#FAF9F5]/85 px-2.5 py-0.5 text-[#141413] hover:opacity-65 transition-opacity"
        >
          <span>轻滚启幕</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </div>
  )
}

/* ============================================================================
   BEAT 7: Baked 3D Perspective Wall (`perspective(1250px)`) + Radial 3D Burst
   Two effortless ways to burst open:
   1. Keep scrolling down one more flick (or ↓ / Space) on Beat 7
   2. Click the centered high-contrast Obsidian-Terracotta launch dock below the wall
   Hovering the dock pre-tensions all 6 panels outward; exploding orbits them into
   a live 3D peripheral constellation while elevating the Obsidian-Brass direct card.
   ============================================================================ */
function GalleryWallSlide({
  exploded,
  onToggleExplode,
  onOpenChapter,
  onOpenReel,
}: {
  exploded: boolean
  onToggleExplode: (next?: boolean) => void
  onOpenChapter: (slug: string, origin?: RevealOrigin) => void
  onOpenReel: () => void
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [dockHover, setDockHover] = useState(false)

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    setTilt({ rx: -ny * 4.6, ry: nx * 5.8 })
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative w-full h-full flex flex-col justify-between pl-10 pr-16 lg:pl-16 lg:pr-24 2xl:pl-20 2xl:pr-28 pt-18 pb-7 overflow-hidden"
      style={{ backgroundColor: '#FAF9F5', color: '#141413', perspective: '1280px' }}
    >
      <PaperStageBackdrop variant="gallery-06" />
      {/* Elevated Obsidian-Brass Direct-Offer Pedestal rising out of the exploded 3D constellation */}
      <motion.div
        animate={{
          opacity: exploded ? 1 : 0,
          scale: exploded ? 1 : 0.88,
          y: exploded ? 0 : 28,
        }}
        transition={{ duration: 0.56, ease: EASE_CURTAIN }}
        style={{ pointerEvents: exploded ? 'auto' : 'none' }}
        className="absolute inset-0 z-20 flex items-center justify-center px-6"
      >
        <div
          className="relative w-full max-w-[740px] border bg-[#161618] text-[#F2EEE6] px-8 sm:px-12 py-9 sm:py-11 shadow-[0_34px_96px_-26px_rgba(20,20,19,0.56)]"
          style={{
            borderColor: 'rgba(223, 191, 128, 0.28)',
            backgroundImage:
              'radial-gradient(circle at 82% 16%, rgba(223, 191, 128, 0.14) 0%, transparent 54%), radial-gradient(circle at 14% 88%, rgba(196, 100, 68, 0.14) 0%, transparent 50%)',
          }}
        >
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
            <LowkiiSignature className="w-[82px] h-auto text-[#F2EEE6]" />
            <button
              type="button"
              onClick={() => onToggleExplode(false)}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-white/14 text-[12.5px] text-[#F2EEE6]/75 hover:text-[#F2EEE6] hover:border-white/38 transition-colors"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>收拢回展墙</span>
            </button>
          </div>

          <div className="py-7 space-y-4">
            <h3 className="font-serif-cn text-[clamp(26px,2.8vw,42px)] font-semibold leading-[1.24] tracking-[-0.02em] [text-wrap:balance]">
              期待与重视工程深度与商业结果的团队聊一聊
            </h3>
            <p className="text-[clamp(15px,1.08vw,17.5px)] leading-[1.85] text-[#F2EEE6]/72 max-w-[46ch]">
              关注 AI 应用架构师、Agent 工程负责人、企业级 AI 落地一号位及 0→1 技术合伙机会。
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <ParticleCopyButton
              textToCopy="suplin00001@gmail.com"
              idleLabel="一键复制邮箱 · suplin00001@gmail.com"
              copiedLabel="已复制邮箱 ✓"
              accentColor="#DFBF80"
              textColor="#161618"
              borderColor="#DFBF80"
              bgColor="#DFBF80"
            />
            <a
              href="https://github.com/sup-lh"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/18 text-[14px] text-[#F2EEE6] hover:border-[#DFBF80] hover:text-[#DFBF80] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-end text-[12px] text-[#F2EEE6]/52 font-mono-tech">
            <button
              type="button"
              onClick={() => onToggleExplode(false)}
              className="cursor-pointer inline-flex items-center gap-1.5 hover:text-[#F2EEE6] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>上滚或 ESC 合拢</span>
            </button>
          </div>
        </div>
      </motion.div>

      <div className="max-w-[1740px] w-full mx-auto flex-1 flex flex-col justify-center">
        <motion.div
          animate={{ opacity: exploded ? 0 : 1, y: exploded ? -14 : 0 }}
          transition={{ duration: 0.4, ease: EASE_CURTAIN }}
          style={{ pointerEvents: exploded ? 'none' : 'auto' }}
          className="flex items-end justify-between gap-6 mb-6 relative z-30"
        >
          <h2 className="font-serif-cn text-[clamp(28px,2.5vw,44px)] font-semibold tracking-[-0.015em]">
            五维工程实录
          </h2>
        </motion.div>

        {/* 3D Perspective 5-Column Spatial Wall (`baked-3d-perspective-wall`) */}
        <div
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${exploded ? tilt.rx * 0.55 : tilt.rx}deg) rotateY(${exploded ? tilt.ry * 0.55 : tilt.ry}deg)`,
            transition: 'transform 180ms ease-out',
            pointerEvents: exploded ? 'none' : 'auto',
          }}
          className="relative z-10 grid grid-cols-2 lg:grid-cols-5 gap-3.5 lg:gap-4"
        >
          {[
            {
              id: EDITORIAL_CHAPTERS[0].id,
              index: '01',
              title: EDITORIAL_CHAPTERS[0].title,
              bg: EDITORIAL_CHAPTERS[0].theme.bg,
              text: EDITORIAL_CHAPTERS[0].theme.text,
              accent: EDITORIAL_CHAPTERS[0].theme.accent,
              muted: EDITORIAL_CHAPTERS[0].theme.muted,
              rule: EDITORIAL_CHAPTERS[0].theme.rule,
              isDark: EDITORIAL_CHAPTERS[0].theme.isDark,
              isReel: false,
            },
            {
              id: 'fde-reel',
              index: '02',
              title: 'FDE 产物放映厅',
              bg: '#E3DDD2',
              text: '#181615',
              accent: '#B85332',
              muted: '#6F6960',
              rule: 'rgba(24, 22, 21, 0.13)',
              isDark: false,
              isReel: true,
            },
            ...EDITORIAL_CHAPTERS.slice(1).map((c) => ({
              id: c.id,
              index: c.index,
              title: c.title,
              bg: c.theme.bg,
              text: c.theme.text,
              accent: c.theme.accent,
              muted: c.theme.muted,
              rule: c.theme.rule,
              isDark: c.theme.isDark,
              isReel: false,
            })),
          ].map((card, idx) => {
            const dx = idx - 2
            const colOffsetY = idx % 2 === 0 ? -9 : 11
            const preX = !exploded && dockHover ? dx * 14 : 0
            const preY = !exploded && dockHover ? (idx % 2 === 0 ? -15 : 15) : colOffsetY
            const preRotY = !exploded && dockHover ? dx * 4.2 : 0

            const tx = exploded ? dx * 290 : preX
            const ty = exploded ? (idx % 2 === 0 ? -215 : 225) : preY
            const tz = exploded ? 190 + Math.abs(dx) * 90 : dockHover ? 26 : 0
            const rotY = exploded ? dx * 26 : preRotY
            const rotX = exploded ? (idx % 2 === 0 ? 12 : -12) : 0

            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={(e) => {
                  if (exploded) return
                  if (card.isReel) onOpenReel()
                  else onOpenChapter(card.id, { x: e.clientX, y: e.clientY })
                }}
                initial={{ opacity: 0, y: 36 }}
                animate={{
                  opacity: exploded ? 0.34 : 1,
                  scale: exploded ? 0.85 : dockHover ? 1.015 : 1,
                  x: tx,
                  y: ty,
                  z: tz,
                  rotateY: rotY,
                  rotateX: rotX,
                }}
                transition={{
                  duration: exploded ? 0.68 : dockHover ? 0.32 : 0.54,
                  delay: exploded ? Math.abs(dx) * 0.028 : dockHover ? 0 : 0.06 + idx * 0.04,
                  ease: EASE_CURTAIN,
                }}
                style={{
                  backgroundColor: card.bg,
                  color: card.text,
                  borderColor: card.isDark
                    ? 'rgba(255, 255, 255, 0.12)'
                    : 'rgba(20, 20, 19, 0.12)',
                  transformStyle: 'preserve-3d',
                  filter: exploded ? 'blur(1px)' : 'none',
                }}
                className="group cursor-pointer text-left border p-5 lg:p-6 2xl:p-7 flex flex-col justify-between h-[clamp(330px,45vh,500px)] shadow-[0_16px_38px_-18px_rgba(20,20,19,0.18)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono-tech text-[12px] tracking-[0.10em]"
                    style={{ color: card.accent }}
                  >
                    {card.index}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-75 group-hover:translate-x-0" />
                </div>

                <div className="my-auto py-3 flex items-center justify-center">
                  <ChapterPosterSpecimen
                    chapterId={card.id}
                    accent={card.accent}
                    text={card.text}
                    muted={card.muted}
                    rule={card.rule}
                  />
                </div>

                <div
                  className="pt-4 border-t"
                  style={{ borderColor: card.rule }}
                >
                  <div className="font-serif-cn text-[clamp(14.5px,1vw,18px)] font-semibold leading-[1.42] transition-opacity duration-200 group-hover:opacity-75">
                    {card.title}
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Unmistakable Center-Focal Obsidian & Terracotta 3D Spatial Launch Dock */}
        <motion.div
          animate={{ opacity: exploded ? 0 : 1, y: exploded ? 16 : 0 }}
          transition={{ duration: 0.36, ease: EASE_CURTAIN }}
          style={{ pointerEvents: exploded ? 'none' : 'auto' }}
          className="relative z-30 mt-8 flex justify-center"
        >
          <button
            type="button"
            onClick={() => onToggleExplode(true)}
            onMouseEnter={() => {
              setDockHover(true)
              hapticSound.tick(520)
            }}
            onMouseLeave={() => setDockHover(false)}
            className="group cursor-pointer inline-flex items-center gap-4 pl-5 pr-4 py-3.5 rounded-[2px] bg-[#141413] text-[#FAF9F5] shadow-[0_14px_34px_-16px_rgba(20,20,19,0.36)] hover:bg-[#1F1E1C] transition-colors duration-200"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D8724E] shrink-0" />

            <span className="inline-flex items-center gap-2 text-[14px] font-medium tracking-[0.01em]">
              <Maximize2 className="w-3.5 h-3.5 text-[#DFBF80]" />
              <span>炸开 3D 展墙 · 展开直约名片</span>
            </span>

            <span className="pl-3.5 border-l border-white/16 inline-flex items-center gap-1 font-mono-tech text-[12px] text-[#FAF9F5]/62 group-hover:text-[#DFBF80] transition-colors">
              <span>继续下滚</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
          </button>
        </motion.div>
      </div>

      <motion.footer
        animate={{ opacity: exploded ? 0 : 1, y: exploded ? 8 : 0 }}
        transition={{ duration: 0.28, ease: EASE_CURTAIN }}
        className="relative z-30 max-w-[1740px] w-full mx-auto pt-4 border-t flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[clamp(12px,0.85vw,13.5px)] text-[#78756E]"
        style={{
          borderColor: 'rgba(20, 20, 19, 0.10)',
          pointerEvents: exploded ? 'none' : 'auto',
        }}
      >
        <LowkiiSignature className="w-[62px] h-[19px] opacity-80" />
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://github.com/sup-lh"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#141413] hover:opacity-65 transition-opacity"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <ParticleCopyButton
            compact
            textToCopy="suplin00001@gmail.com"
            idleLabel="suplin00001@gmail.com"
            copiedLabel="已复制 ✓"
            accentColor="#C46444"
            textColor="#141413"
            borderColor="rgba(20, 20, 19, 0.16)"
          />
        </div>
      </motion.footer>
    </div>
  )
}

/* ============================================================================
   UNIFIED PHYSICAL ARCHIVAL-SHEET TRANSITION GRAMMAR (120fps GPU Composited)
   Replaces jarring PPT-style geometric wipes & semi-transparent ghost exits
   with one cohesive, direction-honest 3-plane luxury editorial physics model:
     Plane 1 (Receding Sheet) : stays 100% opaque, steps gently back in depth
                                (y: -14%, scale: 0.945) under a warm 16% shadow veil
     Plane 2 (Rising Sheet)   : glides smoothly from bottom edge (y: 100% -> 0%)
                                carrying a soft architectural cast shadow + 1px sunlit paper bevel
     Plane 3 (Inner Breath)   : subtle camera-lens settle (scale 1.036 -> 1, y 14 -> 0)
                                so typography & instruments land with weighted silk inertia
   Scrolling upward physically reverses the exact deck (top sheet glides down to uncover).
   ============================================================================ */
interface BeatCustom {
  dir: number
  beat: number
}

function getBeatPaperColor(beat: number): string {
  if (beat === 0 || beat === TOTAL_BEATS) return '#FAF9F5'
  if (beat === REEL_BEAT) return '#E3DDD2'
  return chapterForBeat(beat)?.theme.bg ?? '#FAF9F5'
}

const SHEET_FLIGHT_SHADOW =
  '0 -28px 80px -12px rgba(24, 20, 16, 0.18), 0 -4px 16px rgba(24, 20, 16, 0.06)'
const SHEET_REST_SHADOW = '0 0px 0px rgba(24, 20, 16, 0)'

const sheetVariants = {
  enter: ({ dir }: BeatCustom) => {
    if (dir < 0) {
      return {
        y: '-4.5%',
        scale: 1,
        zIndex: 10,
        boxShadow: SHEET_REST_SHADOW,
      }
    }
    return {
      y: '100%',
      scale: 1,
      zIndex: 20,
      boxShadow: SHEET_FLIGHT_SHADOW,
    }
  },
  center: {
    y: '0%',
    scale: 1,
    zIndex: 15,
    boxShadow: SHEET_REST_SHADOW,
    transition: {
      y: { duration: CURTAIN_DURATION, ease: EASE_SHEET_GLIDE },
      scale: { duration: CURTAIN_DURATION, ease: EASE_SHEET_GLIDE },
      boxShadow: { duration: CURTAIN_DURATION, ease: 'easeOut' as const },
    },
  },
  exit: ({ dir }: BeatCustom) => {
    if (dir >= 0) {
      return {
        y: '-4.5%',
        scale: 1,
        zIndex: 10,
        boxShadow: SHEET_REST_SHADOW,
        transition: {
          duration: CURTAIN_DURATION,
          ease: EASE_SHEET_GLIDE,
        },
      }
    }
    return {
      y: '100%',
      scale: 1,
      zIndex: 20,
      boxShadow: SHEET_FLIGHT_SHADOW,
      transition: {
        duration: CURTAIN_DURATION,
        ease: EASE_SHEET_GLIDE,
      },
    }
  },
}

const sheetContentVariants = {
  enter: ({ dir }: BeatCustom) =>
    dir >= 0
      ? { scale: 1.028, y: 12 }
      : { scale: 1, y: 0 },
  center: {
    scale: 1,
    y: 0,
    transition: {
      duration: 0.80,
      delay: 0.04,
      ease: EASE_CURTAIN,
    },
  },
  exit: {
    scale: 1,
    y: 0,
    transition: {
      duration: CURTAIN_DURATION,
      ease: EASE_SHEET_GLIDE,
    },
  },
}

const sheetScrimVariants = {
  enter: ({ dir }: BeatCustom) => ({
    opacity: dir < 0 ? 0.14 : 0,
  }),
  center: {
    opacity: 0,
    transition: {
      duration: CURTAIN_DURATION,
      ease: EASE_SHEET_GLIDE,
    },
  },
  exit: ({ dir }: BeatCustom) => ({
    opacity: dir >= 0 ? 0.14 : 0,
    transition: {
      duration: CURTAIN_DURATION,
      ease: EASE_SHEET_GLIDE,
    },
  }),
}

const sheetBevelVariants = {
  enter: ({ dir }: BeatCustom) => ({
    opacity: dir >= 0 ? 0.9 : 0,
  }),
  center: {
    opacity: 0,
    transition: {
      duration: 0.48,
      delay: 0.24,
      ease: 'easeOut' as const,
    },
  },
  exit: ({ dir }: BeatCustom) => ({
    opacity: dir < 0 ? 0.9 : 0,
    transition: {
      duration: 0.22,
    },
  }),
}

/* ============================================================================
   MAIN COMPONENT
   ============================================================================ */
interface EditorialScrollExhibitionProps {
  detailOpen: boolean
  initialBeat?: number
  onOpenChapter: (slug: string, origin?: RevealOrigin) => void
  onControllerRef?: (ctrl: {
    jumpToBeat: (beat: number) => void
    getBeat: () => number
  }) => void
}

export function EditorialScrollExhibition({
  detailOpen,
  initialBeat = 0,
  onOpenChapter,
  onControllerRef,
}: EditorialScrollExhibitionProps) {
  const [[activeBeat, direction], setBeatState] = useState<[number, number]>([initialBeat, 1])
  const [hasLeftOpening, setHasLeftOpening] = useState(initialBeat > 0)
  const [soundOn, setSoundOn] = useState(true)
  const [wallExploded, setWallExploded] = useState(false)

  const beatRef = useRef(initialBeat)
  const wallExplodedRef = useRef(false)
  const lockUntilRef = useRef(0)
  const wheelGuardRef = useRef({
    lastEventTime: 0,
    prevAbsDelta: 0,
    lastDir: 0,
    inInertiaTail: false,
    accumDelta: 0,
  })
  const touchStartYRef = useRef<number | null>(null)

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev
      hapticSound.enabled = next
      if (next) hapticSound.tick(720)
      return next
    })
  }

  const toggleWallExplode = useCallback((next?: boolean) => {
    const resolved = typeof next === 'boolean' ? next : !wallExplodedRef.current
    if (resolved === wallExplodedRef.current) return
    wallExplodedRef.current = resolved
    setWallExploded(resolved)
    if (resolved) {
      hapticSound.snap()
    } else {
      hapticSound.tick(520)
    }
    lockUntilRef.current = performance.now() + 620
  }, [])

  const goToBeat = useCallback((target: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_BEATS, Math.round(target)))
    const prev = beatRef.current
    if (clamped !== TOTAL_BEATS && wallExplodedRef.current) {
      wallExplodedRef.current = false
      setWallExploded(false)
    }
    if (clamped === prev) return
    const dir = clamped > prev ? 1 : -1
    beatRef.current = clamped
    if (prev === 0 && clamped > 0) setHasLeftOpening(true)
    hapticSound.tick(dir > 0 ? 660 : 500)
    setBeatState([clamped, dir])
    lockUntilRef.current = performance.now() + 650
  }, [])

  const stepBeat = useCallback(
    (delta: number) => {
      if (beatRef.current === TOTAL_BEATS) {
        if (delta > 0 && !wallExplodedRef.current) {
          toggleWallExplode(true)
          return
        }
        if (delta < 0 && wallExplodedRef.current) {
          toggleWallExplode(false)
          return
        }
      }
      goToBeat(beatRef.current + delta)
    },
    [goToBeat, toggleWallExplode],
  )

  useEffect(() => {
    onControllerRef?.({
      jumpToBeat: goToBeat,
      getBeat: () => beatRef.current,
    })
  }, [goToBeat, onControllerRef])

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

      if (gap > 130) {
        g.inInertiaTail = false
        g.accumDelta = 0
      }

      if (dir !== g.lastDir) {
        g.inInertiaTail = false
        g.accumDelta = 0
      }

      if (now < lockUntilRef.current) {
        g.prevAbsDelta = absDy
        g.lastDir = dir
        return
      }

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
      } else if (e.key === 'Escape' && wallExplodedRef.current) {
        e.preventDefault()
        toggleWallExplode(false)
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
  }, [detailOpen, stepBeat, goToBeat, toggleWallExplode])

  const activeChapter = chapterForBeat(activeBeat)
  const navIsDark = Boolean(activeChapter?.theme.isDark)
  const activeAccent = activeBeat === REEL_BEAT ? '#B85332' : activeChapter?.theme.accent ?? '#C46444'

  return (
    <>
      {/* DESKTOP PERSISTENT MINIMAL TOP BAR */}
      {!detailOpen ? (
        <header
          className="hidden md:flex fixed top-0 inset-x-0 z-30 h-16 px-10 lg:px-14 2xl:px-16 items-center justify-between transition-colors duration-400"
          style={{ color: navIsDark ? '#F2EFE6' : '#141413' }}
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

          <nav className="flex items-center gap-7 lg:gap-8 text-[clamp(12.5px,0.85vw,13.5px)] tracking-[0.02em] bg-transparent">
            <button
              type="button"
              onClick={() => {
                toggleWallExplode(false)
                goToBeat(REEL_BEAT)
              }}
              className="cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
              style={activeBeat === REEL_BEAT ? { color: '#B85332', opacity: 1 } : undefined}
            >
              FDE 作品
            </button>
            <button
              type="button"
              onClick={() => {
                toggleWallExplode(false)
                goToBeat(TOTAL_BEATS)
              }}
              className="cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
            >
              目录
            </button>
            <button
              type="button"
              onClick={() => {
                goToBeat(TOTAL_BEATS)
                toggleWallExplode(true)
              }}
              className="cursor-pointer opacity-85 hover:opacity-100 transition-opacity font-medium"
            >
              联系我
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? '关闭交互微音效' : '开启交互微音效'}
              className="cursor-pointer opacity-55 hover:opacity-100 transition-opacity p-1"
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </nav>
        </header>
      ) : null}

      {/* DESKTOP RIGHT-EDGE PROGRESS RULER (Pure geometric ticks at rest; reveals chapter name on hover!) */}
      {!detailOpen ? (
        <aside
          aria-label="章节滚动刻度"
          className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3.5 transition-colors duration-400"
          style={{ color: navIsDark ? '#F2EFE6' : '#141413' }}
        >
          {[
            { beat: 0, explodedTarget: false, label: '00', tip: '开场扉页' },
            { beat: 1, explodedTarget: false, label: '01', tip: EDITORIAL_CHAPTERS[0].title },
            { beat: REEL_BEAT, explodedTarget: false, label: '02', tip: 'FDE 产物放映厅' },
            ...EDITORIAL_CHAPTERS.slice(1).map((c, idx) => ({
              beat: idx + 3,
              explodedTarget: false,
              label: c.index,
              tip: c.title,
            })),
            { beat: TOTAL_BEATS, explodedTarget: false, label: 'ALL', tip: '3D 五联展墙' },
            { beat: TOTAL_BEATS, explodedTarget: true, label: 'VIP', tip: '3D 空间名片' },
          ].map((stop) => {
            const isCurrent =
              stop.beat === TOTAL_BEATS
                ? activeBeat === TOTAL_BEATS && wallExploded === stop.explodedTarget
                : activeBeat === stop.beat
            return (
              <button
                key={stop.label}
                type="button"
                onClick={() => {
                  goToBeat(stop.beat)
                  if (stop.beat === TOTAL_BEATS) {
                    toggleWallExplode(stop.explodedTarget)
                  }
                }}
                className="cursor-pointer group flex items-center gap-2.5 py-0.5"
                aria-label={`跳至 ${stop.tip}`}
              >
                <span className="pointer-events-none text-[11.5px] opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-85 group-hover:translate-x-0 whitespace-nowrap">
                  {stop.tip}
                </span>
                {isCurrent ? (
                  <span
                    className="font-mono-tech text-[10.5px] tracking-[0.06em]"
                    style={{ color: activeAccent }}
                  >
                    {stop.label}
                  </span>
                ) : null}
                <span className="relative flex items-center justify-end w-[22px] h-[2px]">
                  {isCurrent ? (
                    <motion.span
                      layoutId="rail-active-tick"
                      transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.75 }}
                      className="block w-[22px] h-[1.5px]"
                      style={{ backgroundColor: activeAccent }}
                    />
                  ) : (
                    <span
                      className="block w-[9px] h-[1.5px] transition-opacity duration-200 group-hover:opacity-65"
                      style={{ backgroundColor: 'currentColor', opacity: 0.28 }}
                    />
                  )}
                </span>
              </button>
            )
          })}
        </aside>
      ) : null}

      {/* DESKTOP & TABLET (>= 768px): LOCKED 100svh 3-PLANE ARCHIVAL SHEET GLIDE */}
      <div className="hidden md:block fixed inset-0 w-full h-[100svh] overflow-hidden bg-[#D8D1C5]">
        <AnimatePresence initial={false} custom={{ dir: direction, beat: activeBeat }} mode="sync">
          <motion.div
            key={`beat-${activeBeat}`}
            custom={{ dir: direction, beat: activeBeat }}
            variants={sheetVariants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{ backgroundColor: getBeatPaperColor(activeBeat) }}
            className="absolute inset-0 overflow-hidden will-change-transform"
          >
            {/* Leading sunlit 1px archival paper bevel visible during vertical sheet flight */}
            <motion.div
              aria-hidden="true"
              custom={{ dir: direction, beat: activeBeat }}
              variants={sheetBevelVariants}
              className="pointer-events-none absolute top-0 inset-x-0 h-[1px] z-30"
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.82) 50%, rgba(255,255,255,0.18) 100%)',
              }}
            />

            {/* Plane 3: Subtle camera-breath inner settlement (oversized 3.6% bleed guarantees zero edge gap) */}
            <motion.div
              custom={{ dir: direction, beat: activeBeat }}
              variants={sheetContentVariants}
              style={{ transformOrigin: '50% 42%' }}
              className="w-full h-full will-change-transform"
            >
              {activeBeat === 0 ? (
                <OpeningSlide
                  onGoNext={() => goToBeat(1)}
                  playSignature={!hasLeftOpening}
                />
              ) : activeBeat === REEL_BEAT ? (
                <FdeReelStage onOpenChapter={onOpenChapter} />
              ) : activeBeat === TOTAL_BEATS ? (
                <GalleryWallSlide
                  exploded={wallExploded}
                  onToggleExplode={toggleWallExplode}
                  onOpenChapter={onOpenChapter}
                  onOpenReel={() => goToBeat(REEL_BEAT)}
                />
              ) : activeChapter ? (
                <ChapterStageDispatcher
                  chapter={activeChapter}
                  onOpenChapter={onOpenChapter}
                />
              ) : null}
            </motion.div>

            {/* Realistic warm shadow veil cast onto the receding sheet underneath */}
            <motion.div
              aria-hidden="true"
              custom={{ dir: direction, beat: activeBeat }}
              variants={sheetScrimVariants}
              className="pointer-events-none absolute inset-0 z-40"
              style={{ backgroundColor: '#1A1714' }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* MOBILE (< 768px): Clean Natural Vertical Flow + DotMatrix Proof */}
      <div className="md:hidden w-full">
        <section className="min-h-[88svh] bg-[#FAF9F5] text-[#141413] px-6 pt-6 pb-14 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[12px] text-[#78756E]">
            <LowkiiSignature className="w-[62px] h-auto text-[#141413]" />
            <div className="flex items-center gap-5">
              <a href="#mob-fde-reel" className="text-[#C46444] font-medium">
                FDE 作品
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
              兼顾 0→1 商业化 AI 产品与 142 家企业交付，用五维实录与短片记下这两年的架构与取舍。
            </p>
            <div className="mt-7 pt-5 border-t border-black/10 w-full grid grid-cols-3 gap-2 text-center">
              <div className="flex flex-col items-center">
                <DotMatrixNumber value="142" size="sm" activeColor="#141413" />
                <div className="mt-2 text-[11px] text-[#78756E]">866 万 ARR</div>
              </div>
              <div className="flex flex-col items-center">
                <DotMatrixNumber value="20W+" size="sm" activeColor="#C46444" />
                <div className="mt-2 text-[11px] text-[#78756E]">5 款 SaaS</div>
              </div>
              <div className="flex flex-col items-center">
                <DotMatrixNumber value="1→9" size="sm" activeColor="#141413" />
                <div className="mt-2 text-[11px] text-[#78756E]">FDE 梯队</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-black/10 flex items-center justify-between font-mono-tech text-[11px] text-[#78756E]">
            <span>2025 — 2026</span>
            <span className="text-[#141413]">下滑浏览 ↓</span>
          </div>
        </section>

        {EDITORIAL_CHAPTERS.slice(0, 1).map((chapter) => (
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
              className="font-mono-tech text-[11px] tracking-[0.10em]"
              style={{ color: chapter.theme.accent }}
            >
              {chapter.index} / 05
            </div>

            <div className="py-1">
              <ChapterPosterSpecimen
                chapterId={chapter.id}
                accent={chapter.theme.accent}
                text={chapter.theme.text}
                muted={chapter.theme.muted}
                rule={chapter.theme.rule}
              />
            </div>

            <h2 className="font-serif-cn text-[26px] font-semibold leading-[1.28]">
              {chapter.title}
            </h2>

            <p className="text-[14.5px] leading-[1.82]" style={{ color: chapter.theme.body }}>
              {chapter.oneLiner}
            </p>

            <button
              type="button"
              onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] text-[13.5px] font-medium"
              style={{
                backgroundColor: chapter.theme.text,
                color: chapter.theme.bg,
              }}
            >
              <span>阅读完整实录</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.section>
        ))}

        <FdeReelStage compactMobile onOpenChapter={onOpenChapter} />

        {EDITORIAL_CHAPTERS.slice(1).map((chapter) => (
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
              className="font-mono-tech text-[11px] tracking-[0.10em]"
              style={{ color: chapter.theme.accent }}
            >
              {chapter.index} / 05
            </div>

            <div className="py-1">
              <ChapterPosterSpecimen
                chapterId={chapter.id}
                accent={chapter.theme.accent}
                text={chapter.theme.text}
                muted={chapter.theme.muted}
                rule={chapter.theme.rule}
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
              onClick={(e) => onOpenChapter(chapter.id, { x: e.clientX, y: e.clientY })}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] text-[13.5px] font-medium"
              style={{
                backgroundColor: chapter.theme.text,
                color: chapter.theme.bg,
              }}
            >
              <span>阅读完整实录</span>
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
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[#55534E]">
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
