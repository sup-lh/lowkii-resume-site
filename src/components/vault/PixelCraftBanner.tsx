import { useState } from 'react'
import { motion } from 'motion/react'
import { hapticSound } from '../../utils/hapticSound'

/**
 * Interactive Pixel-Cloud Craft Morph Banner
 * Inspired by ui-vault (`andreas-pixel-cloud-morph` / AndreasMorphStage.tsx)
 * Re-tokenized to Botanical Sage (#56734B ramp) with 32 morphing pixel bricks forming each craft emblem.
 * Zero SVGs.
 */
const SAGE_RAMP = [
  'transparent',
  '#D4DFCC',
  '#B4C8A8',
  '#8CAA7D',
  '#56734B',
  '#354B2D',
]

// Four distinct 8x4 pixel emblem silhouettes for Lowkii's 4 independent craft tracks
const CRAFT_MODES = [
  {
    id: 'beanbridge',
    label: 'BeanBridge',
    verbLeft: 'Hardware',
    verbRight: 'Voice Key',
    summary: 'Swift 5.10 + whisper.cpp · 把安克录音豆接入 Mac 随身对话 Codex / 豆包',
    grid: [
      [0, 0, 2, 4, 4, 2, 0, 0],
      [0, 2, 4, 5, 5, 4, 2, 0],
      [1, 3, 4, 4, 4, 4, 3, 1],
      [0, 0, 1, 3, 3, 1, 0, 0],
    ],
  },
  {
    id: 'skills',
    label: 'Agent Skills',
    verbLeft: 'Taste',
    verbRight: 'Engine',
    summary: '17+ 渐进披露 Skills × 31 套 ui-vault 设计系统 × StillCast 多平台中枢',
    grid: [
      [0, 1, 2, 3, 3, 2, 1, 0],
      [1, 3, 4, 5, 5, 4, 3, 1],
      [2, 4, 5, 4, 4, 5, 4, 2],
      [0, 1, 2, 3, 3, 2, 1, 0],
    ],
  },
  {
    id: 'oss',
    label: 'Open Source',
    verbLeft: 'Public',
    verbRight: 'Playbooks',
    summary: 'github.com/sup-lh/salesup · 中国企业双备案零遗漏手册 · 海外投流手册',
    grid: [
      [0, 3, 4, 1, 1, 4, 3, 0],
      [3, 5, 3, 0, 0, 3, 5, 3],
      [3, 5, 3, 0, 0, 3, 5, 3],
      [0, 3, 4, 1, 1, 4, 3, 0],
    ],
  },
  {
    id: 'goose',
    label: 'Multimodal',
    verbLeft: 'Vision',
    verbRight: '× IMU Lab',
    summary: 'YOLO + 双色颈环 + ByteTrack + 翼下三轴加速度计 7×24h 活跃度研究',
    grid: [
      [0, 0, 3, 4, 2, 0, 0, 0],
      [0, 3, 5, 4, 3, 2, 1, 0],
      [2, 4, 4, 3, 4, 5, 3, 1],
      [0, 1, 2, 0, 1, 2, 1, 0],
    ],
  },
] as const

export function PixelCraftBanner({
  accentColor,
  ruleStrong,
  bgSubtle,
  textColor,
  bodyColor,
  mutedColor,
}: {
  accentColor: string
  ruleStrong: string
  bgSubtle: string
  textColor: string
  bodyColor: string
  mutedColor: string
}) {
  const [modeIdx, setModeIdx] = useState(0)
  const mode = CRAFT_MODES[modeIdx]

  return (
    <div
      className="mb-14 border p-6 sm:p-8"
      style={{ borderColor: ruleStrong, backgroundColor: bgSubtle }}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b" style={{ borderColor: ruleStrong }}>
        <div className="flex flex-wrap items-center gap-2">
          {CRAFT_MODES.map((m, idx) => {
            const active = idx === modeIdx
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  hapticSound.tick(560 + idx * 70)
                  setModeIdx(idx)
                }}
                className="relative cursor-pointer px-3 py-1 font-mono-tech text-[11.5px] transition-opacity"
                style={{
                  color: active ? '#EEF2E8' : mutedColor,
                }}
              >
                {active ? (
                  <motion.span
                    layoutId="pixel-craft-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0"
                    style={{ backgroundColor: accentColor }}
                  />
                ) : null}
                <span className="relative z-10">{m.label}</span>
              </button>
            )
          })}
        </div>
        <span className="font-mono-tech text-[11px]" style={{ color: mutedColor }}>
          0{modeIdx + 1} / 04
        </span>
      </div>

      {/* Andreas-style Inline Pixel Cloud Morph Headline */}
      <div className="flex flex-col items-center text-center py-4 space-y-5">
        <div className="font-display-serif italic flex flex-wrap items-center justify-center gap-4 text-[clamp(30px,3.4vw,52px)] leading-none" style={{ color: textColor }}>
          <motion.span
            key={`l-${mode.id}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            {mode.verbLeft}
          </motion.span>

          {/* 8x4 Morphing Botanical Pixel Cloud Emblem */}
          <div className="inline-grid grid-cols-8 gap-[3px] p-1">
            {mode.grid.flatMap((row, rIdx) =>
              row.map((val, cIdx) => (
                <motion.span
                  key={`${rIdx}-${cIdx}`}
                  animate={{
                    scale: val === 0 ? 0.35 : 1,
                    opacity: val === 0 ? 0.08 : 1,
                    backgroundColor: val === 0 ? '#56734B' : SAGE_RAMP[val],
                    y: val === 0 ? 4 : 0,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 26,
                    delay: (rIdx * 4 + cIdx) * 0.012,
                  }}
                  className="block w-[9px] h-[9px] sm:w-[11px] sm:h-[11px] rounded-[1.5px]"
                />
              )),
            )}
          </div>

          <motion.span
            key={`r-${mode.id}`}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            {mode.verbRight}
          </motion.span>
        </div>

        <p className="text-[14px] max-w-[60ch] [text-wrap:balance]" style={{ color: bodyColor }}>
          {mode.summary}
        </p>
      </div>
    </div>
  )
}
