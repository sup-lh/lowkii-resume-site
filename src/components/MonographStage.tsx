import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { ResumeProject } from '../data/resumeData'
import { buildMonographSpreads } from '../data/monographSpreads'

interface MonographEdition {
  vol: string
  englishTitle: string
  ribbonLabel: string
  supTag: string
  coverBg: string
  spineBg: string
  textColor: string
  mutedColor: string
  accentColor: string
  mistStyle: string
  isLightCover?: boolean
}

const EDITIONS: Record<ResumeProject['id'], MonographEdition> = {
  'fde-delivery-engine': {
    vol: 'VOL.01',
    englishTitle: 'FDE Delivery Engine',
    ribbonLabel: 'FDE 交付引擎',
    supTag: 'Mech',
    coverBg: '#1E231F',
    spineBg: '#151916',
    textColor: '#F5F0E4',
    mutedColor: 'rgba(245, 240, 228, 0.62)',
    accentColor: '#FFE382',
    mistStyle:
      'radial-gradient(ellipse 62% 58% at 50% 50%, rgba(235, 217, 174, 0.52) 0%, rgba(226, 212, 182, 0.22) 48%, transparent 76%)',
  },
  'enterprise-ai-systems': {
    vol: 'VOL.02',
    englishTitle: 'Enterprise Private AI',
    ribbonLabel: '企业级私有化 AI',
    supTag: 'Ent',
    coverBg: '#1A232E',
    spineBg: '#121922',
    textColor: '#F4F6F8',
    mutedColor: 'rgba(244, 246, 248, 0.62)',
    accentColor: '#FF6B1A',
    mistStyle:
      'radial-gradient(ellipse 62% 58% at 50% 50%, rgba(182, 200, 216, 0.46) 0%, rgba(206, 217, 228, 0.2) 48%, transparent 76%)',
  },
  'rag-multiagent-craft': {
    vol: 'VOL.03',
    englishTitle: 'RAG & Multi-Agent',
    ribbonLabel: 'RAG 与多智能体',
    supTag: 'Arch',
    coverBg: '#F1EADB',
    spineBg: '#E1D8C2',
    textColor: '#191918',
    mutedColor: 'rgba(25, 25, 24, 0.62)',
    accentColor: '#C89B3C',
    isLightCover: true,
    mistStyle:
      'radial-gradient(ellipse 62% 58% at 50% 50%, rgba(203, 212, 196, 0.5) 0%, rgba(229, 223, 206, 0.24) 48%, transparent 76%)',
  },
  aibijian: {
    vol: 'VOL.04',
    englishTitle: 'Aibijian SaaS Matrix',
    ribbonLabel: '智能笔尖 SaaS',
    supTag: 'SaaS',
    coverBg: '#221C19',
    spineBg: '#171311',
    textColor: '#FAF5EC',
    mutedColor: 'rgba(250, 245, 236, 0.64)',
    accentColor: '#FFE382',
    mistStyle:
      'radial-gradient(ellipse 62% 58% at 50% 50%, rgba(246, 216, 146, 0.5) 0%, rgba(238, 198, 168, 0.22) 48%, transparent 76%)',
  },
}

/** Bespoke Stripe-Press-inspired art-book cover graphic (pure editorial composition, zero flowcharts) */
function BookCoverArtwork({ id }: { id: ResumeProject['id'] }) {
  if (id === 'fde-delivery-engine') {
    return (
      <svg viewBox="0 0 220 180" className="w-full h-full" fill="none" aria-hidden="true">
        <g stroke="#FFE382" strokeOpacity="0.44" strokeWidth="0.95">
          <ellipse cx="110" cy="116" rx="92" ry="44" />
          <ellipse cx="110" cy="112" rx="74" ry="36" />
          <ellipse cx="110" cy="108" rx="56" ry="27" />
          <ellipse cx="110" cy="104" rx="38" ry="18" strokeOpacity="0.75" />
          <path d="M 18 116 Q 66 56 110 86 T 202 104" strokeOpacity="0.65" strokeWidth="1.15" />
          <path d="M 10 138 Q 74 72 126 106 T 212 128" strokeOpacity="0.32" />
        </g>
        <circle cx="110" cy="104" r="4" fill="#FF6B1A" />
        <circle cx="166" cy="108" r="2.5" fill="#FFE382" />
        <circle cx="54" cy="108" r="2.5" fill="#FFE382" />
      </svg>
    )
  }

  if (id === 'enterprise-ai-systems') {
    return (
      <svg viewBox="0 0 220 180" className="w-full h-full" fill="none" aria-hidden="true">
        <g stroke="rgba(244,246,248,0.16)" strokeWidth="0.8">
          {[32, 64, 96, 128, 160, 192].map((x) => (
            <line key={`v-${x}`} x1={x} y1="16" x2={x} y2="164" />
          ))}
          {[34, 66, 98, 130].map((y) => (
            <line key={`h-${y}`} x1="16" y1={y} x2="204" y2={y} />
          ))}
        </g>
        <rect x="32" y="66" width="64" height="64" fill="rgba(244,246,248,0.08)" stroke="rgba(244,246,248,0.38)" strokeWidth="1" />
        <rect x="128" y="34" width="64" height="96" fill="rgba(255,227,130,0.1)" stroke="rgba(255,227,130,0.45)" strokeWidth="1" />
        <line x1="112" y1="14" x2="112" y2="166" stroke="#FF6B1A" strokeWidth="1.6" strokeDasharray="4 3" />
        <circle cx="112" cy="98" r="4.5" fill="#FF6B1A" />
      </svg>
    )
  }

  if (id === 'rag-multiagent-craft') {
    return (
      <svg viewBox="0 0 220 180" className="w-full h-full" fill="none" aria-hidden="true">
        <g stroke="#191918" strokeOpacity="0.28" strokeWidth="0.9">
          <circle cx="136" cy="96" r="54" />
          <circle cx="136" cy="96" r="34" strokeDasharray="2 3" />
          <circle cx="88" cy="112" r="40" />
          <line x1="20" y1="96" x2="200" y2="96" strokeOpacity="0.18" />
        </g>
        <path
          d="M 14 28 L 58 64 L 94 56 L 128 96 L 176 74 L 210 92"
          stroke="#C89B3C"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 94 56 L 82 114 L 116 156 L 146 172"
          stroke="#C89B3C"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 128 96 L 166 138 L 208 148"
          stroke="#C89B3C"
          strokeWidth="1.25"
          strokeOpacity="0.78"
        />
        <circle cx="128" cy="96" r="3.5" fill="#FF6B1A" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 220 180" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M 24 128 C 24 62, 62 28, 110 28 C 158 28, 196 62, 196 128" stroke="#FFE382" strokeOpacity="0.7" strokeWidth="1.4" />
      <path d="M 44 128 C 44 74, 72 46, 110 46 C 148 46, 176 74, 176 128" stroke="#FF6B1A" strokeOpacity="0.85" strokeWidth="1.6" />
      <path d="M 64 128 C 64 88, 84 64, 110 64 C 136 64, 156 88, 156 128" stroke="#FFE382" strokeOpacity="0.85" strokeWidth="1.4" />
      <path d="M 84 128 C 84 102, 95 84, 110 84 C 125 84, 136 102, 136 128" stroke="#FAF5EC" strokeOpacity="0.5" strokeWidth="1.2" />
      {[26, 62, 98, 134, 170].map((x, i) => (
        <rect
          key={x}
          x={x}
          y="140"
          width="24"
          height="14"
          rx="2"
          fill={i % 2 === 0 ? '#FFE382' : '#FF6B1A'}
          fillOpacity={i % 2 === 0 ? 0.85 : 0.9}
        />
      ))}
    </svg>
  )
}

/** Shared Front Hardcover Face (used on the EXACT same Leaf 0 in both Closed and Open states!) */
function HardcoverFrontFace({
  project,
  edition,
}: {
  project: ResumeProject
  edition: MonographEdition
}) {
  return (
    <div
      style={{ backgroundColor: edition.coverBg, color: edition.textColor }}
      className="book-cloth-grain w-full h-full rounded-r-[7px] rounded-l-[2px] border border-black/20 shadow-[14px_22px_48px_rgba(20,20,20,0.22)] flex flex-col justify-between p-6 sm:p-7 overflow-hidden text-left select-none relative"
    >
      {/* Realistic spine hinge groove & soft oblique daylight sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[14px] bg-gradient-to-r from-black/30 via-white/12 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12]"
      />

      {/* Top Cover Header */}
      <div className="relative z-10 flex items-start justify-between gap-2">
        <div>
          <div
            className="font-mono-tech text-[9.5px] tracking-[0.12em] uppercase"
            style={{ color: edition.mutedColor }}
          >
            LOWKII MONOGRAPH · {edition.vol}
          </div>
          <div className="mt-1.5 font-display-serif text-[25px] sm:text-[29px] leading-[1.04] tracking-[-0.01em]">
            {edition.englishTitle}
          </div>
        </div>
        <span
          className="w-7 h-7 rounded-[3px] flex items-center justify-center font-display-serif text-[14px] font-bold shrink-0"
          style={{
            backgroundColor: edition.isLightCover ? '#191918' : edition.accentColor,
            color: edition.isLightCover ? '#F1EADB' : '#191918',
          }}
        >
          L
        </span>
      </div>

      {/* Center Art-Book Graphic */}
      <div className="relative z-10 my-auto -mx-2 h-[145px] sm:h-[172px]">
        <BookCoverArtwork id={project.id} />
      </div>

      {/* Bottom Cover Colophon */}
      <div className="relative z-10 pt-3 border-t border-current/15 space-y-1">
        <div className="text-[13px] sm:text-[14.5px] font-semibold leading-snug">
          {project.shortTitle}
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <span
            className="font-mono-tech text-[10px] truncate"
            style={{ color: edition.mutedColor }}
          >
            {project.heroMetricLabel}
          </span>
          <span
            className="font-mono-tech text-[13.5px] sm:text-[15px] font-bold tabular-nums shrink-0"
            style={{ color: edition.accentColor }}
          >
            {project.heroMetric}
          </span>
        </div>
      </div>
    </div>
  )
}

interface MonographStageProps {
  projects: ResumeProject[]
  onOpenChange?: (isOpen: boolean) => void
}

/**
 * Unified Single-Book 3D Flipbook Monograph Stage:
 *  - Borderless wide gallery stage (never boxed in!)
 *  - Clicking the book smoothly FLIP-expands THE EXACT SAME BOOK into full-viewport reading mode
 *  - Genuine 3D multi-leaf page turning (`rotateY(0 -> -180deg)` around center spine)
 *  - Desktop: 2-page physical spread flipbook | Mobile: 1-page swipeable 3D flipbook
 */
export function MonographStage({ projects, onOpenChange }: MonographStageProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  // spread: 0 = Closed Hardcover, 1..4 = Ch.01..Ch.04, 5 = Colophon & Outcomes
  const [spread, setSpread] = useState(0)
  const [turningLeaf, setTurningLeaf] = useState<number | null>(null)
  const [tilt, setTilt] = useState({ rx: 4, ry: 20 })
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
  )

  const stageRef = useRef<HTMLDivElement>(null)
  const closedBookRef = useRef<HTMLDivElement>(null)
  const flipHostRef = useRef<HTMLDivElement>(null)
  const closedRectRef = useRef<DOMRect | null>(null)
  const touchStartX = useRef<number | null>(null)
  const turnTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const project = projects[activeIdx] ?? projects[0]
  const edition = EDITIONS[project.id]

  const triggerLeafTurn = useCallback((nextSpread: number) => {
    setSpread((prev) => {
      if (prev === nextSpread) return prev
      const movingIdx = nextSpread > prev ? prev : nextSpread
      setTurningLeaf(movingIdx)
      if (turnTimerRef.current) window.clearTimeout(turnTimerRef.current)
      turnTimerRef.current = window.setTimeout(() => {
        setTurningLeaf(null)
      }, 780)
      return nextSpread
    })
  }, [])

  const handleOpenBook = useCallback(() => {
    if (isOpen || isClosing) return
    if (closedBookRef.current) {
      closedRectRef.current = closedBookRef.current.getBoundingClientRect()
    }
    setSpread(0)
    setIsOpen(true)
    onOpenChange?.(true)
  }, [isOpen, isClosing, onOpenChange])

  const handleCloseBook = useCallback(() => {
    if (!isOpen || isClosing) return
    setIsClosing(true)
    // Step 1: physically fold all pages shut back to hardcover cover!
    triggerLeafTurn(0)
    // Step 2: glide the closed book right back to its exact inline stage coordinates!
    window.setTimeout(() => {
      const host = flipHostRef.current
      const inlineEl = closedBookRef.current
      if (host && inlineEl) {
        const target = inlineEl.getBoundingClientRect()
        const curr = host.getBoundingClientRect()
        const dx = target.left + target.width / 2 - (curr.left + curr.width / 2)
        const dy = target.top + target.height / 2 - (curr.top + curr.height / 2)
        const scale = Math.max(0.35, Math.min(1, target.height / curr.height))
        host.style.transition = 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)'
        host.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`
      }
    }, 340)
    window.setTimeout(() => {
      setIsOpen(false)
      setIsClosing(false)
      onOpenChange?.(false)
    }, 680)
  }, [isOpen, isClosing, triggerLeafTurn, onOpenChange])

  const selectVolume = useCallback(
    (nextIdx: number) => {
      const wrapped = (nextIdx + projects.length) % projects.length
      if (isOpen) {
        // Flip smoothly to spread 1 of the newly selected volume
        setActiveIdx(wrapped)
        setSpread(1)
        setTurningLeaf(0)
      } else {
        setActiveIdx(wrapped)
        setSpread(0)
      }
    },
    [projects.length, isOpen],
  )

  const spreads = useMemo(
    () =>
      buildMonographSpreads(
        project,
        () => selectVolume(activeIdx + 1),
        handleCloseBook,
      ),
    [project, activeIdx, selectVolume, handleCloseBook],
  )

  const maxSpread = spreads.length // 5

  // Seamless FLIP animation when the EXACT SAME book lifts from inline stage into centered full-viewport reading!
  useLayoutEffect(() => {
    if (!isOpen) return
    const host = flipHostRef.current
    const from = closedRectRef.current
    if (!host || !from) {
      const t = window.setTimeout(() => triggerLeafTurn(1), 80)
      return () => window.clearTimeout(t)
    }

    const to = host.getBoundingClientRect()
    const fromCx = from.left + from.width / 2
    const fromCy = from.top + from.height / 2
    const toCx = to.left + to.width / 2
    const toCy = to.top + to.height / 2
    const dx = fromCx - toCx
    const dy = fromCy - toCy
    const scale = Math.max(0.32, Math.min(1, from.height / to.height))

    host.style.transition = 'none'
    host.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`
    void host.getBoundingClientRect()

    const rafId = requestAnimationFrame(() => {
      host.style.transition = 'transform 640ms cubic-bezier(0.22, 1, 0.36, 1)'
      host.style.transform = 'translate3d(0, 0, 0) scale(1)'
    })

    // Swing the physical hardcover cover open mid-glide so expansion & opening feel like ONE fluid gesture!
    const openTimer = window.setTimeout(() => {
      triggerLeafTurn(1)
    }, 170)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(openTimer)
    }
  }, [isOpen, triggerLeafTurn])

  // Lock page scroll & enable keyboard page flipping while book is open
  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseBook()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (spread < maxSpread) triggerLeafTurn(spread + 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (spread > 1) triggerLeafTurn(spread - 1)
        else if (spread === 1) handleCloseBook()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, spread, maxSpread, triggerLeafTurn, handleCloseBook])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isOpen || e.pointerType !== 'mouse' || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: 4 - ny * 10,
      ry: 20 + nx * 16,
    })
  }

  const handlePointerLeave = () => {
    setTilt({ rx: 4, ry: 20 })
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isOpen || touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const dx = endX - touchStartX.current
    touchStartX.current = null
    if (dx < -44 && spread < maxSpread) {
      triggerLeafTurn(spread + 1)
    } else if (dx > 44) {
      if (spread > 1) triggerLeafTurn(spread - 1)
      else if (spread === 1) handleCloseBook()
    }
  }

  // Build the 5 physical double-sided leaves for Desktop 2-page spread:
  // Leaf 0: Front = Hardcover Cover, Back = Spread 1 Left
  // Leaf k (1..4): Front = Spread k Right, Back = Spread (k+1) Left
  // Stationary Back Base: Spread 5 Right
  const desktopLeaves = [
    {
      key: `${project.id}-leaf-0`,
      isCover: true,
      front: <HardcoverFrontFace project={project} edition={edition} />,
      back: spreads[0].leftPage,
      backPageNum: '01',
    },
    {
      key: `${project.id}-leaf-1`,
      isCover: false,
      front: spreads[0].rightPage,
      frontPageNum: '02',
      back: spreads[1].leftPage,
      backPageNum: '03',
    },
    {
      key: `${project.id}-leaf-2`,
      isCover: false,
      front: spreads[1].rightPage,
      frontPageNum: '04',
      back: spreads[2].leftPage,
      backPageNum: '05',
    },
    {
      key: `${project.id}-leaf-3`,
      isCover: false,
      front: spreads[2].rightPage,
      frontPageNum: '06',
      back: spreads[3].leftPage,
      backPageNum: '07',
    },
    {
      key: `${project.id}-leaf-4`,
      isCover: false,
      front: spreads[3].rightPage,
      frontPageNum: '08',
      back: spreads[4].leftPage,
      backPageNum: '09',
    },
  ]

  return (
    <div className="space-y-4">
      {/* 1. Publisher Top Metadata Rule (centered max-w-[780px] aligned with page rhythm) */}
      <div className="max-w-[780px] mx-auto space-y-3">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--ink)]/20 font-mono-tech text-[11px] sm:text-[11.5px] tracking-[0.04em] text-[var(--ink-muted)]">
          <span className="whitespace-nowrap">
            [ <span className="hidden sm:inline">01 · SELECTED </span>MONOGRAPHS ]
          </span>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="tabular-nums text-[var(--ink)] whitespace-nowrap">
              [ {edition.vol} / 0{projects.length} ]
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => selectVolume(activeIdx - 1)}
                aria-label="上一册专著"
                className="cursor-target p-1 hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => selectVolume(activeIdx + 1)}
                aria-label="下一册专著"
                className="cursor-target p-1 hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. Stripe Press Editorial Italic/Upright Serif Title Ribbon */}
        <div className="ribbon-scroll flex items-baseline justify-start sm:justify-between gap-4 sm:gap-2 overflow-x-auto py-1 -mx-1 px-1">
          {projects.map((p, i) => {
            const ed = EDITIONS[p.id]
            const active = i === activeIdx
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectVolume(i)}
                className={`cursor-target group shrink-0 inline-flex items-baseline gap-0.5 transition-all duration-300 cursor-pointer pb-1 ${
                  active
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-faint)] hover:text-[var(--ink-secondary)]'
                }`}
              >
                <span
                  className={`text-[17px] sm:text-[18.5px] tracking-[-0.025em] leading-none transition-all ${
                    active ? 'font-bold not-italic oil-tab-active' : 'font-normal italic'
                  }`}
                >
                  {ed.ribbonLabel}
                </span>
                <sup className="font-display-serif italic text-[10.5px] opacity-70 -top-2">
                  ({ed.supTag})
                </sup>
              </button>
            )
          })}
        </div>
      </div>

      {/* 3. BORDERLESS Wide Gallery Stage (NO clip box! Book breathes freely over feathered mist) */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full min-h-[420px] sm:min-h-[490px] flex items-center justify-center py-6 sm:py-10 overflow-visible"
      >
        {/* Soft feathered atmospheric radial wash (zero borders, melts into graph paper) */}
        <div
          aria-hidden="true"
          style={{ background: edition.mistStyle }}
          className="pointer-events-none absolute -inset-x-6 sm:-inset-x-20 -inset-y-8 transition-[background] duration-700"
        />

        {/* INLINE CLOSED 3D HARDCOVER (smoothly hides while the portaled FLIP book is open!) */}
        <div
          ref={closedBookRef}
          className="book-stage-perspective relative z-20 flex items-center justify-center"
          style={{
            opacity: isOpen ? 0 : 1,
            pointerEvents: isOpen ? 'none' : 'auto',
          }}
        >
          {/* Grounded soft cast shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-[78%] h-[26px] rounded-full bg-[#141414]/22 blur-xl"
          />

          <div
            onClick={handleOpenBook}
            data-cursor-label={isOpen ? undefined : 'OPEN'}
            className={`book-3d-rig ${isOpen ? '' : 'cursor-target'} w-[236px] sm:w-[278px] lg:w-[306px] aspect-[3/4.05] cursor-pointer`}
            style={{
              transform: `rotateY(${tilt.ry}deg) rotateX(${tilt.rx}deg)`,
            }}
          >
            {/* Back Hardcover Board */}
            <div
              aria-hidden="true"
              style={{
                backgroundColor: edition.spineBg,
                transform: 'translateZ(-26px)',
              }}
              className="absolute inset-0 rounded-r-[7px] rounded-l-[2px] border border-black/20"
            />

            {/* 3D Layered Page-Block Edges */}
            <div className="book-3d-pages-right" aria-hidden="true" />
            <div className="book-3d-pages-bottom" aria-hidden="true" />

            {/* 3D Cloth Spine */}
            <div
              style={{ backgroundColor: edition.spineBg, color: edition.textColor }}
              className="book-3d-spine book-cloth-grain rounded-l-[3px] flex flex-col items-center justify-between py-5 px-1 border-y border-l border-black/20"
              aria-hidden="true"
            >
              <span className="font-mono-tech text-[8.5px] opacity-70">{edition.vol}</span>
              <span
                className="font-display-serif text-[12px] tracking-[0.08em] opacity-85 whitespace-nowrap"
                style={{ writingMode: 'vertical-rl' }}
              >
                {edition.englishTitle}
              </span>
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: edition.accentColor }}
              />
            </div>

            {/* Front Hardcover Face sitting at z=2px */}
            <div style={{ transform: 'translateZ(2px)' }} className="absolute inset-0">
              <HardcoverFrontFace project={project} edition={edition} />
            </div>
          </div>
        </div>
      </div>

      {/* PORTALED FULL-VIEWPORT OPEN 3D FLIPBOOK (Escapes CurvedSection transform so inset-0 covers 100% viewport!) */}
      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={project.shortTitle}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-between py-4 sm:py-6 px-3 sm:px-6"
          >
            {/* Full-viewport smoked gallery backdrop */}
            <div
              onClick={handleCloseBook}
              className="drawer-backdrop fixed inset-0 bg-[#F2EFE7]/94 backdrop-blur-md"
            />

            {/* Top Publisher Bar */}
            <div className="relative z-10 w-full max-w-[980px] flex items-center justify-between gap-3 px-1 tab-panel-settle">
              <div className="flex items-center gap-1.5 sm:gap-2.5 font-mono-tech text-[11.5px] sm:text-[12px]">
                {projects.map((p, i) => {
                  const active = i === activeIdx
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => selectVolume(i)}
                      className={`cursor-target px-1.5 py-0.5 transition-colors cursor-pointer ${
                        active
                          ? 'oil-tab-active font-semibold text-[var(--ink)]'
                          : 'text-[var(--ink-faint)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="hidden sm:inline">VOL.</span>
                      {p.index}
                    </button>
                  )
                })}
              </div>

              {/* Direct Chapter Flip Jumpers */}
              <div className="hidden md:flex items-center gap-3 font-mono-tech text-[11.5px]">
                {spreads.map((sp, i) => {
                  const pageIdx = i + 1
                  const active = spread === pageIdx
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => triggerLeafTurn(pageIdx)}
                      className={`cursor-target pb-0.5 transition-colors cursor-pointer ${
                        active
                          ? 'text-[var(--ink)] font-semibold border-b-2 border-[var(--ember)]'
                          : 'text-[var(--ink-faint)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {sp.chLabel} · {sp.tabTitle}
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={handleCloseBook}
                aria-label="合上专著"
                data-cursor-label="ESC"
                className="cursor-target inline-flex items-center gap-1.5 px-2 py-1 font-mono-tech text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">[Esc]</span>
                <span>合上专著</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* PHYSICAL 3D OPEN FLIPBOOK (FLIP-animated from exact closed cover coordinates!) */}
            <div
              ref={flipHostRef}
              className="book-stage-perspective relative z-10 flex items-center justify-center my-auto"
            >
              {/* Grounded soft cast shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 h-[26px] rounded-full bg-[#141414]/22 blur-xl transition-all duration-700"
                style={{
                  width: spread > 0 && isDesktop ? '86%' : '76%',
                }}
              />

              {isDesktop ? (
                /* ---- DESKTOP: TRUE 2-PAGE MULTI-LEAF 3D FLIPBOOK ---- */
                <div
                  className="book-3d-rig relative w-[min(94vw,980px)] h-[min(74vh,590px)]"
                  style={{
                    transform: spread === 0 ? 'translateX(-25%)' : 'translateX(0%)',
                  }}
                >
                  {/* Hardcover outer back-board cradle behind open spread */}
                  <div
                    aria-hidden="true"
                    style={{
                      backgroundColor: edition.spineBg,
                      transform: 'translateZ(-6px)',
                      opacity: spread > 0 ? 1 : 0,
                    }}
                    className="absolute -inset-x-[6px] -inset-y-[5px] rounded-[10px] shadow-[0_28px_70px_rgba(20,20,20,0.22)] transition-opacity duration-500"
                  />

                  {/* Stationary Final Back Page (Spread 5 Right — Colophon) */}
                  <div
                    style={{ transform: 'translateZ(-1px)' }}
                    className="page-right-gutter absolute top-0 bottom-0 left-1/2 w-1/2 rounded-r-[7px] bg-[#FCFBF7] border-y border-r border-[var(--rule-strong)] p-7 sm:p-8 flex flex-col justify-between overflow-y-auto folio-scroll"
                  >
                    <div className="flex-1">{spreads[4].rightPage}</div>
                    <div className="pt-3 flex justify-end font-mono-tech text-[10.5px] text-[var(--ink-faint)]">
                      PAGE 10 / 10
                    </div>
                  </div>

                  {/* 5 Physical Double-Sided Turning Paper Leaves (Leaf 0 = Real Hardcover Cover!) */}
                  {desktopLeaves.map((leaf, i) => {
                    const flipped = i < spread
                    const isTurning = i === turningLeaf
                    const zDepth = flipped ? (i + 1) * 0.9 : (desktopLeaves.length - i) * 0.9
                    const zIdx = isTurning
                      ? 40
                      : flipped
                        ? i + 2
                        : desktopLeaves.length - i + 2

                    return (
                      <div
                        key={leaf.key}
                        className="book-3d-leaf w-1/2"
                        style={{
                          zIndex: zIdx,
                          transform: `translateZ(${zDepth}px) rotateY(${flipped ? -180 : 0}deg)`,
                        }}
                      >
                        {/* FRONT FACE (Right Page before turning) */}
                        <div className="book-3d-face">
                          {leaf.isCover ? (
                            <div
                              onClick={() => triggerLeafTurn(1)}
                              className="w-full h-full cursor-pointer"
                            >
                              {leaf.front}
                            </div>
                          ) : (
                            <div
                              onClick={() => {
                                if (spread < maxSpread) triggerLeafTurn(spread + 1)
                              }}
                              className="page-right-gutter w-full h-full rounded-r-[7px] bg-[#FCFBF7] border-y border-r border-[var(--rule-strong)] p-7 sm:p-8 flex flex-col justify-between cursor-pointer group"
                            >
                              <div className="flex-1 min-h-0 overflow-y-auto folio-scroll pr-1">
                                {leaf.front}
                              </div>
                              <div className="pt-3 border-t border-[var(--rule-subtle)] flex items-center justify-between font-mono-tech text-[10.5px] text-[var(--ink-faint)]">
                                <span>
                                  {edition.vol} · {edition.englishTitle}
                                </span>
                                <span className="group-hover:text-[var(--ember)] transition-colors">
                                  翻下一页 ({leaf.frontPageNum}/10) →
                                </span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* BACK FACE (Left Page after leaf flips -180deg!) */}
                        <div className="book-3d-face-back">
                          <div
                            onClick={() => {
                              if (spread > 1) triggerLeafTurn(spread - 1)
                              else handleCloseBook()
                            }}
                            className="page-left-gutter w-full h-full rounded-l-[7px] bg-[#FCFBF7] border-y border-l border-[var(--rule-strong)] p-7 sm:p-8 flex flex-col justify-between cursor-pointer group"
                          >
                            <div className="flex-1 min-h-0 overflow-y-auto folio-scroll pr-1">
                              {leaf.back}
                            </div>
                            <div className="pt-3 border-t border-[var(--rule-subtle)] flex items-center justify-between font-mono-tech text-[10.5px] text-[var(--ink-faint)]">
                              <span className="group-hover:text-[var(--ember)] transition-colors">
                                ← {spread === 1 ? '合上封面' : `翻上一页 (${leaf.backPageNum}/10)`}
                              </span>
                              <span>{project.kindTag}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                /* ---- MOBILE (< 768px): TRUE 1-PAGE 3D SWIPEABLE FLIPBOOK ---- */
                <div className="book-3d-rig relative w-[calc(100vw-24px)] max-w-[430px] h-[74dvh]">
                  <div className="page-right-gutter absolute inset-0 rounded-[10px] bg-[#FCFBF7] border border-[var(--rule-strong)] shadow-xl p-5 overflow-y-auto folio-scroll">
                    {spreads[4].mobilePage}
                  </div>

                  {[
                    { key: `${project.id}-m-0`, isCover: true, content: <HardcoverFrontFace project={project} edition={edition} /> },
                    { key: `${project.id}-m-1`, isCover: false, content: spreads[0].mobilePage },
                    { key: `${project.id}-m-2`, isCover: false, content: spreads[1].mobilePage },
                    { key: `${project.id}-m-3`, isCover: false, content: spreads[2].mobilePage },
                    { key: `${project.id}-m-4`, isCover: false, content: spreads[3].mobilePage },
                  ].map((mLeaf, i) => {
                    const flipped = i < spread
                    const zIdx = flipped ? i + 1 : 20 - i
                    return (
                      <div
                        key={mLeaf.key}
                        className="book-3d-leaf left-0 w-full"
                        style={{
                          zIndex: zIdx,
                          transform: `rotateY(${flipped ? -128 : 0}deg)`,
                          opacity: flipped ? 0 : 1,
                          pointerEvents: flipped ? 'none' : 'auto',
                          transition:
                            'transform 680ms cubic-bezier(0.24, 0.86, 0.28, 1), opacity 420ms ease-out',
                        }}
                      >
                        {mLeaf.isCover ? (
                          <div className="w-full h-full">{mLeaf.content}</div>
                        ) : (
                          <div className="page-right-gutter w-full h-full rounded-[10px] bg-[#FCFBF7] border border-[var(--rule-strong)] shadow-xl p-5 overflow-y-auto folio-scroll">
                            {mLeaf.content}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Bottom Page-Flip Controls */}
            <div className="relative z-10 w-full max-w-[980px] flex items-center justify-between gap-3 px-1 pb-[env(safe-area-inset-bottom)] font-mono-tech text-[12px] text-[var(--ink-muted)] tab-panel-settle">
              <button
                type="button"
                onClick={() => {
                  if (spread > 1) triggerLeafTurn(spread - 1)
                  else handleCloseBook()
                }}
                className="cursor-target inline-flex items-center gap-1.5 py-1 hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{spread <= 1 ? '合上封面' : '上一页'}</span>
              </button>

              <span className="text-[11px] text-[var(--ink-faint)] tabular-nums">
                {spread > 0
                  ? `${spreads[spread - 1]?.chLabel ?? ''} · ${spreads[spread - 1]?.tabTitle ?? ''} (${spread}/${maxSpread})`
                  : edition.vol}
              </span>

              <button
                type="button"
                disabled={spread >= maxSpread}
                onClick={() => {
                  if (spread < maxSpread) triggerLeafTurn(spread + 1)
                }}
                className={`cursor-target inline-flex items-center gap-1.5 py-1 transition-colors ${
                  spread >= maxSpread
                    ? 'opacity-30 cursor-default'
                    : 'hover:text-[var(--ink)] cursor-pointer'
                }`}
              >
                <span>下一页</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>,
          document.body,
        )}

      {/* 4. Publisher Bottom Action Bar on Main Page (aligned cleanly with 780px editorial column) */}
      <div className="max-w-[780px] mx-auto pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[var(--rule)] pt-4">
        <div className="space-y-1 min-w-0">
          <div className="font-mono-tech text-[11.5px] tracking-[0.04em] text-[var(--ink)] flex items-center gap-2">
            <span className="text-[var(--ember)]">[▶]</span>
            <span className="font-semibold truncate">{project.shortTitle}</span>
            <span className="hidden sm:inline text-[var(--ink-faint)]">
              · {project.heroMetric}
            </span>
          </div>
          <p className="text-[13.5px] leading-[1.68] text-[var(--ink-muted)] max-w-[540px]">
            {project.oneLiner}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenBook}
          data-cursor-label="OPEN"
          className="cursor-target shrink-0 inline-flex items-center gap-1.5 py-1.5 font-mono-tech text-[12.5px] text-[var(--ink)] font-semibold hover:text-[var(--ember)] transition-colors cursor-pointer"
        >
          <span>翻开专著</span>
          <span>[+]</span>
        </button>
      </div>
    </div>
  )
}
