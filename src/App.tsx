import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSelector } from '@xstate/react'
import gsap from 'gsap'
import { ArrowLeft, ArrowRight, Layers, Moon, Sun, X } from 'lucide-react'
import { FIELD_PADS, type FieldPadMeta } from '../spec/scene-contract'
import type { GalleryStateName } from '../spec/interaction.machine'
import caseStages from '../presets/case-stages.json'
import { getSharedGalleryActor } from './debug/sceneDebugProbe'
import { GalleryScene } from './scene/GalleryScene'
import {
  registerScrollNavigator,
  scrollToProgress,
  setTargetScrollProgress,
  snapScrollProgress,
  subscribeScroll,
} from './scene/scrollStore'
import {
  resetDetailTransition,
  startDetailEnter,
  startDetailExit,
  type DetailEntrySource,
} from './scene/detailTransitionStore'
import { TweakpanePanel } from './debug/TweakpanePanel'
import { DETAIL_CHAPTER_THEMES, DetailMagazineView } from './components/DetailMagazineView'

type StageCaseConfig = (typeof caseStages.cases)['fde-engine']

function parseRouteNoteIndex(): number | null {
  if (typeof window === 'undefined') return null
  const match = window.location.pathname.match(/^\/note\/([a-z0-9-]+)\/?$/i)
  if (!match) return null
  const idx = FIELD_PADS.findIndex((p) => p.id === match[1].toLowerCase())
  return idx >= 0 ? idx : null
}

export default function App() {
  const actor = useMemo(() => getSharedGalleryActor(), [])
  const snapshot = useSelector(actor, (s) => s)
  const galleryState = String(snapshot.value) as GalleryStateName
  const ctx = snapshot.context

  const initialRouteIdx = useMemo(() => parseRouteNoteIndex(), [])
  const [externalCurlProgress, setExternalCurlProgress] = useState<number | null>(null)
  const [detailsOpen, setDetailsOpen] = useState<boolean>(() => initialRouteIdx !== null)
  const [detailEntrySource, setDetailEntrySource] = useState<DetailEntrySource>('stage')
  const [detailInitialIndex, setDetailInitialIndex] = useState<number>(() => initialRouteIdx ?? 0)
  const [detailActiveIndex, setDetailActiveIndex] = useState<number>(() => initialRouteIdx ?? 0)
  const detailScrollFracRef = useRef(0)
  const detailsOpenRef = useRef(initialRouteIdx !== null)
  const detailActiveRef = useRef(initialRouteIdx ?? 0)
  const detailSourceRef = useRef<DetailEntrySource>('stage')
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [theme, setTheme] = useState<'day' | 'night'>('day')
  const [scrollPadIndex, setScrollPadIndex] = useState(0)
  const [inCatalogueZone, setInCatalogueZone] = useState(false)
  const [shelfSelectedIndex, setShelfSelectedIndex] = useState(5) // NOTE.06 lands dead-center!
  const [shelfHoveredIndex, setShelfHoveredIndex] = useState<number | null>(null)
  const shelfFocusRef = useRef(5)
  const [debugOpen, setDebugOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return new URLSearchParams(window.location.search).get('debug') === '1'
  })

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const paintingsTrackRef = useRef<HTMLDivElement>(null)
  const firstCardRef = useRef<HTMLDivElement>(null)
  const ribbonViewportRef = useRef<HTMLDivElement>(null)
  const ribbonTrackRef = useRef<HTMLDivElement>(null)
  const ribbonItemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const pointerRef = useRef({ x: 0, y: 0, active: false })
  const scrollTweenRef = useRef<gsap.core.Tween | null>(null)
  const isQaMode = useMemo(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('qa'),
    [],
  )

  const isReading =
    galleryState === 'SPREAD_OPENING' ||
    galleryState === 'SPREAD_READING' ||
    galleryState === 'DESK_FLIP_ENTERING' ||
    galleryState === 'DESK_FLIP_READING' ||
    galleryState === 'PAGE_TURNING'

  // Compute exact pixel stride between consecutive full-frame painting cards (calc(100vh - 158px) + 14px gap)
  const getScrollStride = useCallback(() => {
    const card = firstCardRef.current
    if (card) return card.offsetHeight + 14
    return Math.round(window.innerHeight - 158) + 14
  }, [])

  const cancelProgrammaticScroll = useCallback(() => {
    scrollTweenRef.current?.kill()
    scrollTweenRef.current = null
  }, [])

  // Land immediately in Hero Stage (or directly in /note/<slug> Detail Route when opened via direct URL!)
  useEffect(() => {
    if (!isQaMode && actor.getSnapshot().value === 'SHELF_IDLE') {
      const startIdx = initialRouteIdx ?? 0
      snapScrollProgress(startIdx)
      if (initialRouteIdx !== null) {
        startDetailEnter('stage', startIdx, true)
      }
      actor.send({
        type: 'FORCE_JUMP_STATE',
        state: 'PAD_INSPECT',
        padId: FIELD_PADS[startIdx].id,
        sheet: 1,
      })
    }
  }, [actor, isQaMode, initialRouteIdx])

  // Browser Back / Forward sync between `/` and `/note/<slug>`!
  useEffect(() => {
    const onPopState = () => {
      const idx = parseRouteNoteIndex()
      if (idx !== null) {
        setDetailInitialIndex(idx)
        setDetailActiveIndex(idx)
        setDetailsOpen(true)
        startDetailEnter(detailSourceRef.current, idx, false)
      } else if (detailsOpenRef.current) {
        const activeIdx = detailActiveRef.current
        const returnToShelf = detailSourceRef.current === 'shelf'
        startDetailExit(activeIdx, false, () => {
          setDetailsOpen(false)
          if (returnToShelf) {
            setShelfSelectedIndex(activeIdx)
            scrollToProgress(6.0, true)
          } else {
            scrollToProgress(activeIdx, true)
          }
        })
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // Register smooth/instant scroll navigator so top ribbon, catalog drawer, keyboard & QA probe drive real scrollTop!
  useEffect(() => {
    registerScrollNavigator((progress, instant = false) => {
      cancelProgrammaticScroll()
      const el = scrollContainerRef.current
      const stride = getScrollStride()
      const targetTop = progress * stride
      if (instant) {
        if (el) el.scrollTop = targetTop
        snapScrollProgress(progress)
      } else if (el) {
        // Crisp curved GSAP scroll glide (zero snap-back!)
        scrollTweenRef.current = gsap.to(el, {
          scrollTop: targetTop,
          duration: 0.78,
          ease: 'power3.inOut',
          onUpdate: () => {
            setTargetScrollProgress(el.scrollTop / Math.max(1, stride))
          },
          onComplete: () => {
            scrollTweenRef.current = null
          },
        })
      } else {
        setTargetScrollProgress(progress)
      }
    })
    return () => {
      cancelProgrammaticScroll()
      registerScrollNavigator(null)
    }
  }, [getScrollStride, cancelProgrammaticScroll])

  // Pure continuous native scroll -> silky curved spring damping in scrollStore (ZERO forced snap-back!)
  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current
    if (!el) return
    const stride = getScrollStride()
    if (stride <= 0) return
    setTargetScrollProgress(el.scrollTop / stride)
  }, [getScrollStride])

  useEffect(() => {
    shelfFocusRef.current = shelfSelectedIndex
  }, [shelfSelectedIndex])

  useEffect(() => {
    detailsOpenRef.current = detailsOpen
  }, [detailsOpen])

  useEffect(() => {
    detailActiveRef.current = detailActiveIndex
  }, [detailActiveIndex])

  // 60fps zero-rerender DOM subscription: glides top serif title ribbon horizontally & syncs discrete active pad!
  useEffect(() => {
    let lastPadIdx = -1
    let lastCat = false

    const updateRibbonAndActive = (snap: { bg: number; hero: number; ribbon: number }) => {
      // 0. Lenis-grade 60fps GPU smooth-scroll transform on the oil painting track itself (velvety curved damping!)
      if (paintingsTrackRef.current) {
        const stride = getScrollStride()
        paintingsTrackRef.current.style.transform = `translate3d(0, ${(-snap.bg * stride).toFixed(2)}px, 0)`
      }

      // 1. Horizontal scrub of Top Serif Title Ribbon synced with brisk ribbon track!
      const viewport = ribbonViewportRef.current
      const track = ribbonTrackRef.current
      if (viewport && track) {
        const ribbonPos = detailsOpenRef.current
          ? detailActiveRef.current
          : snap.bg >= 5.52
            ? shelfFocusRef.current
            : Math.max(0, Math.min(FIELD_PADS.length - 1, snap.ribbon))
        const i0 = Math.floor(ribbonPos)
        const i1 = Math.min(FIELD_PADS.length - 1, i0 + 1)
        const frac = ribbonPos - i0
        const el0 = ribbonItemRefs.current[i0]
        const el1 = ribbonItemRefs.current[i1]
        if (el0 && el1) {
          const c0 = el0.offsetLeft + el0.offsetWidth * 0.5
          const c1 = el1.offsetLeft + el1.offsetWidth * 0.5
          const focusCenter = c0 + (c1 - c0) * frac
          const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth)
          const desiredShift = Math.max(
            0,
            Math.min(maxShift, focusCenter - viewport.clientWidth * 0.44),
          )
          track.style.transform = `translate3d(${(-desiredShift).toFixed(1)}px, 0, 0)`
        }
      }

      // 2. Low-frequency discrete pad & catalogue zone sync (driven by brisk bg track so title leads the lagging 3D pad!)
      const cat = snap.bg >= 5.52
      const nearest = Math.max(0, Math.min(FIELD_PADS.length - 1, Math.round(snap.bg)))

      if (cat !== lastCat) {
        lastCat = cat
        setInCatalogueZone(cat)
        if (cat) {
          // Ensure NOTE.06 lands dead-center on entry before user clicks any flanking pad
          setShelfSelectedIndex(5)
        }
      }

      if (nearest !== lastPadIdx) {
        lastPadIdx = nearest
        setScrollPadIndex(nearest)
        const snapVal = String(actor.getSnapshot().value)
        if (!cat && snapVal === 'PAD_INSPECT') {
          const targetId = FIELD_PADS[nearest].id
          if (actor.getSnapshot().context.activePadId !== targetId) {
            actor.send({
              type: 'FORCE_JUMP_STATE',
              state: 'PAD_INSPECT',
              padId: targetId,
              sheet: 1,
            })
          }
        }
      }
    }

    return subscribeScroll(updateRibbonAndActive)
  }, [actor, getScrollStride])

  const effectiveIndex = detailsOpen
    ? detailActiveIndex
    : inCatalogueZone
      ? shelfSelectedIndex
      : scrollPadIndex
  const activePad: FieldPadMeta = FIELD_PADS[effectiveIndex] ?? FIELD_PADS[0]

  const jumpToPadStage = useCallback(
    (nextIdx: number) => {
      const wrapped = (nextIdx + FIELD_PADS.length) % FIELD_PADS.length
      const target = FIELD_PADS[wrapped]
      setExternalCurlProgress(null)
      setCatalogOpen(false)
      setShelfSelectedIndex(wrapped)
      actor.send({
        type: 'FORCE_JUMP_STATE',
        state: 'PAD_INSPECT',
        padId: target.id,
        sheet: 1,
      })
      scrollToProgress(wrapped)
    },
    [actor],
  )

  const handleToggleShelfCatalogue = () => {
    setExternalCurlProgress(null)
    setCatalogOpen(false)
    setDetailsOpen(false)
    if (inCatalogueZone) {
      actor.send({
        type: 'FORCE_JUMP_STATE',
        state: 'PAD_INSPECT',
        padId: FIELD_PADS[shelfSelectedIndex].id,
        sheet: 1,
      })
      scrollToProgress(shelfSelectedIndex)
    } else {
      if (isReading) {
        actor.send({ type: 'FORCE_JUMP_STATE', state: 'PAD_INSPECT', padId: activePad.id, sheet: 1 })
      }
      setShelfSelectedIndex(5)
      scrollToProgress(6.0)
    }
  }

  const openDetailsForIndex = useCallback(
    (targetIdx: number, source: DetailEntrySource = inCatalogueZone ? 'shelf' : 'stage') => {
      const targetPad = FIELD_PADS[targetIdx] ?? FIELD_PADS[0]
      setCatalogOpen(false)
      if (isReading) {
        actor.send({ type: 'CLOSE_SPREAD' })
      }
      detailSourceRef.current = source
      setDetailEntrySource(source)
      setDetailInitialIndex(targetIdx)
      setDetailActiveIndex(targetIdx)
      detailScrollFracRef.current = 0
      if (typeof window !== 'undefined' && !isQaMode) {
        const nextPath = `/note/${targetPad.id}`
        if (window.location.pathname !== nextPath) {
          window.history.pushState({ note: targetPad.id, source }, '', nextPath)
        }
      }
      actor.send({
        type: 'FORCE_JUMP_STATE',
        state: 'PAD_INSPECT',
        padId: targetPad.id,
        sheet: 1,
      })
      setDetailsOpen(true)
      // Play smooth enter choreography (Stage shrink 100%->58% OR Shelf books sink + painting rises!)
      startDetailEnter(source, targetIdx, isQaMode)
    },
    [actor, isReading, isQaMode, inCatalogueZone],
  )

  const closeDetailsToActiveStage = useCallback(() => {
    const idx = detailActiveRef.current
    const targetPad = FIELD_PADS[idx] ?? FIELD_PADS[0]
    const returnToShelf = detailSourceRef.current === 'shelf'

    if (typeof window !== 'undefined' && !isQaMode && window.location.pathname !== '/') {
      window.history.pushState({}, '', '/')
    }

    // Play exact reverse exit choreography back to whichever origin (Home Big Stage OR Bottom Shelf!) user came from!
    startDetailExit(idx, isQaMode, () => {
      setDetailsOpen(false)
      if (returnToShelf) {
        setShelfSelectedIndex(idx)
        scrollToProgress(6.0, true)
      } else {
        scrollToProgress(idx, true)
      }
      actor.send({
        type: 'FORCE_JUMP_STATE',
        state: 'PAD_INSPECT',
        padId: targetPad.id,
        sheet: 1,
      })
    })
  }, [actor, isQaMode])

  const openSpreadForIndex = useCallback(
    (targetIdx: number, sheetNum = 1) => {
      const targetPad = FIELD_PADS[targetIdx] ?? FIELD_PADS[0]
      setExternalCurlProgress(null)
      setCatalogOpen(false)
      resetDetailTransition()
      setDetailsOpen(false)
      if (typeof window !== 'undefined' && !isQaMode && window.location.pathname !== '/') {
        window.history.replaceState({}, '', '/')
      }
      scrollToProgress(targetIdx, true)
      actor.send({
        type: 'FORCE_JUMP_STATE',
        state: 'PAD_INSPECT',
        padId: targetPad.id,
        sheet: sheetNum,
      })
      requestAnimationFrame(() => {
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
        actor.send(
          isMobile
            ? { type: 'ENTER_DESK_FLIP', sheet: sheetNum }
            : { type: 'OPEN_SPREAD', sheet: sheetNum },
        )
      })
    },
    [actor, isQaMode],
  )

  const openDeskFlipForIndex = useCallback(
    (targetIdx: number) => {
      const targetPad = FIELD_PADS[targetIdx] ?? FIELD_PADS[0]
      setExternalCurlProgress(null)
      setCatalogOpen(false)
      resetDetailTransition()
      setDetailsOpen(false)
      if (typeof window !== 'undefined' && !isQaMode && window.location.pathname !== '/') {
        window.history.replaceState({}, '', '/')
      }
      scrollToProgress(targetIdx, true)
      actor.send({
        type: 'FORCE_JUMP_STATE',
        state: 'PAD_INSPECT',
        padId: targetPad.id,
        sheet: 1,
      })
      requestAnimationFrame(() => {
        actor.send({ type: 'ENTER_DESK_FLIP', sheet: 1 })
      })
    },
    [actor, isQaMode],
  )

  const handleClickShelfPad = useCallback(
    (slotIdx: number) => {
      if (slotIdx !== shelfSelectedIndex) {
        // First click on any flanking spine -> pivots it cleanly DEAD-FRONT!
        setShelfSelectedIndex(slotIdx)
      } else {
        // Clicking the already front-facing pad -> enters Detail Route remembering 'shelf' origin!
        openDetailsForIndex(slotIdx, 'shelf')
      }
    },
    [shelfSelectedIndex, openDetailsForIndex],
  )

  const handleToggleOpenNote = () => {
    setExternalCurlProgress(null)
    setCatalogOpen(false)
    if (isReading) {
      actor.send({ type: 'CLOSE_SPREAD' })
      return
    }
    setDetailsOpen(false)
    const targetPad = FIELD_PADS[effectiveIndex]
    // Ensure we snap cleanly onto this pad's painting stop before opening 180° spread!
    scrollToProgress(effectiveIndex, inCatalogueZone)
    actor.send({
      type: 'FORCE_JUMP_STATE',
      state: 'PAD_INSPECT',
      padId: targetPad.id,
      sheet: 1,
    })
    requestAnimationFrame(() => {
      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
      actor.send(isMobile ? { type: 'ENTER_DESK_FLIP', sheet: 1 } : { type: 'OPEN_SPREAD', sheet: 1 })
    })
  }

  const handleToggleDetails = () => {
    setCatalogOpen(false)
    if (detailsOpen) {
      closeDetailsToActiveStage()
      return
    }
    openDetailsForIndex(effectiveIndex)
  }

  // Keyboard navigation (1-6, Left/Right, Esc, Shift+D for Tweakpane)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      if (e.shiftKey && (e.key === 'D' || e.key === 'd')) {
        e.preventDefault()
        setDebugOpen((v) => !v)
        return
      }

      if (e.key === 'Escape') {
        setExternalCurlProgress(null)
        if (catalogOpen) {
          setCatalogOpen(false)
        } else if (detailsOpen) {
          closeDetailsToActiveStage()
        } else if (isReading) {
          actor.send({ type: 'CLOSE_SPREAD' })
        }
        return
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (isReading) {
          setExternalCurlProgress(null)
          actor.send({ type: 'TURN_NEXT' })
        } else if (inCatalogueZone) {
          setShelfSelectedIndex((i) => (i + 1) % FIELD_PADS.length)
        } else {
          jumpToPadStage(scrollPadIndex + 1)
        }
        return
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (isReading) {
          setExternalCurlProgress(null)
          actor.send({ type: 'TURN_PREV' })
        } else if (inCatalogueZone) {
          setShelfSelectedIndex((i) => (i - 1 + FIELD_PADS.length) % FIELD_PADS.length)
        } else {
          jumpToPadStage(scrollPadIndex - 1)
        }
        return
      }

      const num = Number(e.key)
      if (num >= 1 && num <= FIELD_PADS.length) {
        jumpToPadStage(num - 1)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [actor, isReading, detailsOpen, catalogOpen, inCatalogueZone, scrollPadIndex, jumpToPadStage])

  const handleStagePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1
    const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1
    pointerRef.current.x = nx
    pointerRef.current.y = ny
    pointerRef.current.active = true
  }

  const handleStagePointerLeave = () => {
    pointerRef.current.x = 0
    pointerRef.current.y = 0
    pointerRef.current.active = false
  }

  const activeDetailTheme =
    DETAIL_CHAPTER_THEMES[activePad.id] ?? DETAIL_CHAPTER_THEMES['fde-engine']
  const isDark = detailsOpen ? activeDetailTheme.isDark : theme === 'night'
  const shellBg = isDark ? 'bg-[#09090B] text-[#F3EFE8]' : 'bg-[#F5F2EA] text-[#181715]'
  const headerBg = isDark ? 'bg-[#09090B]' : 'bg-[#F5F2EA]'
  const ruleCol = isDark ? 'border-white/15' : 'border-[#181715]/16'
  const mutedText = isDark ? 'text-white/55' : 'text-[#6A645B]'
  const hoverText = isDark ? 'hover:text-white' : 'hover:text-[#181715]'

  return (
    <main
      onPointerMove={handleStagePointerMove}
      onPointerLeave={handleStagePointerLeave}
      className={`relative w-screen h-screen overflow-hidden transition-colors duration-500 ${shellBg}`}
    >
      {/* 1. FIXED TOP HEADER (z-20 -> intentionally BEHIND z-30 3D WebGL Canvas so pads BREAK OUT over the serif ribbon!) */}
      <header
        style={
          detailsOpen
            ? {
                backgroundColor: activeDetailTheme.headerBg,
                color: activeDetailTheme.textColor,
              }
            : undefined
        }
        className={`fixed top-0 left-0 right-0 z-20 transition-colors duration-500 ${
          detailsOpen ? '' : headerBg
        }`}
      >
        <div
          className={`flex items-center justify-between px-4 sm:px-6 h-[38px] border-b ${ruleCol} font-mono-tech text-[11px] sm:text-[11.5px] tracking-[0.08em]`}
        >
          <button
            type="button"
            onClick={() => {
              setDetailsOpen(false)
              setCatalogOpen(false)
              jumpToPadStage(0)
            }}
            className="cursor-pointer font-semibold tracking-[0.14em] hover:opacity-75 transition-opacity"
          >
            LOWKII FIELD NOTES
          </button>

          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={handleToggleShelfCatalogue}
              className={`cursor-pointer ${mutedText} ${hoverText} transition-colors`}
            >
              {inCatalogueZone ? '[ STAGE ]' : '[ CATALOGUE ]'}
            </button>

            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className={`hidden sm:inline ${mutedText} ${hoverText} transition-colors`}
            >
              [ /LLMS.TXT ]
            </a>

            <button
              type="button"
              aria-label="切换日夜画廊模式"
              onClick={() => setTheme((t) => (t === 'day' ? 'night' : 'day'))}
              className={`cursor-pointer p-1 rounded ${mutedText} ${hoverText} transition-colors`}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Row 2: Micro Meta + 60fps Scroll-Scrubbed Horizontal Instrument Serif Ribbon */}
        <div className="px-4 sm:px-6 pt-1.5 pb-2 space-y-0.5">
          <div
            className={`flex items-center justify-between font-mono-tech text-[10px] sm:text-[10.5px] tracking-[0.09em] ${mutedText}`}
          >
            <span>[ {inCatalogueZone ? 'CATALOGUE' : 'FIELD NOTES'} ]</span>
            {detailsOpen && (
              <button
                type="button"
                onClick={closeDetailsToActiveStage}
                className={`cursor-pointer ${hoverText} transition-colors`}
              >
                {detailEntrySource === 'shelf' ? '← [ESC] TO SHELF' : '← [ESC] TO HOME'}
              </button>
            )}
          </div>

          <div ref={ribbonViewportRef} className="overflow-hidden py-0.5">
            <div
              ref={ribbonTrackRef}
              className="flex items-baseline gap-7 sm:gap-10 whitespace-nowrap will-change-transform"
            >
              {FIELD_PADS.map((pad, idx) => {
                const isSelected = idx === effectiveIndex
                return (
                  <button
                    key={pad.id}
                    ref={(el) => {
                      ribbonItemRefs.current[idx] = el
                    }}
                    type="button"
                    onClick={() => {
                      if (detailsOpen) {
                        setDetailInitialIndex(idx)
                        setDetailActiveIndex(idx)
                        const nextPad = FIELD_PADS[idx]
                        if (typeof window !== 'undefined' && !isQaMode && nextPad) {
                          window.history.replaceState({ note: nextPad.id }, '', `/note/${nextPad.id}`)
                        }
                      } else if (inCatalogueZone) {
                        setShelfSelectedIndex(idx)
                      } else {
                        jumpToPadStage(idx)
                      }
                    }}
                    className={`cursor-pointer shrink-0 inline-flex items-baseline gap-1.5 transition-opacity duration-300 ${
                      isSelected
                        ? 'opacity-100'
                        : isDark
                          ? 'opacity-36 hover:opacity-80'
                          : 'opacity-40 hover:opacity-85'
                    }`}
                  >
                    <span
                      className={`font-display-serif text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.04] tracking-[-0.02em] ${
                        isSelected ? 'not-italic' : 'italic'
                      }`}
                    >
                      {pad.ribbonTitle}
                    </span>
                    <sup className="font-mono-tech text-[9.5px] opacity-60 -top-4">
                      ({pad.index})
                    </sup>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </header>

      {/* 2. LENIS-STYLE VIRTUAL SMOOTH-SCROLL STAGE (z-10): Hidden while Continuous Detail Magazine is open! */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        onWheel={cancelProgrammaticScroll}
        onTouchStart={cancelProgrammaticScroll}
        className={`relative z-10 h-screen ${
          detailsOpen ? 'hidden' : isReading ? 'overflow-y-hidden w-full' : 'overflow-y-auto w-full'
        }`}
        style={{ scrollbarWidth: 'none' }}
      >
        {/* Exact 6-stop scrollable spacer so native trackpad/wheel/scrollbar maps 1:1 to progress 0..6 */}
        <div style={{ height: 'calc(100vh + 6 * (100vh - 144px))' }} className="relative w-full">
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <div ref={paintingsTrackRef} className="pt-[108px] pb-[42px] px-3 sm:px-5 will-change-transform">
              {FIELD_PADS.map((pad, idx) => {
                const cfg = (caseStages.cases as Record<string, StageCaseConfig>)[pad.id]
                return (
                  <section
                    key={pad.id}
                    ref={idx === 0 ? firstCardRef : undefined}
                    aria-label={`${pad.code} ${pad.title}`}
                    className="relative w-full h-[calc(100vh-158px)] mb-[14px] rounded-[10px] overflow-hidden select-none"
                  >
                    <img
                      src={cfg.backgroundImage}
                      alt={pad.title}
                      loading={idx <= 1 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover scale-[1.02]"
                    />
                    {/* Delicate Museum Atmosphere Veil */}
                    <div
                      className={`pointer-events-none absolute inset-0 transition-colors duration-700 ${
                        isDark
                          ? 'bg-gradient-to-b from-black/20 via-black/6 to-black/38'
                          : 'bg-gradient-to-b from-[#FAF8F3]/14 via-transparent to-black/18'
                      }`}
                    />
                    {/* Subtle Stripe Press Gallery Prismatic Caustic Refraction Shimmer */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light"
                      style={{
                        background:
                          idx % 2 === 0
                            ? 'radial-gradient(ellipse 46% 32% at 46% 74%, rgba(255,155,190,0.55), rgba(115,215,255,0.32) 48%, transparent 78%)'
                            : 'radial-gradient(ellipse 44% 30% at 54% 40%, rgba(135,210,255,0.48), rgba(255,200,130,0.34) 46%, transparent 76%)',
                      }}
                    />
                  </section>
                )
              })}

              {/* Section 7: [ CATALOGUE ] 3D Spine-Out Click-to-Front Shelf Stage */}
              <section
                aria-label="Full Catalogue 3D Shelf"
                className="relative w-full h-[calc(100vh-150px)] select-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. FIXED FULL-VIEWPORT TRANSPARENT 3D WEBGL STAGE (z-30 -> NEVER resizes, locked 60fps!) */}
      <GalleryScene
        actor={actor}
        galleryState={galleryState}
        activePadId={activePad.id}
        hoveredPadId={ctx.hoveredPadId}
        hoveredTabIndex={ctx.hoveredTabIndex}
        currentSheet={ctx.currentSheet}
        targetSheet={ctx.targetSheet}
        readingMode={ctx.readingMode}
        detailsOpen={detailsOpen}
        detailActiveIndex={detailActiveIndex}
        detailScrollFracRef={detailScrollFracRef}
        shelfSelectedIndex={shelfSelectedIndex}
        shelfHoveredIndex={shelfHoveredIndex}
        onHoverShelfPad={setShelfHoveredIndex}
        onClickShelfPad={handleClickShelfPad}
        onOpenHeroDetails={() => openDetailsForIndex(effectiveIndex)}
        pointerRef={pointerRef}
        externalCurlProgress={externalCurlProgress}
        onExternalCurlChange={setExternalCurlProgress}
      />

      {/* 3.5 Exact Stripe Press Floating Action Pills over the Front-Facing Selected Shelf Pad (+ Note details + / + Open note +) */}
      {inCatalogueZone && !isReading && !detailsOpen && (
        <div
          data-ui-interactive="true"
          className="fixed left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40 flex items-center gap-2.5"
        >
          <button
            type="button"
            onClick={() => openDetailsForIndex(shelfSelectedIndex, 'shelf')}
            className="cursor-pointer px-4 py-1.5 rounded-full bg-[#111113]/88 text-[#F5F2EA] hover:bg-[#111113] border border-white/18 backdrop-blur-md font-mono-tech text-[11px] tracking-[0.04em] shadow-xl transition-transform hover:scale-[1.03]"
          >
            查看详情
          </button>
          <button
            type="button"
            onClick={() => openSpreadForIndex(shelfSelectedIndex)}
            className="cursor-pointer px-4 py-1.5 rounded-full bg-[#111113]/88 text-[#F5F2EA] hover:bg-[#111113] border border-white/18 backdrop-blur-md font-mono-tech text-[11px] tracking-[0.04em] shadow-xl transition-transform hover:scale-[1.03]"
          >
            翻开便签
          </button>
        </div>
      )}

      {/* 4. Floating Reading Pill during 180° Spread / 360° Desk Easel (z-40) */}
      {isReading && (
        <div
          data-ui-interactive="true"
          className="fixed bottom-[54px] left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 sm:gap-3 px-3.5 py-2 rounded-md bg-[#111112]/90 text-[#F5F2EA] backdrop-blur-md border border-white/14 font-mono-tech text-[11.5px] shadow-2xl"
        >
          <button
            type="button"
            disabled={ctx.currentSheet <= 1}
            onClick={() => actor.send({ type: 'TURN_PREV' })}
            className="cursor-pointer inline-flex items-center gap-1 px-1.5 py-0.5 hover:text-white disabled:opacity-30"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">[ ← ]</span>
          </button>

          <span className="tabular-nums text-white/90 px-1">0{ctx.currentSheet} / 05</span>

          <button
            type="button"
            disabled={ctx.currentSheet >= 5}
            onClick={() => actor.send({ type: 'TURN_NEXT' })}
            className="cursor-pointer inline-flex items-center gap-1 px-1.5 py-0.5 hover:text-white disabled:opacity-30"
          >
            <span className="hidden sm:inline">[ → ]</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <span className="w-px h-3.5 bg-white/20" />

          <button
            type="button"
            onClick={() =>
              actor.send(
                ctx.readingMode === 'spread180'
                  ? { type: 'ENTER_DESK_FLIP' }
                  : { type: 'EXIT_DESK_FLIP' },
              )
            }
            className="cursor-pointer inline-flex items-center gap-1 px-1.5 py-0.5 text-[#E8C88A] hover:text-white"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{ctx.readingMode === 'spread180' ? '360° 立架' : '180° 平摊'}</span>
          </button>

          <span className="w-px h-3.5 bg-white/20" />

          <button
            type="button"
            onClick={() => actor.send({ type: 'CLOSE_SPREAD' })}
            className="cursor-pointer px-1.5 py-0.5 hover:text-white"
          >
            [ X ]
          </button>
        </div>
      )}

      {/* 5. Full-Bleed Continuous Scrollable Stripe-Press Detail Route (/note/<slug>, Band 1 Split -> Band 2 2x2 Grid -> Band 3 Specs + 01-05 Gallery -> Next Book!) */}
      {detailsOpen && (
        <DetailMagazineView
          initialPadIndex={detailInitialIndex}
          activeDetailIndex={detailActiveIndex}
          onActiveDetailChange={(nextIdx) => {
            setDetailActiveIndex(nextIdx)
            const nextPad = FIELD_PADS[nextIdx]
            if (nextPad) {
              if (typeof window !== 'undefined' && !isQaMode) {
                const nextPath = `/note/${nextPad.id}`
                if (window.location.pathname !== nextPath) {
                  window.history.replaceState({ note: nextPad.id }, '', nextPath)
                }
              }
              actor.send({
                type: 'FORCE_JUMP_STATE',
                state: 'PAD_INSPECT',
                padId: nextPad.id,
                sheet: 1,
              })
            }
          }}
          onHoverTab={(tabIndex) => actor.send({ type: 'HOVER_TAB', tabIndex })}
          onOpenSheet={(padIdx, sheetNum) => openSpreadForIndex(padIdx, sheetNum)}
          onOpenDeskFlip={(padIdx) => openDeskFlipForIndex(padIdx)}
        />
      )}

      {/* 6. FIXED BOTTOM PUBLISHER ACTION BAR (z-40) */}
      <footer
        style={
          detailsOpen
            ? {
                backgroundColor: activeDetailTheme.headerBg,
                color: activeDetailTheme.textColor,
              }
            : undefined
        }
        className={`fixed bottom-0 left-0 right-0 z-40 h-[42px] flex items-center justify-between gap-4 px-4 sm:px-6 border-t ${ruleCol} ${
          detailsOpen ? '' : headerBg
        } font-mono-tech text-[11px] sm:text-[11.5px] tracking-[0.06em] transition-colors duration-500`}
      >
        <button
          type="button"
          onClick={() => setCatalogOpen((v) => !v)}
          className="cursor-pointer inline-flex items-center gap-2 min-w-0 hover:opacity-75 transition-opacity"
        >
          <span className="text-[#C46842]">[{catalogOpen ? '▼' : '▶'}]</span>
          <span className="truncate font-medium">{activePad.title}</span>
        </button>

        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={handleToggleOpenNote}
            className="cursor-pointer hover:opacity-70 transition-opacity"
          >
            {isReading ? 'CLOSE NOTE [-]' : 'OPEN NOTE [+]'}
          </button>
          <span className="opacity-25">|</span>
          <button
            type="button"
            onClick={handleToggleDetails}
            className="cursor-pointer hover:opacity-70 transition-opacity"
          >
            {detailsOpen ? 'HIDE DETAILS [-]' : 'VIEW DETAILS [+]'}
          </button>
        </div>
      </footer>

      {/* 7. Bottom Catalog Drawer ([▶] Toggle, z-50) */}
      {catalogOpen && (
        <div
          data-ui-interactive="true"
          className={`fixed bottom-[46px] left-4 right-4 sm:right-auto sm:w-[460px] z-50 rounded-lg border ${ruleCol} shadow-2xl p-4 backdrop-blur-xl ${
            isDark ? 'bg-[#111113]/95' : 'bg-[#FAF8F3]/96'
          }`}
        >
          <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-current/12 font-mono-tech text-[10.5px] tracking-[0.08em] opacity-65">
            <span>[ FIELD NOTES CATALOG · 01–06 ]</span>
            <button
              type="button"
              onClick={() => setCatalogOpen(false)}
              className="cursor-pointer hover:opacity-100"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-0.5 font-mono-tech text-[12px]">
            {FIELD_PADS.map((pad, idx) => {
              const selected = idx === effectiveIndex
              return (
                <button
                  key={pad.id}
                  type="button"
                  onClick={() => jumpToPadStage(idx)}
                  className={`cursor-pointer w-full flex items-center gap-3 px-2 py-1.5 rounded text-left transition-colors ${
                    selected
                      ? isDark
                        ? 'bg-white/12 text-white font-semibold'
                        : 'bg-[#181715]/8 text-[#181715] font-semibold'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <span className="w-5 text-[10.5px] opacity-60">[{pad.index}]</span>
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: pad.cottonColor }}
                  />
                  <span className="flex-1 truncate">{pad.title}</span>
                </button>
              )
            })}
            <button
              type="button"
              onClick={handleToggleShelfCatalogue}
              className="cursor-pointer w-full flex items-center gap-3 px-2 py-1.5 mt-1 pt-2 border-t border-current/12 rounded text-left opacity-80 hover:opacity-100"
            >
              <span className="w-5 text-[10.5px] opacity-60">[ALL]</span>
              <span className="flex-1">直达底部 6 册 3D 手风琴书架</span>
            </button>
          </div>
        </div>
      )}

      {/* Optional Tweakpane Live Physics Tuning Panel (?debug=1 or Shift+D) */}
      {debugOpen && <TweakpanePanel actor={actor} onCurlScrub={setExternalCurlProgress} />}
    </main>
  )
}
