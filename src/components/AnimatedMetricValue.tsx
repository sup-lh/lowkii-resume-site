import { useEffect, useState } from 'react'
import type { RecordMetric } from '../data/editorialChapters'

/**
 * Quiet 340ms exponential rolling number inspired by Still (Quiet Precision V4)
 * & MicroCraft. Strictly tabular-nums; preserves metal-type arrows (→), prefixes, and units.
 * Pure numeric values (e.g. "142", "91.8", "1,448", "+240") smoothly roll in; non-numeric
 * tokens (e.g. "Docker", "V1→V3", "168/183") render immediately with crisp typographic rules.
 */
function useExponentialRoll(raw: string, enabled: boolean): string {
  const match = raw.match(/^([+-]?)(\d[\d,]*)(\.\d+)?$/)
  const canRoll = enabled && Boolean(match)
  const [display, setDisplay] = useState(raw)

  useEffect(() => {
    if (!canRoll || !match) {
      setDisplay(raw)
      return
    }
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setDisplay(raw)
      return
    }

    const sign = match[1] ?? ''
    const intPart = match[2] ?? '0'
    const decPart = match[3] ?? ''
    const hasCommas = intPart.includes(',')
    const decimals = decPart ? decPart.length - 1 : 0
    const target = parseFloat(intPart.replace(/,/g, '') + decPart)
    const startVal = target * 0.42
    const duration = 360
    const start = performance.now()

    let rafId = 0
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      // Expo-out matching cubic-bezier(0.22, 1, 0.36, 1)
      const eased = 1 - Math.pow(1 - t, 3.4)
      const val = startVal + (target - startVal) * eased
      const fixed = val.toFixed(decimals)
      const [iStr, dStr] = fixed.split('.')
      const formattedInt = hasCommas ? Number(iStr).toLocaleString('en-US') : iStr
      setDisplay(`${sign}${formattedInt}${dStr !== undefined ? `.${dStr}` : ''}`)
      if (t < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        setDisplay(raw)
      }
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [raw, canRoll])

  return display
}

interface AnimatedMetricValueProps {
  metric: RecordMetric
  roll?: boolean
  size?: 'stage' | 'detail' | 'hero'
}

export function AnimatedMetricValue({
  metric,
  roll = false,
  size = 'detail',
}: AnimatedMetricValueProps) {
  const shown = useExponentialRoll(metric.value, roll)
  const arrowParts = shown.includes('→') ? shown.split('→') : null

  const sizeClass =
    size === 'hero'
      ? 'text-[clamp(44px,4.2vw,72px)] leading-[1.02]'
      : size === 'stage'
        ? 'text-[clamp(32px,2.75vw,52px)] leading-[1.05]'
        : 'text-[clamp(28px,2.3vw,40px)] leading-[1.08]'

  const arrowClass =
    size === 'hero'
      ? 'text-[clamp(22px,2vw,34px)]'
      : size === 'stage'
        ? 'text-[clamp(18px,1.5vw,26px)]'
        : 'text-[clamp(17px,1.3vw,22px)]'

  const unitClass =
    size === 'hero'
      ? 'text-[clamp(16px,1.25vw,22px)]'
      : size === 'stage'
        ? 'text-[clamp(14px,1.08vw,19px)]'
        : 'text-[clamp(13.5px,0.95vw,16px)]'

  return (
    <div
      className={`font-display-serif tabular-nums tracking-[-0.015em] mb-1.5 ${sizeClass}`}
    >
      {metric.prefix ? (
        <span className={`font-sans font-normal opacity-60 mr-0.5 align-[2px] ${arrowClass}`}>
          {metric.prefix}
        </span>
      ) : null}
      {arrowParts ? (
        <>
          {arrowParts[0]}
          <span className={`font-sans font-light opacity-45 mx-1 align-[2px] ${arrowClass}`}>
            →
          </span>
          {arrowParts[1]}
        </>
      ) : (
        shown
      )}
      {metric.unit ? (
        <span className={`font-sans font-medium opacity-75 ml-0.5 ${unitClass}`}>
          {metric.unit}
        </span>
      ) : null}
    </div>
  )
}
