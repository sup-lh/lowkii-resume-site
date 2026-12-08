import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { AnimatePresence } from 'motion/react'
import { EDITORIAL_CHAPTERS } from './data/editorialChapters'
import { EditorialScrollExhibition } from './components/EditorialScrollExhibition'
import { EditorialDetailView } from './components/EditorialDetailView'

declare global {
  interface Window {
    __EDITORIAL_DEBUG__?: {
      jumpToBeat: (beat: number) => void
      openChapter: (slug: string) => void
      closeDetail: () => void
    }
  }
}

function readSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null
  const m = window.location.pathname.match(/^\/note\/([a-z0-9-]+)\/?$/i)
  if (!m) return null
  const slug = m[1].toLowerCase()
  return EDITORIAL_CHAPTERS.some((c) => c.id === slug) ? slug : null
}

export function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => readSlugFromUrl())
  const lenisRef = useRef<Lenis | null>(null)
  const scrollToBeatRef = useRef<((beat: number) => void) | null>(null)

  const activeChapter = activeSlug
    ? EDITORIAL_CHAPTERS.find((c) => c.id === activeSlug) ?? null
    : null

  // Silky damped inertial scroll via Lenis on desktop fine-pointer devices
  useEffect(() => {
    const isQa = new URLSearchParams(window.location.search).get('qa') === '1'
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktopPointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 768px)',
    ).matches
    if (isQa || reduced || !desktopPointer) return

    const lenis = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 0.95,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause background scroll while reading a chapter detail view
  useEffect(() => {
    if (activeSlug) {
      lenisRef.current?.stop()
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.documentElement.style.overflow = ''
      lenisRef.current?.start()
    }
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [activeSlug])

  // Browser back/forward button support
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
      jumpToBeat: (b: number) => scrollToBeatRef.current?.(b),
      openChapter,
      closeDetail,
    }
    return () => {
      delete window.__EDITORIAL_DEBUG__
    }
  }, [openChapter, closeDetail])

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#141413] selection:bg-[#E8D5C4] selection:text-[#141413]">
      <EditorialScrollExhibition
        detailOpen={Boolean(activeChapter)}
        onOpenChapter={openChapter}
        onScrollToBeatRef={(fn) => {
          scrollToBeatRef.current = fn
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
  )
}

export default App
