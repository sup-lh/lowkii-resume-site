import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { hapticSound } from '../../utils/hapticSound'

/**
 * Tactile Morphing Copy Button + 18-Particle Polar Burst
 * Extracted from ui-vault (`microcraft-six-interactions` / CompletionButtonDemo.tsx)
 * Pure HTML/CSS checkmark (zero `<svg>` inside!) so it works cleanly anywhere including Band 2.
 */
interface Particle {
  id: number
  angle: number
  distance: number
  size: number
  shape: 'dot' | 'pill' | 'diamond'
  delay: number
  colorIdx: number
}

const PARTICLES: Particle[] = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2 + (i % 2 === 0 ? 0.08 : -0.06)
  return {
    id: i,
    angle,
    distance: i % 3 === 0 ? 64 : i % 3 === 1 ? 50 : 38,
    size: i % 3 === 0 ? 6.5 : i % 3 === 1 ? 5 : 4,
    shape: i % 3 === 0 ? 'pill' : i % 3 === 1 ? 'dot' : 'diamond',
    delay: (i % 4) * 0.018,
    colorIdx: i % 3,
  }
})

interface ParticleCopyButtonProps {
  textToCopy?: string
  idleLabel?: string
  copiedLabel?: string
  accentColor?: string
  textColor?: string
  doneTextColor?: string
  borderColor?: string
  bgColor?: string
  doneBgColor?: string
  compact?: boolean
  pill?: boolean
  className?: string
  buttonClassName?: string
}

export function ParticleCopyButton({
  textToCopy = 'suplin00001@gmail.com',
  idleLabel = 'suplin00001@gmail.com',
  copiedLabel = '已复制邮箱 ✓',
  accentColor = '#DFBF80',
  textColor = '#F2EEE6',
  doneTextColor,
  borderColor = 'rgba(242, 238, 230, 0.24)',
  bgColor = 'transparent',
  doneBgColor,
  compact = false,
  pill = false,
  className = '',
  buttonClassName = '',
}: ParticleCopyButtonProps) {
  const [phase, setPhase] = useState<'idle' | 'burst' | 'done'>('idle')
  const [burstKey, setBurstKey] = useState(0)
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t))
    timersRef.current = []
  }

  useEffect(() => () => clearTimers(), [])

  const handleClick = useCallback(async () => {
    clearTimers()
    hapticSound.pop(520)
    try {
      await navigator.clipboard.writeText(textToCopy)
    } catch {
      // Clipboard may be restricted in non-HTTPS test contexts
    }

    setPhase('burst')
    setBurstKey((k) => k + 1)

    const t1 = window.setTimeout(() => {
      hapticSound.successChime()
      setPhase('done')
    }, 220)

    const t2 = window.setTimeout(() => {
      setPhase('idle')
    }, 2400)

    timersRef.current = [t1, t2]
  }, [textToCopy])

  const palette = [accentColor, textColor, '#C46444']

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Expanding Radial Halo */}
      <AnimatePresence>
        {phase !== 'idle' ? (
          <motion.span
            key={`halo-${burstKey}`}
            initial={{ scale: 0.45, opacity: 0.7 }}
            animate={{ scale: 2.2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
            style={{ borderColor: accentColor }}
            className="pointer-events-none absolute w-12 h-12 rounded-full border-2"
          />
        ) : null}
      </AnimatePresence>

      {/* 18 Polar Particles */}
      <AnimatePresence>
        {phase !== 'idle' ? (
          <div
            key={`burst-${burstKey}`}
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
          >
            {PARTICLES.map((p) => {
              const tx = Math.cos(p.angle) * p.distance
              const ty = Math.sin(p.angle) * p.distance
              const deg = (p.angle * 180) / Math.PI
              return (
                <motion.span
                  key={p.id}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: deg }}
                  animate={{
                    x: tx,
                    y: ty,
                    scale: [0, 1.25, 0.15],
                    opacity: [1, 1, 0],
                    rotate: deg + 36,
                  }}
                  transition={{
                    duration: 0.64,
                    delay: p.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    position: 'absolute',
                    width: p.shape === 'pill' ? p.size * 1.9 : p.size,
                    height: p.shape === 'pill' ? p.size * 0.62 : p.size,
                    backgroundColor: palette[p.colorIdx],
                    borderRadius: p.shape === 'diamond' ? 1.5 : 999,
                  }}
                />
              )
            })}
          </div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleClick}
        whileTap={{ scale: 0.95 }}
        animate={{
          borderColor: phase !== 'idle' ? (doneBgColor ?? accentColor) : borderColor,
          backgroundColor:
            phase === 'burst' ? accentColor : phase === 'done' ? (doneBgColor ?? bgColor) : bgColor,
          color:
            phase === 'burst'
              ? '#141413'
              : phase === 'done'
                ? (doneTextColor ?? accentColor)
                : textColor,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className={`relative z-10 cursor-pointer inline-flex items-center justify-center gap-2 border transition-opacity hover:opacity-92 whitespace-nowrap ${
          pill
            ? 'px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-[14.5px] sm:text-[15px] font-medium'
            : compact
              ? 'font-mono-tech px-3.5 py-1.5 rounded-[4px] text-[12px]'
              : 'font-mono-tech px-5 py-3 2xl:px-6 2xl:py-3.5 rounded-[4px] text-[clamp(12.5px,0.9vw,14.5px)]'
        } ${buttonClassName}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {phase === 'burst' ? (
            <motion.span
              key="check"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="inline-block w-3.5 h-2 border-l-2 border-b-2 -rotate-45 -translate-y-0.5"
              style={{ borderColor: '#141413' }}
            />
          ) : phase === 'done' ? (
            <motion.span
              key="done"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              {copiedLabel}
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              {idleLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
