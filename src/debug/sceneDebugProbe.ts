/**
 * Scene Debug Probe Implementation — bridges XState v5 actor + R3F WebGL/WebGPU telemetry
 * to window.__SCENE_DEBUG__ for Playwright CLI verification.
 */

import { createActor, type ActorRefFrom } from 'xstate'
import {
  galleryMachine,
  type GalleryStateName,
} from '../../spec/interaction.machine'
import type {
  PadBoundsReport,
  SceneDebugProbe,
  SceneMetrics,
  SceneStateSnapshot,
} from '../../spec/debug-probe.contract'
import { FIELD_PADS } from '../../spec/scene-contract'

export type GalleryActor = ActorRefFrom<typeof galleryMachine>

export interface SceneTelemetryAdapter {
  phase: SceneDebugProbe['phase']
  getMetrics: () => SceneMetrics
  getPadBounds: (padId: string) => PadBoundsReport
  onVirtualTimeChange?: (ms: number | null) => void
  onTurnProgressChange?: (progress: number) => void
  onScrollProgressChange?: (progress: number) => void
}

const DEFAULT_STUB_ADAPTER: SceneTelemetryAdapter = {
  phase: 'phase1-harness',
  getMetrics: () => ({
    fps: 60,
    drawCalls: 0,
    triangles: 0,
    geometries: 0,
    textures: 0,
    backend: 'stub',
  }),
  getPadBounds: (padId: string) => {
    const idx = Math.max(
      0,
      FIELD_PADS.findIndex((p) => p.id === padId),
    )
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900
    const w = Math.round(vw * 0.12)
    const h = Math.round(vh * 0.34)
    const x = Math.round(vw * 0.12 + idx * (vw * 0.13))
    const y = Math.round((vh - h) / 2)
    return {
      padId,
      screenRect: { x, y, w, h },
      isClipped: false,
      minMarginRatio: 0.18,
    }
  },
}

let activeAdapter: SceneTelemetryAdapter = DEFAULT_STUB_ADAPTER
let activeActor: GalleryActor | null = null
let virtualTimeMs: number | null = null
let turnProgress = 0

export function getSharedGalleryActor(): GalleryActor {
  if (!activeActor) {
    activeActor = createActor(galleryMachine)
    activeActor.start()
  }
  return activeActor
}

export function attachSceneDebugProbe(
  actor: GalleryActor = getSharedGalleryActor(),
  adapter: SceneTelemetryAdapter = DEFAULT_STUB_ADAPTER,
): SceneDebugProbe {
  activeActor = actor
  activeAdapter = adapter

  const probe: SceneDebugProbe = {
    version: '1.0.0',
    get phase() {
      return activeAdapter.phase
    },
    setVirtualTime(ms: number) {
      virtualTimeMs = ms
      activeAdapter.onVirtualTimeChange?.(ms)
    },
    clearVirtualTime() {
      virtualTimeMs = null
      activeAdapter.onVirtualTimeChange?.(null)
    },
    setTurnProgress(progress: number) {
      turnProgress = Math.max(0, Math.min(1, progress))
      activeAdapter.onTurnProgressChange?.(turnProgress)
    },
    async setScrollProgress(progress: number) {
      const clamped = Math.max(0, Math.min(6, progress))
      activeAdapter.onScrollProgressChange?.(clamped)
      await new Promise<void>((resolve) => {
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
        } else {
          resolve()
        }
      })
    },
    async jumpToState(
      state: GalleryStateName,
      options?: { padId?: string; sheet?: number; progress?: number },
    ) {
      if (state === 'SHELF_IDLE') {
        activeAdapter.onScrollProgressChange?.(6.0)
      } else if (options?.padId) {
        const idx = FIELD_PADS.findIndex((p) => p.id === options.padId)
        if (idx >= 0) activeAdapter.onScrollProgressChange?.(idx)
      }
      actor.send({
        type: 'FORCE_JUMP_STATE',
        state,
        padId: options?.padId,
        sheet: options?.sheet,
      })
      if (typeof options?.progress === 'number') {
        turnProgress = Math.max(0, Math.min(1, options.progress))
        activeAdapter.onTurnProgressChange?.(turnProgress)
      }
      await new Promise<void>((resolve) => {
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
        } else {
          resolve()
        }
      })
    },
    getState(): SceneStateSnapshot {
      const snap = actor.getSnapshot()
      return {
        state: String(snap.value) as GalleryStateName,
        activePadId: snap.context.activePadId,
        currentSheet: snap.context.currentSheet,
        targetSheet: snap.context.targetSheet,
        readingMode: snap.context.readingMode,
        virtualTimeMs,
        turnProgress,
      }
    },
    getMetrics() {
      return activeAdapter.getMetrics()
    },
    getPadBounds(padId: string) {
      return activeAdapter.getPadBounds(padId)
    },
  }

  if (typeof window !== 'undefined') {
    window.__SCENE_DEBUG__ = probe
  }
  return probe
}
