import { useEffect, useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import type { FieldPadMeta } from '../../spec/scene-contract'
import type { GalleryStateName, ReadingMode } from '../../spec/interaction.machine'
import { getPhysicsPreset, subscribePhysics } from './physicsStore'
import { getScrollProgress } from './scrollStore'
import { getDetailPaintingRect } from './detailRectStore'
import { getDetailTransition } from './detailTransitionStore'
import { getPaperFiberBumpTexture } from './cottonMaterials'
import {
  getCoverArtPbr,
  getMemoSlipTexture,
  getPaperBlockEdgeTexture,
  getSheetPageTexture,
  getWovenClothPbr,
} from './printTextureBaker'
import {
  createCurlableSheetHandle,
  updateSheetCurl,
  type CurlableSheetHandle,
} from './pageCurlGeometry'

const DEG2RAD = Math.PI / 180

export interface TwinRingPadUnitProps {
  meta: FieldPadMeta
  totalPads: number
  galleryState: GalleryStateName
  isActive: boolean
  isHovered: boolean
  hoveredTabIndex: number | null
  currentSheet: number
  targetSheet: number
  readingMode: ReadingMode
  /** Non-null when Playwright QA or Tweakpane scrub slider hijacks sheet curl progress (0..1) */
  forcedCurlProgress: number | null
  /** Live pointer parallax (-1..1) from stage mouse movement */
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>
  /** True when the continuous scrollable Detail Magazine is open */
  detailsOpen: boolean
  /** Which pad index (0..5) is currently active in the Detail Magazine */
  detailActiveIndex: number
  /** Reading scroll fraction (0..1) inside the active book's detail chapter */
  detailScrollFracRef: React.MutableRefObject<number>
  /** Which pad index (0..5) is currently clicked/selected DEAD-FRONT in [ FULL CATALOGUE ] */
  shelfSelectedIndex: number
  /** Which pad index (0..5) is currently hovered (slightly lifted!) in [ FULL CATALOGUE ] */
  shelfHoveredIndex: number | null
  onHoverPad: (padId: string | null) => void
  onSelectPad: (padId: string) => void
  onHoverShelfPad: (slotIndex: number | null) => void
  onClickShelfPad: (slotIndex: number) => void
  onHoverTab: (tabIndex: number | null) => void
  onClickTab: (tabIndex: number) => void
  onClickCover: () => void
  onClickPageZone: (side: 'left' | 'right') => void
  onAnimationDone: () => void
  registerGroupRef: (padId: string, group: THREE.Group | null) => void
}

interface PadRigHandles {
  frontCoverPivot: THREE.Object3D | null
  paperclipPivot: THREE.Object3D | null
  memoSlip: THREE.Object3D | null
  memoMaterial: THREE.MeshStandardMaterial | null
  sheetsGroup: THREE.Object3D | null
  coverArtPlate: THREE.Object3D | null
  tabsBatchMesh: THREE.Mesh | null
  sheets: CurlableSheetHandle[]
  tabs: THREE.Object3D[]
  tabBaseX: number[]
}

const TAB_NAMES = [
  'Index_Tab_01',
  'Index_Tab_02',
  'Index_Tab_03',
  'Index_Tab_04',
  'Index_Tab_05',
]

const SHEET_NAMES = [
  'Vellum_Sheet_01',
  'Vellum_Sheet_02',
  'Vellum_Sheet_03',
  'Vellum_Sheet_04',
  'Vellum_Sheet_05',
]

// Catalogue shelf visual order places NOTE.06 (slot 5) right in the DEAD-CENTER flanked by 01..03 (left) & 04..05 (right),
// so descending from Painting 06 drops NOTE.06 straight down into center stage just like stripe.press!
const SHELF_VISUAL_POS: Record<number, number> = {
  0: 0,
  1: 1,
  2: 2,
  5: 3, // NOTE.06 dead-center!
  3: 4,
  4: 5,
}

export function TwinRingPadUnit({
  meta,
  totalPads,
  galleryState,
  isActive,
  isHovered: _isHovered,
  hoveredTabIndex,
  currentSheet,
  targetSheet,
  readingMode,
  forcedCurlProgress,
  pointerRef,
  detailsOpen,
  detailActiveIndex,
  detailScrollFracRef: _detailScrollFracRef,
  shelfSelectedIndex,
  shelfHoveredIndex,
  onHoverPad,
  onSelectPad,
  onHoverShelfPad,
  onClickShelfPad,
  onHoverTab,
  onClickTab,
  onClickCover,
  onClickPageZone,
  onAnimationDone,
  registerGroupRef,
}: TwinRingPadUnitProps) {
  const { scene: sourceScene } = useGLTF('/models/twinring-pad.glb', '/draco/')
  const outerGroupRef = useRef<THREE.Group>(null)
  const animTweenRef = useRef<gsap.core.Timeline | null>(null)
  const turnTweenRef = useRef<gsap.core.Tween | null>(null)
  const liveTurnRef = useRef({ progress: 0, turningSheetIdx: -1 })
  const presetVersionRef = useRef(0)
  const accordionRef = useRef({ initialized: false, x: 0, y: 0, z: 0, ry: 1.24 })
  const scratchCenterRef = useRef(new THREE.Vector3())

  // Deep-clone scene graph + 2K woven linen / hot-foil PBR + printed 3D architectural sheets!
  const { clonedScene, rig } = useMemo(() => {
    const clone = sourceScene.clone(true)
    const clothPbr = getWovenClothPbr(meta.cottonColor)
    const coverArtPbr = getCoverArtPbr(meta)
    const paperEdgeTex = getPaperBlockEdgeTexture()
    const paperBump = getPaperFiberBumpTexture()

    // Dead-matte woven cotton bookcloth for outer boards (ZERO plastic glare!)
    const coverBoardMat = new THREE.MeshStandardMaterial({
      map: clothPbr.map,
      bumpMap: clothPbr.bumpMap,
      bumpScale: 0.0055,
      roughnessMap: clothPbr.roughnessMap,
      roughness: 1.0,
      metalness: 0.0,
    })

    // Dual-material Cover Art Plate: dead-matte linen cloth + gleaming hot-foil typography & engraving!
    const coverArtMat = new THREE.MeshStandardMaterial({
      map: coverArtPbr.map,
      bumpMap: coverArtPbr.bumpMap,
      bumpScale: 0.0048,
      roughnessMap: coverArtPbr.roughnessMap,
      roughness: 1.0,
      metalnessMap: coverArtPbr.metalnessMap,
      metalness: 0.85,
      envMapIntensity: 1.35,
    })

    // Multi-sheet stacked cotton paper edge block (no more smooth soap-bar look!)
    const paperBlockMat = new THREE.MeshStandardMaterial({
      map: paperEdgeTex,
      bumpMap: paperEdgeTex,
      bumpScale: 0.0028,
      roughness: 0.94,
      metalness: 0.0,
    })

    const brassMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D5B36E'),
      roughness: 0.24,
      metalness: 0.96,
      envMapIntensity: 1.55,
    })

    const memoMat = new THREE.MeshStandardMaterial({
      map: getMemoSlipTexture(meta.id, 1),
      roughness: 0.88,
      metalness: 0.0,
      bumpMap: paperBump,
      bumpScale: 0.0008,
      side: THREE.DoubleSide,
    })

    // Wafer-thin frosted translucent parchment sticky tabs
    const tabColors = ['#9BA990', '#D9B162', '#C97756', '#7589A0', '#AEA599']
    const tabMats = tabColors.map(
      (hex) =>
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(hex),
          roughness: 0.78,
          metalness: 0.0,
          bumpMap: paperBump,
          bumpScale: 0.0006,
          transparent: true,
          opacity: 0.84,
        }),
    )

    const sheets: CurlableSheetHandle[] = new Array(SHEET_NAMES.length)
    const tabs: THREE.Object3D[] = new Array(TAB_NAMES.length)
    const tabBaseX: number[] = new Array(TAB_NAMES.length).fill(0)

    clone.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return
      const castsShadow =
        child.name === 'Front_Cover_Board' ||
        child.name === 'Pages_Block' ||
        child.name === 'Vellum_Sheet_01'
      child.castShadow = castsShadow
      child.receiveShadow = true

      if (child.name === 'Front_Cover_Board' || child.name === 'Back_Cover_Board') {
        child.material = coverBoardMat
      } else if (child.name === 'Front_Cover_Art_Plate') {
        child.material = coverArtMat
      } else if (child.name === 'Pages_Block') {
        child.material = paperBlockMat
      } else if (
        child.name === 'TwinRing_Upper' ||
        child.name === 'TwinRing_Lower' ||
        child.name === 'Brass_Paperclip'
      ) {
        child.material = brassMat
      } else if (child.name === 'Sticky_Memo_Slip') {
        child.material = memoMat
      } else if (SHEET_NAMES.includes(child.name)) {
        const idx = SHEET_NAMES.indexOf(child.name)
        const pageTex = getSheetPageTexture(meta, idx + 1)
        child.material = new THREE.MeshStandardMaterial({
          map: pageTex,
          roughness: 0.84,
          metalness: 0.0,
          bumpMap: paperBump,
          bumpScale: 0.0012,
          transparent: false,
          side: THREE.DoubleSide,
        })
        sheets[idx] = createCurlableSheetHandle(child)
      } else if (TAB_NAMES.includes(child.name)) {
        const idx = TAB_NAMES.indexOf(child.name)
        child.material = tabMats[idx]
        tabs[idx] = child
        tabBaseX[idx] = child.position.x
      }
    })

    // Merge static upper+lower twin-ring meshes per pad into 1 brass draw call (saves 6 draw calls!)
    const upperRing = clone.getObjectByName('TwinRing_Upper')
    const lowerRing = clone.getObjectByName('TwinRing_Lower')
    if (upperRing instanceof THREE.Mesh && lowerRing instanceof THREE.Mesh) {
      const g1 = upperRing.geometry.clone()
      const g2 = lowerRing.geometry.clone()
      g1.applyMatrix4(upperRing.matrix)
      g2.applyMatrix4(lowerRing.matrix)
      const p1 = g1.attributes.position as THREE.BufferAttribute
      const p2 = g2.attributes.position as THREE.BufferAttribute
      const n1 = g1.attributes.normal as THREE.BufferAttribute
      const n2 = g2.attributes.normal as THREE.BufferAttribute
      const mergedPos = new Float32Array(p1.array.length + p2.array.length)
      mergedPos.set(p1.array as Float32Array, 0)
      mergedPos.set(p2.array as Float32Array, p1.array.length)
      const mergedNorm = new Float32Array(n1.array.length + n2.array.length)
      mergedNorm.set(n1.array as Float32Array, 0)
      mergedNorm.set(n2.array as Float32Array, n1.array.length)

      const mergedGeo = new THREE.BufferGeometry()
      mergedGeo.setAttribute('position', new THREE.BufferAttribute(mergedPos, 3))
      mergedGeo.setAttribute('normal', new THREE.BufferAttribute(mergedNorm, 3))
      if (g1.index && g2.index) {
        const i1 = g1.index.array
        const i2 = g2.index.array
        const vOffset = p1.count
        const mergedIdx = new Uint32Array(i1.length + i2.length)
        mergedIdx.set(i1, 0)
        for (let k = 0; k < i2.length; k++) mergedIdx[i1.length + k] = i2[k] + vOffset
        mergedGeo.setIndex(new THREE.BufferAttribute(mergedIdx, 1))
      }
      upperRing.position.set(0, 0, 0)
      upperRing.rotation.set(0, 0, 0)
      upperRing.scale.set(1, 1, 1)
      upperRing.geometry = mergedGeo
      lowerRing.visible = false
      g1.dispose()
      g2.dispose()
    }

    // Build 1 vertex-colored merged Tabs_Batch mesh for non-active pads (5 draws -> 1 draw per idle pad!)
    let tabsBatchMesh: THREE.Mesh | null = null
    const tabsGroup = clone.getObjectByName('Index_Tabs_Group')
    const validTabMeshes = tabs.filter((t): t is THREE.Mesh => t instanceof THREE.Mesh)
    if (tabsGroup && validTabMeshes.length === 5) {
      let totalVerts = 0
      let totalIndices = 0
      const prepared = validTabMeshes.map((m, idx) => {
        m.updateMatrix()
        const g = m.geometry.clone()
        g.applyMatrix4(m.matrix)
        const pos = g.attributes.position as THREE.BufferAttribute
        const norm = g.attributes.normal as THREE.BufferAttribute
        const idxArr = g.index ? g.index.array : null
        totalVerts += pos.count
        totalIndices += idxArr ? idxArr.length : pos.count
        return { g, pos, norm, idxArr, color: new THREE.Color(tabColors[idx]) }
      })
      const bPos = new Float32Array(totalVerts * 3)
      const bNorm = new Float32Array(totalVerts * 3)
      const bCol = new Float32Array(totalVerts * 3)
      const bIdx = new Uint32Array(totalIndices)
      let vOff = 0
      let iOff = 0
      for (const item of prepared) {
        bPos.set(item.pos.array as Float32Array, vOff * 3)
        bNorm.set(item.norm.array as Float32Array, vOff * 3)
        for (let k = 0; k < item.pos.count; k++) {
          bCol[(vOff + k) * 3] = item.color.r
          bCol[(vOff + k) * 3 + 1] = item.color.g
          bCol[(vOff + k) * 3 + 2] = item.color.b
        }
        if (item.idxArr) {
          for (let k = 0; k < item.idxArr.length; k++) {
            bIdx[iOff + k] = item.idxArr[k] + vOff
          }
          iOff += item.idxArr.length
        } else {
          for (let k = 0; k < item.pos.count; k++) {
            bIdx[iOff + k] = vOff + k
          }
          iOff += item.pos.count
        }
        vOff += item.pos.count
        item.g.dispose()
      }
      const batchGeo = new THREE.BufferGeometry()
      batchGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3))
      batchGeo.setAttribute('normal', new THREE.BufferAttribute(bNorm, 3))
      batchGeo.setAttribute('color', new THREE.BufferAttribute(bCol, 3))
      batchGeo.setIndex(new THREE.BufferAttribute(bIdx, 1))
      const batchMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.68,
        metalness: 0.0,
        transparent: true,
        opacity: 0.94,
      })
      tabsBatchMesh = new THREE.Mesh(batchGeo, batchMat)
      tabsBatchMesh.name = 'Index_Tabs_Batch'
      tabsBatchMesh.castShadow = false
      tabsBatchMesh.receiveShadow = true
      tabsGroup.add(tabsBatchMesh)
    }

    const rigHandles: PadRigHandles = {
      frontCoverPivot: clone.getObjectByName('Front_Cover_Pivot') ?? null,
      paperclipPivot: clone.getObjectByName('Paperclip_Pivot') ?? null,
      memoSlip: clone.getObjectByName('Sticky_Memo_Slip') ?? null,
      memoMaterial: memoMat,
      sheetsGroup: clone.getObjectByName('Sheets_Pivot_Group') ?? null,
      coverArtPlate: clone.getObjectByName('Front_Cover_Art_Plate') ?? null,
      tabsBatchMesh,
      sheets,
      tabs,
      tabBaseX,
    }

    if (rigHandles.memoSlip) {
      rigHandles.memoSlip.visible = false
    }
    if (rigHandles.coverArtPlate) {
      // Phase 3B: 2K Foil-Embossed Cover Art Plate is ALWAYS visible for authentic museum cover craft!
      rigHandles.coverArtPlate.visible = true
    }
    if (rigHandles.sheetsGroup) {
      rigHandles.sheetsGroup.visible = false
    }

    return { clonedScene: clone, rig: rigHandles }
  }, [sourceScene, meta])

  // Register outer group for real Box3 screen-bounds telemetry probe
  useEffect(() => {
    registerGroupRef(meta.id, outerGroupRef.current)
    return () => registerGroupRef(meta.id, null)
  }, [meta.id, registerGroupRef])

  const isScrollDrivenState =
    galleryState === 'PAD_INSPECT' || galleryState === 'SHELF_IDLE'

  // Compute target pose for non-scroll states (T2 180° Spread, T3 360° Desk Easel, Open/Close transitions)
  const applyTargetPose = (instant: boolean) => {
    const group = outerGroupRef.current
    if (!group) return
    const p = getPhysicsPreset()

    if (isScrollDrivenState) {
      // Scroll-scrubbed Stripe Press choreography owns position/rotation in useFrame!
      animTweenRef.current?.kill()
      if (rig.frontCoverPivot) rig.frontCoverPivot.rotation.y = 0
      if (rig.memoSlip) rig.memoSlip.visible = false
      if (rig.sheetsGroup) rig.sheetsGroup.visible = false
      if (rig.paperclipPivot) {
        rig.paperclipPivot.position.set(0.044, 0.269, 0.015)
        rig.paperclipPivot.rotation.z = 0
      }
      return
    }

    let tx = 0
    let ty = 0.0
    let tz = 0.20
    let rx = -0.10
    let ry = 0.34
    let rz = 0.09
    let coverY = 0
    let duration = p.extract.durationSec
    let ease = p.extract.ease
    let showMemo = false
    let clipPos: [number, number, number] = [0.044, 0.269, 0.015]
    let clipRotZ = 0

    group.visible = isActive

    if (isActive) {
      if (galleryState === 'PAD_EXTRACTING' || galleryState === 'SPREAD_CLOSING') {
        tx = 0.0
        ty = 0.0
        tz = 0.20
        rx = -0.10
        ry = 0.34
        rz = 0.09
        coverY = 0
        duration =
          galleryState === 'SPREAD_CLOSING'
            ? p.spread180.openDurationSec * 0.78
            : p.extract.durationSec * 0.65
        ease = 'power2.inOut'
      } else if (
        galleryState === 'SPREAD_OPENING' ||
        galleryState === 'SPREAD_READING' ||
        (galleryState === 'PAGE_TURNING' && readingMode === 'spread180')
      ) {
        // T2: 180° flat tabletop spread (shifted +0.105m right so open center aligns at x=0!)
        tx = 0.105
        ty = 0.045
        tz = 0.14
        rx = p.spread180.tableTiltXDeg * DEG2RAD
        ry = 0
        rz = 0
        coverY = p.spread180.coverOpenAngleDeg * DEG2RAD
        duration = p.spread180.openDurationSec
        ease = p.spread180.ease
        showMemo = true
        clipPos = [-0.165, 0.232, 0.016]
        clipRotZ = 0.04
      } else if (
        galleryState === 'DESK_FLIP_ENTERING' ||
        galleryState === 'DESK_FLIP_READING' ||
        (galleryState === 'PAGE_TURNING' && readingMode === 'deskFlip360')
      ) {
        // T3: 360° folded-back standing desk easel (single sheet centered!)
        tx = 0.0
        ty = 0.015
        tz = 0.22
        rx = p.deskFlip360.easelTiltXDeg * DEG2RAD
        ry = -6 * DEG2RAD
        rz = 0
        coverY = p.deskFlip360.coverFoldAngleDeg * DEG2RAD
        duration = p.deskFlip360.foldDurationSec
        ease = 'power2.inOut'
        showMemo = true
        clipPos = [0.068, 0.244, 0.016]
        clipRotZ = -0.06
      } else if (galleryState === 'PAD_RETURNING') {
        duration = 0.35
        ease = 'power2.inOut'
      }
    }

    const showSheets =
      isActive &&
      (galleryState === 'SPREAD_OPENING' ||
        galleryState === 'SPREAD_READING' ||
        galleryState === 'DESK_FLIP_ENTERING' ||
        galleryState === 'DESK_FLIP_READING' ||
        galleryState === 'PAGE_TURNING' ||
        galleryState === 'SPREAD_CLOSING')

    if (rig.memoSlip) rig.memoSlip.visible = showMemo
    if (rig.sheetsGroup) rig.sheetsGroup.visible = showSheets
    if (rig.paperclipPivot) rig.paperclipPivot.visible = isActive
    if (rig.tabsBatchMesh) {
      rig.tabsBatchMesh.visible = !isActive
      for (const tab of rig.tabs) {
        if (tab) tab.visible = isActive
      }
    }

    const shouldNotifyDone =
      isActive &&
      (galleryState === 'PAD_EXTRACTING' ||
        galleryState === 'SPREAD_OPENING' ||
        galleryState === 'DESK_FLIP_ENTERING' ||
        galleryState === 'SPREAD_CLOSING' ||
        galleryState === 'PAD_RETURNING')

    animTweenRef.current?.kill()

    if (instant) {
      group.position.set(tx, ty, tz)
      group.rotation.set(rx, ry, rz)
      if (rig.frontCoverPivot) rig.frontCoverPivot.rotation.y = coverY
      if (rig.paperclipPivot) {
        rig.paperclipPivot.position.set(clipPos[0], clipPos[1], clipPos[2])
        rig.paperclipPivot.rotation.z = clipRotZ
      }
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (shouldNotifyDone) {
          onAnimationDone()
        }
      },
    })

    tl.to(group.position, { x: tx, y: ty, z: tz, duration, ease }, 0)
    tl.to(group.rotation, { x: rx, y: ry, z: rz, duration, ease }, 0)
    if (rig.frontCoverPivot) {
      tl.to(rig.frontCoverPivot.rotation, { y: coverY, duration, ease }, 0)
    }
    if (rig.paperclipPivot) {
      tl.to(
        rig.paperclipPivot.position,
        { x: clipPos[0], y: clipPos[1], z: clipPos[2], duration: duration * 0.8, ease },
        0,
      )
      tl.to(rig.paperclipPivot.rotation, { z: clipRotZ, duration: duration * 0.8, ease }, 0)
    }

    animTweenRef.current = tl
  }

  // Initial instant snap on mount
  useEffect(() => {
    applyTargetPose(true)
    return () => {
      animTweenRef.current?.kill()
      turnTweenRef.current?.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Animate pose whenever XState state, active pad, or readingMode changes
  useEffect(() => {
    applyTargetPose(forcedCurlProgress !== null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [galleryState, isActive, readingMode, forcedCurlProgress !== null])

  // Live Tweakpane updates
  useEffect(() => {
    return subscribePhysics(() => {
      presetVersionRef.current += 1
      applyTargetPose(true)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [galleryState, isActive, readingMode])

  // Live update warm-butter Sticky_Memo_Slip takeaway note whenever currentSheet changes!
  useEffect(() => {
    if (!isActive || !rig.memoMaterial) return
    rig.memoMaterial.map = getMemoSlipTexture(meta.id, currentSheet)
    rig.memoMaterial.needsUpdate = true
  }, [isActive, meta.id, currentSheet, rig.memoMaterial])

  // T1/T2/T3 Interactive Pop-out Sticky-Note Tabs (Index_Tab_01..05)
  useEffect(() => {
    const p = getPhysicsPreset()
    rig.tabs.forEach((tab, idx) => {
      if (!tab) return
      const tabNum = idx + 1
      const activeSheetPop =
        isActive &&
        (galleryState === 'SPREAD_READING' || galleryState === 'DESK_FLIP_READING') &&
        currentSheet === tabNum
      const hoveredPop = isActive && hoveredTabIndex === tabNum
      const offset = hoveredPop
        ? p.tabs.hoverPopOutX
        : activeSheetPop
          ? p.tabs.hoverPopOutX * 0.45
          : 0
      gsap.to(tab.position, {
        x: rig.tabBaseX[idx] + offset,
        duration: p.tabs.hoverDurationSec,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    })
  }, [isActive, hoveredTabIndex, currentSheet, galleryState, rig.tabs, rig.tabBaseX])

  // GSAP Page-Turn Animation during PAGE_TURNING (when not hijacked by Playwright/Tweakpane scrub)
  useEffect(() => {
    turnTweenRef.current?.kill()
    if (!isActive || galleryState !== 'PAGE_TURNING') {
      liveTurnRef.current.turningSheetIdx = -1
      return
    }
    if (forcedCurlProgress !== null) {
      const sheetIdx = Math.max(0, Math.min(rig.sheets.length - 1, currentSheet - 1))
      liveTurnRef.current.turningSheetIdx = sheetIdx
      liveTurnRef.current.progress = forcedCurlProgress
      return
    }

    const forward = targetSheet > currentSheet
    const turningSheetIdx = forward
      ? Math.max(0, Math.min(rig.sheets.length - 1, currentSheet - 1))
      : Math.max(0, Math.min(rig.sheets.length - 1, targetSheet - 1))

    liveTurnRef.current.turningSheetIdx = turningSheetIdx
    liveTurnRef.current.progress = forward ? 0 : 1

    const p = getPhysicsPreset()
    turnTweenRef.current = gsap.to(liveTurnRef.current, {
      progress: forward ? 1 : 0,
      duration: p.vellum.pageTurnDurationSec,
      ease: 'power2.inOut',
      onComplete: () => {
        onAnimationDone()
      },
    })
  }, [
    isActive,
    galleryState,
    currentSheet,
    targetSheet,
    forcedCurlProgress,
    rig.sheets.length,
    onAnimationDone,
  ])

  // Per-frame Stripe Press Scroll Tumble + Wave-Rise Accordion Shelf + Real-time 3D Sheet Curl!
  useFrame((state, delta) => {
    const p = getPhysicsPreset()
    const group = outerGroupRef.current

    if (group && isScrollDrivenState) {
      const scrollSnap = getScrollProgress()
      const sp = scrollSnap.hero // 2nd-order spring-lagged 3D pad progress (lags behind fast bg scroll!)
      const vel = scrollSnap.velocity
      const lag = scrollSnap.lag
      // Velocity-driven tactile aerodynamic whip during fast flicks (zero effect when resting!)
      const velPitch = THREE.MathUtils.clamp(-vel * 0.14 - lag * 0.22, -0.34, 0.34)
      const velRoll = THREE.MathUtils.clamp(-vel * 0.10 - lag * 0.18, -0.26, 0.26)
      const velKickZ = THREE.MathUtils.clamp(Math.abs(vel) * 0.022 + Math.abs(lag) * 0.045, 0, 0.07)

      const slot = meta.shelfSlotIndex
      // Centered cleanly on the oil painting; POSITIVE ry (+19.5deg) showcases the LEFT BINDING SPINE (不能翻页的侧边)!
      const baseX = 0.0
      const baseY = 0.0
      const baseZ = 0.20
      const baseRx = -0.10
      const baseRy = 0.34
      const baseRz = 0.09

      // ---- DETAIL ROUTE MODE (/note/<slug>) + Smooth Enter/Exit Transitions from Stage OR Shelf! ----
      if (detailsOpen) {
        const dtSnap = getDetailTransition()
        const t = dtSnap.progress // 0 = home/shelf origin, 1 = settled detail route
        const isAnimatingTransition = dtSnap.phase === 'entering' || dtSnap.phase === 'exiting'
        const vw = state.size.width || window.innerWidth
        const vh = state.size.height || window.innerHeight
        const cam = state.camera as THREE.PerspectiveCamera
        const fovRad = ((cam.fov || 32) * Math.PI) / 180
        const dz = Math.max(0.2, cam.position.z - baseZ)
        const frustumH = 2 * dz * Math.tan(fovRad / 2)
        const frustumW = frustumH * (vw / Math.max(1, vh))

        if (isAnimatingTransition) {
          // Smooth animated enter/exit choreography (Images 1, 5, 6 from Stage; Image 7 from Shelf!)
          if (slot === dtSnap.anchorPadIndex) {
            group.visible = true
            if (rig.tabsBatchMesh) {
              rig.tabsBatchMesh.visible = false
              for (const tab of rig.tabs) {
                if (tab) tab.visible = true
              }
            }
            if (rig.paperclipPivot) rig.paperclipPivot.visible = true

            // Target resting detail position = left-58% painting center (~29% screen X, ~53% screen Y)
            const rect = getDetailPaintingRect(slot)
            const targetNdcX = rect && rect.width > 40 ? ((rect.left + rect.width * 0.5) / vw) * 2 - 1 : -0.42
            const targetNdcY = rect && rect.width > 40 ? 1 - ((rect.top + rect.height * 0.5) / vh) * 2 : -0.06
            const targetCx = targetNdcX * (frustumW * 0.5)
            const targetCy = 0.152 + targetNdcY * (frustumH * 0.5)

            // Origin pose depends on whether user entered from Big Stage or Bottom Shelf!
            const startCx = 0.0
            const startCy = dtSnap.source === 'shelf' ? 0.143 : 0.135
            const startCz = dtSnap.source === 'shelf' ? 0.135 : baseZ
            const startRx = dtSnap.source === 'shelf' ? 0.0 : baseRx
            const startRy = dtSnap.source === 'shelf' ? 0.0 : baseRy
            const startRz = dtSnap.source === 'shelf' ? 0.0 : baseRz

            const cx = THREE.MathUtils.lerp(startCx, targetCx, t)
            const cy = THREE.MathUtils.lerp(startCy, targetCy, t)
            const cz = THREE.MathUtils.lerp(startCz, baseZ, t)

            group.rotation.set(
              THREE.MathUtils.lerp(startRx, baseRx, t),
              THREE.MathUtils.lerp(startRy, baseRy, t),
              THREE.MathUtils.lerp(startRz, baseRz, t),
            )
            const offset = scratchCenterRef.current.set(0, 0.135, 0).applyEuler(group.rotation)
            group.position.set(cx - offset.x, cy - offset.y, cz - offset.z)
          } else if (dtSnap.source === 'shelf' && t < 0.88) {
            // Exact Image 7: Flanking shelf pads sink smoothly DOWN out of the bottom edge on enter, and rise back UP on ESC!
            group.visible = true
            if (rig.tabsBatchMesh) {
              rig.tabsBatchMesh.visible = true
              for (const tab of rig.tabs) {
                if (tab) tab.visible = false
              }
            }
            if (rig.paperclipPivot) rig.paperclipPivot.visible = slot === 0

            const visPos = SHELF_VISUAL_POS[slot] ?? slot
            const selVisPos = SHELF_VISUAL_POS[dtSnap.anchorPadIndex] ?? dtSnap.anchorPadIndex
            const relPos = visPos - selVisPos
            const spreadShift = relPos < 0 ? -0.114 : 0.114
            const shelfX = relPos * 0.122 + spreadShift
            const sinkEase = t * t * (3 - 2 * t)
            group.position.set(shelfX, THREE.MathUtils.lerp(0.0, -0.56, sinkEase), -0.055)
            group.rotation.set(0, 1.34, 0)
          } else {
            group.visible = false
          }
        } else {
          // Fully open Detail Route: each pad locks 1:1 to its Band-1 left-58% painting DOM rect!
          const rect = getDetailPaintingRect(slot)

          if (!rect || rect.width < 40 || rect.bottom < -110 || rect.top > vh + 110) {
            group.visible = false
          } else {
            group.visible = true
            const isDetailPad = slot === detailActiveIndex
            if (rig.tabsBatchMesh) {
              rig.tabsBatchMesh.visible = !isDetailPad
              for (const tab of rig.tabs) {
                if (tab) tab.visible = isDetailPad
              }
            }
            if (rig.paperclipPivot) rig.paperclipPivot.visible = true

            const ndcX = ((rect.left + rect.width * 0.5) / vw) * 2 - 1
            const ndcY = 1 - ((rect.top + rect.height * 0.5) / vh) * 2

            const cx = ndcX * (frustumW * 0.5)
            const cy = 0.152 + ndcY * (frustumH * 0.5)

            // Normalized offset from Band-1 resting height (ndcY ≈ -0.06)
            const offsetN = ndcY + 0.06
            const px = pointerRef.current.x * 0.10 * Math.max(0, 1 - Math.abs(offsetN) * 1.6)
            const py = -pointerRef.current.y * 0.05 * Math.max(0, 1 - Math.abs(offsetN) * 1.6)
            const breath = Math.sin(state.clock.elapsedTime * 1.1 + slot) * 0.0025

            if (offsetN >= 0) {
              // Band 1 scrolling UP toward full-width Band 2 (exact Stripe Press Image 2!)
              const exitT = Math.min(1.4, offsetN * 0.95)
              group.rotation.set(
                baseRx + py - exitT * 0.62,
                baseRy + px + exitT * 0.12,
                baseRz + exitT * 0.54,
              )
            } else {
              // Next book's Band 1 rising UP from bottom below Band 3 (exact Stripe Press Image 4 bottom -> Image 5!)
              const enterU = Math.min(1.4, -offsetN * 0.95)
              group.rotation.set(
                baseRx + py + enterU * 0.12,
                baseRy + px + enterU * 0.14,
                baseRz + enterU * 0.34,
              )
            }

            const offset = scratchCenterRef.current.set(0, 0.135, 0).applyEuler(group.rotation)
            group.position.set(cx - offset.x, cy + breath - offset.y, baseZ - offset.z)
          }
        }
      } else if (sp <= 5.015) {
        // ---- STAGE A: Linear Page-Matched Vertical Conveyor (ZERO overlap!) + Center-Pivot Spine-Up Entry ----
        const d = sp - slot // 0 = centered hero, >0 = lifting UP out, <0 = rising from horizontal spine-up entry below
        const visible = Math.abs(d) < 1.25
        group.visible = visible

        if (visible) {
          const isPrimary = Math.abs(d) < 0.35
          if (rig.tabsBatchMesh) {
            rig.tabsBatchMesh.visible = !isPrimary
            for (const tab of rig.tabs) {
              if (tab) tab.visible = isPrimary
            }
          }
          if (rig.paperclipPivot) rig.paperclipPivot.visible = true

          const parallaxWeight = Math.max(0, 1 - Math.abs(d) * 2.6)
          const px = pointerRef.current.x * 0.14 * parallaxWeight
          const py = -pointerRef.current.y * 0.07 * parallaxWeight
          const breath = Math.sin(state.clock.elapsedTime * 1.15 + slot) * 0.003 * parallaxWeight

          // Strict linear vertical spacing matching 1 full DOM oil painting (0.48m > padHeight 0.27m -> ZERO collision ever!)
          const strideY = 0.48
          const centerBaseY = 0.135

          let cx = baseX
          let cy = centerBaseY + breath + d * strideY
          let cz = baseZ

          if (d >= 0) {
            // Outgoing pad: lifts cleanly UP & RIGHT above the top serif title ribbon, showing LEFT SPINE & bottom cotton edge!
            const t = Math.min(1.25, d)
            cx = baseX + t * 0.13
            cz = baseZ + Math.sin(Math.min(1, t) * Math.PI) * 0.045 + velKickZ * 0.4
            group.rotation.set(
              baseRx + py - t * 0.58 + velPitch * 0.4,
              baseRy + px + t * 0.12,
              baseRz + t * 0.56 + velRoll * 0.45,
            )
          } else {
            // Incoming pad:
            //   - Smooth, gradual, full-travel rotation across u = 0.96 -> 0.04 (NO sudden snap upright!)
            //   - Starts horizontally reclined with LEFT BINDING SPINE (不能翻页的侧边) facing up/forward,
            //     then continuously sweeps counter-clockwise into the centered hero as it rises!
            const u = Math.min(1.25, -d)
            const rawLay = Math.max(0, Math.min(1, (u - 0.04) / 0.92))
            const layFlat = Math.pow(rawLay, 1.32)

            // Upright hero target pose
            const riseRx = baseRx + py + u * 0.06 + velPitch * 0.35
            const riseRy = baseRy + px + u * 0.06
            const riseRz = baseRz + u * 0.14 + velRoll * 0.35

            // Clean horizontal spine-up entry pose (rotZ = -87deg puts LEFT SPINE horizontally on top; rotX = +54deg faces SPINE toward viewer!)
            const flatRx = 0.94
            const flatRy = 0.0
            const flatRz = -1.52

            cx = THREE.MathUtils.lerp(baseX - u * 0.04, 0.0, layFlat)
            cy = centerBaseY + breath - u * strideY + layFlat * 0.035
            cz = baseZ - u * 0.025 + velKickZ * 0.65

            group.rotation.set(
              THREE.MathUtils.lerp(riseRx, flatRx, layFlat),
              THREE.MathUtils.lerp(riseRy, flatRy, layFlat),
              THREE.MathUtils.lerp(riseRz, flatRz, layFlat),
            )
          }

          // Rotate cleanly around the pad's TRUE geometric center (0, 0.135, 0) so ZERO sideways pivot swing occurs!
          const offset = scratchCenterRef.current.set(0, 0.135, 0).applyEuler(group.rotation)
          group.position.set(cx - offset.x, cy - offset.y, cz - offset.z)
        }
      } else {
        // ---- STAGE B: Wave-Rise Morph (NOTE.06 drops DEAD-CENTER!) -> [ FULL CATALOGUE ] Click-to-Front Shelf! ----
        group.visible = true
        const rawM = Math.max(0, Math.min(1, (sp - 5.0) / 1.0))
        const smoothM = rawM * rawM * (3 - 2 * rawM)

        // Anti-clipping guard: while NOTE.06 is descending (rawM < 0.92), keep NOTE.06 centered so ZERO pads cross paths!
        const effectiveSelected = rawM < 0.92 ? totalPads - 1 : shelfSelectedIndex

        // Symmetric catalogue slot placement (NOTE.06 sits in center slot 3!)
        const visPos = SHELF_VISUAL_POS[slot] ?? slot
        const selVisPos = SHELF_VISUAL_POS[effectiveSelected] ?? effectiveSelected
        const isShelfSelected = slot === effectiveSelected
        const isShelfHovered = rawM >= 0.92 && slot === shelfHoveredIndex && !isShelfSelected

        // Generous physical spacing (0.122m > 0.074m projected pad width at 77deg -> 4.8cm air gap, ZERO clipping!)
        const relPos = visPos - selVisPos
        const spreadShift = relPos < 0 ? -0.114 : relPos > 0 ? 0.114 : 0
        const targetAx = relPos * 0.122 + spreadShift

        // Hover lifts a flanking spine subtly UP & slightly forward (NEVER flipping front until CLICKED!)
        const targetAy = isShelfSelected ? 0.008 : isShelfHovered ? 0.028 : 0.0
        const targetAz = isShelfSelected ? 0.135 : isShelfHovered ? 0.020 : -0.055
        const targetAry = isShelfSelected ? 0.0 : isShelfHovered ? 1.18 : 1.34

        // Keep total draw calls comfortably <= 60 (all 6 pads use 1 batched tab mesh in shelf!)
        if (rig.tabsBatchMesh) {
          rig.tabsBatchMesh.visible = true
          for (const tab of rig.tabs) {
            if (tab) tab.visible = false
          }
        }
        if (rig.paperclipPivot) {
          rig.paperclipPivot.visible = isShelfSelected || slot === 0
        }

        // Smooth spring-lerp accordion spread & hover lift
        const acc = accordionRef.current
        if (!acc.initialized || forcedCurlProgress !== null) {
          acc.x = targetAx
          acc.y = targetAy
          acc.z = targetAz
          acc.ry = targetAry
          acc.initialized = true
        } else {
          const ak = 1 - Math.exp(-Math.min(0.05, delta) * 9.5)
          acc.x += (targetAx - acc.x) * ak
          acc.y += (targetAy - acc.y) * ak
          acc.z += (targetAz - acc.z) * ak
          acc.ry += (targetAry - acc.ry) * ak
        }

        if (slot === totalPads - 1) {
          // Last Featured Pad (NOTE.06) descends STRAIGHT DOWN from Painting 06 into DEAD-CENTER of the shelf!
          group.position.set(
            THREE.MathUtils.lerp(baseX, acc.x, smoothM),
            THREE.MathUtils.lerp(baseY, acc.y, smoothM),
            THREE.MathUtils.lerp(baseZ, acc.z, smoothM),
          )
          group.rotation.set(
            THREE.MathUtils.lerp(baseRx, 0.0, smoothM),
            THREE.MathUtils.lerp(baseRy, acc.ry, smoothM),
            THREE.MathUtils.lerp(baseRz, 0.0, smoothM),
          )
        } else {
          // Sibling pads 01..05 rise symmetrically on LEFT (01..03) and RIGHT (04..05) in a parabolic V-arch wave!
          const distFromCenter = Math.abs(visPos - 3) / 3.0
          const staggerDelay = distFromCenter * 0.24
          const localT = Math.max(0, Math.min(1, (rawM - staggerDelay) / (1 - staggerDelay)))
          const riseEase = 1 - Math.pow(1 - localT, 3)

          const startY = -0.46 - distFromCenter * 0.14
          const startZ = -0.10
          const startRy = 1.36

          group.position.set(
            acc.x,
            THREE.MathUtils.lerp(startY, acc.y, riseEase),
            THREE.MathUtils.lerp(startZ, acc.z, riseEase),
          )
          group.rotation.set(
            0,
            THREE.MathUtils.lerp(startRy, acc.ry, riseEase),
            0,
          )
        }
      }
    }

    // Real-time 3D sheet curl deformation during open reading modes
    const strength = p.vellum.pageCurlStrength
    const total = rig.sheets.length

    for (let i = 0; i < total; i++) {
      const handle = rig.sheets[i]
      if (!handle) continue

      let sheetProgress = 0
      if (
        !isActive ||
        galleryState === 'SHELF_IDLE' ||
        galleryState === 'PAD_EXTRACTING' ||
        galleryState === 'PAD_INSPECT' ||
        galleryState === 'SPREAD_CLOSING' ||
        galleryState === 'PAD_RETURNING'
      ) {
        sheetProgress = 0
      } else if (galleryState === 'PAGE_TURNING') {
        if (forcedCurlProgress !== null && i === Math.max(0, Math.min(total - 1, currentSheet - 1))) {
          sheetProgress = forcedCurlProgress
        } else if (i === liveTurnRef.current.turningSheetIdx) {
          sheetProgress = liveTurnRef.current.progress
        } else {
          sheetProgress = i < Math.min(currentSheet, targetSheet) - 1 ? 1 : 0
        }
      } else {
        sheetProgress = i < currentSheet - 1 ? 1 : 0
      }

      updateSheetCurl(handle, sheetProgress, strength, i, total)
    }
  })

  // Guard so clicks/hovers on UI chrome (header buttons, bottom bar, right manuscript) NEVER trigger 3D raycast underneath/over!
  const isOverInteractiveUi = (nativeEvent: Event) => {
    const el = nativeEvent.target as HTMLElement | null
    if (!el) return false
    return Boolean(el.closest('button, a, input, aside, header, footer, [data-ui-interactive]'))
  }

  // Raycaster Click & Hover Routing
  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (isOverInteractiveUi(e.nativeEvent)) return
    e.stopPropagation()
    const name = e.object.name
    const sp = getScrollProgress().hero

    if (isScrollDrivenState && sp >= 5.55) {
      document.body.style.cursor = 'pointer'
      onHoverShelfPad(meta.shelfSlotIndex)
      onHoverPad(meta.id)
    } else if (isActive && TAB_NAMES.includes(name)) {
      document.body.style.cursor = 'pointer'
      onHoverTab(TAB_NAMES.indexOf(name) + 1)
    } else if (isActive || galleryState === 'PAD_INSPECT') {
      document.body.style.cursor = 'pointer'
    }
  }

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    const name = e.object.name
    document.body.style.cursor = 'auto'
    const sp = getScrollProgress().hero
    if (isScrollDrivenState && sp >= 5.55) {
      onHoverShelfPad(null)
      onHoverPad(null)
    } else if (galleryState === 'SHELF_IDLE') {
      onHoverPad(null)
    } else if (isActive && TAB_NAMES.includes(name)) {
      onHoverTab(null)
    }
  }

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (isOverInteractiveUi(e.nativeEvent)) return
    e.stopPropagation()
    const name = e.object.name
    const sp = getScrollProgress().hero

    if (isScrollDrivenState && sp >= 5.55) {
      // First click on a flanking spine -> pivots it DEAD-FRONT; clicking the already-front pad -> opens Details!
      onClickShelfPad(meta.shelfSlotIndex)
      return
    }

    if (!isActive && isScrollDrivenState) {
      onSelectPad(meta.id)
      return
    }

    if (TAB_NAMES.includes(name)) {
      onClickTab(TAB_NAMES.indexOf(name) + 1)
      return
    }

    if (galleryState === 'PAD_INSPECT') {
      onClickCover()
      return
    }

    if (galleryState === 'SPREAD_READING' || galleryState === 'DESK_FLIP_READING') {
      if (name === 'Front_Cover_Board' || name === 'Front_Cover_Art_Plate') {
        onClickPageZone('left')
      } else {
        onClickPageZone(e.point.x < 0 ? 'left' : 'right')
      }
    }
  }

  return (
    <group
      ref={outerGroupRef}
      name={`PadUnit_${meta.id}`}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <primitive object={clonedScene} />
    </group>
  )
}

useGLTF.preload('/models/twinring-pad.glb', '/draco/')
