/**
 * Hand-crafted 2D Fountain-Pen Handwritten SVG Signature for "Lowkii".
 * Same ink hand as the Hero doodle boy & Dahon P10:
 * fluid round-cap strokes + warm butter (#FFE382) & ember (#FF6B1A) ii dots.
 *
 * Variants:
 * - `nav`: crisp top-left header signature with pen draw-in animation
 * - `watermark`: large quiet footer signature right above the Shenzhen skyline
 */

const PEN_STROKES = [
  // L — expressive tall fountain-pen sweep
  { d: 'M 25 9 C 22 21, 17 34, 14 44 C 21 44.5, 31 43.5, 41 41.5', delay: '60ms', dur: '340ms' },
  // o — organic hand-drawn oval
  { d: 'M 61 27 C 56 23, 46 26, 45 35 C 44 43, 52 46, 59 42 C 65 38, 66 29, 59 26', delay: '260ms', dur: '280ms' },
  // w — fluid double-valley wave
  { d: 'M 71 27 C 72 35, 74 42, 77 43 C 80 43, 84 35, 86 28 C 87 35, 90 42, 94 43 C 98 43, 102 34, 105 26', delay: '440ms', dur: '320ms' },
  // k — tall stem
  { d: 'M 118 10 C 116 21, 114 33, 113 44', delay: '660ms', dur: '200ms' },
  // k — arm & kick
  { d: 'M 131 24 C 125 28, 119 32, 115 35 C 121 36, 127 40, 134 44', delay: '780ms', dur: '220ms' },
  // first i stem
  { d: 'M 145 27 C 144 33, 143 39, 143 44', delay: '920ms', dur: '160ms' },
  // second i stem with subtle finishing tail
  { d: 'M 160 27 C 159 33, 158 39, 159 44 C 161 44.5, 165 43.5, 170 41', delay: '1010ms', dur: '190ms' },
] as const

interface LowkiiWordmark2DProps {
  variant?: 'nav' | 'watermark'
  className?: string
  /** Controls whether the nav pen draw-in animation runs (default true) */
  play?: boolean
}

export function LowkiiWordmark2D({
  variant = 'nav',
  className = '',
  play = true,
}: LowkiiWordmark2DProps) {
  if (variant === 'watermark') {
    return (
      <svg
        viewBox="0 0 184 56"
        className={`select-none overflow-visible ${className}`}
        fill="none"
        role="img"
        aria-label="Lowkii"
      >
        <g
          stroke="currentColor"
          strokeWidth={2.05}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {PEN_STROKES.map((s, idx) => (
            <path key={`wm-${idx}`} d={s.d} />
          ))}
        </g>
        {/* Subtle butter & ember ink dots */}
        <circle
          cx={146.5}
          cy={17.5}
          r={2.6}
          fill="#FFE382"
          stroke="currentColor"
          strokeWidth={1.3}
        />
        <circle cx={162} cy={17.5} r={2.4} fill="#FF6B1A" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 184 56"
      className={`overflow-visible select-none ${className}`}
      fill="none"
      role="img"
      aria-label="Lowkii"
    >
      <g
        stroke="currentColor"
        strokeWidth={2.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {PEN_STROKES.map((s, idx) => (
          <path
            key={`nav-${idx}`}
            d={s.d}
            pathLength={1}
            className="pen-sign-stroke"
            style={{
              animationDelay: s.delay,
              animationDuration: s.dur,
              animationPlayState: play ? 'running' : 'paused',
            }}
          />
        ))}
      </g>
      {/* Signature ii dots: butter yellow + surgical ember */}
      <circle
        cx={146.5}
        cy={17.5}
        r={2.7}
        fill="#FFE382"
        stroke="currentColor"
        strokeWidth={1.4}
        className="pen-sign-dot"
        style={{
          animationDelay: '1080ms',
          animationPlayState: play ? 'running' : 'paused',
        }}
      />
      <circle
        cx={162}
        cy={17.5}
        r={2.5}
        fill="#FF6B1A"
        className="pen-sign-dot"
        style={{
          animationDelay: '1160ms',
          animationPlayState: play ? 'running' : 'paused',
        }}
      />
    </svg>
  )
}
