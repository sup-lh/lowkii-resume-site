import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  Film,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { FDE_REEL_CATEGORIES, FDE_REEL_FILMS, type FdeReelFilm } from '../data/fdeReel'
import type { RevealOrigin } from '../App'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

interface FdeReelStageProps {
  initialFilmId?: string | null
  onOpenChapter: (slug: string, origin?: RevealOrigin) => void
  compactMobile?: boolean
}

/* ============================================================================
   FDE 产物放映厅 · Screening Room
   UI Vault Fusion (Token-Unified into Pure Matte Obsidian + Surgical Terracotta):
   - `framer-gallery-stage` (concentric architectural perspective framing + 9:16 vertical stage)
   - `butter-metallic-timeline` (live dark timeline scrubber + chapter jump markers + filmstrip dock)
   Scales cleanly from 2 films today to 20+ continuously synced StillCast videos!
   ============================================================================ */
export function FdeReelStage({
  initialFilmId,
  onOpenChapter,
  compactMobile = false,
}: FdeReelStageProps) {
  const [category, setCategory] = useState<string>('全部')
  const [selectedId, setSelectedId] = useState<string>(
    () => initialFilmId ?? FDE_REEL_FILMS[0]?.id ?? '',
  )
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState<number>(FDE_REEL_FILMS[0]?.durationSec ?? 40)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const videoRef = useRef<HTMLVideoElement | null>(null)

  const filteredFilms = useMemo(
    () =>
      category === '全部'
        ? FDE_REEL_FILMS
        : FDE_REEL_FILMS.filter((f) => f.category === category),
    [category],
  )

  const activeFilm: FdeReelFilm =
    filteredFilms.find((f) => f.id === selectedId) ?? filteredFilms[0] ?? FDE_REEL_FILMS[0]

  useEffect(() => {
    if (initialFilmId && FDE_REEL_FILMS.some((f) => f.id === initialFilmId)) {
      setCategory('全部')
      setSelectedId(initialFilmId)
    }
  }, [initialFilmId])

  // Reset playback cleanly when switching films
  useEffect(() => {
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(activeFilm.durationSec)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [activeFilm.id, activeFilm.durationSec])

  const activeChapterIdx = useMemo(() => {
    let idx = 0
    for (let i = 0; i < activeFilm.chapters.length; i++) {
      if (currentTime + 0.15 >= activeFilm.chapters[i].timeSec) idx = i
    }
    return idx
  }, [activeFilm.chapters, currentTime])

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  const togglePlay = async () => {
    const v = videoRef.current
    if (!v) return
    hapticSound.tick(isPlaying ? 480 : 640)
    if (v.paused) {
      try {
        v.muted = isMuted
        await v.play()
        setIsPlaying(true)
      } catch {
        // Autoplay policy fallback: play muted first
        v.muted = true
        setIsMuted(true)
        await v.play().catch(() => {})
        setIsPlaying(!v.paused)
      }
    } else {
      v.pause()
      setIsPlaying(false)
    }
  }

  const seekTo = async (sec: number, autoPlay = true) => {
    const v = videoRef.current
    if (!v) return
    const target = Math.max(0, Math.min(duration || activeFilm.durationSec, sec))
    v.currentTime = target
    setCurrentTime(target)
    hapticSound.tick(580)
    if (autoPlay && v.paused) {
      try {
        v.muted = isMuted
        await v.play()
        setIsPlaying(true)
      } catch {
        // Ignore blocked autoplay
      }
    }
  }

  const toggleMute = () => {
    const next = !isMuted
    setIsMuted(next)
    if (videoRef.current) videoRef.current.muted = next
    hapticSound.tick(next ? 440 : 620)
  }

  const openFullscreen = () => {
    const v = videoRef.current
    if (!v) return
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {})
    } else if ('webkitEnterFullscreen' in v) {
      ;(v as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen?.()
    }
  }

  const obsidianBg = '#0E0E11'
  const inkText = '#F4F1EA'
  const inkBody = 'rgba(244, 241, 234, 0.78)'
  const inkMuted = 'rgba(244, 241, 234, 0.48)'
  const terracotta = '#D8724E'
  const rule = 'rgba(244, 241, 234, 0.11)'
  const ruleStrong = 'rgba(244, 241, 234, 0.20)'

  if (compactMobile) {
    return (
      <section
        id="mob-fde-reel"
        className="px-6 py-16 space-y-6"
        style={{ backgroundColor: obsidianBg, color: inkText }}
      >
        <div className="space-y-1.5">
          <div className="font-mono-tech text-[11px] tracking-[0.10em]" style={{ color: terracotta }}>
            02 / 05 · 实拍作品（{FDE_REEL_FILMS.length} 支短片）
          </div>
          <h2 className="font-serif-cn text-[26px] font-semibold leading-[1.28]">
            FDE 产物放映厅
          </h2>
        </div>

        {/* Mobile 9:16 Native Video Card */}
        <div className="mx-auto w-full max-w-[320px] aspect-[9/16] relative border overflow-hidden bg-black" style={{ borderColor: ruleStrong }}>
          <video
            ref={videoRef}
            key={activeFilm.videoUrl}
            src={activeFilm.videoUrl}
            poster={activeFilm.coverUrl}
            playsInline
            preload="metadata"
            controls
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-2">
          <div className="font-serif-cn text-[20px] font-semibold">{activeFilm.title}</div>
          <p className="text-[14px] leading-[1.78]" style={{ color: inkBody }}>
            {activeFilm.summary}
          </p>
        </div>

        {/* Mobile Film Selector */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          {FDE_REEL_FILMS.map((film) => {
            const active = film.id === activeFilm.id
            return (
              <button
                key={film.id}
                type="button"
                onClick={() => setSelectedId(film.id)}
                className="cursor-pointer text-left border p-2.5 space-y-2 transition-colors"
                style={{
                  borderColor: active ? terracotta : ruleStrong,
                  backgroundColor: active ? 'rgba(216,114,78,0.12)' : 'rgba(255,255,255,0.02)',
                }}
              >
                <div className="aspect-[4/3] overflow-hidden bg-black/40">
                  <img
                    src={film.landscapeCoverUrl}
                    alt={film.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-[12.5px] font-medium line-clamp-1">{film.title}</div>
                <div className="font-mono-tech text-[10.5px]" style={{ color: inkMuted }}>
                  {formatTime(film.durationSec)} · {film.date}
                </div>
              </button>
            )
          })}
        </div>
      </section>
    )
  }

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
        setTilt({ rx: -ny * 3.2, ry: nx * 4.2 })
      }}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: obsidianBg,
        backgroundImage:
          'linear-gradient(to right, rgba(244, 241, 234, 0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 241, 234, 0.028) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        color: inkText,
      }}
    >
      {/* Subtle Architectural Terracotta Rim Light (Zero Muddy Rings!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-18%] left-[12%] w-[44vw] h-[44vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(216, 114, 78, 0.13) 0%, rgba(216, 114, 78, 0.02) 42%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto pl-10 pr-16 lg:pl-16 lg:pr-24 pt-20 pb-8 flex-1 flex flex-col justify-between gap-5">
        {/* Top Row: Eyebrow + Title + Live Archive Count + Category Filter */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 font-mono-tech text-[12.5px] tracking-[0.10em]" style={{ color: terracotta }}>
              <span>02 · 实拍作品</span>
              <span className="opacity-35">/</span>
              <span style={{ color: inkMuted }}>
                {activeFilm.index} / {String(filteredFilms.length).padStart(2, '0')}
              </span>
            </div>
            <h2 className="font-serif-cn text-[clamp(32px,3.1vw,52px)] font-semibold leading-none tracking-[-0.02em]">
              FDE 产物放映厅
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {FDE_REEL_CATEGORIES.length > 2 ? (
              <div className="inline-flex items-center border p-1" style={{ borderColor: ruleStrong }}>
                {FDE_REEL_CATEGORIES.map((cat) => {
                  const active = cat === category
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        hapticSound.tick(560)
                        setCategory(cat)
                      }}
                      className="cursor-pointer px-3.5 py-1.5 text-[12.5px] transition-colors"
                      style={{
                        backgroundColor: active ? inkText : 'transparent',
                        color: active ? obsidianBg : inkMuted,
                      }}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>
            ) : null}

            <button
              type="button"
              onClick={(e) => onOpenChapter(activeFilm.linkedChapterSlug, { x: e.clientX, y: e.clientY })}
              className="group cursor-pointer inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[2px] border text-[13.5px] font-medium transition-colors hover:border-[#D8724E] hover:text-[#D8724E]"
              style={{ borderColor: ruleStrong, color: inkText }}
            >
              <span>查看对应架构实录</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* Main 12-Col Full-Height Cinema Stage */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LEFT 5 COLS: Clean Unframed 9:16 Matte Cinema Bezel (Zero nested boxes or stamped badges!) */}
          <div
            className="col-span-5 relative flex items-center justify-center py-2"
            style={{ perspective: '900px' }}
          >
            {/* Crisp 9:16 Vertical Screening Frame */}
            <div
              style={{
                transform: `rotateX(${tilt.rx * 0.45}deg) rotateY(${tilt.ry * 0.45}deg)`,
                transition: 'transform 220ms ease-out',
                borderColor: 'rgba(244, 241, 234, 0.18)',
              }}
              className="relative z-10 h-full max-h-[640px] aspect-[9/16] border bg-black shadow-[0_28px_72px_-20px_rgba(0,0,0,0.85)] overflow-hidden group"
            >
              <video
                ref={videoRef}
                key={activeFilm.videoUrl}
                src={activeFilm.videoUrl}
                poster={activeFilm.coverUrl}
                playsInline
                preload="metadata"
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => {
                  if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                    setDuration(e.currentTarget.duration)
                  }
                }}
                onEnded={() => setIsPlaying(false)}
                onClick={togglePlay}
                className="w-full h-full object-cover cursor-pointer"
              />

              {/* Clean Play Overlay when Paused */}
              <AnimatePresence>
                {!isPlaying ? (
                  <motion.button
                    type="button"
                    aria-label="播放当前 FDE 短片"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.22 }}
                    onClick={togglePlay}
                    className="cursor-pointer absolute inset-0 flex items-center justify-center bg-black/22 hover:bg-black/14 transition-colors"
                  >
                    <span className="flex items-center justify-center w-16 h-16 rounded-full bg-[#111113]/88 border border-[#D8724E]/75 text-[#F4F1EA] shadow-[0_12px_32px_rgba(0,0,0,0.5)]">
                      <Play className="w-6 h-6 ml-0.5 fill-current" />
                    </span>
                  </motion.button>
                ) : null}
              </AnimatePresence>

              {/* Quiet Bottom-Right Viewport Controls */}
              <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 opacity-65 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? '开启声音' : '静音'}
                  className="cursor-pointer w-8 h-8 flex items-center justify-center bg-black/72 border border-white/15 text-[#F4F1EA] hover:border-[#D8724E] transition-colors"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => seekTo(0, true)}
                  aria-label="重播"
                  className="cursor-pointer w-8 h-8 flex items-center justify-center bg-black/72 border border-white/15 text-[#F4F1EA] hover:border-[#D8724E] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={openFullscreen}
                  aria-label="全屏观看"
                  className="cursor-pointer w-8 h-8 flex items-center justify-center bg-black/72 border border-white/15 text-[#F4F1EA] hover:border-[#D8724E] transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: Borderless Open-Canvas Editorial Console + Quiet Filmstrip Rail */}
          <div className="col-span-7 flex flex-col justify-between gap-6 min-h-0 border-t pt-6" style={{ borderColor: ruleStrong }}>
            {/* Upper: Active Film Narrative & Open Hairline Timeline */}
            <div className="flex flex-col justify-between gap-6 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFilm.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="space-y-4"
                >
                  <div className="font-mono-tech text-[12px]" style={{ color: terracotta }}>
                    {activeFilm.category} · {activeFilm.date}
                  </div>

                  <h3 className="font-serif-cn text-[clamp(24px,2.2vw,36px)] font-semibold leading-[1.24]">
                    {activeFilm.title}
                  </h3>

                  <p className="text-[15px] leading-[1.85] max-w-[54ch]" style={{ color: inkBody }}>
                    {activeFilm.summary}
                  </p>

                  <div
                    className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-3 border-t text-[12.5px]"
                    style={{ borderColor: rule, color: inkMuted }}
                  >
                    {activeFilm.highlights.map((h, i) => (
                      <span key={h} className="inline-flex items-center gap-4">
                        {i > 0 ? <span className="opacity-35">·</span> : null}
                        <span style={{ color: inkText }}>{h}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Open Hairline Timeline Scrubber & Borderless Chapter Index */}
              <div className="border-t pt-5 space-y-4" style={{ borderColor: rule }}>
                <div className="flex items-center justify-between gap-4 font-mono-tech text-[12px]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#F4F1EA] text-[#0E0E11] font-medium hover:opacity-85 transition-opacity"
                    >
                      {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                      <span>{isPlaying ? '暂停' : '播放'}</span>
                    </button>
                    <span style={{ color: inkText }}>{formatTime(currentTime)}</span>
                    <span style={{ color: inkMuted }}>/ {formatTime(duration)}</span>
                  </div>
                  <span style={{ color: terracotta }}>
                    0{activeChapterIdx + 1} · {activeFilm.chapters[activeChapterIdx]?.label}
                  </span>
                </div>

                {/* Click-to-Seek Scrubber Track */}
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="视频进度时间轴"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(currentTime)}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
                    seekTo(pct * duration, false)
                  }}
                  className="relative h-1.5 w-full cursor-pointer bg-white/12"
                >
                  <div
                    className="h-full transition-[width] duration-100"
                    style={{ width: `${progressPct}%`, backgroundColor: terracotta }}
                  />
                  {activeFilm.chapters.slice(1).map((ch) => (
                    <span
                      key={ch.timeSec}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-0 w-[1px] bg-white/30"
                      style={{ left: `${(ch.timeSec / Math.max(1, duration)) * 100}%` }}
                    />
                  ))}
                  <span
                    className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-3.5 bg-[#F4F1EA]"
                    style={{ left: `${progressPct}%` }}
                  />
                </div>

                {/* Borderless Hairline Chapter Jump Index (Zero Box Grid!) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-1">
                  {activeFilm.chapters.map((ch, idx) => {
                    const active = idx === activeChapterIdx
                    return (
                      <button
                        key={ch.label}
                        type="button"
                        onClick={() => seekTo(ch.timeSec, true)}
                        className="cursor-pointer py-2 text-left text-[12px] font-mono-tech border-b transition-colors flex items-center justify-between gap-1.5"
                        style={{
                          borderColor: active ? terracotta : rule,
                          color: active ? inkText : inkMuted,
                        }}
                      >
                        <span className={`font-sans truncate ${active ? 'font-medium' : ''}`}>{ch.label}</span>
                        <span style={{ color: active ? terracotta : inkMuted }} className="shrink-0 text-[10.5px]">
                          {formatTime(ch.timeSec)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Lower: Quiet Horizontal Filmstrip Rail (Zero internal plumbing jargon!) */}
            <div className="border-t pt-4 space-y-3" style={{ borderColor: rule }}>
              <div className="flex items-center justify-between text-[12px]" style={{ color: inkMuted }}>
                <span className="inline-flex items-center gap-2">
                  <Film className="w-3.5 h-3.5" style={{ color: terracotta }} />
                  <span>实拍片单（{filteredFilms.length} 支 · 持续更新）</span>
                </span>
              </div>

              <div className="flex gap-4 overflow-x-auto pb-1 snap-x">
                {filteredFilms.map((film) => {
                  const active = film.id === activeFilm.id
                  return (
                    <button
                      key={film.id}
                      type="button"
                      onClick={() => {
                        hapticSound.tick(620)
                        setSelectedId(film.id)
                      }}
                      className="group relative cursor-pointer text-left border-t pt-3 pb-1 pr-3 flex items-center gap-3.5 transition-opacity min-w-[260px] flex-1 max-w-[360px] snap-start shrink-0"
                      style={{
                        borderColor: active ? terracotta : rule,
                        opacity: active ? 1 : 0.62,
                      }}
                    >
                      <div className="relative w-[84px] aspect-[4/3] shrink-0 overflow-hidden bg-black/50 border border-white/12">
                        <img
                          src={film.landscapeCoverUrl}
                          alt={film.title}
                          loading="eager"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1 right-1 px-1 bg-black/80 font-mono-tech text-[9.5px] text-white">
                          {formatTime(film.durationSec)}
                        </span>
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="font-mono-tech text-[10.5px]" style={{ color: active ? terracotta : inkMuted }}>
                          {film.index} · {film.date}
                        </div>
                        <div className="font-serif-cn text-[14.5px] font-semibold leading-snug line-clamp-2">
                          {film.title}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
