import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface ArchStrataCanvasProps {
  /** 0 = L3 前台三端, 1 = L2 应用商城租户平台, 2 = L1 五大共享底座 */
  activeLayer: number
  /** 0..1 scroll progress controlling vertical floating separation */
  scrollProgressRef: React.MutableRefObject<number>
}

/**
 * ArchStrataCanvas
 * Direct sculptural homage to Geode's "Every week adds a layer" translucent 3D floating crystal stack!
 * Renders 3 floating chamfered architectural hexagonal plinths representing 知墨觉醒 AI (2025):
 *   Top (L3)    : Frosted warm crystal-alabaster glass slab (作文 · 作图 · 学习中心)
 *   Middle (L2) : Frosted sapphire-mineral translucent slab (应用商城 · 多租户中心)
 *   Bottom (L1) : Solid brushed obsidian-navy bedrock plinth inlaid with 5 glowing copper bars (五大底座)
 */
export function ArchStrataCanvas({ activeLayer, scrollProgressRef }: ArchStrataCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const activeLayerRef = useRef(activeLayer)
  activeLayerRef.current = activeLayer

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      32,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      40,
    )
    camera.position.set(0, 2.55, 9.25)
    camera.lookAt(0, -0.05, 0)

    // Bright museum daylight lighting
    scene.add(new THREE.AmbientLight('#FFF9F0', 1.35))
    const key = new THREE.DirectionalLight('#FFFFFF', 2.2)
    key.position.set(5, 8, 6)
    scene.add(key)

    const warmFill = new THREE.DirectionalLight('#F4C39A', 1.15)
    warmFill.position.set(-6, 2, 4)
    scene.add(warmFill)

    const coolRim = new THREE.DirectionalLight('#7FA9DE', 1.1)
    coolRim.position.set(2, -3, -5)
    scene.add(coolRim)

    const stackGroup = new THREE.Group()
    scene.add(stackGroup)

    // Hexagonal chamfered architectural slab geometry (extruded rounded hexagon)
    const hexShape = new THREE.Shape()
    const R = 1.65
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6
      const x = Math.cos(a) * R
      const y = Math.sin(a) * R
      if (i === 0) hexShape.moveTo(x, y)
      else hexShape.lineTo(x, y)
    }
    hexShape.closePath()

    const slabGeo = new THREE.ExtrudeGeometry(hexShape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.055,
    })
    slabGeo.rotateX(Math.PI / 2)
    slabGeo.center()

    const wireEdgeGeo = new THREE.EdgesGeometry(slabGeo, 24)

    // Layer 0 (Top · L3 前台三端): Frosted warm ivory crystal + 3 floating copper accent pyramids/blocks
    const l3Group = new THREE.Group()
    const l3Mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FAF4EC'),
      roughness: 0.18,
      metalness: 0.05,
      transmission: 0.42,
      transparent: true,
      opacity: 0.9,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    })
    l3Group.add(new THREE.Mesh(slabGeo, l3Mat))
    const l3EdgeMat = new THREE.LineBasicMaterial({ color: '#D45B33', transparent: true, opacity: 0.55 })
    l3Group.add(new THREE.LineSegments(wireEdgeGeo, l3EdgeMat))

    // 3 architectural micro-monuments resting atop L3 (作文 · 作图 · 学习中心)
    const appBlockGeo = new THREE.BoxGeometry(0.42, 0.24, 0.42)
    const appMatActive = new THREE.MeshStandardMaterial({ color: '#D45B33', roughness: 0.28, metalness: 0.5 })
    const appMatSoft = new THREE.MeshStandardMaterial({ color: '#1F3A5F', roughness: 0.35, metalness: 0.25 })
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2
      const b = new THREE.Mesh(appBlockGeo, i === 0 ? appMatActive : appMatSoft)
      b.position.set(Math.cos(a) * 0.62, 0.34, Math.sin(a) * 0.62)
      b.rotation.y = -a
      l3Group.add(b)
    }
    stackGroup.add(l3Group)

    // Layer 1 (Middle · L2 应用商城租户中心): Frosted mineral sapphire-glass slab
    const l2Group = new THREE.Group()
    const l2Mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#8BAFD9'),
      roughness: 0.2,
      metalness: 0.12,
      transmission: 0.38,
      transparent: true,
      opacity: 0.84,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    })
    l2Group.add(new THREE.Mesh(slabGeo, l2Mat))
    const l2EdgeMat = new THREE.LineBasicMaterial({ color: '#27599E', transparent: true, opacity: 0.55 })
    l2Group.add(new THREE.LineSegments(wireEdgeGeo, l2EdgeMat))
    stackGroup.add(l2Group)

    // Layer 2 (Bottom · L1 五大共享底座): Deep sculpted obsidian-navy bedrock + 5 glowing copper bars
    const l1Group = new THREE.Group()
    const l1Mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#132238'),
      roughness: 0.32,
      metalness: 0.52,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
    })
    const l1Slab = new THREE.Mesh(slabGeo, l1Mat)
    l1Slab.scale.set(1.06, 1.32, 1.06)
    l1Group.add(l1Slab)

    const barGeo = new THREE.BoxGeometry(0.14, 0.08, 0.72)
    const barMat = new THREE.MeshStandardMaterial({
      color: '#E39A68',
      roughness: 0.25,
      metalness: 0.85,
      emissive: '#B84A24',
      emissiveIntensity: 0.25,
    })
    for (let i = 0; i < 5; i++) {
      const bar = new THREE.Mesh(barGeo, barMat)
      bar.position.set((i - 2) * 0.42, 0.3, 0.2)
      l1Group.add(bar)
    }
    stackGroup.add(l1Group)

    // Procedural soft radial-feathered ambient ground shadow (zero hard geometric edge!)
    const shadowCanvas = document.createElement('canvas')
    shadowCanvas.width = 256
    shadowCanvas.height = 256
    const sctx = shadowCanvas.getContext('2d')
    if (sctx) {
      const grad = sctx.createRadialGradient(128, 128, 8, 128, 128, 124)
      grad.addColorStop(0, 'rgba(26, 20, 14, 0.24)')
      grad.addColorStop(0.42, 'rgba(26, 20, 14, 0.11)')
      grad.addColorStop(0.75, 'rgba(26, 20, 14, 0.025)')
      grad.addColorStop(1, 'rgba(26, 20, 14, 0)')
      sctx.fillStyle = grad
      sctx.fillRect(0, 0, 256, 256)
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas)
    const shadowGeo = new THREE.PlaneGeometry(5.6, 5.6)
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    })
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat)
    shadowDisc.rotation.x = -Math.PI / 2
    shadowDisc.position.y = -1.78
    scene.add(shadowDisc)

    const layers = [
      { group: l3Group, baseIdx: 1, mat: l3Mat },
      { group: l2Group, baseIdx: 0, mat: l2Mat },
      { group: l1Group, baseIdx: -1, mat: l1Mat },
    ]

    let isVisible = true
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.02 },
    )
    io.observe(container)

    const onResize = () => {
      if (!container) return
      const w = Math.max(1, container.clientWidth)
      const h = Math.max(1, container.clientHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const startTime = performance.now()
    const currentY = [1.1, 0, -1.1]
    const currentZ = [0, 0, 0]

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return

      const t = (performance.now() - startTime) * 0.001
      const p = Math.max(0, Math.min(1, scrollProgressRef.current))
      const active = activeLayerRef.current

      // Gentle slow architectural turntable rotation
      stackGroup.rotation.y = t * 0.28 + p * 0.75
      stackGroup.rotation.x = 0.08 + Math.sin(t * 0.5) * 0.03

      const spread = 0.82 + p * 0.34
      for (let i = 0; i < 3; i++) {
        const isAct = i === active
        const targetY = layers[i].baseIdx * spread + Math.sin(t * 1.3 + i * 1.4) * 0.05 + (isAct ? 0.12 : 0)
        const targetZ = isAct ? 0.24 : 0
        currentY[i] += (targetY - currentY[i]) * 0.09
        currentZ[i] += (targetZ - currentZ[i]) * 0.09
        layers[i].group.position.y = currentY[i]
        layers[i].group.position.z = currentZ[i]
        const s = isAct ? 1.055 : 0.985
        layers[i].group.scale.lerp(new THREE.Vector3(s, s, s), 0.08)
      }

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      io.disconnect()
      window.removeEventListener('resize', onResize)
      slabGeo.dispose()
      wireEdgeGeo.dispose()
      appBlockGeo.dispose()
      barGeo.dispose()
      l3Mat.dispose()
      l3EdgeMat.dispose()
      l2Mat.dispose()
      l2EdgeMat.dispose()
      l1Mat.dispose()
      appMatActive.dispose()
      appMatSoft.dispose()
      barMat.dispose()
      shadowGeo.dispose()
      shadowTex.dispose()
      shadowMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [scrollProgressRef])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full h-full pointer-events-none"
    />
  )
}
