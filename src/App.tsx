import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { ArrowUpRight, Github } from 'lucide-react'
import { RESUME_PROFILE } from './data/resumeData'
import { useMotionInput } from './hooks/useMotionInput'
import { AmbientDaylight } from './components/AmbientDaylight'
import { CurvedViewportFrame } from './components/CurvedViewportFrame'
import type { DrawerItem } from './components/DetailDrawer'
import { HeroStage } from './components/HeroStage'
import { LowkiiWordmark2D } from './components/LowkiiWordmark2D'
import Magnet from './components/reactbits/Magnet'
import TargetCursor from './components/reactbits/TargetCursor'
import { ScrollRail } from './components/ScrollRail'
import { PageCurtainLoader } from './components/PageCurtainLoader'

// True code-split lazy loading for below-the-fold sections & reading drawer
const storySectionsPromise = import('./components/StorySections').then((m) => ({
  default: m.StorySections,
}))
const contactSectionPromise = import('./components/ContactSection').then((m) => ({
  default: m.ContactSection,
}))

const StorySections = lazy(() => storySectionsPromise)
const ContactSection = lazy(() => contactSectionPromise)
const DetailDrawer = lazy(() =>
  import('./components/DetailDrawer').then((m) => ({ default: m.DetailDrawer })),
)

const initialChunksReady = Promise.all([storySectionsPromise, contactSectionPromise])

type SectionId = 'hero' | 'works' | 'how-i-build' | 'journey' | 'contact'

const NAV_ITEMS: { id: Exclude<SectionId, 'hero'>; label: string }[] = [
  { id: 'works', label: '作品' },
  { id: 'how-i-build', label: '构建观' },
  { id: 'journey', label: '轨迹' },
  { id: 'contact', label: '联系' },
]

export function App() {
  const motion = useMotionInput()
  const [activeSection, setActiveSection] = useState<SectionId>('hero')
  const [scrolled, setScrolled] = useState(false)
  const [drawerItem, setDrawerItem] = useState<DrawerItem | null>(null)
  const [monographOpen, setMonographOpen] = useState(false)
  const [headlightOn, setHeadlightOn] = useState(true)
  const [revealed, setRevealed] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)

  const scrollLockRef = useRef<{ active: boolean; timer: number | null }>({
    active: false,
    timer: null,
  })

  // Weighted damped inertial scroll via Lenis on desktop fine-pointer devices
  // (keeps mobile touch devices on 100% native 120Hz iOS/Android momentum scrolling)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktopPointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 768px)',
    ).matches
    if (reduced || !desktopPointer) return

    const lenis = new Lenis({
      lerp: 0.145,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.25,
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

  // Pause Lenis while curtain is closed, monograph book is open, or experience drawer is open
  useEffect(() => {
    if (!lenisRef.current) return
    if (drawerItem || monographOpen || !revealed) {
      lenisRef.current.stop()
    } else {
      lenisRef.current.start()
    }
  }, [drawerItem, monographOpen, revealed])

  // Prefetch DetailDrawer quietly after reveal so opening any work row feels instantaneous
  useEffect(() => {
    if (!revealed) return
    const timer = window.setTimeout(() => {
      void import('./components/DetailDrawer')
    }, 600)
    return () => window.clearTimeout(timer)
  }, [revealed])

  const engageScrollLock = (target: SectionId) => {
    setActiveSection(target)
    scrollLockRef.current.active = true
    if (scrollLockRef.current.timer) {
      window.clearTimeout(scrollLockRef.current.timer)
    }
    scrollLockRef.current.timer = window.setTimeout(() => {
      scrollLockRef.current.active = false
      scrollLockRef.current.timer = null
    }, 1150)
  }

  useEffect(() => {
    const releaseOnUserInput = () => {
      scrollLockRef.current.active = false
    }

    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (scrollLockRef.current.active) return

      const probe = y + window.innerHeight * 0.35
      const ordered: SectionId[] = ['contact', 'journey', 'how-i-build', 'works', 'hero']
      for (const id of ordered) {
        const el = document.getElementById(id)
        if (el && probe >= el.offsetTop) {
          setActiveSection(id)
          return
        }
      }
      setActiveSection('hero')
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', releaseOnUserInput, { passive: true })
    window.addEventListener('touchstart', releaseOnUserInput, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', releaseOnUserInput)
      window.removeEventListener('touchstart', releaseOnUserInput)
    }
  }, [])

  const jumpTo = (id: SectionId) => {
    engageScrollLock(id)
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: id === 'hero' ? 0 : -56, duration: 0.9 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleRevealStart = useCallback(() => {
    setRevealed(true)
  }, [])

  return (
    <div className="relative min-h-screen flex flex-col text-[var(--ink)] overflow-x-clip">
      {/* Seamless warm gallery-paper curved curtain driven by real loading progress + Dahon P10 unfolding */}
      <PageCurtainLoader
        chunksReady={initialChunksReady}
        onRevealStart={handleRevealStart}
      />

      {/* Seamless full-viewport drifting gallery daylight wash (cursor reflection linked to bike headlight) */}
      <AmbientDaylight cursorLightOn={headlightOn} />

      {/* Custom spring-physics DOM-snapping viewfinder cursor */}
      <TargetCursor
        targetSelector=".cursor-target"
        cursorColor="rgba(20, 20, 20, 0.45)"
        cursorColorOnTarget="#141414"
        spinDuration={0}
        hoverDuration={0.18}
        size={22}
        cornerSize={6}
        thickness={1.4}
        dotSize={3.5}
        padding={5}
        blendMode="normal"
        showLabel={true}
        clickEffect={true}
      />

      {/* Living top & bottom curved architectural viewport frame + gliding top-arc progress bead */}
      <CurvedViewportFrame />

      {/* Barely perceptible gallery paper micro-grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 paper-grain"
      />

      {/* Floating top bar nestled calmly below the curved top aperture */}
      <header
        className={`fixed top-3 sm:top-4 left-0 right-0 z-50 h-13 sm:h-14 transition-[background-color] duration-200 ${
          scrolled ? 'bg-[var(--paper)]/80 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[780px] mx-auto h-full px-4 flex items-center justify-between text-[12px] sm:text-[13px]">
          <Magnet padding={36} magnetStrength={4} maxOffset={4}>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault()
                jumpTo('hero')
              }}
              aria-label="Lowkii 回到顶部"
              className="cursor-target inline-flex items-center py-1 px-1.5 -ml-1.5 text-[var(--ink)] hover:opacity-75 transition-opacity shrink-0"
            >
              <LowkiiWordmark2D
                variant="nav"
                play={revealed}
                className="w-[58px] sm:w-[74px] h-[18px] sm:h-[23px]"
              />
            </a>
          </Magnet>

          <nav className="flex items-center gap-2.5 sm:gap-5 text-[var(--ink-muted)] whitespace-nowrap">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  jumpTo(item.id)
                }}
                className={`cursor-target py-1 px-0.5 sm:px-1 transition-colors ${
                  activeSection === item.id
                    ? 'text-[var(--ink)] font-medium'
                    : 'hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </a>
            ))}

            <span className="inline-block w-px h-3.5 bg-[var(--rule-strong)]" />

            <a
              href={RESUME_PROFILE.detailSiteUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor-label="FULL"
              className="cursor-target inline-flex items-center gap-0.5 py-1 px-0.5 text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              <span>详情版</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
            </a>

            <Magnet padding={34} magnetStrength={4} maxOffset={4}>
              <a
                href={RESUME_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                data-cursor-label="GH"
                className="cursor-target inline-flex items-center p-1 text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            </Magnet>
          </nav>
        </div>
      </header>

      {/* Far-left vertical scroll progress rail (00 -> 99) */}
      <ScrollRail />

      {/* Transparent graph-paper layer sitting right over AmbientDaylight (elevates above header when 3D book opens) */}
      <main
        className={`relative flex-1 graph-paper ${monographOpen ? 'z-[65]' : 'z-10'}`}
      >
        <HeroStage
          mode={motion.mode}
          nx={motion.nx}
          ny={motion.ny}
          clientX={motion.clientX}
          clientY={motion.clientY}
          headlightOn={headlightOn}
          onToggleHeadlight={() => setHeadlightOn((v) => !v)}
          revealed={revealed}
        />

        <Suspense fallback={null}>
          <StorySections
            onMonographOpenChange={setMonographOpen}
            onOpenExperience={(experience) =>
              setDrawerItem({ kind: 'experience', experience })
            }
          />

          <ContactSection />
        </Suspense>
      </main>

      {/* Wide bottom architectural folio sheet for Experience stage-by-stage archive */}
      {drawerItem && (
        <Suspense fallback={null}>
          <DetailDrawer
            item={drawerItem}
            onClose={() => setDrawerItem(null)}
            onSelectExperienceItem={(experience) =>
              setDrawerItem({ kind: 'experience', experience })
            }
          />
        </Suspense>
      )}
    </div>
  )
}

export default App
