import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface HeroPrismCanvasProps {
  /** Ref storing 0..1 hero scroll progress for zero-rerender 60/120fps WebGL scrubbing */
  scrollProgressRef: React.MutableRefObject<number>
}

/**
 * Procedural Studio PMREM Environment (zero external HDRI fetches, crisp metallic reflections)
 */
function createStudioEnvTexture(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envScene = new THREE.Scene()
  envScene.background = new THREE.Color('#191614')

  const makeLightPanel = (
    w: number,
    h: number,
    color: string,
    pos: [number, number, number],
    rot: [number, number, number],
  ) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
    )
    mesh.position.set(...pos)
    mesh.rotation.set(...rot)
    envScene.add(mesh)
  }

  // Warm parchment overhead softbox
  makeLightPanel(18, 12, '#FFF5E6', [0, 9, 2], [Math.PI / 2, 0, 0])
  // Molten copper left rim panel
  makeLightPanel(10, 14, '#E88B5A', [-10, 2, 4], [0, Math.PI / 2.2, 0])
  // Cool stone right fill panel
  makeLightPanel(10, 12, '#D8CFC2', [10, 1, 3], [0, -Math.PI / 2.2, 0])
  // Warm amber bottom bounce
  makeLightPanel(14, 14, '#7A462C', [0, -8, 2], [-Math.PI / 2, 0, 0])

  const rt = pmrem.fromScene(envScene, 0.04)
  pmrem.dispose()
  return rt.texture
}

/**
 * HeroPrismCanvas
 * Real Three.js WebGL2 articulated Obsidian & Brushed-Copper Architectural Gyro-Monolith
 * Floating directly in front of the giant edge-to-edge `LOWKII` display wordmark.
 */
export function HeroPrismCanvas({ scrollProgressRef }: HeroPrismCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)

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
    renderer.toneMappingExposure = 1.18
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const envTex = createStudioEnvTexture(renderer)
    scene.environment = envTex

    const initialAspect = Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight)
    const camera = new THREE.PerspectiveCamera(34, initialAspect, 0.1, 50)
    const syncCameraFraming = (aspect: number) => {
      camera.aspect = aspect
      camera.position.z = aspect < 0.78 ? 9.8 : aspect < 1.12 ? 8.7 : 7.6
      camera.updateProjectionMatrix()
    }
    camera.position.set(0, 0.15, 7.6)
    syncCameraFraming(initialAspect)

    // Studio three-point lighting
    const keyLight = new THREE.DirectionalLight('#FFF3E0', 2.6)
    keyLight.position.set(4.5, 6.2, 5.5)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight('#E67746', 18, 16)
    rimLight.position.set(-4.2, -1.5, 3.2)
    scene.add(rimLight)

    const fillLight = new THREE.DirectionalLight('#E9E2D8', 1.1)
    fillLight.position.set(-4.5, 3.0, -3.0)
    scene.add(fillLight)

    // Master sculpture root
    const sculpture = new THREE.Group()
    scene.add(sculpture)

    // Materials: Basalt obsidian, brushed champagne copper, warm emissive filament
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1B1917'),
      roughness: 0.24,
      metalness: 0.62,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18,
    })

    const warmStoneMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#DDD4C5'),
      roughness: 0.34,
      metalness: 0.18,
      clearcoat: 0.28,
      clearcoatRoughness: 0.3,
    })

    const copperMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#DC8859'),
      roughness: 0.22,
      metalness: 0.88,
      clearcoat: 0.4,
      emissive: new THREE.Color('#B84A24'),
      emissiveIntensity: 0.18,
    })

    const brassWireMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E3BE8B'),
      roughness: 0.28,
      metalness: 0.92,
    })

    // 1. Center sculpted basalt-and-copper faceted monolith core
    const coreGeo = new THREE.OctahedronGeometry(0.92, 0)
    const coreMesh = new THREE.Mesh(coreGeo, copperMat)
    coreMesh.scale.set(0.86, 1.32, 0.86)
    sculpture.add(coreMesh)

    // Precision inner wireframe cage hugging the core
    const coreEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(coreGeo),
      new THREE.LineBasicMaterial({ color: '#FFF0D8', transparent: true, opacity: 0.52 }),
    )
    coreEdges.scale.set(0.94, 1.4, 0.94)
    sculpture.add(coreEdges)

    // 2. Six articulated architectural monolith blades arranged radially
    const bladeCount = 6
    const blades: { group: THREE.Group; baseAngle: number; baseY: number; radial: number }[] = []
    const bladeGeo = new THREE.BoxGeometry(0.46, 2.08, 0.22)
    const accentTrimGeo = new THREE.BoxGeometry(0.48, 0.06, 0.24)

    for (let i = 0; i < bladeCount; i++) {
      const angle = (i / bladeCount) * Math.PI * 2
      const g = new THREE.Group()
      const useLight = i % 3 === 0
      const mesh = new THREE.Mesh(bladeGeo, useLight ? warmStoneMat : obsidianMat)
      g.add(mesh)

      const trimTop = new THREE.Mesh(accentTrimGeo, copperMat)
      trimTop.position.y = 0.84
      g.add(trimTop)

      const radial = 1.48
      const baseY = (i % 2 === 0 ? 1 : -1) * 0.16
      g.position.set(Math.cos(angle) * radial, baseY, Math.sin(angle) * radial)
      g.rotation.y = -angle + Math.PI / 2
      g.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.12

      sculpture.add(g)
      blades.push({ group: g, baseAngle: angle, baseY, radial })
    }

    // 3. Two precision counter-rotating brushed-brass architectural datum rings
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.016, 16, 128), brassWireMat)
    outerRing.rotation.x = Math.PI * 0.38
    outerRing.rotation.y = Math.PI * 0.12
    sculpture.add(outerRing)

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.94, 0.011, 16, 120), copperMat)
    innerRing.rotation.x = -Math.PI * 0.34
    innerRing.rotation.z = Math.PI * 0.22
    sculpture.add(innerRing)

    // Micro architectural orbital nodes
    const nodeGeo = new THREE.SphereGeometry(0.052, 16, 16)
    const orbitNodes = new THREE.Group()
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2
      const n = new THREE.Mesh(nodeGeo, i % 2 === 0 ? copperMat : warmStoneMat)
      n.position.set(Math.cos(a) * 2.38, Math.sin(a) * 2.38, 0)
      orbitNodes.add(n)
    }
    outerRing.add(orbitNodes)

    // Pointer state
    const pointer = { tx: 0, ty: 0, x: 0, y: 0 }
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Visibility pause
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
      syncCameraFraming(w / h)
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const startTime = performance.now()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return

      const t = (performance.now() - startTime) * 0.001
      const s = Math.max(0, Math.min(1, scrollProgressRef.current))

      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06

      // Sculpture responds fluidly to both ambient time, cursor, and vertical scroll
      sculpture.rotation.y = t * 0.22 + pointer.x * 0.52 + s * Math.PI * 0.85
      sculpture.rotation.x = Math.sin(t * 0.45) * 0.08 + pointer.y * 0.28 + s * 0.35
      sculpture.position.y = Math.sin(t * 0.9) * 0.08 - s * 0.55

      // Core pulses gently
      coreMesh.rotation.y = -t * 0.55
      coreEdges.rotation.y = -t * 0.55
      const coreScale = 1 + Math.sin(t * 1.6) * 0.03 + s * 0.14
      coreMesh.scale.set(0.86 * coreScale, 1.32 * coreScale, 0.86 * coreScale)

      // Blades smoothly expand outward & levitate as you scroll down into Act 2!
      for (let i = 0; i < blades.length; i++) {
        const b = blades[i]
        const dynamicR = b.radial + s * 1.35 + Math.sin(t * 0.9 + i) * 0.05
        const a = b.baseAngle + s * 0.32
        b.group.position.x = Math.cos(a) * dynamicR
        b.group.position.z = Math.sin(a) * dynamicR
        b.group.position.y = b.baseY + Math.sin(t * 1.15 + i * 1.1) * 0.1 + (i % 2 === 0 ? s * 0.65 : -s * 0.45)
        b.group.rotation.y = -a + Math.PI / 2
      }

      outerRing.rotation.z = t * 0.18 + s * 0.9
      innerRing.rotation.y = -t * 0.26 - s * 1.1

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      io.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      coreGeo.dispose()
      bladeGeo.dispose()
      accentTrimGeo.dispose()
      nodeGeo.dispose()
      obsidianMat.dispose()
      warmStoneMat.dispose()
      copperMat.dispose()
      brassWireMat.dispose()
      envTex.dispose()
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
