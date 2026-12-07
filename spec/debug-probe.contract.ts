/**
 * Scene Debug Probe Contract — window.__SCENE_DEBUG__
 * Mounted in dev & QA builds so Playwright CLI can hijack virtual time,
 * jump deterministically to any XState keyframe, capture 5-frame filmstrips,
 * and assert bounding-box / draw-call / memory telemetry.
 */

import type { GalleryStateName, ReadingMode } from './interaction.machine'

export interface SceneMetrics {
  fps: number
  drawCalls: number
  triangles: number
  geometries: number
  textures: number
  backend: 'webgpu' | 'webgl2' | 'stub'
}

export interface ScreenRect {
  x: number
  y: number
  w: number
  h: number
}

export interface PadBoundsReport {
  padId: string
  screenRect: ScreenRect
  isClipped: boolean
  minMarginRatio: number
}

export interface SceneStateSnapshot {
  state: GalleryStateName
  activePadId: string | null
  currentSheet: number
  targetSheet: number
  readingMode: ReadingMode
  virtualTimeMs: number | null
  turnProgress: number
}

export interface SceneDebugProbe {
  readonly version: string
  readonly phase: 'phase1-harness' | 'phase2-greybox' | 'phase3-lookdev' | 'phase4-prod'
  /** Hijack animation timeline clock (ms) for deterministic 0/25/50/75/100% filmstrip captures */
  setVirtualTime: (ms: number) => void
  /** Release hijacked virtual clock back to real RAF clock */
  clearVirtualTime: () => void
  /** Set explicit normalized turn/transition progress (0..1) for deterministic keyframe stills */
  setTurnProgress: (progress: number) => void
  /** Deterministically jump vertical scroll choreography (0..5 featured paintings, 5..6 shelf morph) */
  setScrollProgress?: (progress: number) => Promise<void>
  /** Deterministically jump XState machine & scene camera/rigs to target keyframe */
  jumpToState: (
    state: GalleryStateName,
    options?: { padId?: string; sheet?: number; progress?: number },
  ) => Promise<void>
  /** Read current XState & virtual clock snapshot */
  getState: () => SceneStateSnapshot
  /** Read Three.js renderer telemetry metrics */
  getMetrics: () => SceneMetrics
  /** Read projected 2D screen bounds & viewport clipping status for any pad */
  getPadBounds: (padId: string) => PadBoundsReport
}

declare global {
  interface Window {
    __SCENE_DEBUG__?: SceneDebugProbe
  }
}
