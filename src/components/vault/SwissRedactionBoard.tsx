import { useState } from 'react'
import { hapticSound } from '../../utils/hapticSound'

/**
 * Interactive Swiss 12-Column Rhythm Redaction Board
 * Extracted from ui-vault (`swiss-grid-redaction` / SwissGridPlate.tsx `silence` layout)
 * Zero SVGs. Hover or tap any obsidian/brass redaction bar to reveal Lowkii's candid engineering truths.
 */
interface Segment {
  type: 'word' | 'bar'
  text?: string
  reveal?: string
  units: number
}

const MANIFESTO_ROWS: Segment[][] = [
  [
    { type: 'word', text: 'LESS', units: 4 },
    { type: 'bar', reveal: '不为炫技而自研', units: 8 },
  ],
  [
    { type: 'bar', reveal: '算清团队运维账', units: 3 },
    { type: 'word', text: 'HYPE.', units: 4 },
    { type: 'bar', reveal: '能退回零运维就退', units: 5 },
  ],
  [
    { type: 'word', text: 'MORE', units: 4 },
    { type: 'bar', reveal: 'big.Rat + 只读红线', units: 4 },
    { type: 'word', text: 'REAL', units: 4 },
  ],
  [
    { type: 'bar', reveal: '142 家 · 866 万 ARR', units: 5 },
    { type: 'word', text: 'SYSTEMS', units: 7 },
  ],
  [
    { type: 'word', text: 'THAT', units: 4 },
    { type: 'bar', reveal: '58 套套件 · 5 大中台', units: 4 },
    { type: 'word', text: 'SHIP.', units: 4 },
  ],
]

export function SwissRedactionBoard({
  accentColor = '#DFBF80',
  ruleColor = 'rgba(242, 238, 230, 0.18)',
  textColor = '#F2EEE6',
  mutedColor = 'rgba(242, 238, 230, 0.52)',
}: {
  accentColor?: string
  ruleColor?: string
  textColor?: string
  mutedColor?: string
}) {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({})

  const toggleBar = (id: string) => {
    hapticSound.tick(620)
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div
      className="mb-14 border p-5 sm:p-8"
      style={{
        borderColor: ruleColor,
        backgroundColor: 'rgba(242, 238, 230, 0.025)',
      }}
    >
      <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b" style={{ borderColor: ruleColor }}>
        <span className="font-mono-tech text-[11px] tracking-[0.12em] uppercase" style={{ color: accentColor }}>
          工程宣言 · 触碰黑条翻开底层注释
        </span>
        <button
          type="button"
          onClick={() => {
            hapticSound.snap()
            const allOpen = Object.values(revealedIds).filter(Boolean).length >= 5
            if (allOpen) {
              setRevealedIds({})
            } else {
              const next: Record<string, boolean> = {}
              MANIFESTO_ROWS.forEach((row, rIdx) =>
                row.forEach((seg, sIdx) => {
                  if (seg.type === 'bar') next[`${rIdx}-${sIdx}`] = true
                }),
              )
              setRevealedIds(next)
            }
          }}
          className="cursor-pointer font-mono-tech text-[11px] opacity-70 hover:opacity-100 transition-opacity"
          style={{ color: mutedColor }}
        >
          {Object.values(revealedIds).filter(Boolean).length >= 5 ? '全部遮回' : '全部揭开'}
        </button>
      </div>

      <div className="space-y-2.5 sm:space-y-3 select-none">
        {MANIFESTO_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="grid grid-cols-12 items-center gap-2 sm:gap-3 min-h-[42px] sm:min-h-[54px]">
            {row.map((seg, sIdx) => {
              const id = `${rIdx}-${sIdx}`
              if (seg.type === 'bar') {
                const isOpen = Boolean(revealedIds[id])
                return (
                  <button
                    key={id}
                    type="button"
                    onMouseEnter={() => {
                      if (!isOpen) {
                        hapticSound.tick(580 + rIdx * 40)
                        setRevealedIds((prev) => ({ ...prev, [id]: true }))
                      }
                    }}
                    onClick={() => toggleBar(id)}
                    style={{
                      gridColumn: `span ${seg.units} / span ${seg.units}`,
                      backgroundColor: isOpen ? accentColor : 'rgba(242, 238, 230, 0.14)',
                      color: isOpen ? '#141413' : 'transparent',
                    }}
                    className="h-[34px] sm:h-[42px] px-2.5 flex items-center justify-center overflow-hidden cursor-pointer transition-colors duration-200"
                  >
                    <span className="truncate font-mono-tech text-[11px] sm:text-[12px] font-medium tracking-[0.02em]">
                      {seg.reveal}
                    </span>
                  </button>
                )
              }

              return (
                <div
                  key={id}
                  style={{
                    gridColumn: `span ${seg.units} / span ${seg.units}`,
                    color: textColor,
                  }}
                  className="font-display-serif text-[clamp(26px,3.6vw,48px)] leading-none tracking-[-0.02em]"
                >
                  {seg.text}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
