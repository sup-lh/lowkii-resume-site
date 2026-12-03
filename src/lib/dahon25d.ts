export interface Vec3 {
  x: number
  y: number
  z: number
}

export interface Vec2 {
  x: number
  y: number
  z: number // camera-space depth (larger = closer to viewer)
}

export interface DahonPose {
  /** Whole-bike yaw in degrees (0 = side profile facing right, -90 = facing viewer, -145 = front-left 3/4) */
  yawDeg: number
  /** Camera elevation pitch in degrees (positive = looking slightly down from above) */
  pitchDeg?: number
  /** Front fork + handlebar + headlight steering angle in degrees (-55..+55) */
  steerDeg: number
  /** Continuous mechanical folding progress 0..1 */
  foldProgress: number
  /** Wheel spin angle in degrees */
  wheelSpinDeg?: number
}

export interface DahonSvgElement {
  id: string
  depth: number
  kind: 'path' | 'polygon' | 'line' | 'circle'
  d?: string
  points?: string
  x1?: number
  y1?: number
  x2?: number
  y2?: number
  cx?: number
  cy?: number
  r?: number
  fill?: string
  stroke?: string
  strokeWidth?: number
  strokeOpacity?: number
  strokeDasharray?: string
}

export interface DahonProjectedScene {
  elements: DahonSvgElement[]
  headlight: {
    x: number
    y: number
    aimX: number
    aimY: number
    /** > 0 means headlight lens faces toward the camera */
    facingCamera: number
    /** 0..1 apparent lateral projection of beam direction */
    sideFactor: number
  }
  joints: {
    hinge: Vec2
    stemJoint: Vec2
    seatClamp: Vec2
    frontHub: Vec2
    rearHub: Vec2
  }
  stageMetrics: {
    seatDrop: number
    stemFoldDeg: number
    frameFoldDeg: number
  }
}

export interface DahonPalette {
  ink: string
  paper: string
  frameFill: string
  tireFill: string
  darkFill: string
  accent: string
  spoke: string
  lensGlow: string
  lensCore: string
  wireframe?: boolean
}

export const LIGHT_EDITORIAL_PALETTE: DahonPalette = {
  ink: '#161618',
  paper: '#FFFFFF',
  frameFill: '#F6F5F0',
  tireFill: '#242426',
  darkFill: '#232325',
  accent: '#FF6B1A',
  spoke: 'rgba(22,22,24,0.34)',
  lensGlow: '#FFE17D',
  lensCore: '#FFFDF4',
}

export const LIGHT_MONO_PALETTE: DahonPalette = {
  ink: '#161618',
  paper: '#FFFFFF',
  frameFill: '#FFFFFF',
  tireFill: '#FFFFFF',
  darkFill: '#161618',
  accent: '#161618',
  spoke: 'rgba(22,22,24,0.28)',
  lensGlow: '#FFF4C2',
  lensCore: '#FFFFFF',
}

export const DARK_GALLERY_PALETTE: DahonPalette = {
  ink: '#F2F1EC',
  paper: '#111214',
  frameFill: '#1B1D21',
  tireFill: '#0B0C0E',
  darkFill: '#25282E',
  accent: '#FF6B1A',
  spoke: 'rgba(242,241,236,0.28)',
  lensGlow: '#FFE17D',
  lensCore: '#FFFDF4',
}

const DEG = Math.PI / 180

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v))
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }
}

function add(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }
}

function scale(a: Vec3, s: number): Vec3 {
  return { x: a.x * s, y: a.y * s, z: a.z * s }
}

function normalize(v: Vec3): Vec3 {
  const l = Math.hypot(v.x, v.y, v.z) || 1
  return { x: v.x / l, y: v.y / l, z: v.z / l }
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  }
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z
}

/** Rodrigues rotation of point p around axis (origin + unit dir) by angleRad */
function rotateAroundAxis(p: Vec3, origin: Vec3, axisUnit: Vec3, angleRad: number): Vec3 {
  if (Math.abs(angleRad) < 1e-6) return p
  const v = sub(p, origin)
  const cosA = Math.cos(angleRad)
  const sinA = Math.sin(angleRad)
  const kCrossV = cross(axisUnit, v)
  const kDotV = dot(axisUnit, v)
  return {
    x: origin.x + v.x * cosA + kCrossV.x * sinA + axisUnit.x * kDotV * (1 - cosA),
    y: origin.y + v.y * cosA + kCrossV.y * sinA + axisUnit.y * kDotV * (1 - cosA),
    z: origin.z + v.z * cosA + kCrossV.z * sinA + axisUnit.z * kDotV * (1 - cosA),
  }
}

/** Rotate vector (direction only) around axisUnit by angleRad */
function rotateDir(v: Vec3, axisUnit: Vec3, angleRad: number): Vec3 {
  if (Math.abs(angleRad) < 1e-6) return v
  const cosA = Math.cos(angleRad)
  const sinA = Math.sin(angleRad)
  const kCrossV = cross(axisUnit, v)
  const kDotV = dot(axisUnit, v)
  return {
    x: v.x * cosA + kCrossV.x * sinA + axisUnit.x * kDotV * (1 - cosA),
    y: v.y * cosA + kCrossV.y * sinA + axisUnit.y * kDotV * (1 - cosA),
    z: v.z * cosA + kCrossV.z * sinA + axisUnit.z * kDotV * (1 - cosA),
  }
}

function fmt(n: number): string {
  return n.toFixed(2)
}

/**
 * Project a 3D Dahon P10 folding bicycle into clean painter's-order 2D SVG primitives
 * inside a 400x360 viewBox (centered nicely with generous gallery breathing margin).
 */
export function buildDahonSvgScene(
  pose: DahonPose,
  palette: DahonPalette = LIGHT_EDITORIAL_PALETTE,
): DahonProjectedScene {
  const yawRad = pose.yawDeg * DEG
  const pitchRad = (pose.pitchDeg ?? 8) * DEG
  const steerRad = pose.steerDeg * DEG
  const fold = clamp(pose.foldProgress, 0, 1)
  const wheelSpinRad = (pose.wheelSpinDeg ?? 0) * DEG

  // Three mechanical Dahon P10 folding beats
  const seatDrop = smoothstep(0.0, 0.3, fold) // seatpost slides down
  const stemFold = smoothstep(0.28, 0.62, fold) // tall folding handlepost folds down
  const frameFold = smoothstep(0.58, 1.0, fold) // central orange hinge folds 172 deg

  const stemFoldRad = stemFold * 162 * DEG
  const frameFoldRad = frameFold * 172 * DEG

  // Key mechanical pivots in unfolded local bike space (front = +X, up = +Y, right = +Z)
  const hingeOrigin: Vec3 = { x: 1, y: 47.5, z: -4.8 }
  const hingeAxis: Vec3 = { x: 0, y: 1, z: 0 } // vertical folding hinge on non-drive side

  const headBot: Vec3 = { x: 38, y: 43, z: 0 }
  const headTop: Vec3 = { x: 33.5, y: 58, z: 0 }
  const steerAxis = normalize(sub(headTop, headBot))

  // Stem folding joint right above the headtube
  const stemJointLocal: Vec3 = { x: 33, y: 60.5, z: 0 }
  // Axis for folding handlepost down neatly alongside the left/front wheel
  const stemFoldAxis = normalize({ x: 0.25, y: 0.05, z: 0.96 })

  // Keep folded package centered as the front swings behind the rear wheel
  const centerShiftX = frameFold * 20
  const centerShiftZ = frameFold * 8

  // Camera projection (mild perspective for lifelike 2.5D depth without distortion)
  const cosY = Math.cos(yawRad)
  const sinY = Math.sin(yawRad)
  const cosP = Math.cos(pitchRad)
  const sinP = Math.sin(pitchRad)

  const cameraDist = 420
  const focal = 835
  const cx = 200
  const cy = 290 // ground baseline y in 400x360 viewBox

  const toCamera = (pWorld: Vec3): Vec3 => {
    const px = pWorld.x + centerShiftX
    const py = pWorld.y - 45 // center vertically around mid-bike height
    const pz = pWorld.z + centerShiftZ

    // Yaw around Y
    const rx = px * cosY + pz * sinY
    const rz = -px * sinY + pz * cosY
    // Pitch around X
    const ry2 = py * cosP - rz * sinP
    const rz2 = py * sinP + rz * cosP

    return { x: rx, y: ry2, z: rz2 }
  }

  const project = (pWorld: Vec3): Vec2 => {
    const c = toCamera(pWorld)
    const persp = focal / (cameraDist - c.z)
    return {
      x: cx + c.x * persp,
      y: cy - (c.y + 45) * persp,
      z: c.z,
    }
  }

  const projectDir = (dWorld: Vec3): Vec3 => {
    const rx = dWorld.x * cosY + dWorld.z * sinY
    const rz = -dWorld.x * sinY + dWorld.z * cosY
    const ry2 = dWorld.y * cosP - rz * sinP
    const rz2 = dWorld.y * sinP + rz * cosP
    return normalize({ x: rx, y: ry2, z: rz2 })
  }

  // Transform helpers by kinematic assembly
  const tfRear = (p: Vec3): Vec3 => p

  const tfFrontFrame = (p: Vec3): Vec3 =>
    rotateAroundAxis(p, hingeOrigin, hingeAxis, frameFoldRad)

  const tfSteer = (p: Vec3): Vec3 => {
    const steered = rotateAroundAxis(p, headBot, steerAxis, -steerRad)
    return tfFrontFrame(steered)
  }

  const tfStem = (p: Vec3): Vec3 => {
    const folded = rotateAroundAxis(p, stemJointLocal, stemFoldAxis, stemFoldRad)
    return tfSteer(folded)
  }

  const tfSteerDir = (d: Vec3): Vec3 => {
    const d1 = rotateDir(d, steerAxis, -steerRad)
    return rotateDir(d1, hingeAxis, frameFoldRad)
  }

  const elements: DahonSvgElement[] = []
  let seq = 0
  const nextId = (prefix: string) => `${prefix}-${seq++}`

  const isWire = Boolean(palette.wireframe)

  /** Push a crisp filled tubular segment (white/paper occlusion body + dark charcoal pen outline) */
  const pushTube = (
    idPrefix: string,
    pts3: Vec3[],
    radiusPx: number,
    fillColor: string,
    strokeWidth = 2.2,
    depthBias = 0,
  ) => {
    const pts2 = pts3.map(project)
    const avgZ = pts2.reduce((acc, p) => acc + p.z, 0) / pts2.length + depthBias

    if (pts2.length === 2) {
      const [a, b] = pts2
      const dx = b.x - a.x
      const dy = b.y - a.y
      const len = Math.hypot(dx, dy) || 1
      const nx = (-dy / len) * radiusPx
      const ny = (dx / len) * radiusPx
      const d = `M ${fmt(a.x + nx)} ${fmt(a.y + ny)} L ${fmt(b.x + nx)} ${fmt(b.y + ny)} A ${fmt(radiusPx)} ${fmt(radiusPx)} 0 0 1 ${fmt(b.x - nx)} ${fmt(b.y - ny)} L ${fmt(a.x - nx)} ${fmt(a.y - ny)} A ${fmt(radiusPx)} ${fmt(radiusPx)} 0 0 1 ${fmt(a.x + nx)} ${fmt(a.y + ny)} Z`
      elements.push({
        id: nextId(idPrefix),
        depth: avgZ,
        kind: 'path',
        d,
        fill: isWire ? 'none' : fillColor,
        stroke: palette.ink,
        strokeWidth,
      })
      return
    }

    // Smooth thick ribbon along polyline (for arched dolphin frame!)
    const leftSide: { x: number; y: number }[] = []
    const rightSide: { x: number; y: number }[] = []
    for (let i = 0; i < pts2.length; i++) {
      const prev = pts2[Math.max(0, i - 1)]
      const next = pts2[Math.min(pts2.length - 1, i + 1)]
      const dx = next.x - prev.x
      const dy = next.y - prev.y
      const len = Math.hypot(dx, dy) || 1
      const nx = (-dy / len) * radiusPx
      const ny = (dx / len) * radiusPx
      leftSide.push({ x: pts2[i].x + nx, y: pts2[i].y + ny })
      rightSide.push({ x: pts2[i].x - nx, y: pts2[i].y - ny })
    }
    const startL = leftSide[0]
    const parts = [`M ${fmt(startL.x)} ${fmt(startL.y)}`]
    for (let i = 1; i < leftSide.length; i++) {
      parts.push(`L ${fmt(leftSide[i].x)} ${fmt(leftSide[i].y)}`)
    }
    for (let i = rightSide.length - 1; i >= 0; i--) {
      parts.push(`L ${fmt(rightSide[i].x)} ${fmt(rightSide[i].y)}`)
    }
    parts.push('Z')
    elements.push({
      id: nextId(idPrefix),
      depth: avgZ,
      kind: 'path',
      d: parts.join(' '),
      fill: isWire ? 'none' : fillColor,
      stroke: palette.ink,
      strokeWidth,
    })
  }

  /** Push a crisp single ink stroke line */
  const pushLine = (
    idPrefix: string,
    a3: Vec3,
    b3: Vec3,
    strokeColor: string,
    strokeWidth: number,
    depthBias = 0,
    strokeDasharray?: string,
  ) => {
    const a = project(a3)
    const b = project(b3)
    elements.push({
      id: nextId(idPrefix),
      depth: (a.z + b.z) * 0.5 + depthBias,
      kind: 'line',
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      stroke: strokeColor,
      strokeWidth,
      strokeDasharray,
    })
  }

  /** Push a 3D wheel (clean double-ring tire + 6 minimalist spokes + orange hub) */
  const pushWheel = (
    idPrefix: string,
    centerLocal: Vec3,
    radius: number,
    tf: (p: Vec3) => Vec3,
  ) => {
    const segs = 32
    const outerPts: Vec2[] = []
    const innerPts: Vec2[] = []
    const innerR = radius - 4.2

    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2
      const ox = centerLocal.x + Math.cos(a) * radius
      const oy = centerLocal.y + Math.sin(a) * radius
      const ix = centerLocal.x + Math.cos(a) * innerR
      const iy = centerLocal.y + Math.sin(a) * innerR
      outerPts.push(project(tf({ x: ox, y: oy, z: centerLocal.z })))
      innerPts.push(project(tf({ x: ix, y: iy, z: centerLocal.z })))
    }

    const center2 = project(tf(centerLocal))

    // Spokes (6 clean minimalist spokes)
    for (let s = 0; s < 6; s++) {
      const a = wheelSpinRad + (s / 6) * Math.PI * 2
      const rimPt = tf({
        x: centerLocal.x + Math.cos(a) * innerR,
        y: centerLocal.y + Math.sin(a) * innerR,
        z: centerLocal.z,
      })
      pushLine(`${idPrefix}-spoke`, tf(centerLocal), rimPt, palette.spoke, 1.25, -0.4)
    }

    // Tire donut path using evenodd fill rule so the tire has crisp solid charcoal body while inside is open!
    const buildLoop = (pts: Vec2[]) =>
      `M ${fmt(pts[0].x)} ${fmt(pts[0].y)} ` +
      pts
        .slice(1)
        .map((p) => `L ${fmt(p.x)} ${fmt(p.y)}`)
        .join(' ') +
      ' Z'

    const tirePath = `${buildLoop(outerPts)} ${buildLoop([...innerPts].reverse())}`
    elements.push({
      id: nextId(`${idPrefix}-tire`),
      depth: center2.z,
      kind: 'path',
      d: tirePath,
      fill: isWire ? 'none' : palette.tireFill,
      stroke: palette.ink,
      strokeWidth: 2.0,
    })

    // Edge-on tire tread thickness so wheel never collapses to a thin hairline when facing straight at camera!
    const wheelNormal = projectDir(
      tf({ x: centerLocal.x, y: centerLocal.y, z: centerLocal.z + 1 }).x === centerLocal.x
        ? { x: 0, y: 0, z: 1 }
        : sub(
            tf({ x: centerLocal.x, y: centerLocal.y, z: centerLocal.z + 1 }),
            tf(centerLocal),
          ),
    )
    const edgeOn = Math.max(0, 1 - Math.abs(wheelNormal.z) * 2.2)
    if (edgeOn > 0.05) {
      const topW = tf({ x: centerLocal.x, y: centerLocal.y + radius, z: centerLocal.z })
      const botW = tf({ x: centerLocal.x, y: centerLocal.y - radius, z: centerLocal.z })
      pushTube(`${idPrefix}-tread`, [topW, botW], 2.2 + edgeOn * 3.0, palette.tireFill, 2.0, 0.2)
    }

    // Inner silver rim hairline
    const rimPts: Vec2[] = []
    const rimR = radius - 5.4
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2
      rimPts.push(
        project(
          tf({
            x: centerLocal.x + Math.cos(a) * rimR,
            y: centerLocal.y + Math.sin(a) * rimR,
            z: centerLocal.z,
          }),
        ),
      )
    }
    elements.push({
      id: nextId(`${idPrefix}-rim`),
      depth: center2.z + 0.1,
      kind: 'path',
      d: buildLoop(rimPts),
      fill: 'none',
      stroke: palette.ink,
      strokeWidth: 1.15,
      strokeOpacity: 0.45,
    })

    // Signature Dahon P10 Orange Hub (bold enough to pop cleanly on both 3/4 views)
    const hubL = tf({ x: centerLocal.x, y: centerLocal.y, z: centerLocal.z - 3.6 })
    const hubR = tf({ x: centerLocal.x, y: centerLocal.y, z: centerLocal.z + 3.6 })
    pushTube(`${idPrefix}-hub`, [hubL, hubR], 6.0, palette.accent, 1.9, 2.2)

    // Tiny center axle dot
    elements.push({
      id: nextId(`${idPrefix}-axle`),
      depth: center2.z + 2.8,
      kind: 'circle',
      cx: center2.x,
      cy: center2.y,
      r: 2.2,
      fill: palette.paper,
      stroke: palette.ink,
      strokeWidth: 1.35,
    })
  }

  // ==================== 1. REAR WHEEL & REAR TRIANGLE ====================
  const rearHubLocal: Vec3 = { x: -46, y: 25.5, z: 0 }
  const bbLocal: Vec3 = { x: -13, y: 24, z: 0 }
  const seatClusterLocal: Vec3 = { x: -24, y: 45, z: 0 }
  const seatClampLocal: Vec3 = { x: -26.5, y: 50, z: 0 }

  pushWheel('rear-wheel', rearHubLocal, 25.5, tfRear)

  // Chainstays & Seatstays (left and right forks at z = ±4.2)
  for (const side of [-1, 1]) {
    const zOff = side * 4.2
    pushTube(
      'chainstay',
      [tfRear({ ...bbLocal, z: zOff * 0.65 }), tfRear({ ...rearHubLocal, z: zOff })],
      2.6,
      palette.frameFill,
      1.85,
    )
    pushTube(
      'seatstay',
      [tfRear({ ...seatClusterLocal, z: zOff * 0.55 }), tfRear({ ...rearHubLocal, z: zOff })],
      2.4,
      palette.frameFill,
      1.85,
    )
  }

  // ==================== 2. CRANKSET, CHAIN & PEDALS ====================
  const chainringSegs = 22
  const chainringPts: Vec2[] = []
  for (let i = 0; i < chainringSegs; i++) {
    const a = (i / chainringSegs) * Math.PI * 2
    chainringPts.push(
      project(tfRear({ x: bbLocal.x + Math.cos(a) * 9.5, y: bbLocal.y + Math.sin(a) * 9.5, z: 4.5 })),
    )
  }
  const crDepth = project(tfRear({ ...bbLocal, z: 4.5 })).z
  elements.push({
    id: nextId('chainring'),
    depth: crDepth + 0.5,
    kind: 'path',
    d:
      `M ${fmt(chainringPts[0].x)} ${fmt(chainringPts[0].y)} ` +
      chainringPts
        .slice(1)
        .map((p) => `L ${fmt(p.x)} ${fmt(p.y)}`)
        .join(' ') +
      ' Z',
    fill: isWire ? 'none' : palette.paper,
    stroke: palette.ink,
    strokeWidth: 2.0,
  })
  // Inner chainring cutout
  const crCenter = project(tfRear({ ...bbLocal, z: 4.8 }))
  elements.push({
    id: nextId('chainring-hub'),
    depth: crDepth + 0.9,
    kind: 'circle',
    cx: crCenter.x,
    cy: crCenter.y,
    r: 3.4,
    fill: isWire ? 'none' : palette.darkFill,
    stroke: palette.ink,
    strokeWidth: 1.5,
  })

  // Chain top & bottom lines
  pushLine(
    'chain-top',
    tfRear({ x: bbLocal.x, y: bbLocal.y + 9.2, z: 4.2 }),
    tfRear({ x: rearHubLocal.x, y: rearHubLocal.y + 4.4, z: 4.2 }),
    palette.ink,
    1.3,
    0.2,
    '3 2.5',
  )
  pushLine(
    'chain-bot',
    tfRear({ x: bbLocal.x, y: bbLocal.y - 9.2, z: 4.2 }),
    tfRear({ x: rearHubLocal.x, y: rearHubLocal.y - 4.4, z: 4.2 }),
    palette.ink,
    1.3,
    0.2,
    '3 2.5',
  )

  // Crank arms + minimal pedals with tiny orange touch
  const crankR = tfRear({ x: bbLocal.x + 12, y: bbLocal.y - 4, z: 6.5 })
  const crankL = tfRear({ x: bbLocal.x - 12, y: bbLocal.y + 4, z: -6.5 })
  pushTube('crank-r', [tfRear({ ...bbLocal, z: 5.5 }), crankR], 2.4, palette.darkFill, 1.8, 1.0)
  pushTube('crank-l', [tfRear({ ...bbLocal, z: -5.5 }), crankL], 2.4, palette.darkFill, 1.8, 0.2)
  pushTube(
    'pedal-r',
    [add(crankR, { x: -3.5, y: 0, z: 2 }), add(crankR, { x: 3.5, y: 0, z: 2 })],
    2.6,
    palette.darkFill,
    1.8,
    1.3,
  )
  pushTube(
    'pedal-l',
    [add(crankL, { x: -3.5, y: 0, z: -2 }), add(crankL, { x: 3.5, y: 0, z: -2 })],
    2.6,
    palette.darkFill,
    1.8,
    0.1,
  )

  // Little kickstand that gently deploys as bike folds
  const standAngle = (0.15 + frameFold * 0.65) * Math.PI * 0.45
  const standTop = tfRear({ x: bbLocal.x - 5, y: bbLocal.y - 2, z: -3.5 })
  const standTip = tfRear({
    x: bbLocal.x - 5 - Math.cos(standAngle) * 18,
    y: Math.max(1.5, bbLocal.y - 2 - Math.sin(standAngle) * 23),
    z: -4.5 - frameFold * 4,
  })
  if (frameFold > 0.2) {
    pushTube('kickstand', [standTop, standTip], 2.0, palette.darkFill, 1.6)
  }

  // ==================== 3. SEAT TUBE, TELESCOPING SEATPOST & SADDLE ====================
  // Lower fixed seat tube
  pushTube('seat-tube', [tfRear(bbLocal), tfRear(seatClampLocal)], 4.0, palette.frameFill, 2.2)

  // Telescoping black seatpost slides down along seat tube axis during fold step 1
  const seatAxis = normalize(sub(seatClampLocal, bbLocal))
  const seatExtension = 34 * (1 - seatDrop * 0.84)
  const saddleBase = add(seatClampLocal, scale(seatAxis, seatExtension))
  pushTube('seatpost', [tfRear(seatClampLocal), tfRear(saddleBase)], 2.8, palette.darkFill, 2.0)

  // Minimalist rounded saddle (3D contour strip)
  const saddleNose = add(saddleBase, { x: 11.5, y: 2.5, z: 0 })
  const saddleRearL = add(saddleBase, { x: -11, y: 3.8, z: -5.5 })
  const saddleRearR = add(saddleBase, { x: -11, y: 3.8, z: 5.5 })
  const saddleMidL = add(saddleBase, { x: -1, y: 2.4, z: -3.8 })
  const saddleMidR = add(saddleBase, { x: -1, y: 2.4, z: 3.8 })
  const saddlePts2 = [saddleNose, saddleMidR, saddleRearR, saddleRearL, saddleMidL].map((p) =>
    project(tfRear(p)),
  )
  const saddleDepth = saddlePts2.reduce((s, p) => s + p.z, 0) / saddlePts2.length + 1.0
  elements.push({
    id: nextId('saddle'),
    depth: saddleDepth,
    kind: 'path',
    d:
      `M ${fmt(saddlePts2[0].x)} ${fmt(saddlePts2[0].y)} ` +
      `Q ${fmt(saddlePts2[1].x)} ${fmt(saddlePts2[1].y)} ${fmt(saddlePts2[2].x)} ${fmt(saddlePts2[2].y)} ` +
      `L ${fmt(saddlePts2[3].x)} ${fmt(saddlePts2[3].y)} ` +
      `Q ${fmt(saddlePts2[4].x)} ${fmt(saddlePts2[4].y)} ${fmt(saddlePts2[0].x)} ${fmt(saddlePts2[0].y)} Z`,
    fill: isWire ? 'none' : palette.darkFill,
    stroke: palette.ink,
    strokeWidth: 2.2,
  })

  // ==================== 4. ICONIC DOLPHIN ARCHED MAIN FRAME + ORANGE FOLDING CLASP ====================
  // Rear half of the dolphin arch (from seat cluster to central orange hinge)
  const rearArchPts: Vec3[] = [
    { x: -24, y: 41.5, z: 0 },
    { x: -15, y: 45.8, z: 0 },
    { x: -6, y: 47.6, z: 0 },
    { x: 1, y: 48.0, z: 0 },
  ].map(tfRear)
  pushTube('dolphin-rear', rearArchPts, 5.4, palette.frameFill, 2.35, 0.3)

  // Front half of the dolphin arch (pivots around hingeOrigin during fold step 3!)
  const frontArchPts: Vec3[] = [
    { x: 1, y: 48.0, z: 0 },
    { x: 12, y: 48.6, z: 0 },
    { x: 24, y: 49.4, z: 0 },
    { x: 35.5, y: 50.5, z: 0 },
  ].map(tfFrontFrame)
  pushTube('dolphin-front', frontArchPts, 5.4, palette.frameFill, 2.35, 0.35)

  // Iconic Dahon P10 Tangerine-Orange Central Folding Clasp (wraps cleanly around both sides of dolphin tube!)
  pushTube(
    'orange-clasp',
    [tfRear({ x: 1, y: 42.2, z: 0 }), tfRear({ x: 1, y: 53.6, z: 0 })],
    4.6,
    palette.accent,
    2.1,
    2.8,
  )

  // Headtube (part of front frame)
  pushTube('headtube', [tfFrontFrame(headBot), tfFrontFrame(headTop)], 4.5, palette.frameFill, 2.3, 0.5)

  // ==================== 5. FRONT STEERING ASSEMBLY (FORK + FRONT WHEEL + HANDLEPOST + HEADLIGHT) ====================
  const frontHubLocal: Vec3 = { x: 47, y: 25.5, z: 0 }
  pushWheel('front-wheel', frontHubLocal, 25.5, tfSteer)

  // Front fork legs (left and right blades at z = ±4.2)
  for (const side of [-1, 1]) {
    const zOff = side * 4.2
    pushTube(
      'front-fork',
      [
        tfSteer({ x: headBot.x + 1, y: headBot.y, z: zOff * 0.6 }),
        tfSteer({ x: frontHubLocal.x, y: frontHubLocal.y, z: zOff }),
      ],
      3.0,
      palette.frameFill,
      2.1,
      0.4,
    )
  }

  // Tall Dahon Folding Handlepost (hinges down during fold step 2!)
  const stemMid: Vec3 = { x: 30, y: 78, z: 0 }
  const stemTop: Vec3 = { x: 26.5, y: 97, z: 0 }
  pushTube('handlepost-lower', [tfSteer(headTop), tfSteer(stemJointLocal)], 3.8, palette.darkFill, 2.1, 0.6)
  pushTube('handlepost-upper', [tfStem(stemJointLocal), tfStem(stemTop)], 3.2, palette.darkFill, 2.2, 0.7)

  // Small folding lever collar on handlepost
  const stemMidW = tfStem(stemMid)
  const stemMid2 = project(stemMidW)
  elements.push({
    id: nextId('stem-collar'),
    depth: stemMid2.z + 1.0,
    kind: 'circle',
    cx: stemMid2.x,
    cy: stemMid2.y,
    r: 3.6,
    fill: isWire ? 'none' : palette.frameFill,
    stroke: palette.ink,
    strokeWidth: 1.7,
  })

  // T-Bar Handlebar + Matte Charcoal Grips
  const barInnerL: Vec3 = { x: stemTop.x, y: stemTop.y + 1, z: -14 }
  const barInnerR: Vec3 = { x: stemTop.x, y: stemTop.y + 1, z: 14 }
  const barOuterL: Vec3 = { x: stemTop.x - 1.5, y: stemTop.y + 1.5, z: -25 }
  const barOuterR: Vec3 = { x: stemTop.x - 1.5, y: stemTop.y + 1.5, z: 25 }

  pushTube('handlebar-center', [tfStem(barInnerL), tfStem(barInnerR)], 2.5, palette.darkFill, 2.1, 0.9)
  pushTube('grip-l', [tfStem(barInnerL), tfStem(barOuterL)], 3.5, palette.darkFill, 2.2, 1.0)
  pushTube('grip-r', [tfStem(barInnerR), tfStem(barOuterR)], 3.5, palette.darkFill, 2.2, 1.0)

  // Cute minimal bell on handlebar
  const bellPos = project(tfStem({ x: stemTop.x + 1.5, y: stemTop.y + 4.5, z: 9 }))
  elements.push({
    id: nextId('bell'),
    depth: bellPos.z + 1.3,
    kind: 'circle',
    cx: bellPos.x,
    cy: bellPos.y,
    r: 3.1,
    fill: isWire ? 'none' : palette.frameFill,
    stroke: palette.ink,
    strokeWidth: 1.6,
  })

  // ==================== 6. VINTAGE ROUND HEADLIGHT (STEERS WITH FRONT FORK!) ====================
  // Mounted prominently right in front of the headtube crown so it leads every turn!
  const lampMountLocal: Vec3 = { x: 37.5, y: 54.5, z: 0 }
  const lampRearLocal: Vec3 = { x: 41.5, y: 55.2, z: 0 }
  const lampFrontLocal: Vec3 = { x: 47.8, y: 55.5, z: 0 }

  // Small horizontal lamp bracket
  pushTube('lamp-bracket', [tfSteer(lampMountLocal), tfSteer(lampRearLocal)], 2.0, palette.darkFill, 1.8, 0.8)

  // Cylindrical retro lamp shell (dark housing)
  pushTube('lamp-body', [tfSteer(lampRearLocal), tfSteer(lampFrontLocal)], 7.4, palette.darkFill, 2.2, 1.2)

  // True 3D projected glowing circular glass lens on the front face of the headlight
  const lampFrontW = tfSteer(lampFrontLocal)
  const lampAimW = tfSteerDir({ x: 1, y: 0, z: 0 })
  const lampUpW = tfSteerDir({ x: 0, y: 1, z: 0 })
  const lampRightW = normalize(cross(lampAimW, lampUpW))

  const lensPts: Vec2[] = []
  const lensSegs = 20
  const lensR = 4.6
  for (let i = 0; i < lensSegs; i++) {
    const a = (i / lensSegs) * Math.PI * 2
    const pt = add(
      lampFrontW,
      add(scale(lampRightW, Math.cos(a) * lensR), scale(lampUpW, Math.sin(a) * lensR)),
    )
    lensPts.push(project(pt))
  }

  const lampCamDir = projectDir(lampAimW)
  const lampCenter2 = project(lampFrontW)
  const facingCamera = lampCamDir.z // > 0 means facing toward viewer

  // Always draw lens cleanly when not fully hidden behind housing
  if (facingCamera > -0.35) {
    elements.push({
      id: nextId('lamp-lens'),
      depth: lampCenter2.z + (facingCamera > 0 ? 2.2 : 0.6),
      kind: 'path',
      d:
        `M ${fmt(lensPts[0].x)} ${fmt(lensPts[0].y)} ` +
        lensPts
          .slice(1)
          .map((p) => `L ${fmt(p.x)} ${fmt(p.y)}`)
          .join(' ') +
        ' Z',
      fill: isWire ? 'none' : palette.lensGlow,
      stroke: palette.ink,
      strokeWidth: 2.0,
    })
  }

  // Sort all primitives strictly back-to-front by camera-space depth (true painter's order!)
  elements.sort((a, b) => a.depth - b.depth)

  // Compute exact 2D aiming vector for the headlight beam in SVG space (Y down!)
  const aim2Len = Math.hypot(lampCamDir.x, -lampCamDir.y) || 1
  const sideFactor = clamp(Math.hypot(lampCamDir.x, lampCamDir.y), 0, 1)

  return {
    elements,
    headlight: {
      x: lampCenter2.x,
      y: lampCenter2.y,
      aimX: lampCamDir.x / aim2Len,
      aimY: -lampCamDir.y / aim2Len,
      facingCamera,
      sideFactor,
    },
    joints: {
      hinge: project(tfRear({ x: 1, y: 48, z: 0 })),
      stemJoint: project(tfSteer(stemJointLocal)),
      seatClamp: project(tfRear(seatClampLocal)),
      frontHub: project(tfSteer(frontHubLocal)),
      rearHub: project(tfRear(rearHubLocal)),
    },
    stageMetrics: {
      seatDrop,
      stemFoldDeg: Math.round(stemFold * 162),
      frameFoldDeg: Math.round(frameFold * 172),
    },
  }
}

/** Serialize any DahonProjectedScene into a standalone downloadable clean .svg file */
export function serializeDahonSvg(
  scene: DahonProjectedScene,
  options: {
    width?: number
    height?: number
    background?: string
    showBeam?: boolean
  } = {},
): string {
  const { width = 800, height = 720, background = '#FFFFFF', showBeam = true } = options
  const hl = scene.headlight
  const beamLines: string[] = []

  if (showBeam && hl.sideFactor > 0.15) {
    const len = 110 + hl.sideFactor * 90
    const endX = hl.x + hl.aimX * len
    const endY = hl.y + hl.aimY * len
    const px = -hl.aimY
    const py = hl.aimX
    const nearW = 6
    const farW = 38 + hl.sideFactor * 26
    beamLines.push(
      `  <defs>`,
      `    <linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="${fmt(hl.x)}" y1="${fmt(hl.y)}" x2="${fmt(endX)}" y2="${fmt(endY)}">`,
      `      <stop offset="0%" stop-color="#FFD166" stop-opacity="0.45"/>`,
      `      <stop offset="100%" stop-color="#FFF5D6" stop-opacity="0"/>`,
      `    </linearGradient>`,
      `  </defs>`,
      `  <polygon points="${fmt(hl.x + px * nearW)},${fmt(hl.y + py * nearW)} ${fmt(endX + px * farW)},${fmt(endY + py * farW)} ${fmt(endX - px * farW)},${fmt(endY - py * farW)} ${fmt(hl.x - px * nearW)},${fmt(hl.y - py * nearW)}" fill="url(#beam)"/>`,
    )
  }

  const shapes = scene.elements.map((el) => {
    if (el.kind === 'path') {
      return `  <path d="${el.d}" fill="${el.fill ?? 'none'}" fill-rule="evenodd" stroke="${el.stroke ?? 'none'}" stroke-width="${el.strokeWidth ?? 2}" stroke-opacity="${el.strokeOpacity ?? 1}" stroke-linecap="round" stroke-linejoin="round"/>`
    }
    if (el.kind === 'line') {
      const dash = el.strokeDasharray ? ` stroke-dasharray="${el.strokeDasharray}"` : ''
      return `  <line x1="${fmt(el.x1 ?? 0)}" y1="${fmt(el.y1 ?? 0)}" x2="${fmt(el.x2 ?? 0)}" y2="${fmt(el.y2 ?? 0)}" stroke="${el.stroke ?? '#161618'}" stroke-width="${el.strokeWidth ?? 1.5}" stroke-linecap="round"${dash}/>`
    }
    if (el.kind === 'circle') {
      return `  <circle cx="${fmt(el.cx ?? 0)}" cy="${fmt(el.cy ?? 0)}" r="${fmt(el.r ?? 2)}" fill="${el.fill ?? 'none'}" stroke="${el.stroke ?? 'none'}" stroke-width="${el.strokeWidth ?? 1.5}"/>`
    }
    return ''
  })

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 400 360">`,
    background !== 'transparent' ? `  <rect width="400" height="360" fill="${background}"/>` : '',
    ...beamLines,
    ...shapes,
    `</svg>`,
  ]
    .filter(Boolean)
    .join('\n')
}
