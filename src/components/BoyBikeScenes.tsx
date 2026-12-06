/**
 * Hand-drawn narrative vignettes of the round-glasses doodle boy and his
 * Dahon P10 folding bike across Shenzhen moments & landmarks.
 *
 * Project scenes use a compact miniature 1px window frame (x: 28..172, y: 34..98)
 * so the boy, Dahon P10 wheels, buildings, streetlamps, and lighthouses physically
 * break OUT across all four borders by 16-26px.
 *
 * Hover behavior: zero float, zero tilt — instead the scene comes alive in place
 * (windows light up, lamps click on, bike wheels spin, coffee steam rises).
 */

const INK = '#1A1A1C'
const YELLOW = '#FFE382'
const ORANGE = '#FF6B1A'

function DoodleHead({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* 3 signature stray hairs */}
      <path d="M 1 -15 C 3 -19 5 -21 8 -22 M 5 -14 C 7 -18 10 -19 12 -19 M -2 -15 C -1 -19 1 -21 3 -22" strokeWidth={1.45} />
      <circle cx={0} cy={0} r={14.5} fill="#FFFFFF" strokeWidth={1.85} />
      {/* Round glasses */}
      <circle cx={-5} cy={-0.5} r={4.2} fill="#FFFFFF" strokeWidth={1.55} />
      <circle cx={5} cy={-0.3} r={4.2} fill="#FFFFFF" strokeWidth={1.55} />
      <path d="M -0.8 -0.5 Q 0 -1.6 0.8 -0.4" strokeWidth={1.35} />
      <circle cx={-4.2} cy={-0.5} r={1.4} fill={INK} stroke="none" />
      <circle cx={5.8} cy={-0.3} r={1.4} fill={INK} stroke="none" />
      <path d="M -2 7 Q 0.8 9 3.6 7" strokeWidth={1.45} />
    </g>
  )
}

function MiniDahon({
  x,
  y,
  scale = 1,
  folded = false,
  headlightOnHover = false,
  headlightAlways = false,
  spinWheelsOnHover = false,
}: {
  x: number
  y: number
  scale?: number
  folded?: boolean
  headlightOnHover?: boolean
  headlightAlways?: boolean
  spinWheelsOnHover?: boolean
}) {
  if (folded) {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <circle cx={0} cy={0} r={11.5} fill="#FFFFFF" strokeWidth={1.75} />
        <circle cx={5.5} cy={-1} r={11.5} fill="#FFFFFF" strokeWidth={1.75} strokeOpacity={0.65} />
        <circle cx={0} cy={0} r={2.2} fill={ORANGE} stroke="none" />
        <path d="M -2 -2 L 8 -15 L 14.5 -6 L 4 2" strokeWidth={1.7} />
        <path d="M 6 -15 L 6 -24 M 2 -24 L 10 -24" strokeWidth={1.65} />
        <rect x={1} y={-10.5} width={5.5} height={3.5} rx={1} className="scene-lit-fill" strokeWidth={1.25} />
      </g>
    )
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Warm headlight cone */}
      {(headlightOnHover || headlightAlways) && (
        <path
          d="M 27 -17 L 56 -26 L 56 -7 Z"
          fill={YELLOW}
          stroke="none"
          className={headlightAlways ? 'opacity-45 scene-pulse' : 'scene-on-hover'}
          style={headlightOnHover ? { opacity: undefined } : undefined}
        />
      )}

      {/* Rear wheel */}
      <circle cx={-18} cy={0} r={11.5} fill="#FFFFFF" strokeWidth={1.75} />
      {spinWheelsOnHover && (
        <g className="scene-spokes" strokeOpacity={0.35} strokeWidth={1.05}>
          <line x1={-18} y1={-9.5} x2={-18} y2={9.5} />
          <line x1={-27.5} y1={0} x2={-8.5} y2={0} />
        </g>
      )}
      <circle cx={-18} cy={0} r={2.1} fill={ORANGE} stroke="none" />

      {/* Front wheel */}
      <circle cx={19} cy={0} r={11.5} fill="#FFFFFF" strokeWidth={1.75} />
      {spinWheelsOnHover && (
        <g className="scene-spokes" strokeOpacity={0.35} strokeWidth={1.05}>
          <line x1={19} y1={-9.5} x2={19} y2={9.5} />
          <line x1={9.5} y1={0} x2={28.5} y2={0} />
        </g>
      )}
      <circle cx={19} cy={0} r={2.1} fill={ORANGE} stroke="none" />

      {/* Iconic straight folding main beam + center hinge latch */}
      <path d="M -18 0 L -4 -10 L 16 -10 L 19 0" strokeWidth={1.8} />
      <rect x={3} y={-12.5} width={5.5} height={5} rx={1.2} fill={ORANGE} strokeWidth={1.25} />
      {/* Tall folding stem & flat handlebar */}
      <path d="M 16 -10 L 18 -31 M 13 -31 L 23 -32" strokeWidth={1.75} />
      {/* Seatpost & saddle */}
      <path d="M -4 -10 L -8 -25 M -13 -25 L -3 -25" strokeWidth={1.75} />
      {/* Retro round headlight */}
      <circle
        cx={23}
        cy={-16}
        r={3.2}
        fill={headlightAlways ? YELLOW : undefined}
        className={headlightOnHover ? 'scene-lit-fill' : undefined}
        strokeWidth={1.45}
      />
    </g>
  )
}

export interface BoyBikeSceneProps {
  id: string
  className?: string
  /** Show the recessed miniature 1px window frame for unmistakable physical grid breakout */
  framed?: boolean
  /** Keep hover highlights permanently lit (e.g. inside DetailDrawer) */
  alwaysLit?: boolean
}

export function BoyBikeScene({
  id,
  className = '',
  framed = true,
  alwaysLit = false,
}: BoyBikeSceneProps) {
  const rootClass = `${alwaysLit ? 'scene-always-on ' : ''}${className}`

  // 01: FDE Delivery Engine — Shenzhen Bay Seawall Lighthouse guiding the peloton; wheels spin & beam lights on hover
  if (id === 'fde-delivery-engine' || id === 'crossborder-ai-system') {
    return (
      <svg viewBox="0 0 200 116" className={rootClass} fill="none" aria-hidden="true">
        {framed && (
          <rect x={28} y={34} width={144} height={62} rx={6} className="scene-win-frame" strokeWidth={1} />
        )}

        <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
          {/* Minimalist Shenzhen Bay cable-stayed bridge pylon breaking ABOVE top (y=12) */}
          <path d="M 38 86 L 44 12 L 50 86" strokeWidth={1.35} strokeOpacity={0.34} />
          <path d="M 44 22 L 18 76 M 44 30 L 68 76 M 44 40 L 82 76" strokeWidth={1.05} strokeOpacity={0.22} />

          {/* Sea wave breaking cleanly past left/right */}
          <path
            d="M 14 103 Q 36 98 58 103 T 102 103 T 146 103 T 188 103"
            strokeWidth={1.3}
            strokeOpacity={0.3}
          />

          {/* Lighthouse breaking ABOVE top (y=16) and RIGHT edge (x=180 > 172) */}
          <path d="M 162 96 L 166 26 L 176 26 L 180 96 Z" fill="#FFFFFF" strokeWidth={1.75} />
          <rect x={165} y={17} width={12} height={9} rx={1.5} className="scene-lit-fill" strokeWidth={1.5} />
          <circle cx={171} cy={21.5} r={2.6} fill={ORANGE} stroke="none" className="scene-on-hover" />
          {/* Lighthouse beam turns ON on hover */}
          <path
            d="M 165 20 L 122 10 L 122 32 L 165 24 Z"
            fill={YELLOW}
            fillOpacity={0.44}
            stroke="none"
            className="scene-on-hover"
          />

          {/* Boy actively riding Dahon P10 — head breaks 21px ABOVE top (y=13), wheels roll past bottom (y=102) & SPIN on hover */}
          <MiniDahon x={98} y={88} scale={1.08} headlightOnHover={true} spinWheelsOnHover={true} />
          <DoodleHead cx={92} cy={31} scale={0.82} />
          <path d="M 87 44 L 91 69 L 101 69 L 99 44 Z" fill="#FFFFFF" strokeWidth={1.8} />
          <path d="M 98 51 L 116 49" strokeWidth={1.75} />
          <path d="M 93 69 L 88 86 M 99 69 L 104 84" strokeWidth={1.75} />

          {/* Wind speed lines appear & drift on hover */}
          <g className="scene-wind" strokeWidth={1.35}>
            <path d="M 52 44 L 66 44 M 46 53 L 60 53" />
          </g>
        </g>
      </svg>
    )
  }

  // 02: Enterprise Tech Park Gate — Building roof & Boy's head break OUT top; Dahon P10 rear wheel breaks OUT left & bottom
  if (id === 'enterprise-ai-systems' || id === 'enterprise-private-integration') {
    return (
      <svg viewBox="0 0 200 116" className={rootClass} fill="none" aria-hidden="true">
        {/* Miniature 1px window frame deliberately smaller than subjects */}
        {framed && (
          <rect x={28} y={34} width={144} height={62} rx={6} className="scene-win-frame" strokeWidth={1} />
        )}

        <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
          {/* Enterprise Tech Park Building — roof breaks 22px ABOVE top frame (y=12 < 34) & right edge */}
          <rect x={130} y={12} width={48} height={86} rx={5} fill="#FFFFFF" strokeWidth={1.85} />
          <rect x={139} y={24} width={11} height={11} rx={2} className="scene-lit-fill" strokeWidth={1.45} />
          <rect x={157} y={24} width={11} height={11} rx={2} className="scene-lit-fill scene-lit-fill-d1" strokeWidth={1.45} />
          <rect x={139} y={45} width={29} height={16} rx={3} className="scene-lit-fill scene-lit-fill-d2" strokeWidth={1.45} />
          <circle cx={153.5} cy={53} r={2.5} fill={ORANGE} stroke="none" className="scene-on-hover" />
          {/* Door */}
          <path d="M 148 98 L 148 78 L 160 78 L 160 98" strokeWidth={1.55} />

          {/* Parked Dahon P10 — rear wheel breaks OUT left of frame (x=13 < 28) & below bottom (y=105 > 96) */}
          <MiniDahon x={38} y={92} scale={1.02} />

          {/* Boy — head & 3 hairs break 20px ABOVE top frame (y=14 < 34) */}
          <DoodleHead cx={94} cy={31} scale={0.84} />
          <path d="M 88 45 L 87 74 L 101 74 L 100 45 Z" fill="#FFFFFF" strokeWidth={1.85} />
          <path d="M 90 74 L 87 101 M 98 74 L 104 101" strokeWidth={1.85} />
          {/* Arms holding bridge cable into building */}
          <path d="M 100 54 C 110 55 118 56 130 56" strokeWidth={1.8} />
          <path d="M 102 54.5 C 112 55.5 120 56 129 56" stroke={ORANGE} strokeWidth={2.1} className="scene-wire-active" />
          <path d="M 88 56 C 80 62 74 64 68 62" strokeWidth={1.7} />
        </g>
      </svg>
    )
  }

  // 03: Night Streetlamp Bench — Lamp arch & Boy break ABOVE top; Dahon P10 breaks OUT left & bottom
  if (id === 'rag-multiagent-craft' || id === 'bailu-rag-platform') {
    return (
      <svg viewBox="0 0 200 116" className={rootClass} fill="none" aria-hidden="true">
        {framed && (
          <rect x={28} y={34} width={144} height={62} rx={6} className="scene-win-frame" strokeWidth={1} />
        )}

        <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
          {/* Streetlamp arching 25px ABOVE top edge (y=9 < 34) */}
          <path d="M 164 100 L 164 16 C 164 8 148 8 141 15" strokeWidth={1.85} />
          <path d="M 136 16 L 147 16 L 145 20.5 L 138 20.5 Z" className="scene-lit-fill" strokeWidth={1.45} />
          {/* Warm streetlamp light cone turns ON on hover */}
          <path
            d="M 138 21 L 116 74 L 160 74 L 145 21 Z"
            fill={YELLOW}
            fillOpacity={0.42}
            stroke="none"
            className="scene-on-hover"
          />

          {/* Park bench */}
          <path d="M 96 78 L 154 78 M 101 78 L 101 100 M 149 78 L 149 100 M 101 64 L 151 64" strokeWidth={1.75} />

          {/* Boy sitting & reading — head breaks out above top frame */}
          <DoodleHead cx={125} cy={35} scale={0.82} />
          <path d="M 119 48 L 119 76 L 132 76 L 131 48 Z" fill="#FFFFFF" strokeWidth={1.8} />
          <path d="M 122 76 L 116 102 M 129 76 L 135 102" strokeWidth={1.8} />

          {/* Open book lights up warm butter-yellow on hover */}
          <path d="M 104 62 L 116 58 L 116 69 L 104 72 Z" className="scene-lit-fill" strokeWidth={1.5} />
          <path d="M 116 58 L 128 62 L 128 72 L 116 69 Z" className="scene-lit-fill scene-lit-fill-d1" strokeWidth={1.5} />

          {/* Floating knowledge sparks appear on hover */}
          <g className="scene-on-hover">
            <circle cx={96} cy={40} r={2.4} fill={ORANGE} stroke="none" />
            <circle cx={85} cy={30} r={2} fill={INK} stroke="none" />
            <path d="M 85 30 L 96 40" strokeWidth={1.1} strokeOpacity={0.5} strokeDasharray="2 2" />
          </g>

          {/* Parked Dahon P10 breaking OUT left & bottom; headlight clicks ON on hover */}
          <MiniDahon x={40} y={92} scale={1.02} headlightOnHover={true} />
        </g>
      </svg>
    )
  }

  // 04: Sidewalk Café — Boy's head & SaaS cards break ABOVE top; Folded Dahon P10 breaks OUT right & bottom
  if (id === 'aibijian') {
    return (
      <svg viewBox="0 0 200 116" className={rootClass} fill="none" aria-hidden="true">
        {framed && (
          <rect x={28} y={34} width={144} height={62} rx={6} className="scene-win-frame" strokeWidth={1} />
        )}

        <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
          {/* Café awning hint breaking slightly above top left */}
          <path d="M 22 22 Q 56 10 90 22" strokeWidth={1.4} strokeOpacity={0.34} />

          {/* Boy seated at table — head breaks ABOVE top edge (y=15 < 34) */}
          <DoodleHead cx={58} cy={34} scale={0.84} />
          <path d="M 52 48 L 51 74 L 65 74 L 64 48 Z" fill="#FFFFFF" strokeWidth={1.8} />
          <path d="M 64 56 L 80 60" strokeWidth={1.75} />
          <path d="M 54 74 L 51 102 M 62 74 L 67 102" strokeWidth={1.8} />

          {/* Round bistro table */}
          <line x1={74} y1={64} x2={128} y2={64} strokeWidth={1.9} />
          <line x1={101} y1={64} x2={101} y2={100} strokeWidth={1.8} />
          <line x1={89} y1={100} x2={113} y2={100} strokeWidth={1.8} />

          {/* Laptop lights up warm butter-yellow on hover */}
          <path d="M 80 64 L 97 64 L 102 51 L 86 51 Z" className="scene-lit-fill" strokeWidth={1.55} />

          {/* Coffee cup + rising steam on hover */}
          <rect x={110} y={56} width={9.5} height={8} rx={1.5} fill="#FFFFFF" strokeWidth={1.45} />
          <path
            d="M 113 52 C 112 47 116 47 115 42 M 118 52 C 117 48 120 48 119 44"
            strokeWidth={1.25}
            className="scene-steam"
          />

          {/* Floating SaaS product cards breaking ABOVE top frame (y=16 < 34) */}
          <rect x={92} y={17} width={20} height={13} rx={3} className="scene-lit-fill scene-lit-fill-d1" strokeWidth={1.5} />
          <line x1={96} y1={23.5} x2={108} y2={23.5} strokeWidth={1.2} strokeOpacity={0.55} />
          <circle cx={112} cy={17} r={2.6} fill={ORANGE} stroke="none" className="scene-on-hover" />

          {/* Folded Dahon P10 breaking OUT past right edge (x=172) & bottom edge (y=96) */}
          <MiniDahon x={162} y={91} scale={1.08} folded={true} />
        </g>
      </svg>
    )
  }

  // Experience 01: FDE Lead Peloton
  if (id === 'fde') {
    return (
      <svg viewBox="0 0 260 130" className={rootClass} fill="none" aria-hidden="true">
        <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
          <line x1={12} y1={110} x2={248} y2={110} strokeWidth={1.2} strokeOpacity={0.22} strokeDasharray="3 6" />
          <path d="M 24 68 C 58 68 74 80 112 80" strokeWidth={1.4} strokeDasharray="3 4" strokeOpacity={0.45} />
          <path d="M 18 92 C 56 92 78 88 112 88" strokeWidth={1.5} strokeOpacity={0.65} />
          <circle cx={24} cy={68} r={4} fill="#FFFFFF" strokeWidth={1.6} />
          <circle cx={18} cy={92} r={4} fill={YELLOW} strokeWidth={1.6} />
          <circle cx={58} cy={80} r={3.5} fill="#FFFFFF" strokeWidth={1.5} />

          <MiniDahon x={154} y={96} scale={1.15} headlightAlways={true} />
          <DoodleHead cx={147} cy={43} scale={0.86} />
          <path d="M 142 56 L 146 79 L 157 79 L 154 56 Z" fill="#FFFFFF" strokeWidth={1.85} />
          <path d="M 154 62 L 173 60" strokeWidth={1.8} />
          <path d="M 142 63 C 132 58 126 52 122 46" strokeWidth={1.75} />
          <path d="M 148 79 L 144 94 M 154 79 L 160 92" strokeWidth={1.8} />

          <line x1={222} y1={110} x2={222} y2={58} strokeWidth={1.7} />
          <path d="M 222 58 L 244 65 L 222 72 Z" fill={YELLOW} strokeWidth={1.6} />
          <circle cx={222} cy={58} r={2.4} fill={ORANGE} stroke="none" className="scene-pulse" />
        </g>
      </svg>
    )
  }

  // Experience 02: Studio Origin
  return (
    <svg viewBox="0 0 260 130" className={rootClass} fill="none" aria-hidden="true">
      <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        <line x1={12} y1={110} x2={248} y2={110} strokeWidth={1.2} strokeOpacity={0.22} strokeDasharray="3 6" />

        <DoodleHead cx={56} cy={42} scale={0.86} />
        <path d="M 50 56 L 49 85 L 63 85 L 62 56 Z" fill="#FFFFFF" strokeWidth={1.85} />
        <path d="M 53 85 L 49 109 M 59 85 L 64 109" strokeWidth={1.85} />
        <path d="M 62 64 C 74 64 82 65 92 66" strokeWidth={1.8} />
        <path d="M 50 65 C 42 74 41 80 44 86" strokeWidth={1.75} />

        <MiniDahon x={96} y={96} scale={1.08} />

        <rect x={152} y={84} width={88} height={24} rx={5} fill="#FFFFFF" strokeWidth={1.8} />
        <line x1={170} y1={84} x2={170} y2={108} strokeOpacity={0.4} strokeWidth={1.4} />
        <line x1={188} y1={84} x2={188} y2={108} strokeOpacity={0.4} strokeWidth={1.4} />
        <line x1={206} y1={84} x2={206} y2={108} strokeOpacity={0.4} strokeWidth={1.4} />
        <line x1={224} y1={84} x2={224} y2={108} strokeOpacity={0.4} strokeWidth={1.4} />

        <rect x={158} y={48} width={38} height={28} rx={6} fill={YELLOW} strokeWidth={1.75} />
        <line x1={166} y1={59} x2={188} y2={59} strokeWidth={1.5} />
        <line x1={166} y1={66} x2={180} y2={66} strokeWidth={1.3} strokeOpacity={0.55} />

        <rect x={202} y={36} width={34} height={40} rx={6} fill="#FFFFFF" strokeWidth={1.75} />
        <circle cx={219} cy={52} r={5.5} fill={YELLOW} strokeWidth={1.5} />
        <circle cx={236} cy={36} r={2.5} fill={ORANGE} stroke="none" className="scene-pulse" />
      </g>
    </svg>
  )
}
