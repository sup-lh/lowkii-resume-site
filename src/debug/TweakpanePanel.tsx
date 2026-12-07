import { useEffect, useRef } from 'react'
import { Pane } from 'tweakpane'
import { FIELD_PADS } from '../../spec/scene-contract'
import type { GalleryActor } from '../debug/sceneDebugProbe'
import {
  getPhysicsPreset,
  notifyPhysicsChange,
  resetPhysicsPreset,
  serializeLockedPhysics,
} from '../scene/physicsStore'

interface TweakpaneBinding<T = number> {
  on: (event: 'change', cb: (ev: { value: T }) => void) => TweakpaneBinding<T>
}
interface TweakpaneButton {
  on: (event: 'click', cb: () => void) => TweakpaneButton
}
interface TweakpaneFolderLike {
  addFolder: (opts: { title: string; expanded?: boolean }) => TweakpaneFolderLike
  addButton: (opts: { title: string }) => TweakpaneButton
  addBinding: <O extends object, K extends keyof O>(
    obj: O,
    key: K,
    opts?: Record<string, unknown>,
  ) => TweakpaneBinding<O[K]>
  refresh: () => void
  dispose: () => void
}

interface TweakpanePanelProps {
  actor: GalleryActor
  onCurlScrub: (progress: number | null) => void
}

export function TweakpanePanel({ actor, onCurlScrub }: TweakpanePanelProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const pane = new Pane({
      title: 'PHASE 2 · PHYSICS & MOTION',
      container,
      expanded: true,
    }) as unknown as TweakpaneFolderLike

    const p = getPhysicsPreset()
    const notify = () => notifyPhysicsChange()

    // 1. Quick Timeline Choreography Triggers
    const navFolder = pane.addFolder({ title: 'Timeline Keyframes (T0-T3)', expanded: true })
    navFolder.addButton({ title: 'T0 · 展台队列 (SHELF)' }).on('click', () => {
      onCurlScrub(null)
      actor.send({ type: 'FORCE_JUMP_STATE', state: 'SHELF_IDLE' })
    })
    navFolder.addButton({ title: 'T1 · 抽出审视 (NOTE.01)' }).on('click', () => {
      onCurlScrub(null)
      actor.send({ type: 'FORCE_JUMP_STATE', state: 'PAD_INSPECT', padId: FIELD_PADS[0].id })
    })
    navFolder.addButton({ title: 'T2 · 180° 双环平摊' }).on('click', () => {
      onCurlScrub(null)
      actor.send({
        type: 'FORCE_JUMP_STATE',
        state: 'SPREAD_READING',
        padId: FIELD_PADS[0].id,
        sheet: 1,
      })
    })
    navFolder.addButton({ title: 'T3 · 360° 折背立架' }).on('click', () => {
      onCurlScrub(null)
      actor.send({
        type: 'FORCE_JUMP_STATE',
        state: 'DESK_FLIP_READING',
        padId: FIELD_PADS[0].id,
        sheet: 1,
      })
    })
    navFolder.addButton({ title: '翻下一页 (TURN_NEXT)' }).on('click', () => {
      onCurlScrub(null)
      actor.send({ type: 'TURN_NEXT' })
    })
    navFolder.addButton({ title: '翻上一页 (TURN_PREV)' }).on('click', () => {
      onCurlScrub(null)
      actor.send({ type: 'TURN_PREV' })
    })

    // 2. Shelf T0
    const shelfFolder = pane.addFolder({ title: 'Shelf (T0)', expanded: false })
    shelfFolder.addBinding(p.shelf, 'spacingX', { min: 0.21, max: 0.30, step: 0.002 }).on('change', notify)
    shelfFolder.addBinding(p.shelf, 'idleYawDeg', { min: -24, max: 12, step: 1 }).on('change', notify)
    shelfFolder.addBinding(p.shelf, 'hoverSlideZ', { min: 0.0, max: 0.08, step: 0.002 }).on('change', notify)
    shelfFolder.addBinding(p.shelf, 'hoverLiftY', { min: 0.0, max: 0.03, step: 0.001 }).on('change', notify)

    // 3. Extract T1 & Tabs
    const extractFolder = pane.addFolder({ title: 'Extract & Tabs (T1)', expanded: false })
    extractFolder.addBinding(p.extract, 'durationSec', { min: 0.25, max: 1.5, step: 0.02 }).on('change', notify)
    const extractProxy = {
      posX: p.extract.inspectPos[0],
      posY: p.extract.inspectPos[1],
      posZ: p.extract.inspectPos[2],
      rotY: p.extract.inspectRotDeg[1],
    }
    extractFolder.addBinding(extractProxy, 'posX', { min: -0.2, max: 0.35, step: 0.005 }).on('change', (ev) => {
      p.extract.inspectPos[0] = ev.value
      notify()
    })
    extractFolder.addBinding(extractProxy, 'posY', { min: 0.0, max: 0.12, step: 0.002 }).on('change', (ev) => {
      p.extract.inspectPos[1] = ev.value
      notify()
    })
    extractFolder.addBinding(extractProxy, 'posZ', { min: 0.1, max: 0.55, step: 0.01 }).on('change', (ev) => {
      p.extract.inspectPos[2] = ev.value
      notify()
    })
    extractFolder.addBinding(extractProxy, 'rotY', { min: -35, max: 20, step: 1 }).on('change', (ev) => {
      p.extract.inspectRotDeg[1] = ev.value
      notify()
    })
    extractFolder.addBinding(p.tabs, 'hoverPopOutX', { min: 0.002, max: 0.02, step: 0.0005 }).on('change', notify)

    // 4. Spread 180 & Desk Flip 360
    const openFolder = pane.addFolder({ title: 'Spread 180° & Fold 360°', expanded: false })
    openFolder.addBinding(p.spread180, 'openDurationSec', { min: 0.3, max: 1.6, step: 0.02 }).on('change', notify)
    openFolder.addBinding(p.spread180, 'coverOpenAngleDeg', { min: -182, max: -150, step: 1 }).on('change', notify)
    openFolder.addBinding(p.spread180, 'tableTiltXDeg', { min: -82, max: -20, step: 1 }).on('change', notify)
    openFolder.addBinding(p.deskFlip360, 'foldDurationSec', { min: 0.3, max: 1.6, step: 0.02 }).on('change', notify)
    openFolder.addBinding(p.deskFlip360, 'coverFoldAngleDeg', { min: -350, max: -300, step: 1 }).on('change', notify)
    openFolder.addBinding(p.deskFlip360, 'easelTiltXDeg', { min: -28, max: 0, step: 1 }).on('change', notify)

    // 5. Vellum Page Curl + Live Scrub
    const curlFolder = pane.addFolder({ title: 'Vellum Sheet Curl', expanded: true })
    curlFolder.addBinding(p.vellum, 'pageTurnDurationSec', { min: 0.25, max: 1.5, step: 0.02 }).on('change', notify)
    curlFolder.addBinding(p.vellum, 'pageCurlStrength', { min: 0.0, max: 0.75, step: 0.01 }).on('change', notify)
    const scrubProxy = { scrubCurl: 0 }
    curlFolder
      .addBinding(scrubProxy, 'scrubCurl', { label: 'Live Curl Scrub', min: 0, max: 1, step: 0.01 })
      .on('change', (ev) => {
        if (ev.value > 0 && ev.value < 1) {
          actor.send({
            type: 'FORCE_JUMP_STATE',
            state: 'PAGE_TURNING',
            padId: actor.getSnapshot().context.activePadId ?? FIELD_PADS[0].id,
            sheet: actor.getSnapshot().context.currentSheet,
          })
          onCurlScrub(ev.value)
        } else {
          onCurlScrub(null)
        }
      })

    // 6. Camera Distances
    const camFolder = pane.addFolder({ title: 'Camera Framing', expanded: false })
    camFolder.addBinding(p.camera, 'fovDesktop', { min: 22, max: 46, step: 1 }).on('change', notify)
    const camProxy = {
      shelfZ: p.camera.shelfPos[2],
      inspectZ: p.camera.inspectPos[2],
      spreadY: p.camera.spreadPos[1],
      spreadZ: p.camera.spreadPos[2],
      deskZ: p.camera.deskFlipPos[2],
    }
    camFolder.addBinding(camProxy, 'shelfZ', { min: 1.6, max: 3.0, step: 0.02 }).on('change', (ev) => {
      p.camera.shelfPos[2] = ev.value
      notify()
    })
    camFolder.addBinding(camProxy, 'inspectZ', { min: 0.65, max: 1.45, step: 0.02 }).on('change', (ev) => {
      p.camera.inspectPos[2] = ev.value
      notify()
    })
    camFolder.addBinding(camProxy, 'spreadY', { min: 0.30, max: 0.85, step: 0.02 }).on('change', (ev) => {
      p.camera.spreadPos[1] = ev.value
      notify()
    })
    camFolder.addBinding(camProxy, 'spreadZ', { min: 0.35, max: 1.05, step: 0.02 }).on('change', (ev) => {
      p.camera.spreadPos[2] = ev.value
      notify()
    })
    camFolder.addBinding(camProxy, 'deskZ', { min: 0.55, max: 1.25, step: 0.02 }).on('change', (ev) => {
      p.camera.deskFlipPos[2] = ev.value
      notify()
    })

    // 7. Lock & Export Actions
    const exportFolder = pane.addFolder({ title: 'Lock & Export JSON', expanded: true })
    exportFolder.addButton({ title: '复制 physics.locked.json' }).on('click', async () => {
      const json = serializeLockedPhysics()
      try {
        await navigator.clipboard.writeText(json)
      } catch {
        // Fallback console output
        console.log(json)
      }
    })
    exportFolder.addButton({ title: '下载 physics.locked.json' }).on('click', () => {
      const json = serializeLockedPhysics()
      const blob = new Blob([json], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'physics.locked.json'
      a.click()
      URL.revokeObjectURL(url)
    })
    exportFolder.addButton({ title: '重置初始参数' }).on('click', () => {
      resetPhysicsPreset()
      pane.refresh()
    })

    return () => {
      pane.dispose()
    }
  }, [actor, onCurlScrub])

  return (
    <div
      ref={containerRef}
      className="fixed top-14 right-3 z-50 w-[264px] max-h-[calc(100vh-76px)] overflow-y-auto rounded-md shadow-xl"
    />
  )
}
