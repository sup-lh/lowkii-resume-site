import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Maximize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { FDE_REEL_FILMS, type FdeReelFilm } from '../../data/fdeReel'
import type { RevealOrigin } from '../../App'
import { hapticSound } from '../../utils/hapticSound'

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1]

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

interface FloatingCinemaReelProps {
  onOpenChapter: (slug: string, origin?: RevealOrigin) => void
}

/**
 * FloatingCinemaReel (ACT 3)
 * Unframed, zero-box sculptural screening theater on deep warm obsidian (#11100F).
 * Inspired by ShieldFont's floating angled device stage + Geode's seamless floating screen.
 */
export function FloatingCinemaReel({ onOpenChapter }: FloatingCinemaReelProps) {
  const [selectedId, setSelectedId] = useState<string>(FDE_REEL_FILMS[0]?.id ?? '')
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState<number>(FDE_REEL_FILMS[0]?.durationSec ?? 40)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const activeFilm: FdeReelFilm =
    FDE_REEL_FILMS.find((f) => f.id === selectedId) ?? FDE_REEL_FILMS[0]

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
    if (v.paused) {
      try {
        v.muted = isMuted
        await v.play()
        setIsPlaying(true)
        hapticSound.tick(640)
      } catch {
        v.muted = true
        setIsMuted(true)
        try {
          await v.play()
          setIsPlaying(true)
        } catch {
          // ignore autoplay block
        }
      }
    } else {
      v.pause()
      setIsPlaying(false)
      hapticSound.tick(460)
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
        // ignore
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
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {})
  }

  return (
    <section
      id="reel"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
        setTilt({ rx: -ny * 4.5, ry: nx * 6.0 })
      }}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative w-full min-h-[108svh] bg-[#11100F] text-[#F4EFE6] py-24 lg:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden flex items-center"
    >
      {/* Monumental Edge-to-Edge Low-Contrast Backdrop Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-archivo font-black uppercase leading-none tracking-[-0.05em] whitespace-nowrap"
        style={{
          fontSize: 'clamp(130px, 20vw, 310px)',
          color: 'rgba(244, 239, 230, 0.028)',
        }}
      >
        PRODUCTION
      </div>

      {/* Volumetric Warm Copper Halo Floating Behind Cinema Screen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56vw] h-[56vw] max-w-[720px] max-h-[720px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(212, 91, 51, 0.22) 0%, rgba(223, 178, 124, 0.08) 40%, transparent 70%)',
          filter: 'blur(24px)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* LEFT 4 COLS: Sculptural Title + Tactile Pill Film Switcher (ZERO Boxes!) */}
        <div className="lg:col-span-4 space-y-8 order-2 lg:order-1">
          <div className="space-y-2">
            <h2 className="font-archivo text-[clamp(36px,3.8vw,60px)] font-black leading-[1.06] tracking-[-0.03em]">
              FDE 案例演示
              <span className="font-display-serif italic font-normal text-[#DFB27C] block mt-0.5">
                Demo Reel.
              </span>
            </h2>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilm.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_LUX }}
              className="space-y-4"
            >
              <div className="font-serif-cn text-[20px] sm:text-[22px] font-semibold leading-snug text-[#F4EFE6]">
                {activeFilm.title}
              </div>
              <p className="text-[14.5px] leading-[1.82] text-[#F4EFE6]/62 max-w-[36ch]">
                {activeFilm.summary}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Clean Borderless Pill Switcher */}
          <div className="flex flex-col gap-2.5 pt-2">
            {FDE_REEL_FILMS.map((film) => {
              const active = film.id === activeFilm.id
              return (
                <button
                  key={film.id}
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => {
                    hapticSound.tick(620)
                    setSelectedId(film.id)
                  }}
                  className="group cursor-pointer text-left px-5 py-3.5 rounded-full transition-all duration-300 flex items-center justify-between gap-4"
                  style={{
                    backgroundColor: active ? '#EFEAE2' : 'rgba(244, 239, 230, 0.05)',
                    color: active ? '#11100F' : 'rgba(244, 239, 230, 0.72)',
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="font-mono-tech text-[11px] shrink-0"
                      style={{ color: active ? '#C8552E' : 'rgba(244, 239, 230, 0.42)' }}
                    >
                      {film.index}
                    </span>
                    <span className="text-[13.5px] font-medium truncate">{film.title.split(' · ')[0]}</span>
                  </div>
                  <span
                    className="font-mono-tech text-[11px] shrink-0"
                    style={{ color: active ? '#4A433D' : 'rgba(244, 239, 230, 0.36)' }}
                  >
                    {formatTime(film.durationSec)}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* CENTER 4 COLS: Unframed Floating 9:16 Glass Monolith Screen */}
        <div
          className="lg:col-span-4 flex flex-col items-center justify-center order-1 lg:order-2"
          style={{ perspective: '1000px' }}
        >
          <div
            data-cursor={isPlaying ? 'PAUSE' : 'PLAY'}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 220ms ease-out',
            }}
            className="relative w-full max-w-[336px] aspect-[9/16] rounded-[28px] p-[9px] bg-gradient-to-b from-[#332E2A] via-[#1C1A18] to-[#151311] shadow-[0_48px_120px_-24px_rgba(0,0,0,0.85),0_0_0_1px_rgba(244,239,230,0.12)] group"
          >
            <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-black">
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

              {/* Subtle Play Overlay when paused */}
              <AnimatePresence>
                {!isPlaying ? (
                  <motion.button
                    type="button"
                    aria-label="播放当前 FDE 短片"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.22 }}
                    onClick={togglePlay}
                    className="cursor-pointer absolute inset-0 flex items-center justify-center bg-black/18 hover:bg-black/10 transition-colors"
                  >
                    <span className="flex items-center justify-center w-16 h-16 rounded-full bg-[#11100F]/82 backdrop-blur-md border border-[#DFB27C]/60 text-[#F4EFE6] shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
                      <Play className="w-6 h-6 ml-0.5 fill-current" />
                    </span>
                  </motion.button>
                ) : null}
              </AnimatePresence>

              {/* Floating Minimal Media Controls */}
              <div className="absolute bottom-4 inset-x-4 z-20 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? '暂停' : '播放'}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#11100F]/76 backdrop-blur-md text-[11px] font-mono-tech text-[#F4EFE6] hover:bg-[#D45B33] transition-colors"
                  >
                    {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                    <span>{formatTime(currentTime)}</span>
                  </button>

                  <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? '开启声音' : '静音'}
                      className="cursor-pointer w-7 h-7 rounded-full flex items-center justify-center bg-[#11100F]/76 backdrop-blur-md text-[#F4EFE6] hover:text-[#DFB27C]"
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => seekTo(0, true)}
                      aria-label="重播"
                      className="cursor-pointer w-7 h-7 rounded-full flex items-center justify-center bg-[#11100F]/76 backdrop-blur-md text-[#F4EFE6] hover:text-[#DFB27C]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={openFullscreen}
                      aria-label="全屏观看"
                      className="cursor-pointer w-7 h-7 rounded-full flex items-center justify-center bg-[#11100F]/76 backdrop-blur-md text-[#F4EFE6] hover:text-[#DFB27C]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Whisper-thin Interactive Glowing Scrubber */}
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
                  className="relative h-1 w-full rounded-full cursor-pointer bg-white/24 overflow-hidden"
                >
                  <div
                    className="h-full rounded-full transition-[width] duration-100"
                    style={{
                      width: `${progressPct}%`,
                      background: 'linear-gradient(90deg, #D45B33, #DFB27C)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT 4 COLS: Quiet Open-Air Chapter Jump Markers + Deep Dossier CTA */}
        <div className="lg:col-span-4 space-y-8 lg:pl-8 order-3">
          <div className="space-y-2">
            <div className="text-[12px] tracking-[0.06em] text-[#F4EFE6]/38">
              章节节点
            </div>
            <div className="space-y-1 pt-2">
              {activeFilm.chapters.map((ch, idx) => {
                const active = idx === activeChapterIdx
                return (
                  <button
                    key={ch.label}
                    type="button"
                    onClick={() => seekTo(ch.timeSec, true)}
                    className="cursor-pointer w-full py-2 text-left flex items-center justify-between gap-4 transition-all duration-200 group"
                    style={{
                      color: active ? '#F4EFE6' : 'rgba(244, 239, 230, 0.40)',
                    }}
                  >
                    <span className="inline-flex items-center gap-3">
                      <span
                        className="w-1.5 h-1.5 rounded-full transition-transform duration-200"
                        style={{
                          backgroundColor: active ? '#D45B33' : 'rgba(244, 239, 230, 0.22)',
                          transform: active ? 'scale(1.4)' : 'scale(1)',
                        }}
                      />
                      <span className="text-[14.5px] group-hover:text-[#F4EFE6] transition-colors">
                        {ch.label}
                      </span>
                    </span>
                    <span
                      className="font-mono-tech text-[11px]"
                      style={{ color: active ? '#DFB27C' : 'rgba(244, 239, 230, 0.26)' }}
                    >
                      {formatTime(ch.timeSec)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <button
              type="button"
              data-cursor="OPEN"
              onClick={(e) => onOpenChapter(activeFilm.linkedChapterSlug, { x: e.clientX, y: e.clientY })}
              className="group cursor-pointer inline-flex items-center gap-2 text-[14px] font-medium text-[#DFB27C] hover:text-[#F4EFE6] transition-colors"
            >
              <span className="border-b border-[#DFB27C]/45 pb-0.5 group-hover:border-[#F4EFE6]">
                阅读底层架构
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            {activeFilm.liveUrl ? (
              <a
                href={activeFilm.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-1.5 font-mono-tech text-[12px] text-[#F4EFE6]/55 hover:text-[#F4EFE6] transition-colors"
              >
                <span>{activeFilm.liveLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
