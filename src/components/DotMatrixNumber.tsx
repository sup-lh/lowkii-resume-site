import React, { useEffect, useRef, useState } from 'react'

/**
 * 5x7 dot-matrix numeral component adapted from `diffused-dot-dashboard`,
 * tuned for Lowkii's monochrome Swiss graph-paper aesthetic with diagonal
 * per-dot ripple reveal on scroll and smooth state transitions.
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
  'x': ['00000', '00000', '10001', '01010', '00100', '01010', '10001'],
  '×': ['00000', '00000', '10001', '01010', '00100', '01010', '10001'],
  'W': ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  'w': ['00000', '00000', '10001', '10001', '10101', '11011', '01010'],
  'V': ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  'M': ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  'A': ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  'U': ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  '→': ['00000', '00100', '00010', '11111', '00010', '00100', '00000'],
  '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
  ' ': ['00', '00', '00', '00', '00', '00', '00'],
}

const SIZE_SPECS = {
  xl: { dot: 5.2, gap: 2.6, charGap: 9 },
  lg: { dot: 4.4, gap: 2.2, charGap: 7.5 },
  md: { dot: 3.6, gap: 1.9, charGap: 6.5 },
  sm: { dot: 3.0, gap: 1.6, charGap: 5.5 },
} as const

export interface DotMatrixNumberProps {
  value: string
  size?: keyof typeof SIZE_SPECS
  revealOnScroll?: boolean
  accentSymbols?: boolean
  ariaLabel?: string
}

const ACCENT_CHARS = new Set(['+', '%', '→', '×', '/'])

export const DotMatrixNumber: React.FC<DotMatrixNumberProps> = ({
  value,
  size = 'lg',
  revealOnScroll = true,
  accentSymbols = true,
  ariaLabel,
}) => {
  const hostRef = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(!revealOnScroll)

  useEffect(() => {
    if (!revealOnScroll || revealed) return
    const el = hostRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true)
      return
    }

    const checkVisible = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      if (rect.top < vh + 200 && rect.bottom > -120) {
        setRevealed(true)
        return true
      }
      return false
    }

    if (checkVisible()) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0, rootMargin: '200px 0px 200px 0px' },
    )
    observer.observe(el)

    const onScroll = () => {
      if (checkVisible()) {
        observer.disconnect()
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [revealOnScroll, revealed])

  const displayValue = revealed ? value : ' '.repeat(value.length)
  const prevValueRef = useRef<string>(displayValue)
  const prevValue = prevValueRef.current

  useEffect(() => {
    prevValueRef.current = displayValue
  }, [displayValue])

  const spec = SIZE_SPECS[size]
  const chars = displayValue.split('')
  const prevChars = prevValue.split('')

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={ariaLabel ?? value}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${spec.charGap}px`,
        userSelect: 'none',
        lineHeight: 1,
      }}
    >
      {chars.map((char, charIdx) => {
        const targetChar = value[charIdx] ?? ' '
        const matrix = GLYPH_MAP[char] ?? GLYPH_MAP[' ']
        const targetMatrix = GLYPH_MAP[targetChar] ?? GLYPH_MAP[' ']
        const prevChar = prevChars[charIdx] ?? ' '
        const prevMatrix = GLYPH_MAP[prevChar] ?? GLYPH_MAP[' ']
        // Lock column count to the target glyph so width never shifts during reveal!
        const cols = targetMatrix[0].length
        const isNarrow = cols <= 2
        const isAccent = accentSymbols && ACCENT_CHARS.has(char)

        return (
          <div
            key={charIdx}
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${cols}, ${spec.dot}px)`,
              gap: `${spec.gap}px`,
              margin: isNarrow ? '0 -1.5px' : undefined,
              flexShrink: 0,
            }}
          >
            {targetMatrix.map((_, rIdx) =>
              Array.from({ length: cols }).map((__, cIdx) => {
                const isActive = matrix[rIdx]?.[cIdx] === '1'
                const wasActive = prevMatrix[rIdx]?.[cIdx] === '1'

                let delayMs = 0
                if (isActive && !wasActive) {
                  delayMs = rIdx * 16 + cIdx * 18 + charIdx * 24
                } else if (!isActive && wasActive) {
                  delayMs = (6 - rIdx) * 10 + cIdx * 12
                }

                const activeBg = isAccent ? '#FF6B1A' : '#141414'
                const inactiveBg = 'rgba(20, 20, 20, 0.075)'

                return (
                  <span
                    key={`${rIdx}-${cIdx}`}
                    style={{
                      width: `${spec.dot}px`,
                      height: `${spec.dot}px`,
                      borderRadius: '50%',
                      backgroundColor: isActive ? activeBg : inactiveBg,
                      transform: isActive ? 'scale(1)' : 'scale(0.76)',
                      transition:
                        'background-color 340ms cubic-bezier(0.22, 1, 0.36, 1), transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                      transitionDelay: `${delayMs}ms`,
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
