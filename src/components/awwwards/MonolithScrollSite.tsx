import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { ArrowUp, ArrowUpRight, Volume2, VolumeX } from 'lucide-react'
import type { RevealOrigin } from '../../App'
import { LowkiiSignature } from '../LowkiiSignature'
import { PaperGrainOverlay } from '../PaperStageBackdrop'
import { ParticleCopyButton } from '../vault/ParticleCopyButton'
import { hapticSound } from '../../utils/hapticSound'
import { HeroPrismCanvas } from './HeroPrismCanvas'
import { MonolithSeaCanvas, type PillarCrownPos } from './MonolithSeaCanvas'
import { ArchStrataCanvas } from './ArchStrataCanvas'
import { FloatingCinemaReel } from './FloatingCinemaReel'
import { CapabilityWheelSection } from './CapabilityWheelSection'
import { InverseWorkCatalog } from './InverseWorkCatalog'
import { MagneticCursor } from './MagneticCursor'

const ARCH_LAYERS = [
  {
    id: 'l3',
    code: 'L3 · 前台三端',
    title: '智能笔尖 · 超级图图 · 觉醒学院',
    stat: '3 个独立应用站',
    desc: '覆盖图文创作、AI 作图与学习中心，支持域名直达或由商城一键进入。',
  },
  {
    id: 'l2',
    code: 'L2 · 租户平台',
    title: '应用商城 · 多租户中心',
    stat: 'aiawaken.com',
    desc: '第 4 站；以 businessId 统管多店铺隔离、入口分发与三级分销结算。',
  },
  {
    id: 'l1',
    code: 'L1 · 五大共享底座',
    title: '用户 · 支付 · 笔尖数据(独立站) · SSO · 创作网关',
    stat: '统一 SDK 复用',
    desc: '第 5 站「笔尖数据」兼具独立数据站与全站数据中台；五大底座封装为统一 SDK。',
  },
] as const

const MONOLITH_PILLARS = [
  {
    num: '01',
    title: '1→9 人 FDE 梯队',
    sub: '一线打样 · 派单门禁 · 主副带教',
    slug: 'fde-engine',
  },
  {
    num: '02',
    title: '标杆客户架构交付',
    sub: '澎尼 · 广联智通 · 白鹿会 · 一方蔚',
    slug: 'flagship-clients',
  },
  {
    num: '03',
    title: '独立架构系统与工具链',
    sub: 'REEYO · Miutenn · 8 服务 Go DDD',
    slug: 'builder-craft',
  },
] as const

interface MonolithScrollSiteProps {
  detailOpen: boolean
  initialBeat?: number
  onOpenChapter: (slug: string, origin?: RevealOrigin) => void
  onOpenLlms?: () => void
  onControllerRef?: (ctrl: {
    jumpToBeat: (beat: number) => void
    getBeat: () => number
  }) => void
}

export function MonolithScrollSite({
  detailOpen,
  initialBeat = 0,
  onOpenChapter,
  onOpenLlms,
  onControllerRef,
}: MonolithScrollSiteProps) {
  const [soundOn, setSoundOn] = useState(true)
  const [navDark, setNavDark] = useState(false)
  const [activeLayer, setActiveLayer] = useState(0)
  const [monolithPhase, setMonolithPhase] = useState<'intro' | 'pillars'>('intro')

  const lenisRef = useRef<Lenis | null>(null)
  const heroRef = useRef<HTMLElement | null>(null)
  const monolithRef = useRef<HTMLElement | null>(null)
  const archRef = useRef<HTMLElement | null>(null)

  const heroScrollRef = useRef(0)
  const monolithScrollRef = useRef(0)
  const archScrollRef = useRef(0)
  const crownElsRef = useRef<(HTMLButtonElement | null)[]>([null, null, null])

  const scrollToId = useCallback((id: string) => {
    hapticSound.tick(580)
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.35 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  // Initialize Lenis silky inertial smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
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

  // Pause background smooth scroll & lock body cleanly whenever a detail monograph or /llms overlay is open
  useEffect(() => {
    const lenis = lenisRef.current
    if (detailOpen) {
      lenis?.stop()
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.documentElement.style.overflow = ''
      lenis?.start()
    }
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [detailOpen])

  // Initial deep-link scroll for `/reel`
  useEffect(() => {
    if (initialBeat === 2) {
      const timer = window.setTimeout(() => scrollToId('reel'), 180)
      return () => window.clearTimeout(timer)
    }
  }, [initialBeat, scrollToId])

  // Expose debug/controller compatibility bridge
  useEffect(() => {
    const beatToId = ['hero', 'monoliths', 'reel', 'monoliths', 'architecture', 'work', 'contact']
    onControllerRef?.({
      jumpToBeat: (beat: number) => {
        const clamped = Math.max(0, Math.min(beatToId.length - 1, beat))
        scrollToId(beatToId[clamped])
      },
      getBeat: () => {
        const y = window.scrollY
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        return Math.min(6, Math.round((y / max) * 6))
      },
    })
  }, [onControllerRef, scrollToId])

  // Continuous zero-jank scroll progress tracker for all 3 WebGL scenes + floating nav polarity
  useEffect(() => {
    let rafId = 0
    let lastDark = false
    let lastPhase: 'intro' | 'pillars' = 'intro'

    const tick = () => {
      rafId = requestAnimationFrame(tick)
      const vh = window.innerHeight || 900

      // 1. Hero scroll progress (0..1)
      if (heroRef.current) {
        const r = heroRef.current.getBoundingClientRect()
        heroScrollRef.current = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height * 0.72)))
      }

      // 2. Monolith Sea sticky progress (0..1)
      if (monolithRef.current) {
        const r = monolithRef.current.getBoundingClientRect()
        const span = Math.max(1, r.height - vh)
        const p = Math.max(0, Math.min(1, -r.top / span))
        monolithScrollRef.current = p
        const nextPhase: 'intro' | 'pillars' = p > 0.28 ? 'pillars' : 'intro'
        if (nextPhase !== lastPhase) {
          lastPhase = nextPhase
          setMonolithPhase(nextPhase)
        }
      }

      // 3. Architecture strata progress (0..1)
      if (archRef.current) {
        const r = archRef.current.getBoundingClientRect()
        archScrollRef.current = Math.max(0, Math.min(1, (vh - r.top) / Math.max(1, r.height + vh * 0.3)))
      }

      // 4. Adaptive floating glass nav dark/light detection based on viewport top probe
      const archEl = archRef.current
      const contactEl = document.getElementById('contact')
      let isDarkNow = false
      if (heroRef.current && heroRef.current.getBoundingClientRect().bottom < vh * 0.35) {
        isDarkNow = true
      }
      if (archEl) {
        const ar = archEl.getBoundingClientRect()
        if (ar.top <= 80 && ar.bottom >= 80) isDarkNow = false
      }
      if (contactEl) {
        const cr = contactEl.getBoundingClientRect()
        if (cr.top <= 120) isDarkNow = false
      }
      if (isDarkNow !== lastDark) {
        lastDark = isDarkNow
        setNavDark(isDarkNow)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  // Directly position the 3 floating pillar crown labels in 60/120fps without triggering React renders
  const handleCrownsUpdate = useCallback((crowns: [PillarCrownPos, PillarCrownPos, PillarCrownPos]) => {
    for (let i = 0; i < 3; i++) {
      const el = crownElsRef.current[i]
      if (!el) continue
      const c = crowns[i]
      const vis = Math.max(0, Math.min(1, (c.elev - 0.32) / 0.42))
      // Clamp cleanly inside safe viewport band so labels stay well clear of floating nav
      const clampedX = Math.max(15, Math.min(82, c.x))
      const clampedY = Math.max(30, Math.min(84, c.y - 1.5))
      el.style.left = `${clampedX}%`
      el.style.top = `${clampedY}%`
      el.style.opacity = vis.toFixed(3)
      el.style.transform = `translate(-50%, -100%) translateY(${((1 - vis) * 18).toFixed(1)}px)`
      el.style.pointerEvents = vis > 0.35 ? 'auto' : 'none'
    }
  }, [])

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev
      hapticSound.enabled = next
      if (next) hapticSound.tick(700)
      return next
    })
  }

  return (
    <div className="relative w-full bg-[#EFEAE2] text-[#141413] overflow-x-clip">
      {/* Subtle Universal Film Grain Texture */}
      <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
        <PaperGrainOverlay opacity={0.032} />
      </div>

      {/* Desktop Precision Cursor */}
      {!detailOpen ? <MagneticCursor /> : null}

      {/* ========================================================================
          GEODE-INSPIRED FLOATING GLASS ISLAND NAVIGATION
         ======================================================================== */}
      {!detailOpen ? (
        <nav
          aria-label="主导航"
          className="fixed top-[max(1rem,env(safe-area-inset-top))] sm:top-5 left-1/2 -translate-x-1/2 z-40 px-2 sm:px-3 py-1.5 rounded-full backdrop-blur-xl transition-all duration-500 flex items-center gap-1 sm:gap-2 whitespace-nowrap shadow-[0_14px_40px_-14px_rgba(0,0,0,0.28)]"
          style={{
            backgroundColor: navDark ? 'rgba(24, 22, 20, 0.76)' : 'rgba(249, 246, 240, 0.80)',
            border: navDark
              ? '1px solid rgba(244, 239, 230, 0.14)'
              : '1px solid rgba(20, 20, 19, 0.10)',
            color: navDark ? '#F4EFE6' : '#141413',
          }}
        >
          <button
            type="button"
            onClick={() => scrollToId('hero')}
            aria-label="回到顶部"
            className="cursor-pointer pl-3 pr-2 py-1 hover:opacity-75 transition-opacity flex items-center"
          >
            <LowkiiSignature className="w-[60px] sm:w-[68px] h-auto" />
          </button>

          <div className="hidden md:flex items-center gap-1 text-[12.5px] font-medium">
            {[
              { id: 'monoliths', label: '支柱' },
              { id: 'reel', label: '演示' },
              { id: 'architecture', label: '架构' },
              { id: 'work', label: '档案' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToId(item.id)}
                className="cursor-pointer px-3 py-1.5 rounded-full opacity-72 hover:opacity-100 transition-opacity"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? '关闭音效' : '开启音效'}
            className="cursor-pointer w-8 h-8 rounded-full flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity"
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => scrollToId('contact')}
            className="cursor-pointer shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-1.5 rounded-full text-[12px] sm:text-[12.5px] font-medium transition-colors"
            style={{
              backgroundColor: navDark ? '#EFEAE2' : '#141413',
              color: navDark ? '#11100F' : '#FAF8F4',
            }}
          >
            联系我
          </button>
        </nav>
      ) : null}

      {/* ========================================================================
          ACT 1 · HERO MONOLITH OPENING (Ventra Warm-to-Obsidian Horizon + 3D Prism Core)
         ======================================================================== */}
      <section
        id="hero"
        ref={heroRef}
        className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #EFEAE2 0%, #E7DFD4 28%, #8F8275 56%, #26211D 76%, #11100F 100%)',
        }}
      >
        {/* Edge-to-Edge Monumental `LOWKII` Sculptural Backdrop Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-[44%] -translate-y-1/2 text-center font-archivo font-black uppercase leading-none tracking-[-0.055em] whitespace-nowrap"
          style={{
            fontSize: 'clamp(112px, 21.5vw, 340px)',
            color: 'rgba(24, 21, 18, 0.14)',
          }}
        >
          LOWKII
        </div>

        {/* Center Real Three.js 3D Gyro-Monolith Sculpture Breaking IN FRONT of `LOWKII` */}
        <div className="relative z-10 w-full flex-1 flex items-center justify-center pt-14 sm:pt-16">
          <div className="w-full h-[44svh] sm:h-[52svh] lg:h-[56svh] max-w-[960px]">
            <HeroPrismCanvas scrollProgressRef={heroScrollRef} />
          </div>
        </div>

        {/* Bottom Obsidian Horizon Statement (Edge-to-Edge Monumental Contrast + Clear 1-Line Positioning!) */}
        <div className="relative z-20 w-full px-5 sm:px-10 lg:px-14 pb-7 sm:pb-9 lg:pb-10 pt-2 sm:pt-3 text-[#F4EFE6]">
          <div className="max-w-[1520px] mx-auto space-y-2 sm:space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
              <span className="font-archivo text-[clamp(13.5px,1.45vw,22px)] font-bold tracking-[-0.015em] text-[#DFB27C]">
                AI 应用架构师 · FDE 团队负责人
              </span>
            </div>

            <h1 className="font-archivo font-black uppercase leading-[0.95] tracking-[-0.04em] text-[clamp(32px,6.3vw,104px)] flex flex-wrap items-baseline gap-x-3 sm:gap-x-6">
              <span>SYSTEMS BUILT TO</span>
              <span className="font-display-serif italic font-normal normal-case tracking-[-0.015em] text-[#F4EFE6]">
                Ship.
              </span>
            </h1>

            <p className="text-[13.5px] sm:text-[15px] lg:text-[16px] leading-[1.66] text-[#F4EFE6]/72 max-w-[72ch] pt-0.5 [text-wrap:balance]">
              专注企业级 AI 系统落地与商业化架构，既能写进生产，也能将单客解法沉淀为团队可复用的交付标准。
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================
          ACT 2 · THE LIVING 3D MONOLITH SEA (Ventra Homage — 340svh Sticky WebGL Stage!)
         ======================================================================== */}
      <section
        id="monoliths"
        ref={monolithRef}
        className="relative w-full h-[250svh] lg:h-[340svh] bg-[#11100F] text-[#F4EFE6]"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          {/* Full-Viewport 289-Cube Instanced Obsidian Sea + 3 Rising Lit Pillars */}
          <div className="absolute inset-0">
            <MonolithSeaCanvas
              progressRef={monolithScrollRef}
              onCrownsUpdate={handleCrownsUpdate}
            />
          </div>

          {/* Phase A Floating Statement (Top-Left, calm architect voice) */}
          <div
            className="pointer-events-none absolute top-24 sm:top-28 lg:top-24 left-5 right-5 sm:left-10 sm:right-10 lg:right-auto lg:left-16 z-20 max-w-[640px] transition-all duration-700"
            style={{
              opacity: monolithPhase === 'intro' ? 1 : 0,
              transform: monolithPhase === 'intro' ? 'translateY(0)' : 'translateY(-24px)',
            }}
          >
            <h2 className="font-archivo text-[clamp(30px,4.2vw,68px)] font-black leading-[1.08] tracking-[-0.03em]">
              从原型到生产。
              <span className="block mt-2.5 text-[clamp(18px,2.1vw,34px)] font-medium text-[#F4EFE6]/74 leading-[1.35]">
                在权限、成本与运维边界内，把 AI 做成{' '}
                <span className="font-display-serif italic text-[#EFEAE2] border-b-2 border-[#D45B33] pb-0.5 whitespace-nowrap">
                  长期在线的系统。
                </span>
              </span>
            </h2>
          </div>

          {/* Phase B Floating Anchor (Top-Left on Phone/Tablet below nav, Top-Right on Desktop!) */}
          <div
            className="absolute top-24 sm:top-28 lg:top-24 left-5 right-5 sm:left-10 sm:right-10 lg:left-auto lg:right-16 z-20 text-left lg:text-right max-w-[460px] transition-all duration-700"
            style={{
              opacity: monolithPhase === 'pillars' ? 1 : 0,
              transform: monolithPhase === 'pillars' ? 'translateY(0)' : 'translateY(24px)',
              pointerEvents: monolithPhase === 'pillars' ? 'auto' : 'none',
            }}
          >
            <h2 className="font-archivo text-[clamp(28px,3.8vw,60px)] font-black leading-[1.06] tracking-[-0.03em]">
              三块核心实绩
            </h2>
            <p className="mt-2.5 text-[clamp(14px,1.15vw,18px)] text-[#F4EFE6]/74 leading-relaxed [text-wrap:balance]">
              以一线工程实践打底，把已验证的方案沉淀为{' '}
              <span className="font-display-serif italic text-[#DFB27C] border-b border-[#D45B33] whitespace-nowrap">
                团队级产能。
              </span>
            </p>
            <button
              type="button"
              data-cursor="OPEN"
              onClick={(e) => onOpenChapter('fde-engine', { x: e.clientX, y: e.clientY })}
              className="mt-4 cursor-pointer inline-flex items-center gap-2 font-mono-tech text-[12px] text-[#DFB27C] hover:text-[#F4EFE6] transition-colors"
            >
              <span>查看 1→9 团队管理实录</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Desktop (`lg+`) Live Screen-Projected 3D Pillar Crown Callouts */}
          {MONOLITH_PILLARS.map((pillar, idx) => (
            <button
              key={pillar.num}
              ref={(el) => {
                crownElsRef.current[idx] = el
              }}
              type="button"
              data-cursor="OPEN"
              onClick={(e) => onOpenChapter(pillar.slug, { x: e.clientX, y: e.clientY })}
              style={{ opacity: 0, pointerEvents: 'none' }}
              className="hidden lg:block group cursor-pointer absolute z-30 text-center max-w-[270px] transition-colors"
            >
              <div className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[#DFB27C] mb-1">
                {pillar.num}
              </div>
              <div className="font-archivo text-[clamp(16px,1.5vw,23px)] font-extrabold text-[#F4EFE6] group-hover:text-[#DFB27C] transition-colors drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
                {pillar.title}
              </div>
              <div className="mt-1 text-[12px] leading-snug text-[#F4EFE6]/68 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                {pillar.sub}
              </div>
              <span
                aria-hidden="true"
                className="block mx-auto mt-2.5 w-[1px] h-5 bg-gradient-to-b from-[#DFB27C]/80 to-transparent"
              />
            </button>
          ))}

          {/* Phone & Tablet (`< lg`) Frosted Obsidian Pillar Tap Dock (Zero Overlap, Full 3D Sea Above!) */}
          <div
            className="lg:hidden absolute bottom-5 sm:bottom-8 inset-x-4 sm:inset-x-10 z-30 transition-all duration-700"
            style={{
              opacity: monolithPhase === 'pillars' ? 1 : 0,
              transform: monolithPhase === 'pillars' ? 'translateY(0)' : 'translateY(28px)',
              pointerEvents: monolithPhase === 'pillars' ? 'auto' : 'none',
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {MONOLITH_PILLARS.map((pillar) => (
                <button
                  key={`mob-${pillar.num}`}
                  type="button"
                  onClick={(e) => onOpenChapter(pillar.slug, { x: e.clientX, y: e.clientY })}
                  className="cursor-pointer text-left px-4 py-3.5 sm:p-4 rounded-[18px] bg-[#141210]/78 backdrop-blur-md border border-[#F4EFE6]/12 active:scale-[0.98] transition-all flex sm:flex-col items-center sm:items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-[10.5px] text-[#DFB27C]">{pillar.num}</span>
                      <span className="font-archivo text-[15px] sm:text-[16px] font-bold text-[#F4EFE6] truncate">
                        {pillar.title}
                      </span>
                    </div>
                    <div className="text-[11.5px] text-[#F4EFE6]/60 mt-0.5 truncate">{pillar.sub}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#DFB27C] shrink-0 sm:self-end" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          ACT 3 · FLOATING CINEMA REEL (Unframed 9:16 Glass Monolith Screen)
         ======================================================================== */}
      <FloatingCinemaReel onOpenChapter={onOpenChapter} />

      {/* ========================================================================
          VENTRA ATMOSPHERIC GRADIENT MIST BRIDGE #1 (#11100F -> #EFEAE2, Zero Hard Flash!)
         ======================================================================== */}
      <div
        aria-hidden="true"
        className="w-full h-[320px] sm:h-[380px]"
        style={{
          background:
            'linear-gradient(180deg, #11100F 0%, #1F1C19 26%, #746A5F 58%, #CFC7BB 82%, #EFEAE2 100%)',
        }}
      />

      {/* ========================================================================
          ACT 4 · MANIFESTO + GEODE FLOATING 3D ARCHITECTURE STRATA + MONUMENTAL NUMBERS
         ======================================================================== */}
      <section
        id="architecture"
        ref={archRef}
        className="relative w-full scroll-mt-16 bg-[#EFEAE2] text-[#141413] pt-24 pb-20 sm:py-28 px-5 sm:px-10 lg:px-16 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto space-y-20 sm:space-y-28 lg:space-y-36">
          {/* 4A · Calm Architect Engineering Principle (Zero Sloganeering!) */}
          <div className="space-y-9 pt-4">
            <h2 className="font-archivo font-black text-[clamp(30px,4.2vw,68px)] leading-[1.08] tracking-[-0.03em]">
              先算清业务约束，
              <span className="block mt-1.5">
                再把系统写进{' '}
                <span className="font-display-serif italic font-normal text-[#C8552E] whitespace-nowrap">
                  真实生产。
                </span>
              </span>
            </h2>
            <p className="font-serif-cn text-[clamp(17px,1.5vw,22px)] text-[#4A443D] text-center max-w-[46ch] mx-auto pt-3 leading-[1.82] [text-wrap:balance]">
              所有架构取舍都从权限、成本与运维约束出发；经一线项目验证后，再将公共能力沉淀为共享底座与标准套件，供团队直接复用。
            </p>
          </div>

          {/* 4B · Geode-Inspired 3D Floating Crystal-Glass Architectural Stack (知墨觉醒 AI · 2025) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left 4 Cols: Bold Title & Interactive Layer Selector */}
            <div className="lg:col-span-4 space-y-7">
              <div className="space-y-3">
                <div className="font-mono-tech text-[11.5px] tracking-[0.1em] text-[#C8552E]">
                  知墨觉醒 AI · 2025
                </div>
                <h3 className="font-archivo text-[clamp(32px,3.6vw,56px)] font-black leading-[1.06] tracking-[-0.03em]">
                  三层承重，
                  <span className="block text-[#141413]/42">共用五大底座。</span>
                </h3>
                <p className="text-[14.5px] leading-[1.78] text-[#4E4840]">
                  5 站矩阵由前台三端、应用商城与笔尖数据（独立站兼数据中台）构成；五大公共能力沉淀为统一 SDK，3 人核心团队将新站周期由 3–4 个月压缩至 1 个月。
                </p>
              </div>

              <button
                type="button"
                data-cursor="OPEN"
                onClick={(e) => onOpenChapter('smart-nib-matrix', { x: e.clientX, y: e.clientY })}
                className="group cursor-pointer inline-flex items-center gap-2 text-[14px] font-semibold text-[#141413] hover:text-[#C8552E] transition-colors pt-1"
              >
                <span className="border-b border-[#141413]/35 pb-0.5 group-hover:border-[#C8552E]">
                  进入三层架构完整剖面
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            {/* Center 4 Cols: Real Three.js Translucent Hexagonal 3D Floating Stack! */}
            <div className="lg:col-span-4 h-[300px] sm:h-[380px] lg:h-[460px] w-full">
              <ArchStrataCanvas activeLayer={activeLayer} scrollProgressRef={archScrollRef} />
            </div>

            {/* Right 4 Cols: Geode p072-Style Single-Line Quiet Leader Annotations (Zero Boxes!) */}
            <div className="lg:col-span-4 space-y-6 lg:pl-4">
              {ARCH_LAYERS.map((layer, idx) => {
                const active = idx === activeLayer
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onMouseEnter={() => setActiveLayer(idx)}
                    onClick={() => {
                      hapticSound.tick(540 + idx * 80)
                      setActiveLayer(idx)
                    }}
                    className="cursor-pointer w-full text-left py-2 transition-all duration-300 group"
                    style={{ opacity: active ? 1 : 0.44 }}
                  >
                    <div className="flex items-center gap-3 mb-1.5">
                      <span
                        className="block h-[1.5px] transition-all duration-300"
                        style={{
                          width: active ? 28 : 14,
                          backgroundColor: active ? '#C8552E' : '#141413',
                        }}
                      />
                      <span
                        className="font-mono-tech text-[11px] tracking-[0.12em]"
                        style={{ color: active ? '#C8552E' : '#5E574E' }}
                      >
                        {layer.code}
                      </span>
                      <span className="ml-auto font-mono-tech text-[11.5px] font-medium text-[#141413]">
                        {layer.stat}
                      </span>
                    </div>
                    <div className="pl-10 space-y-1">
                      <div className="font-serif-cn text-[18px] font-semibold text-[#141413]">
                        {layer.title}
                      </div>
                      <p className="text-[13px] leading-relaxed text-[#524C44]">
                        {layer.desc}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 4C · Asymmetric Big × Medium × Small Datum-Breakout Composition (Zero Equal 3-Col Shelf!) */}
          <div className="relative pt-14 lg:pt-20">
            {/* Open Horizontal Architectural Datum Line — broken physically by the Hero Anchor below */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-x-0 top-20 h-[1px] bg-[#141413]/14 pointer-events-none"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
              {/* HERO ANCHOR (Big ~2.5x): Giant 142 breaking physically across the datum line */}
              <div className="lg:col-span-6 relative z-10 lg:-mt-14 space-y-4">
                <div className="inline-flex items-baseline gap-2.5 bg-[#EFEAE2] pr-5">
                  <span className="font-archivo font-black text-[clamp(84px,11vw,164px)] leading-[0.86] tracking-[-0.055em] text-[#141413]">
                    142
                  </span>
                  <span className="font-display-serif italic text-[clamp(28px,2.8vw,44px)] text-[#C8552E]">
                    家
                  </span>
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="font-serif-cn text-[21px] sm:text-[23px] font-semibold text-[#141413]">
                    华南企业级 AI 交付盘
                  </div>
                  <div className="text-[14px] sm:text-[15px] leading-relaxed text-[#5C554C]">
                    866 万 ARR · Q4 NDR 106.65% · 1→9 人 FDE 梯队
                  </div>
                </div>
              </div>

              {/* ASYMMETRIC RIGHT FIELD: Medium Italic Serif Counterweight + Compact Tertiary Anchor */}
              <div className="lg:col-span-6 lg:pt-6 grid grid-cols-1 sm:grid-cols-12 gap-10 sm:gap-8 items-end">
                {/* MEDIUM COUNTERWEIGHT: Dual typographic voice (Italic Instrument Serif in terracotta) */}
                <div className="sm:col-span-7 space-y-2.5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display-serif italic font-normal text-[clamp(58px,6.2vw,96px)] leading-[0.88] tracking-[-0.03em] text-[#C8552E]">
                      20W+
                    </span>
                    <span className="font-archivo font-bold text-[18px] sm:text-[20px] text-[#141413]/70">
                      /月
                    </span>
                  </div>
                  <div className="font-serif-cn text-[18px] font-semibold text-[#141413]">
                    智能笔尖主营收 GMV
                  </div>
                  <div className="text-[13.5px] leading-relaxed text-[#5C554C]">
                    5 站商业矩阵 · 1.5 万+ 注册用户
                  </div>
                </div>

                {/* TERTIARY ANCHOR (~42% scale, compact diagonal close) */}
                <div className="sm:col-span-5 sm:border-l sm:border-[#141413]/12 sm:pl-7 space-y-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-archivo font-black text-[clamp(40px,3.8vw,58px)] leading-none tracking-[-0.04em] text-[#141413]">
                      8
                    </span>
                    <span className="font-display-serif italic text-[20px] text-[#C8552E]">
                      服务
                    </span>
                  </div>
                  <div className="font-serif-cn text-[16px] font-semibold text-[#141413]">
                    Go DDD 微服务集群
                  </div>
                  <div className="text-[13px] leading-relaxed text-[#5C554C]">
                    叠加 REEYO 与 Miutenn 在线运行
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          VENTRA ATMOSPHERIC GRADIENT MIST BRIDGE #2 (#EFEAE2 -> #11100F)
         ======================================================================== */}
      <div
        aria-hidden="true"
        className="w-full h-[320px] sm:h-[380px]"
        style={{
          background:
            'linear-gradient(180deg, #EFEAE2 0%, #CFC7BB 22%, #746A5F 48%, #1F1C19 76%, #11100F 100%)',
        }}
      />

      {/* ========================================================================
          ACT 5A · SHIELDFONT-INSPIRED SCROLL-ROTATING CAPABILITY WHEEL (#11100F)
         ======================================================================== */}
      <CapabilityWheelSection />

      {/* ========================================================================
          ACT 5B · KVART × VENTRA INVERSE WORK CATALOG & OPTICAL APERTURE (#11100F)
         ======================================================================== */}
      <InverseWorkCatalog onOpenChapter={onOpenChapter} />

      {/* ========================================================================
          VENTRA ATMOSPHERIC GRADIENT MIST BRIDGE #3 (#11100F -> #EFEAE2)
         ======================================================================== */}
      <div
        aria-hidden="true"
        className="w-full h-[280px] sm:h-[340px]"
        style={{
          background:
            'linear-gradient(180deg, #11100F 0%, #231F1B 28%, #857A6E 62%, #EFEAE2 100%)',
        }}
      />

      {/* ========================================================================
          ACT 6 · MONUMENTAL FINALE & DIRECT CONTACT (ShieldFont Giant Pills × KVART Bottom Bleed)
         ======================================================================== */}
      <footer
        id="contact"
        className="relative w-full min-h-[86svh] bg-[#EFEAE2] text-[#141413] pt-16 sm:pt-24 pb-0 px-6 sm:px-10 lg:px-16 flex flex-col justify-between overflow-hidden"
      >
        <div className="relative z-10 max-w-[1200px] mx-auto w-full text-center space-y-9 my-auto py-12">
          <h2 className="font-archivo font-black text-[clamp(40px,6.2vw,96px)] leading-[1.04] tracking-[-0.035em]">
            有系统要落地，
            <span className="font-display-serif italic font-normal text-[#C8552E] block mt-2">
              直接聊架构。
            </span>
          </h2>

          <p className="text-[15px] sm:text-[17px] text-[#4E4840] mx-auto leading-relaxed [text-wrap:balance] px-2">
            欢迎交流 AI 架构、FDE 负责人与{' '}
            <span className="whitespace-nowrap">0→1 技术合伙。</span>
          </p>

          {/* ShieldFont-Inspired Oversized Tactile Pill CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <ParticleCopyButton
              pill
              textToCopy="suplin00001@gmail.com"
              idleLabel="一键复制邮箱 · suplin00001@gmail.com"
              copiedLabel="已复制邮箱 ✓"
              accentColor="#E57A4F"
              textColor="#FAF8F4"
              doneTextColor="#FAF8F4"
              borderColor="#C8552E"
              bgColor="#C8552E"
              doneBgColor="#141413"
              buttonClassName="shadow-[0_18px_44px_-14px_rgba(200,85,46,0.55)]"
            />

            <a
              href="https://github.com/sup-lh"
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#141413] text-[#FAF8F4] text-[15px] font-medium hover:bg-[#2B2724] transition-colors shadow-[0_18px_44px_-16px_rgba(20,20,19,0.4)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Quiet Secondary Links + Anchored Career Signature */}
          <div className="space-y-4 pt-6">
            <div className="flex flex-wrap items-center justify-center gap-6 font-mono-tech text-[12px] text-[#665E54]">
              <button
                type="button"
                onClick={(e) => onOpenChapter('builder-craft', { x: e.clientX, y: e.clientY })}
                className="cursor-pointer hover:text-[#C8552E] transition-colors"
              >
                独立系统架构与工具链档案 ↗
              </button>
              <span className="opacity-30">·</span>
              {onOpenLlms ? (
                <button
                  type="button"
                  onClick={onOpenLlms}
                  className="cursor-pointer hover:text-[#C8552E] transition-colors"
                >
                  Agent 结构化事实档案
                </button>
              ) : null}
              <span className="opacity-30">·</span>
              <a
                href="https://minilowkii.exonflow.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C8552E] transition-colors"
              >
                简历简略版 ↗
              </a>
              <span className="opacity-30">·</span>
              <button
                type="button"
                onClick={() => scrollToId('hero')}
                className="cursor-pointer inline-flex items-center gap-1 hover:text-[#141413] transition-colors"
              >
                <span>回到顶部</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="text-[12px] text-[#7A7267]">
              数智玄策 广深 FDE 负责人（2026–至今） · 知墨觉醒 架构部 AI 应用工程师（2025） · 广州商学院（2025）
            </div>
          </div>
        </div>

        {/* KVART-Inspired Giant Bottom-Bleed Architectural Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none w-full text-center font-archivo font-black uppercase leading-[0.74] tracking-[-0.055em] translate-y-[14%] whitespace-nowrap"
          style={{
            fontSize: 'clamp(96px, 21vw, 330px)',
            color: 'rgba(20, 20, 19, 0.085)',
          }}
        >
          LOWKII
        </div>
      </footer>
    </div>
  )
}
