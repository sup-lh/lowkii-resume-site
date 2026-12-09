import { useEffect, useRef, useState } from 'react'

/**
 * 5x7 architectural dot-matrix numerals extracted from ui-vault (diffused-dot-dashboard)
 * Pure HTML span grid (0 SVGs) with diagonal micro-wave ripple transitions on mount & value change.
 */
const GLYPH_MAP: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['01110', '10001', '00001', '00110', '00001', '10001', '01110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  '.': ['00', '00', '00', '00', '00', '11', '11'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  '%': ['11001', '11010', '00010', '00100', '01000', '01011', '10011'],
  'W': ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  '→': ['00000', '00100', '00110', '11111', '00110', '00100', '00000'],
  ' ': ['00', '00', '00', '00', '00', '00', '00'],
}

const SIZE_CONFIG = {
  xl: { dot: 5.5, gap: 2.8, charGap: 9 },
  lg: { dot: 4.5, gap: 2.4, charGap: 7.5 },
  md: { dot: 3.6, gap: 2.0, charGap: 6 },
  sm: { dot: 3.0, gap: 1.7, charGap: 5 },
} as const

export interface DotMatrixNumberProps {
  value: string
  size?: keyof typeof SIZE_CONFIG
  activeColor?: string
  inactiveColor?: string
  accentGlow?: boolean
  ariaLabel?: string
}

export function DotMatrixNumber({
  value,
  size = 'lg',
  activeColor = '#141413',
  inactiveColor = 'rgba(20, 20, 19, 0.08)',
  accentGlow = false,
  ariaLabel,
}: DotMatrixNumberProps) {
  const [lit, setLit] = useState(false)
  const prevValueRef = useRef<string>('')

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setLit(true))
    return () => window.cancelAnimationFrame(id)
  }, [])

  const prevValue = prevValueRef.current
  useEffect(() => {
    prevValueRef.current = value
  }, [value])

  const cfg = SIZE_CONFIG[size]
  const chars = value.split('')
  const prevChars = prevValue.split('')

  return (
    <div
      className="inline-flex items-end select-none leading-none"
      style={{ gap: `${cfg.charGap}px` }}
      role="img"
      aria-label={ariaLabel ?? value}
    >
      {chars.map((char, charIdx) => {
        const matrix = GLYPH_MAP[char] ?? GLYPH_MAP[' ']
        const prevChar = prevChars[charIdx] ?? ' '
        const prevMatrix = GLYPH_MAP[prevChar] ?? GLYPH_MAP[' ']
        const cols = matrix[0].length

        return (
          <div
            key={charIdx}
            className="grid shrink-0"
            style={{
              gridTemplateColumns: `repeat(${cols}, ${cfg.dot}px)`,
              gap: `${cfg.gap}px`,
            }}
          >
            {matrix.map((rowStr, rIdx) =>
              rowStr.split('').map((cell, cIdx) => {
                const isActive = lit && cell === '1'
                const wasActive = prevMatrix[rIdx]?.[cIdx] === '1'

                let delayMs = 0
                if (isActive && !wasActive) {
                  delayMs = rIdx * 16 + cIdx * 18 + (charIdx % 4) * 22
                } else if (!isActive && wasActive) {
                  delayMs = (6 - rIdx) * 10 + cIdx * 11
                }

                return (
                  <span
                    key={`${rIdx}-${cIdx}`}
                    className="block rounded-full"
                    style={{
                      width: `${cfg.dot}px`,
                      height: `${cfg.dot}px`,
                      backgroundColor: isActive ? activeColor : inactiveColor,
                      transform: isActive ? 'scale(1)' : 'scale(0.82)',
                      opacity: isActive ? 1 : 0.85,
                      boxShadow: isActive && accentGlow ? `0 0 8px ${activeColor}66` : 'none',
                      transition: `background-color 340ms cubic-bezier(0.22,1,0.36,1) ${delayMs}ms, transform 340ms cubic-bezier(0.22,1,0.36,1) ${delayMs}ms, opacity 340ms cubic-bezier(0.22,1,0.36,1) ${delayMs}ms`,
                    }}
                  />
                )
              }),
            )}
          </div>
        )
      })}
    </div>
  )
}
