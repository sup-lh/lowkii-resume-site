/**
 * Lowkii's exact fountain-pen handwritten signature with zero-dot clean CSS draw-in.
 * Uses `currentColor` for ink strokes so it adapts effortlessly across light warm paper
 * and deep dark charcoal chapters while preserving the iconic butter (#FFE382) + ember (#FF6B1A) dots.
 */

const PEN_STROKES = [
  { d: 'M 25 9 C 22 21, 17 34, 14 44 C 21 44.5, 31 43.5, 41 41.5', delay: '60ms', dur: '340ms' },
  { d: 'M 61 27 C 56 23, 46 26, 45 35 C 44 43, 52 46, 59 42 C 65 38, 66 29, 59 26', delay: '260ms', dur: '280ms' },
  { d: 'M 71 27 C 72 35, 74 42, 77 43 C 80 43, 84 35, 86 28 C 87 35, 90 42, 94 43 C 98 43, 102 34, 105 26', delay: '440ms', dur: '320ms' },
  { d: 'M 118 10 C 116 21, 114 33, 113 44', delay: '660ms', dur: '200ms' },
  { d: 'M 131 24 C 125 28, 119 32, 115 35 C 121 36, 127 40, 134 44', delay: '780ms', dur: '220ms' },
  { d: 'M 145 27 C 144 33, 143 39, 143 44', delay: '920ms', dur: '160ms' },
  { d: 'M 160 27 C 159 33, 158 39, 159 44 C 161 44.5, 165 43.5, 170 41', delay: '1010ms', dur: '190ms' },
] as const

interface LowkiiSignatureProps {
  animated?: boolean
  className?: string
}

export function LowkiiSignature({ animated = false, className = '' }: LowkiiSignatureProps) {
  return (
    <svg
      viewBox="0 0 184 56"
      className={`overflow-visible select-none ${className}`}
      fill="none"
      role="img"
      aria-label="Lowkii"
    >
      <g stroke="currentColor" strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round">
        {PEN_STROKES.map((s, idx) =>
          animated ? (
            <path
              key={`sig-a-${idx}`}
              d={s.d}
              pathLength={1}
              className="pen-sign-stroke-clean"
              style={{
                animationDelay: s.delay,
                animationDuration: s.dur,
              }}
            />
          ) : (
            <path key={`sig-s-${idx}`} d={s.d} />
          ),
        )}
      </g>
      <circle
        cx={146.5}
        cy={17.5}
        r={2.7}
        fill="#FFE382"
        stroke="currentColor"
        strokeWidth={1.4}
        className={animated ? 'pen-sign-dot' : undefined}
        style={animated ? { animationDelay: '1080ms' } : undefined}
      />
      <circle
        cx={162}
        cy={17.5}
        r={2.5}
        fill="#FF6B1A"
        className={animated ? 'pen-sign-dot' : undefined}
        style={animated ? { animationDelay: '1160ms' } : undefined}
      />
    </svg>
  )
}
