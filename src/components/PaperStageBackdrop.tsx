/**
 * PaperStageBackdrop
 * Art-directed specialty-paper atmospheric backdrop engine for all exhibition beats & detail pages.
 * Zero CSS square grids, zero harsh black/white flashes.
 * Combines:
 *  1. Ultra-subtle archival paper grain texture (inline SVG fractalNoise, 0 network requests)
 *  2. Stage-specific soft directional daylight & diffused multi-tone air fields
 *  3. Quiet architectural display watermark (`01`..`05`) echoing Beat 00's giant `LOWKII` depth
 */

export type PaperBackdropVariant =
  | 'sand-01'
  | 'oat-02'
  | 'sage-03'
  | 'porcelain-04'
  | 'clay-05'
  | 'gallery-06'
  | 'grain-only'

// Lightweight deterministic archival paper micro-grain (rendered once via data-URI, zero repaints)
const ARCHIVAL_PAPER_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.55'/%3E%3C/svg%3E")`

export function PaperGrainOverlay({ opacity = 0.042 }: { opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1]"
      style={{
        backgroundImage: ARCHIVAL_PAPER_GRAIN_SVG,
        backgroundRepeat: 'repeat',
        opacity,
        mixBlendMode: 'multiply',
      }}
    />
  )
}

export function PaperStageBackdrop({ variant }: { variant: PaperBackdropVariant }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* 01 · 暖麦沙纸 (#EFE9DD): Oblique warm morning sunlight + subtle 01 serif depth */}
      {variant === 'sand-01' ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(124deg, rgba(255, 253, 248, 0.62) 0%, rgba(255, 252, 246, 0.0) 48%, rgba(196, 100, 68, 0.055) 100%)',
            }}
          />
          <div
            className="absolute -top-28 right-[-4%] w-[56vw] h-[56vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(214, 134, 96, 0.14) 0%, rgba(242, 214, 166, 0.09) 42%, transparent 72%)',
            }}
          />
          <div
            className="absolute bottom-[-22%] left-[-10%] w-[44vw] h-[44vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(182, 164, 134, 0.16) 0%, transparent 68%)',
            }}
          />
          <div
            className="hidden lg:block absolute -bottom-16 left-8 font-display-serif italic text-[clamp(220px,22vw,340px)] leading-none tracking-[-0.04em]"
            style={{ color: 'rgba(20, 20, 19, 0.036)' }}
          >
            01
          </div>
        </>
      ) : null}

      {/* 02 · 燕麦石廊 (#E3DDD2): Warm focused gallery light behind 9:16 cinema bay + subtle 02 depth */}
      {variant === 'oat-02' ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(150deg, rgba(252, 249, 242, 0.42) 0%, rgba(227, 221, 210, 0) 46%, rgba(164, 146, 124, 0.18) 100%)',
            }}
          />
          {/* Focused overhead museum wash illuminating the 9:16 cinema frame */}
          <div
            className="absolute top-[-10%] left-[4%] w-[48vw] h-[78vh] rounded-full"
            style={{
              background:
                'radial-gradient(ellipse 56% 64% at 45% 48%, rgba(255, 252, 246, 0.68) 0%, rgba(218, 198, 174, 0.22) 52%, transparent 76%)',
            }}
          />
          <div
            className="absolute bottom-[-18%] right-[-6%] w-[46vw] h-[46vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(184, 83, 50, 0.095) 0%, rgba(184, 83, 50, 0.02) 45%, transparent 72%)',
            }}
          />
          <div
            className="hidden lg:block absolute -top-10 right-12 font-display-serif italic text-[clamp(200px,20vw,310px)] leading-none tracking-[-0.04em]"
            style={{ color: 'rgba(24, 22, 21, 0.04)' }}
          >
            02
          </div>
        </>
      ) : null}

      {/* 03 · 雾松矿物灰 (#E6EBE6): Calm mineral sage skylight + dual-tone diffused air field */}
      {variant === 'sage-03' ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(132deg, rgba(250, 253, 250, 0.64) 0%, rgba(230, 235, 230, 0) 52%, rgba(154, 174, 158, 0.15) 100%)',
            }}
          />
          <div
            className="absolute -top-24 left-[18%] w-[52vw] h-[52vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 255, 252, 0.72) 0%, rgba(188, 204, 190, 0.16) 48%, transparent 74%)',
            }}
          />
          <div
            className="absolute bottom-[-22%] right-[-4%] w-[48vw] h-[48vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(184, 90, 58, 0.085) 0%, rgba(184, 90, 58, 0.02) 44%, transparent 72%)',
            }}
          />
          <div
            className="hidden lg:block absolute -bottom-16 right-14 font-display-serif italic text-[clamp(220px,22vw,340px)] leading-none tracking-[-0.04em]"
            style={{ color: 'rgba(20, 26, 22, 0.036)' }}
          >
            03
          </div>
        </>
      ) : null}

      {/* 04 · 雾蓝瓷纸 (#E7EEF6): Crisp porcelain mist + glacial architectural atmosphere */}
      {variant === 'porcelain-04' ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(138deg, rgba(255, 255, 255, 0.72) 0%, rgba(231, 238, 246, 0) 50%, rgba(30, 77, 140, 0.085) 100%)',
            }}
          />
          <div
            className="absolute -top-32 left-[10%] w-[54vw] h-[54vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 0.84) 0%, rgba(176, 200, 232, 0.18) 48%, transparent 74%)',
            }}
          />
          <div
            className="absolute bottom-[-24%] left-[-6%] w-[50vw] h-[44vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(30, 77, 140, 0.11) 0%, transparent 68%)',
            }}
          />
          <div
            className="hidden lg:block absolute -bottom-16 right-14 font-display-serif italic text-[clamp(220px,22vw,340px)] leading-none tracking-[-0.04em]"
            style={{ color: 'rgba(20, 34, 56, 0.04)' }}
          >
            04
          </div>
        </>
      ) : null}

      {/* 05 · 暖杏陶砂 (#F1E8DF): Warm terracotta-apricot archival glow + calm editorial depth */}
      {variant === 'clay-05' ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(128deg, rgba(255, 252, 247, 0.62) 0%, rgba(241, 232, 223, 0) 48%, rgba(196, 100, 68, 0.085) 100%)',
            }}
          />
          <div
            className="absolute top-[-22%] right-[-8%] w-[56vw] h-[56vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(214, 122, 82, 0.14) 0%, rgba(242, 202, 168, 0.09) 44%, transparent 72%)',
            }}
          />
          <div
            className="absolute bottom-[-20%] left-[8%] w-[44vw] h-[44vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(208, 178, 148, 0.16) 0%, transparent 68%)',
            }}
          />
          <div
            className="hidden lg:block absolute -bottom-16 left-8 font-display-serif italic text-[clamp(220px,22vw,340px)] leading-none tracking-[-0.04em]"
            style={{ color: 'rgba(24, 18, 15, 0.038)' }}
          >
            05
          </div>
        </>
      ) : null}

      {/* 06 · 归返暖骨 (#FAF9F5): Museum floor bounce-light grounding the 5-card paper fan */}
      {variant === 'gallery-06' ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 72% 46% at 50% 56%, rgba(220, 198, 172, 0.24) 0%, rgba(244, 236, 224, 0.12) 48%, transparent 76%)',
            }}
          />
          <div
            className="absolute -top-24 left-[50%] -translate-x-1/2 w-[64vw] h-[36vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 254, 250, 0.85) 0%, transparent 70%)',
            }}
          />
        </>
      ) : null}

      {/* Universal Archival Paper Micro-Grain */}
      <PaperGrainOverlay opacity={variant === 'oat-02' ? 0.048 : 0.042} />
    </div>
  )
}
