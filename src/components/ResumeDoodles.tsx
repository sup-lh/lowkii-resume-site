/**
 * Cohesive minimalist stick-figure SVG doodles matching the Hero doodle boy & oiloil.org aesthetic.
 * Same round-glasses doodle character, crisp #1A1A1C strokes, butter-yellow #FFE382 & orange #FF6B1A accents.
 */

const INK = '#1A1A1C'
const YELLOW = '#FFE382'
const ORANGE = '#FF6B1A'

function MiniDoodleHead({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* 3 stray hairs */}
      <path d="M 3 -19 C 5 -24 8 -26 11 -27 M 7 -18 C 10 -22 13 -24 16 -24 M 0 -19 C 1 -24 3 -26 5 -27" strokeWidth={1.6} />
      {/* Round head */}
      <circle cx={0} cy={0} r={19} fill="#FFFFFF" strokeWidth={2} />
      {/* Round glasses */}
      <circle cx={-6.5} cy={-1} r={5.4} fill="#FFFFFF" strokeWidth={1.7} />
      <circle cx={6.5} cy={-0.5} r={5.4} fill="#FFFFFF" strokeWidth={1.7} />
      <path d="M -1.1 -1 Q 0 -2.2 1.1 -0.8" strokeWidth={1.5} />
      <line x1={-12} y1={-1.5} x2={-18.5} y2={-3} strokeWidth={1.5} />
      <line x1={12} y1={-1} x2={18.5} y2={-2.5} strokeWidth={1.5} />
      {/* Pupils */}
      <circle cx={-5.2} cy={-1} r={1.8} fill={INK} stroke="none" />
      <circle cx={7.8} cy={-0.5} r={1.8} fill={INK} stroke="none" />
      {/* Gentle smile */}
      <path d="M -2.5 9.5 Q 1 12 4.5 9.5" strokeWidth={1.6} />
    </g>
  )
}

export function ExperienceDoodle({ variant }: { variant: 'fde' | 'saas' }) {
  if (variant === 'fde') {
    // Stick-figure orchestrating enterprise AI nodes & FDE pipeline (echoing oiloil.org API7.ai card)
    return (
      <svg viewBox="0 0 280 150" className="w-full h-full max-w-[260px]" aria-hidden="true">
        <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Flowing multi-client data lines */}
          <path d="M 14 48 C 46 48 52 72 86 72" strokeWidth={1.6} strokeDasharray="3 4" opacity={0.55} />
          <path d="M 14 78 C 44 78 56 78 86 78" strokeWidth={1.7} opacity={0.75} />
          <path d="M 14 108 C 46 108 52 84 86 84" strokeWidth={1.6} strokeDasharray="3 4" opacity={0.55} />
          <circle cx={14} cy={48} r={4.5} fill="#FFFFFF" strokeWidth={1.7} />
          <circle cx={14} cy={78} r={4.5} fill={YELLOW} strokeWidth={1.7} />
          <circle cx={14} cy={108} r={4.5} fill="#FFFFFF" strokeWidth={1.7} />

          {/* Stick-figure boy plugging pipeline into AI hub */}
          <MiniDoodleHead cx={112} cy={46} scale={0.82} />
          <path d="M 106 62 L 104 104 L 122 104 L 120 62 Z" fill="#FFFFFF" strokeWidth={1.9} />
          {/* Left arm holding connector */}
          <path d="M 105 72 C 94 74 90 77 84 78" strokeWidth={1.8} />
          {/* Right arm connecting to FDE hub */}
          <path d="M 121 72 C 134 73 142 75 154 75" strokeWidth={1.8} />
          {/* Legs */}
          <path d="M 108 104 L 103 136 M 117 104 L 124 136" strokeWidth={1.85} />
          <ellipse cx={100} cy={137} rx={6} ry={2.6} fill="#FFFFFF" strokeWidth={1.7} />
          <ellipse cx={127} cy={137} rx={6} ry={2.6} fill="#FFFFFF" strokeWidth={1.7} />

          {/* Enterprise AI Hub + FDE Replication Nodes */}
          <rect x={156} y={50} width={44} height={50} rx={10} fill={YELLOW} strokeWidth={1.9} />
          <path d="M 168 68 L 178 58 L 188 68 L 178 78 Z" fill="#FFFFFF" strokeWidth={1.6} />
          <line x1={166} y1={88} x2={190} y2={88} strokeWidth={1.7} />
          <circle cx={178} cy={68} r={2.2} fill={ORANGE} stroke="none" />

          {/* Output branches to enterprise clients */}
          <path d="M 200 66 C 218 66 222 44 242 44" strokeWidth={1.7} />
          <path d="M 200 76 L 242 76" strokeWidth={1.7} />
          <path d="M 200 86 C 218 86 222 108 242 108" strokeWidth={1.7} />

          <rect x={242} y={34} width={24} height={20} rx={5} fill="#FFFFFF" strokeWidth={1.7} />
          <rect x={242} y={66} width={24} height={20} rx={5} fill="#FFFFFF" strokeWidth={1.7} />
          <rect x={242} y={98} width={24} height={20} rx={5} fill="#FFFFFF" strokeWidth={1.7} />
          <circle cx={254} cy={44} r={2.2} fill={ORANGE} stroke="none" />
          <circle cx={254} cy={76} r={2.2} fill={INK} stroke="none" />
          <circle cx={254} cy={108} r={2.2} fill={INK} stroke="none" />
        </g>
      </svg>
    )
  }

  // SaaS 5-module platform doodle
  return (
    <svg viewBox="0 0 280 150" className="w-full h-full max-w-[260px]" aria-hidden="true">
      <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Stick-figure assembling modular SaaS blocks */}
        <MiniDoodleHead cx={72} cy={46} scale={0.82} />
        <path d="M 65 62 L 64 104 L 82 104 L 80 62 Z" fill="#FFFFFF" strokeWidth={1.9} />
        <path d="M 65 73 C 54 84 52 94 56 102" strokeWidth={1.8} />
        <path d="M 81 72 C 98 69 108 66 122 66" strokeWidth={1.8} />
        <path d="M 69 104 L 64 136 M 77 104 L 84 136" strokeWidth={1.85} />
        <ellipse cx={61} cy={137} rx={6} ry={2.6} fill="#FFFFFF" strokeWidth={1.7} />
        <ellipse cx={87} cy={137} rx={6} ry={2.6} fill="#FFFFFF" strokeWidth={1.7} />

        {/* Stacked 5-platform base */}
        <rect x={126} y={96} width={128} height={24} rx={7} fill="#FFFFFF" strokeWidth={1.9} />
        <line x1={152} y1={96} x2={152} y2={120} strokeWidth={1.4} opacity={0.45} />
        <line x1={178} y1={96} x2={178} y2={120} strokeWidth={1.4} opacity={0.45} />
        <line x1={204} y1={96} x2={204} y2={120} strokeWidth={1.4} opacity={0.45} />
        <line x1={230} y1={96} x2={230} y2={120} strokeWidth={1.4} opacity={0.45} />

        {/* Upper SaaS app cards popping out */}
        <rect x={132} y={50} width={54} height={36} rx={8} fill={YELLOW} strokeWidth={1.9} />
        <line x1={142} y1={63} x2={174} y2={63} strokeWidth={1.7} />
        <line x1={142} y1={73} x2={164} y2={73} strokeWidth={1.4} opacity={0.55} />
        <circle cx={175} cy={73} r={2.6} fill={ORANGE} stroke="none" />

        <rect x={196} y={36} width={52} height={48} rx={8} fill="#FFFFFF" strokeWidth={1.9} />
        <circle cx={214} cy={56} r={7} fill={YELLOW} strokeWidth={1.6} />
        <path d="M 206 74 L 220 62 L 234 74" strokeWidth={1.6} />

        {/* Sparkle dots */}
        <path d="M 118 42 L 122 42 M 120 40 L 120 44" strokeWidth={1.6} />
        <circle cx={256} cy={30} r={2.4} fill={ORANGE} stroke="none" />
      </g>
    </svg>
  )
}

export function SkillDoodle({ variant }: { variant: 'backend' | 'ai' | 'cloud' | 'method' }) {
  if (variant === 'backend') {
    return (
      <svg viewBox="0 0 240 112" className="w-full h-24" aria-hidden="true">
        <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <MiniDoodleHead cx={48} cy={38} scale={0.72} />
          <path d="M 42 52 L 41 84 L 56 84 L 55 52 Z" fill="#FFFFFF" strokeWidth={1.8} />
          <path d="M 55 60 C 68 60 76 58 88 58" strokeWidth={1.7} />
          <path d="M 45 84 L 42 104 M 52 84 L 57 104" strokeWidth={1.75} />
          <ellipse cx={40} cy={105} rx={5} ry={2.2} fill="#FFFFFF" strokeWidth={1.6} />
          <ellipse cx={59} cy={105} rx={5} ry={2.2} fill="#FFFFFF" strokeWidth={1.6} />

          {/* Distributed nodes + MQ queue */}
          <rect x={92} y={24} width={44} height={24} rx={6} fill={YELLOW} strokeWidth={1.8} />
          <line x1={102} y1={36} x2={126} y2={36} strokeWidth={1.6} />
          <rect x={92} y={64} width={44} height={24} rx={6} fill="#FFFFFF" strokeWidth={1.8} />
          <line x1={102} y1={76} x2={126} y2={76} strokeWidth={1.6} />

          <path d="M 136 36 C 152 36 154 56 168 56" strokeWidth={1.6} />
          <path d="M 136 76 C 152 76 154 56 168 56" strokeWidth={1.6} />

          <rect x={168} y={38} width={52} height={36} rx={8} fill="#FFFFFF" strokeWidth={1.8} />
          <circle cx={182} cy={56} r={4} fill={ORANGE} stroke="none" />
          <line x1={192} y1={52} x2={210} y2={52} strokeWidth={1.6} />
          <line x1={192} y1={60} x2={206} y2={60} strokeWidth={1.4} opacity={0.5} />
        </g>
      </svg>
    )
  }

  if (variant === 'ai') {
    return (
      <svg viewBox="0 0 240 112" className="w-full h-24" aria-hidden="true">
        <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <MiniDoodleHead cx={48} cy={38} scale={0.72} />
          <path d="M 42 52 L 41 84 L 56 84 L 55 52 Z" fill="#FFFFFF" strokeWidth={1.8} />
          <path d="M 55 60 C 66 56 74 52 86 50" strokeWidth={1.7} />
          <path d="M 45 84 L 42 104 M 52 84 L 57 104" strokeWidth={1.75} />
          <ellipse cx={40} cy={105} rx={5} ry={2.2} fill="#FFFFFF" strokeWidth={1.6} />
          <ellipse cx={59} cy={105} rx={5} ry={2.2} fill="#FFFFFF" strokeWidth={1.6} />

          {/* Multi-agent triangle + rerank filter */}
          <circle cx={114} cy={34} r={14} fill={YELLOW} strokeWidth={1.8} />
          <circle cx={114} cy={34} r={3} fill={INK} stroke="none" />
          <circle cx={102} cy={78} r={12} fill="#FFFFFF" strokeWidth={1.8} />
          <circle cx={154} cy={76} r={12} fill="#FFFFFF" strokeWidth={1.8} />
          <line x1={110} y1={48} x2={105} y2={66} strokeWidth={1.6} />
          <line x1={124} y1={44} x2={146} y2={67} strokeWidth={1.6} />
          <line x1={114} y1={78} x2={142} y2={76} strokeWidth={1.5} strokeDasharray="3 3" />

          {/* Output insight card */}
          <path d="M 166 72 C 178 68 180 54 188 54" strokeWidth={1.6} />
          <rect x={188} y={32} width={36} height={46} rx={7} fill="#FFFFFF" strokeWidth={1.8} />
          <circle cx={206} cy={48} r={4.5} fill={ORANGE} stroke="none" />
          <line x1={196} y1={62} x2={216} y2={62} strokeWidth={1.6} />
          <line x1={196} y1={69} x2={211} y2={69} strokeWidth={1.4} opacity={0.5} />
        </g>
      </svg>
    )
  }

  if (variant === 'cloud') {
    return (
      <svg viewBox="0 0 240 112" className="w-full h-24" aria-hidden="true">
        <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Containers + Bridge */}
          <rect x={24} y={38} width={54} height={44} rx={8} fill="#FFFFFF" strokeWidth={1.8} />
          <rect x={32} y={47} width={16} height={12} rx={3} fill={YELLOW} strokeWidth={1.5} />
          <rect x={54} y={47} width={16} height={12} rx={3} fill="#FFFFFF" strokeWidth={1.5} />
          <rect x={32} y={63} width={38} height={11} rx={3} fill="#FFFFFF" strokeWidth={1.5} />

          {/* Bridge arrows */}
          <path d="M 78 54 L 122 54" strokeWidth={1.7} />
          <path d="M 116 49 L 122 54 L 116 59" strokeWidth={1.7} />
          <path d="M 122 66 L 78 66" strokeWidth={1.5} strokeDasharray="3 3" />
          <circle cx={100} cy={54} r={3.2} fill={ORANGE} stroke="none" />

          {/* Stick-figure carrying API key / ERP node */}
          <MiniDoodleHead cx={154} cy={38} scale={0.72} />
          <path d="M 148 52 L 147 84 L 162 84 L 161 52 Z" fill="#FFFFFF" strokeWidth={1.8} />
          <path d="M 148 60 C 138 60 132 58 124 58" strokeWidth={1.7} />
          <path d="M 162 60 C 174 60 180 58 190 58" strokeWidth={1.7} />
          <path d="M 151 84 L 148 104 M 158 84 L 163 104" strokeWidth={1.75} />
          <ellipse cx={146} cy={105} rx={5} ry={2.2} fill="#FFFFFF" strokeWidth={1.6} />
          <ellipse cx={165} cy={105} rx={5} ry={2.2} fill="#FFFFFF" strokeWidth={1.6} />

          {/* ERP box */}
          <rect x={190} y={40} width={34} height={38} rx={7} fill={YELLOW} strokeWidth={1.8} />
          <line x1={198} y1={54} x2={216} y2={54} strokeWidth={1.6} />
          <line x1={198} y1={63} x2={212} y2={63} strokeWidth={1.5} />
        </g>
      </svg>
    )
  }

  // method / whiteboard doodle (echoing oiloil.org Oil UI Pro card!)
  return (
    <svg viewBox="0 0 240 112" className="w-full h-24" aria-hidden="true">
      <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <MiniDoodleHead cx={52} cy={38} scale={0.72} />
        <path d="M 46 52 L 45 84 L 60 84 L 59 52 Z" fill="#FFFFFF" strokeWidth={1.8} />
        <path d="M 59 60 C 74 56 84 52 96 48" strokeWidth={1.7} />
        <path d="M 49 84 L 46 104 M 56 84 L 61 104" strokeWidth={1.75} />
        <ellipse cx={44} cy={105} rx={5} ry={2.2} fill="#FFFFFF" strokeWidth={1.6} />
        <ellipse cx={63} cy={105} rx={5} ry={2.2} fill="#FFFFFF" strokeWidth={1.6} />

        {/* Architecture whiteboard on easel */}
        <rect x={92} y={18} width={118} height={68} rx={8} fill="#FFFFFF" strokeWidth={1.9} />
        <line x1={92} y1={31} x2={210} y2={31} strokeWidth={1.3} opacity={0.4} />
        <circle cx={102} cy={24.5} r={1.8} fill={INK} stroke="none" />
        <circle cx={109} cy={24.5} r={1.8} fill={INK} stroke="none" />
        <circle cx={116} cy={24.5} r={1.8} fill={INK} stroke="none" />
        {/* Dashed wireframe box + pill */}
        <rect x={104} y={40} width={44} height={20} rx={4} strokeDasharray="3 3" strokeWidth={1.5} />
        <rect x={104} y={67} width={34} height={10} rx={5} fill={YELLOW} strokeWidth={1.6} />
        {/* Circle chart */}
        <circle cx={180} cy={58} r={16} fill="#FFFFFF" strokeWidth={1.7} />
        <path d="M 180 58 L 180 42 A 16 16 0 0 1 195 64 Z" fill={YELLOW} strokeWidth={1.5} />
        <circle cx={180} cy={58} r={2.2} fill={ORANGE} stroke="none" />
        {/* Easel legs */}
        <line x1={116} y1={86} x2={108} y2={106} strokeWidth={1.8} />
        <line x1={186} y1={86} x2={194} y2={106} strokeWidth={1.8} />
      </g>
    </svg>
  )
}
