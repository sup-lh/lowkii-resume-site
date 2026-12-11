import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export interface PillarCrownPos {
  x: number
  y: number
  elev: number
}

interface MonolithSeaCanvasProps {
  /** 0..1 continuous scroll progress across the 360svh sticky monolith stage */
  progressRef: React.MutableRefObject<number>
  /** Optional callback updating screen coordinates of the 3 rising pillar crowns (DOM ref update, zero React re-render) */
  onCrownsUpdate?: (crowns: [PillarCrownPos, PillarCrownPos, PillarCrownPos]) => void
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

/**
 * MonolithSeaCanvas
 * Direct architectural homage to Ventra Marketing's 3D rising monolith matrix:
 * - 17×17 = 289 matte obsidian columns rendered via GPU InstancedMesh
 * - Continuous ambient breathing wave + subtle pointer proximity ripple
 * - 3 hero architectural pillars physically extrude upward out of the matrix as scroll advances,
 *   crowned with warm terracotta/champagne light cones and live screen-projected crown anchors.
 */
export function MonolithSeaCanvas({ progressRef, onCrownsUpdate }: MonolithSeaCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const onCrownsRef = useRef(onCrownsUpdate)
  onCrownsRef.current = onCrownsUpdate

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setClearColor('#11100F', 1)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#11100F')
    scene.fog = new THREE.FogExp2('#11100F', 0.044)

    const initialAspect = Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight)
    const camera = new THREE.PerspectiveCamera(
      initialAspect < 0.78 ? 44 : initialAspect < 1.1 ? 39 : 34,
      initialAspect,
      0.1,
      80,
    )
    camera.position.set(10.5, 11.4, 13.8)
    camera.lookAt(-0.4, 0.8, 0.2)

    // Warm architectural directional lighting (warm limestone top key + deep copper side grazing)
    const ambLight = new THREE.AmbientLight('#3B3530', 0.9)
    scene.add(ambLight)

    const topKey = new THREE.DirectionalLight('#EFE4D4', 2.4)
    topKey.position.set(7.5, 16, 10)
    scene.add(topKey)

    const copperRim = new THREE.DirectionalLight('#D97848', 1.45)
    copperRim.position.set(-10, 6, -4)
    scene.add(copperRim)

    const floorBounce = new THREE.PointLight('#C85A32', 12, 26)
    floorBounce.position.set(0, 2.5, 6)
    scene.add(floorBounce)

    // 17×17 = 289 instanced obsidian monolith tiles
    const GRID = 17
    const HALF = (GRID - 1) / 2
    const SPACING = 1.12
    const COUNT = GRID * GRID

    // Hero pillar grid indices (wide staggered triangle in screen space so all 3 crown labels
    // sit cleanly mid-screen with generous separation and zero overlap with navbar or right copy)
    // Pillar 0 (Lower-left), Pillar 1 (Upper-center), Pillar 2 (Lower-right)
    const HERO_CELLS: [number, number][] = [
      [5, 12],  // Pillar 01: 1->9 FDE Team (far-left foreground)
      [5, 5],   // Pillar 02: 4 Flagship Clients (upper-center midground)
      [11, 7],  // Pillar 03: 6 Hardcore Self-Architected Systems (lower-right foreground)
    ]
    const heroIndexSet = new Set(HERO_CELLS.map(([gx, gz]) => gx * GRID + gz))

    const boxGeo = new THREE.BoxGeometry(0.92, 1.0, 0.92)
    // Shift geometry origin so y=0 is bottom face, scaling Y extrudes purely upward!
    boxGeo.translate(0, 0.5, 0)

    const seaMat = new THREE.MeshStandardMaterial({
      color: '#5C554E',
      roughness: 0.72,
      metalness: 0.16,
    })

    const instanced = new THREE.InstancedMesh(boxGeo, seaMat, COUNT)
    scene.add(instanced)

    // Pre-assign subtle warm stone variation per cube
    const tmpColor = new THREE.Color()
    const baseHeights = new Float32Array(COUNT)
    const phases = new Float32Array(COUNT)

    for (let gx = 0; gx < GRID; gx++) {
      for (let gz = 0; gz < GRID; gz++) {
        const idx = gx * GRID + gz
        const dist = Math.hypot(gx - HALF, gz - HALF)
        const shade = Math.max(0.22, 0.72 - dist * 0.052)
        tmpColor.setRGB(shade * 1.05, shade * 0.98, shade * 0.9)
        instanced.setColorAt(idx, tmpColor)
        baseHeights[idx] = 0.75 + Math.sin(gx * 0.7 + gz * 0.5) * 0.18 + (dist < 4 ? 0.12 : 0)
        phases[idx] = gx * 0.48 + gz * 0.63
      }
    }
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true

    // 3 Dedicated Sculpted Hero Monolith Pillars + Soft Volumetric Spotlight Cones
    const heroMatConfigs = [
      { base: '#6D6257', emissive: '#5C301E' },
      { base: '#7B6F62', emissive: '#6B3620' },
      { base: '#968776', emissive: '#8A4424' },
    ]

    const heroPillars = HERO_CELLS.map(([gx, gz], i) => {
      const worldX = (gx - HALF) * SPACING
      const worldZ = (gz - HALF) * SPACING

      const pillarMat = new THREE.MeshStandardMaterial({
        color: heroMatConfigs[i].base,
        roughness: 0.44,
        metalness: 0.26,
        emissive: new THREE.Color(heroMatConfigs[i].emissive),
        emissiveIntensity: 0.05,
      })

      const mesh = new THREE.Mesh(boxGeo, pillarMat)
      mesh.position.set(worldX, 0, worldZ)
      mesh.scale.set(1, 0.9, 1)
      scene.add(mesh)

      // Glowing crown cap plate
      const capMat = new THREE.MeshBasicMaterial({
        color: i === 2 ? '#F6E5CE' : '#E7BC93',
        transparent: true,
        opacity: 0.0,
      })
      const cap = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.88), capMat)
      cap.rotation.x = -Math.PI / 2
      cap.position.set(worldX, 0.92, worldZ)
      scene.add(cap)

      // Subtle volumetric light beam cone rising softly from crown
      const coneGeo = new THREE.ConeGeometry(1.15, 3.2, 24, 1, true)
      const coneMat = new THREE.MeshBasicMaterial({
        color: i === 2 ? '#E8A26F' : '#C9683E',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
      const cone = new THREE.Mesh(coneGeo, coneMat)
      cone.rotation.x = Math.PI
      cone.position.set(worldX, 2.5, worldZ)
      scene.add(cone)

      return { mesh, pillarMat, cap, capMat, cone, coneGeo, coneMat, worldX, worldZ }
    })

    // Pointer interaction
    const pointer = { tx: 0, ty: 0, x: 0, y: 0 }
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    let isVisible = true
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.01 },
    )
    io.observe(container)

    const onResize = () => {
      if (!container) return
      const w = Math.max(1, container.clientWidth)
      const h = Math.max(1, container.clientHeight)
      const aspect = w / h
      camera.aspect = aspect
      camera.fov = aspect < 0.78 ? 44 : aspect < 1.1 ? 39 : 34
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    const dummy = new THREE.Object3D()
    const projVec = new THREE.Vector3()
    let rafId = 0
    const startTime = performance.now()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return

      const t = (performance.now() - startTime) * 0.001
      const p = clamp01(progressRef.current)

      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05

      // Smooth architectural camera glide keeping all 3 sculpted pillars framed cleanly mid-canvas
      const camYaw = p * 0.16 + pointer.x * 0.06
      const radius = 18.8 - p * 1.0
      camera.position.x = Math.sin(0.72 + camYaw) * radius
      camera.position.z = Math.cos(0.72 + camYaw) * radius
      camera.position.y = 12.6 - p * 1.1 + pointer.y * 0.35
      camera.lookAt(0.2 + p * 0.25, 1.3 + p * 0.65, 0.4)

      // Update 289 instanced monolith cubes (subtle living basalt tide)
      for (let gx = 0; gx < GRID; gx++) {
        for (let gz = 0; gz < GRID; gz++) {
          const idx = gx * GRID + gz
          const wx = (gx - HALF) * SPACING
          const wz = (gz - HALF) * SPACING

          if (heroIndexSet.has(idx)) {
            dummy.position.set(wx, -10, wz)
            dummy.scale.set(0.001, 0.001, 0.001)
          } else {
            const wave = Math.sin(t * 1.15 + phases[idx]) * 0.22 + Math.cos(t * 0.72 + gx * 0.35) * 0.14
            const mouseDist = Math.hypot((gx - HALF) / HALF - pointer.x, (gz - HALF) / HALF - pointer.y)
            const ripple = Math.max(0, 1 - mouseDist * 1.6) * 0.55
            const h = Math.max(0.25, baseHeights[idx] + wave + ripple)
            dummy.position.set(wx, 0, wz)
            dummy.scale.set(1, h, 1)
          }
          dummy.updateMatrix()
          instanced.setMatrixAt(idx, dummy.matrix)
        }
      }
      instanced.instanceMatrix.needsUpdate = true

      // Extrude the 3 Hero Pillars sequentially with scroll progress!
      const e0 = smoothstep(0.16, 0.44, p)
      const e1 = smoothstep(0.38, 0.68, p)
      const e2 = smoothstep(0.60, 0.88, p)
      const elevs = [e0, e1, e2]
      const targetHeights = [3.15, 3.55, 3.35]

      const crowns: PillarCrownPos[] = []
      for (let i = 0; i < 3; i++) {
        const hp = heroPillars[i]
        const e = elevs[i]
        const h = 0.9 + e * (targetHeights[i] - 0.9) + Math.sin(t * 1.2 + i) * 0.04 * e
        hp.mesh.scale.set(1, h, 1)
        hp.pillarMat.emissiveIntensity = 0.06 + e * (i === 2 ? 0.42 : 0.26)
        hp.cap.position.y = h + 0.015
        hp.capMat.opacity = e * (i === 2 ? 0.94 : 0.72)
        hp.cone.position.y = h + 1.5
        hp.coneMat.opacity = e * (i === 2 ? 0.14 : 0.09)

        // Project crown center to normalized 0..100 viewport percentages
        projVec.set(hp.worldX, h + 0.35, hp.worldZ)
        projVec.project(camera)
        crowns.push({
          x: (projVec.x * 0.5 + 0.5) * 100,
          y: (-projVec.y * 0.5 + 0.5) * 100,
          elev: e,
        })
      }

      if (onCrownsRef.current && crowns.length === 3) {
        onCrownsRef.current([crowns[0], crowns[1], crowns[2]])
      }

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      io.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      boxGeo.dispose()
      seaMat.dispose()
      for (const hp of heroPillars) {
        hp.pillarMat.dispose()
        hp.capMat.dispose()
        hp.coneGeo.dispose()
        hp.coneMat.dispose()
      }
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [progressRef])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full h-full pointer-events-none"
    />
  )
}
