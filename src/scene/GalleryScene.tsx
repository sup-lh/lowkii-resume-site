import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { FIELD_PADS } from '../../spec/scene-contract'
import caseStages from '../../presets/case-stages.json'
import type { GalleryStateName, ReadingMode } from '../../spec/interaction.machine'
import type { PadBoundsReport, SceneMetrics } from '../../spec/debug-probe.contract'
import { attachSceneDebugProbe, type GalleryActor } from '../debug/sceneDebugProbe'
import { getLightingPreset, getPhysicsPreset, subscribePhysics } from './physicsStore'
import {
  getScrollProgress,
  scrollToProgress,
  snapScrollProgress,
  stepScrollProgress,
} from './scrollStore'
import { getDetailTransition } from './detailTransitionStore'
import { TwinRingPadUnit } from './TwinRingPadUnit'

type StageCaseConfig = (typeof caseStages.cases)['fde-engine']

interface GallerySceneProps {
  actor: GalleryActor
  galleryState: GalleryStateName
  activePadId: string | null
  hoveredPadId: string | null
  hoveredTabIndex: number | null
  currentSheet: number
  targetSheet: number
  readingMode: ReadingMode
  detailsOpen: boolean
  detailActiveIndex: number
  detailScrollFracRef: React.MutableRefObject<number>
  shelfSelectedIndex: number
  shelfHoveredIndex: number | null
  onHoverShelfPad: (slotIndex: number | null) => void
  onClickShelfPad: (slotIndex: number) => void
  onOpenHeroDetails: () => void
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>
  externalCurlProgress: number | null
  onExternalCurlChange: (progress: number | null) => void
}

interface StageRigProps extends GallerySceneProps {
  onSelectPad: (padId: string) => void
  onHoverPad: (padId: string | null) => void
  onHoverTab: (tabIndex: number | null) => void
  onClickTab: (tabIndex: number) => void
  onClickCover: () => void
  onClickPageZone: (side: 'left' | 'right') => void
  onAnimationDone: () => void
}

const ORDERED_STAGE_CONFIGS: StageCaseConfig[] = FIELD_PADS.map(
  (p) =>
    (caseStages.cases as Record<string, StageCaseConfig>)[p.id] ??
    caseStages.cases['fde-engine'],
)

function CameraAndTelemetryController({
  actor,
  galleryState,
  readingMode,
  detailsOpen,
  padGroupsRef,
  onExternalCurlChange,
  instantSnap,
}: {
  actor: GalleryActor
  galleryState: GalleryStateName
  readingMode: ReadingMode
  detailsOpen: boolean
  padGroupsRef: React.MutableRefObject<Map<string, THREE.Group>>
  onExternalCurlChange: (progress: number | null) => void
  instantSnap: boolean
}) {
  const { camera, gl, size } = useThree()
  const lookTargetRef = useRef(new THREE.Vector3(0, 0.152, 0.18))
  const camTweenRef = useRef<gsap.core.Timeline | null>(null)
  const fpsRef = useRef(60)
  const lastFrameRef = useRef(performance.now())
  const scratchBox = useRef(new THREE.Box3())
  const scratchVec = useRef(new THREE.Vector3())

  const isScrollDriven = galleryState === 'PAD_INSPECT' || galleryState === 'SHELF_IDLE'

  const moveCameraToState = useCallback(
    (instant: boolean) => {
      if (isScrollDriven) {
        camTweenRef.current?.kill()
        return
      }

      const p = getPhysicsPreset()
      const aspect = size.width / Math.max(1, size.height)
      const isNarrow = aspect < 1.18

      let camPos: [number, number, number] = [0.0, 0.160, 1.10]
      let target: [number, number, number] = [0.0, 0.152, 0.18]
      let duration = p.extract.durationSec

      if (
        galleryState === 'SPREAD_OPENING' ||
        galleryState === 'SPREAD_READING' ||
        (galleryState === 'PAGE_TURNING' && readingMode === 'spread180')
      ) {
        camPos = [...p.camera.spreadPos] as [number, number, number]
        target = [0.0, 0.105, 0.05]
        duration = p.spread180.openDurationSec
      } else if (
        galleryState === 'DESK_FLIP_ENTERING' ||
        galleryState === 'DESK_FLIP_READING' ||
        (galleryState === 'PAGE_TURNING' && readingMode === 'deskFlip360')
      ) {
        camPos = [...p.camera.deskFlipPos] as [number, number, number]
        target = [0.0, 0.145, 0.18]
        duration = p.deskFlip360.foldDurationSec
      } else if (galleryState === 'SPREAD_CLOSING') {
        camPos = [0.0, 0.160, 1.10]
        target = [0.0, 0.152, 0.18]
        duration = p.spread180.openDurationSec * 0.78
      }

      if (camera instanceof THREE.PerspectiveCamera) {
        const baseFov = isNarrow ? p.camera.fovMobile : p.camera.fovDesktop
        const nextFov = isNarrow
          ? Math.min(58, baseFov * (1.05 / Math.max(0.5, aspect)))
          : baseFov
        if (Math.abs(camera.fov - nextFov) > 0.05) {
          camera.fov = nextFov
          camera.updateProjectionMatrix()
        }
      }

      camTweenRef.current?.kill()
      if (instant) {
        camera.position.set(camPos[0], camPos[1], camPos[2])
        lookTargetRef.current.set(target[0], target[1], target[2])
        camera.lookAt(lookTargetRef.current)
        return
      }

      const tl = gsap.timeline()
      tl.to(
        camera.position,
        { x: camPos[0], y: camPos[1], z: camPos[2], duration, ease: p.extract.ease },
        0,
      )
      tl.to(
        lookTargetRef.current,
        { x: target[0], y: target[1], z: target[2], duration, ease: p.extract.ease },
        0,
      )
      camTweenRef.current = tl
    },
    [camera, galleryState, readingMode, isScrollDriven, size.width, size.height],
  )

  useEffect(() => {
    moveCameraToState(instantSnap)
    return () => {
      camTweenRef.current?.kill()
    }
  }, [moveCameraToState, instantSnap])

  useEffect(() => {
    return subscribePhysics(() => {
      moveCameraToState(true)
    })
  }, [moveCameraToState])

  useFrame((_, delta) => {
    // 1. Step dual-track decoupled scroll physics once per frame
    const scrollSnap = stepScrollProgress(delta)
    const sp = scrollSnap.hero

    // 2. Drive continuous Stripe Press camera between Hero Stage (0..5) and Accordion Shelf (5..6)!
    if (isScrollDriven) {
      const p = getPhysicsPreset()
      const aspect = size.width / Math.max(1, size.height)
      const isNarrow = aspect < 1.18

      if (camera instanceof THREE.PerspectiveCamera) {
        const baseFov = isNarrow ? p.camera.fovMobile : p.camera.fovDesktop
        const nextFov = isNarrow
          ? Math.min(56, baseFov * (1.05 / Math.max(0.55, aspect)))
          : baseFov
        if (Math.abs(camera.fov - nextFov) > 0.05) {
          camera.fov = nextFov
          camera.updateProjectionMatrix()
        }
      }

      const dtSnap = getDetailTransition()
      let m = 0
      if (detailsOpen) {
        // Smooth camera zoom when entering/exiting Detail Route from the Shelf (Image 7)!
        m = dtSnap.source === 'shelf' ? 1 - dtSnap.progress : 0
      } else {
        const rawM = Math.max(0, Math.min(1, sp - 5.0))
        m = rawM * rawM * (3 - 2 * rawM)
      }

      const heroCamZ = isNarrow ? 1.24 : 1.10
      const shelfCamZ = isNarrow ? 1.84 : 1.52
      const camZ = THREE.MathUtils.lerp(heroCamZ, shelfCamZ, m)

      // Camera stays cleanly centered (zero resize, zero jump!) — in Detail Route each pad tracks its own Band-1 painting DOM rect!
      camera.position.set(
        0,
        THREE.MathUtils.lerp(0.160, 0.168, m),
        camZ,
      )
      lookTargetRef.current.set(
        0,
        THREE.MathUtils.lerp(0.152, 0.138, m),
        THREE.MathUtils.lerp(0.18, 0.0, m),
      )
    }

    camera.lookAt(lookTargetRef.current)

    const now = performance.now()
    const dt = now - lastFrameRef.current
    lastFrameRef.current = now
    if (dt > 0 && dt < 250) {
      fpsRef.current = fpsRef.current * 0.9 + (1000 / dt) * 0.1
    }
  })

  useEffect(() => {
    const getMetrics = (): SceneMetrics => ({
      fps: Math.round(fpsRef.current),
      drawCalls: gl.info.render.calls,
      triangles: gl.info.render.triangles,
      geometries: gl.info.memory.geometries,
      textures: gl.info.memory.textures,
      backend: 'webgl2',
    })

    const getPadBounds = (padId: string): PadBoundsReport => {
      const group = padGroupsRef.current.get(padId)
      const vw = gl.domElement.clientWidth || window.innerWidth
      const vh = gl.domElement.clientHeight || window.innerHeight
      if (!group) {
        return {
          padId,
          screenRect: { x: 0, y: 0, w: 0, h: 0 },
          isClipped: true,
          minMarginRatio: 0,
        }
      }

      group.updateWorldMatrix(true, true)
      const box = scratchBox.current.setFromObject(group)
      const corners = [
        new THREE.Vector3(box.min.x, box.min.y, box.min.z),
        new THREE.Vector3(box.min.x, box.min.y, box.max.z),
        new THREE.Vector3(box.min.x, box.max.y, box.min.z),
        new THREE.Vector3(box.min.x, box.max.y, box.max.z),
        new THREE.Vector3(box.max.x, box.min.y, box.min.z),
        new THREE.Vector3(box.max.x, box.min.y, box.max.z),
        new THREE.Vector3(box.max.x, box.max.y, box.min.z),
        new THREE.Vector3(box.max.x, box.max.y, box.max.z),
      ]

      let minX = Infinity
      let maxX = -Infinity
      let minY = Infinity
      let maxY = -Infinity

      for (const c of corners) {
        scratchVec.current.copy(c).project(camera)
        const sx = (scratchVec.current.x * 0.5 + 0.5) * vw
        const sy = (-scratchVec.current.y * 0.5 + 0.5) * vh
        minX = Math.min(minX, sx)
        maxX = Math.max(maxX, sx)
        minY = Math.min(minY, sy)
        maxY = Math.max(maxY, sy)
      }

      const marginLeft = minX / vw
      const marginRight = (vw - maxX) / vw
      const marginTop = minY / vh
      const marginBottom = (vh - maxY) / vh
      const minMarginRatio = Math.min(marginLeft, marginRight, marginTop, marginBottom)
      const isClipped = minX < 0 || maxX > vw || minY < 0 || maxY > vh

      return {
        padId,
        screenRect: {
          x: Math.round(minX),
          y: Math.round(minY),
          w: Math.round(maxX - minX),
          h: Math.round(maxY - minY),
        },
        isClipped,
        minMarginRatio: Number(minMarginRatio.toFixed(3)),
      }
    }

    attachSceneDebugProbe(actor, {
      phase: 'phase3-lookdev',
      getMetrics,
      getPadBounds,
      onVirtualTimeChange: (ms) => {
        if (ms === null) onExternalCurlChange(null)
      },
      onTurnProgressChange: (progress) => {
        onExternalCurlChange(progress)
      },
      onScrollProgressChange: (progress) => {
        scrollToProgress(progress, true)
        snapScrollProgress(progress)
      },
    })
  }, [actor, camera, gl, padGroupsRef, onExternalCurlChange])

  return null
}

function StageContent(props: StageRigProps) {
  const lighting = getLightingPreset()
  const padGroupsRef = useRef<Map<string, THREE.Group>>(new Map())
  const keyLightRef = useRef<THREE.DirectionalLight>(null)
  const fillLightRef = useRef<THREE.DirectionalLight>(null)
  const rimLightRef = useRef<THREE.DirectionalLight>(null)
  const hoverSpotRef = useRef<THREE.PointLight>(null)
  const hoverSpotPosRef = useRef(new THREE.Vector3(0, 0.16, 0.56))

  const lightColors = useMemo(
    () =>
      ORDERED_STAGE_CONFIGS.map((cfg) => ({
        key: new THREE.Color(cfg.keyColor),
        fill: new THREE.Color(cfg.fillColor),
        rim: new THREE.Color(cfg.rimColor),
      })),
    [],
  )
  const tmpColor = useRef(new THREE.Color())

  // Continuously cross-tint 3D studio lights + glide warm cursor-tracking museum hover spotlight (exact stripe.press Images 4 & 7!)
  useFrame((_, delta) => {
    const sp = props.detailsOpen
      ? props.detailActiveIndex
      : Math.max(0, Math.min(FIELD_PADS.length - 1, getScrollProgress().bg))
    const i0 = Math.floor(sp)
    const i1 = Math.min(FIELD_PADS.length - 1, i0 + 1)
    const frac = sp - i0

    if (keyLightRef.current) {
      tmpColor.current.copy(lightColors[i0].key).lerp(lightColors[i1].key, frac)
      keyLightRef.current.color.copy(tmpColor.current)
    }
    if (fillLightRef.current) {
      tmpColor.current.copy(lightColors[i0].fill).lerp(lightColors[i1].fill, frac)
      fillLightRef.current.color.copy(tmpColor.current)
    }
    if (rimLightRef.current) {
      tmpColor.current.copy(lightColors[i0].rim).lerp(lightColors[i1].rim, frac)
      rimLightRef.current.color.copy(tmpColor.current)
    }

    // Subtle museum sheen spotlight: kept far enough back (z = 0.88) & gentle (intensity 0.24) so it NEVER washes out typography!
    if (hoverSpotRef.current) {
      const ptr = props.pointerRef.current
      const lk = 1 - Math.exp(-Math.min(0.05, delta) * 8.5)
      const isReadingPages =
        props.galleryState === 'SPREAD_READING' ||
        props.galleryState === 'DESK_FLIP_READING' ||
        props.galleryState === 'PAGE_TURNING'
      const targetX = ptr.x * 0.55
      const targetY = 0.16 - ptr.y * 0.36
      const targetZ = isReadingPages ? 0.96 : 0.88
      hoverSpotPosRef.current.x += (targetX - hoverSpotPosRef.current.x) * lk
      hoverSpotPosRef.current.y += (targetY - hoverSpotPosRef.current.y) * lk
      hoverSpotPosRef.current.z += (targetZ - hoverSpotPosRef.current.z) * lk
      hoverSpotRef.current.position.copy(hoverSpotPosRef.current)

      const targetIntensity = ptr.active ? (isReadingPages ? 0.16 : 0.26) : 0.0
      hoverSpotRef.current.intensity += (targetIntensity - hoverSpotRef.current.intensity) * lk
    }
  })

  const registerGroupRef = useCallback((padId: string, group: THREE.Group | null) => {
    if (group) padGroupsRef.current.set(padId, group)
    else padGroupsRef.current.delete(padId)
  }, [])

  return (
    <>
      {/* Zero-CDN Procedural Top-Left Studio Softbox Environment (sculpted top-left brass & foil glint!) */}
      <Environment resolution={128} frames={1} environmentIntensity={0.58}>
        <Lightformer
          form="rect"
          intensity={3.1}
          color="#FFF6E6"
          position={[-3.8, 4.8, 2.4]}
          rotation={[0.7, -0.65, 0]}
          scale={[5, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.62}
          color="#D8E4F4"
          position={[4.2, 1.2, 1.8]}
          rotation={[0, -1.25, 0]}
          scale={[4, 3.5, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.55}
          color="#FFE3B8"
          position={[-2.0, 3.8, -3.5]}
          scale={4.5}
        />
      </Environment>

      {/* Top-Left Dominant Directional Studio Lighting (clear top-left -> bottom-right museum modeling!) */}
      <hemisphereLight args={['#FFFDF9', '#B9B0A2', 0.42]} />
      <directionalLight
        ref={keyLightRef}
        position={lighting.keyLight.position as [number, number, number]}
        intensity={lighting.keyLight.intensity}
        color="#FFF4E0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.5}
        shadow-camera-far={9}
        shadow-camera-left={-1.6}
        shadow-camera-right={1.6}
        shadow-camera-top={1.2}
        shadow-camera-bottom={-0.6}
        shadow-bias={-0.0004}
      />
      <directionalLight
        ref={fillLightRef}
        position={lighting.fillLight.position as [number, number, number]}
        intensity={lighting.fillLight.intensity}
        color="#DDE8F6"
      />
      <directionalLight
        ref={rimLightRef}
        position={lighting.rimLight.position as [number, number, number]}
        intensity={lighting.rimLight.intensity * 1.35}
        color="#FFEAD0"
      />
      {/* Subtle Cursor-Tracking Warm Museum Sheen Light (wide soft falloff, zero blowout on paper!) */}
      <pointLight
        ref={hoverSpotRef}
        position={[0, 0.16, 0.88]}
        intensity={0}
        distance={2.6}
        decay={2}
        color="#FFF5E4"
      />

      {/* Transparent Shadow Catcher (hidden in detail view so no ghost shadow floats over text!) */}
      <mesh
        visible={!props.detailsOpen}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.0005, 0]}
        receiveShadow
      >
        <planeGeometry args={[12, 12]} />
        <shadowMaterial transparent opacity={0.12} />
      </mesh>

      {/* Six Articulated B3-3 Twin-Ring Studio Memo Pads */}
      <Suspense fallback={null}>
        {FIELD_PADS.map((pad) => (
          <TwinRingPadUnit
            key={pad.id}
            meta={pad}
            totalPads={FIELD_PADS.length}
            galleryState={props.galleryState}
            isActive={props.activePadId === pad.id}
            isHovered={props.hoveredPadId === pad.id}
            hoveredTabIndex={props.activePadId === pad.id ? props.hoveredTabIndex : null}
            currentSheet={props.currentSheet}
            targetSheet={props.targetSheet}
            readingMode={props.readingMode}
            forcedCurlProgress={props.externalCurlProgress}
            pointerRef={props.pointerRef}
            detailsOpen={props.detailsOpen}
            detailActiveIndex={props.detailActiveIndex}
            detailScrollFracRef={props.detailScrollFracRef}
            shelfSelectedIndex={props.shelfSelectedIndex}
            shelfHoveredIndex={props.shelfHoveredIndex}
            onHoverPad={props.onHoverPad}
            onSelectPad={props.onSelectPad}
            onHoverShelfPad={props.onHoverShelfPad}
            onClickShelfPad={props.onClickShelfPad}
            onHoverTab={props.onHoverTab}
            onClickTab={props.onClickTab}
            onClickCover={props.onClickCover}
            onClickPageZone={props.onClickPageZone}
            onAnimationDone={props.onAnimationDone}
            registerGroupRef={registerGroupRef}
          />
        ))}
      </Suspense>

      <CameraAndTelemetryController
        actor={props.actor}
        galleryState={props.galleryState}
        readingMode={props.readingMode}
        detailsOpen={props.detailsOpen}
        padGroupsRef={padGroupsRef}
        onExternalCurlChange={props.onExternalCurlChange}
        instantSnap={props.externalCurlProgress !== null}
      />
    </>
  )
}

export function GalleryScene(props: GallerySceneProps) {
  const [webglReady, setWebglReady] = useState(true)
  const lighting = getLightingPreset()

  const handleSelectPad = useCallback(
    (padId: string) => {
      const idx = FIELD_PADS.findIndex((p) => p.id === padId)
      if (idx >= 0) scrollToProgress(idx)
      props.actor.send({ type: 'SELECT_PAD', padId })
    },
    [props.actor],
  )
  const handleHoverPad = useCallback(
    (padId: string | null) => props.actor.send({ type: 'HOVER_PAD', padId }),
    [props.actor],
  )
  const handleHoverTab = useCallback(
    (tabIndex: number | null) => props.actor.send({ type: 'HOVER_TAB', tabIndex }),
    [props.actor],
  )
  const handleClickTab = useCallback(
    (tabIndex: number) => {
      if (props.galleryState === 'PAD_INSPECT') {
        props.actor.send({ type: 'OPEN_TAB', tabIndex })
      } else {
        props.actor.send({ type: 'JUMP_SHEET', sheet: tabIndex })
      }
    },
    [props.actor, props.galleryState],
  )
  const handleClickCover = useCallback(() => {
    // Exact stripe.press Hero click behavior: clicking the floating 3D book opens Split-Screen Manuscript Details!
    props.onOpenHeroDetails()
  }, [props])
  const handleClickPageZone = useCallback(
    (side: 'left' | 'right') => {
      if (side === 'right') props.actor.send({ type: 'TURN_NEXT' })
      else props.actor.send({ type: 'TURN_PREV' })
    },
    [props.actor],
  )
  const handleAnimationDone = useCallback(() => {
    props.actor.send({ type: 'ANIMATION_DONE' })
  }, [props.actor])

  if (!webglReady) {
    return (
      <div className="fixed inset-0 z-30 pointer-events-none flex items-center justify-center text-xs font-mono-tech opacity-60">
        WebGL 上下文不可用，请使用支持 WebGL2 的现代浏览器查看 3D 展厅。
      </div>
    )
  }

  return (
    <div
      className={`fixed inset-0 w-screen h-screen z-30 pointer-events-none select-none ${
        props.detailsOpen ? 'hidden md:block' : 'block'
      }`}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        eventPrefix="client"
        style={{ pointerEvents: 'none' }}
        camera={{
          fov: getPhysicsPreset().camera.fovDesktop,
          near: 0.05,
          far: 40,
          position: [0.0, 0.160, 1.10],
        }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: lighting.exposure,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.domElement.addEventListener('webglcontextlost', () => setWebglReady(false))
        }}
      >
        <StageContent
          {...props}
          onSelectPad={handleSelectPad}
          onHoverPad={handleHoverPad}
          onHoverTab={handleHoverTab}
          onClickTab={handleClickTab}
          onClickCover={handleClickCover}
          onClickPageZone={handleClickPageZone}
          onAnimationDone={handleAnimationDone}
        />
      </Canvas>
    </div>
  )
}
