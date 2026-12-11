import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { EDITORIAL_CHAPTERS } from './data/editorialChapters'
import { MonolithScrollSite } from './components/awwwards/MonolithScrollSite'
import { EditorialDetailView } from './components/EditorialDetailView'
import { LlmsDossierView } from './components/LlmsDossierView'
import { hapticSound } from './utils/hapticSound'

export interface RevealOrigin {
  x: number
  y: number
}

declare global {
  interface Window {
    __EDITORIAL_DEBUG__?: {
      jumpToBeat: (beat: number) => void
      getBeat: () => number
      openChapter: (slug: string, origin?: RevealOrigin) => void
      closeDetail: () => void
    }
  }
}

const LEGACY_SLUG_MAP: Record<string, string> = {
  'enterprise-private-ai': 'flagship-clients',
  'rag-multi-agent': 'flagship-clients',
  'independent-craft': 'builder-craft',
  'career-chronicle': 'builder-craft',
  'builder-manifesto': 'builder-craft',
}

function resolveSlug(raw: string): string | null {
  const key = raw.toLowerCase()
  const mapped = LEGACY_SLUG_MAP[key] ?? key
  return EDITORIAL_CHAPTERS.some((c) => c.id === mapped) ? mapped : null
}

function readSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null
  const m = window.location.pathname.match(/^\/note\/([a-z0-9-]+)\/?$/i)
  if (!m) return null
  return resolveSlug(m[1])
}

function isLlmsRoute(): boolean {
  if (typeof window === 'undefined') return false
  return /^\/(llms(\.txt|\.md)?|agent|dossier)\/?$/i.test(window.location.pathname)
}

function isReelRoute(): boolean {
  if (typeof window === 'undefined') return false
  return /^\/(reel|fde-reel|videos?)\/?$/i.test(window.location.pathname)
}

export function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => readSlugFromUrl())
  const [llmsOpen, setLlmsOpen] = useState<boolean>(() => isLlmsRoute())
  const [initialBeat] = useState<number>(() => (isReelRoute() ? 2 : 0))
  const [revealOrigin, setRevealOrigin] = useState<RevealOrigin | null>(null)
  const ctrlRef = useRef<{ jumpToBeat: (beat: number) => void; getBeat: () => number } | null>(null)

  const activeChapter = activeSlug
    ? EDITORIAL_CHAPTERS.find((c) => c.id === activeSlug) ?? null
    : null

  // Browser back/forward support
  useEffect(() => {
    const onPopState = () => {
      setRevealOrigin(null)
      setActiveSlug(readSlugFromUrl())
      setLlmsOpen(isLlmsRoute())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const openChapter = useCallback((rawSlug: string, origin?: RevealOrigin) => {
    const slug = resolveSlug(rawSlug)
    if (!slug) return
    hapticSound.pop(560)
    setLlmsOpen(false)
    setRevealOrigin(
      origin ?? {
        x: Math.round(window.innerWidth * 0.5),
        y: Math.round(window.innerHeight * 0.5),
      },
    )
    setActiveSlug(slug)
    const nextUrl = `/note/${slug}${window.location.search}`
    if (window.location.pathname !== `/note/${slug}`) {
      window.history.pushState({ slug }, '', nextUrl)
    }
  }, [])

  const closeDetail = useCallback(() => {
    hapticSound.tick(460)
    setActiveSlug(null)
    setLlmsOpen(false)
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', `/${window.location.search}`)
    }
  }, [])

  const openReel = useCallback(() => {
    hapticSound.tick(520)
    setActiveSlug(null)
    setLlmsOpen(false)
    ctrlRef.current?.jumpToBeat(2)
    if (window.location.pathname !== '/reel') {
      window.history.pushState({}, '', `/reel${window.location.search}`)
    }
  }, [])

  // Deterministic QA debug bridge
  useEffect(() => {
    window.__EDITORIAL_DEBUG__ = {
      jumpToBeat: (b: number) => ctrlRef.current?.jumpToBeat(b),
      getBeat: () => ctrlRef.current?.getBeat() ?? 0,
      openChapter,
      closeDetail,
    }
    return () => {
      delete window.__EDITORIAL_DEBUG__
    }
  }, [openChapter, closeDetail])

  const openLlms = useCallback(() => {
    hapticSound.tick(520)
    setActiveSlug(null)
    setLlmsOpen(true)
    if (window.location.pathname !== '/llms') {
      window.history.pushState({}, '', `/llms${window.location.search}`)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#EFEAE2] text-[#141413] selection:bg-[#D45B33]/25 selection:text-[#141413]">
        <MonolithScrollSite
          detailOpen={Boolean(activeChapter) || llmsOpen}
          initialBeat={initialBeat}
          onOpenChapter={openChapter}
          onOpenLlms={openLlms}
          onControllerRef={(ctrl) => {
            ctrlRef.current = ctrl
          }}
        />

        <AnimatePresence mode="wait">
          {activeChapter ? (
            <EditorialDetailView
              key={activeChapter.id}
              chapter={activeChapter}
              revealOrigin={revealOrigin}
              onClose={closeDetail}
              onSelectChapter={openChapter}
              onOpenReel={openReel}
            />
          ) : llmsOpen ? (
            <LlmsDossierView
              key="llms-dossier"
              onClose={closeDetail}
              onOpenChapter={(slug) => openChapter(slug)}
            />
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
