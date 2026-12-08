import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { EDITORIAL_CHAPTERS } from './data/editorialChapters'
import { EditorialScrollExhibition } from './components/EditorialScrollExhibition'
import { EditorialDetailView } from './components/EditorialDetailView'

declare global {
  interface Window {
    __EDITORIAL_DEBUG__?: {
      jumpToBeat: (beat: number) => void
      getBeat: () => number
      openChapter: (slug: string) => void
      closeDetail: () => void
    }
  }
}

function readSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null
  const m = window.location.pathname.match(/^\/note\/([a-z0-9-]+)\/?$/i)
  if (!m) return null
  const raw = m[1].toLowerCase()
  const slug = raw === 'career-chronicle' ? 'independent-craft' : raw
  return EDITORIAL_CHAPTERS.some((c) => c.id === slug) ? slug : null
}

export function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => readSlugFromUrl())
  const ctrlRef = useRef<{ jumpToBeat: (beat: number) => void; getBeat: () => number } | null>(null)

  const activeChapter = activeSlug
    ? EDITORIAL_CHAPTERS.find((c) => c.id === activeSlug) ?? null
    : null

  // Browser back/forward support
  useEffect(() => {
    const onPopState = () => {
      setActiveSlug(readSlugFromUrl())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const openChapter = useCallback((slug: string) => {
    if (!EDITORIAL_CHAPTERS.some((c) => c.id === slug)) return
    setActiveSlug(slug)
    const nextUrl = `/note/${slug}${window.location.search}`
    if (window.location.pathname !== `/note/${slug}`) {
      window.history.pushState({ slug }, '', nextUrl)
    }
  }, [])

  const closeDetail = useCallback(() => {
    setActiveSlug(null)
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', `/${window.location.search}`)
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#FAF9F5] text-[#141413] selection:bg-[#E8D5C4] selection:text-[#141413]">
        <EditorialScrollExhibition
          detailOpen={Boolean(activeChapter)}
          onOpenChapter={openChapter}
          onControllerRef={(ctrl) => {
            ctrlRef.current = ctrl
          }}
        />

        <AnimatePresence mode="wait">
          {activeChapter ? (
            <EditorialDetailView
              key={activeChapter.id}
              chapter={activeChapter}
              onClose={closeDetail}
              onSelectChapter={openChapter}
            />
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
