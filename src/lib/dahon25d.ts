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
  /** Whole-bike yaw in degrees (0 = side profile facing right, -90 = facing viewer, -132 = calm front-left 3/4) */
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
  frameFill: '#FFFFFF',
  tireFill: '#FFFFFF',
  darkFill: '#232325',
  accent: '#FF6B1A',
  spoke: 'rgba(22,22,24,0.22)',
  lensGlow: '#FFE17D',
  lensCore: '#FFFDF4',
}

export const LIGHT_MONO_PALETTE: DahonPalette = {
  ink: '#161618',
  paper: '#FFFFFF',
  frameFill: '#FFFFFF',
  tireFill: '#FFFFFF',
  darkFill: '#FFFFFF',
  accent: '#161618',
  spoke: 'rgba(22,22,24,0.20)',
  lensGlow: '#FFF4C2',
  lensCore: '#FFFFFF',
}

export const DARK_GALLERY_PALETTE: DahonPalette = {
  ink: '#F2F1EC',
  paper: '#111214',
  frameFill: '#111214',
  tireFill: '#111214',
  darkFill: '#1D1F24',
  accent: '#FF6B1A',
  spoke: 'rgba(242,241,236,0.22)',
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
 * Ultra-clean minimalist Japanese editorial line-art (简笔画) 2.5D projection of a Dahon P10.
 * Distilled strictly to the 5 iconic Dahon P10 features:
 * 1. Arched dolphin main tube  2. Orange folding clasp  3. Two airy 20" wheels w/ orange hubs
 * 4. Tall folding handlepost + T-bar + saddle  5. Vintage round front headlight
 */
export function buildDahonSvgScene(
  pose: DahonPose,
  palette: DahonPalette = LIGHT_EDITORIAL_PALETTE,
): DahonProjectedScene {
  const yawRad = pose.yawDeg * DEG
  const pitchRad = (pose.pitchDeg ?? 7) * DEG
  const steerRad = pose.steerDeg * DEG
  const fold = clamp(pose.foldProgress, 0, 1)
  const wheelSpinRad = (pose.wheelSpinDeg ?? 0) * DEG

  // Three mechanical Dahon P10 folding beats
  const seatDrop = smoothstep(0.0, 0.3, fold)
  const stemFold = smoothstep(0.28, 0.62, fold)
  const frameFold = smoothstep(0.58, 1.0, fold)

  const stemFoldRad = stemFold * 162 * DEG
  const frameFoldRad = frameFold * 172 * DEG

  const hingeOrigin: Vec3 = { x: 1, y: 47.5, z: -4.8 }
  const hingeAxis: Vec3 = { x: 0, y: 1, z: 0 }

  const headBot: Vec3 = { x: 37.5, y: 43, z: 0 }
  const headTop: Vec3 = { x: 33.5, y: 57, z: 0 }
  const steerAxis = normalize(sub(headTop, headBot))

  const stemJointLocal: Vec3 = { x: 33, y: 59.5, z: 0 }
  const stemFoldAxis = normalize({ x: 0.25, y: 0.05, z: 0.96 })

  const centerShiftX = frameFold * 20
  const centerShiftZ = frameFold * 8

  const cosY = Math.cos(yawRad)
  const sinY = Math.sin(yawRad)
  const cosP = Math.cos(pitchRad)
  const sinP = Math.sin(pitchRad)

  const cameraDist = 420
  const focal = 855
  const cx = 200
  const cy = 294

  const toCamera = (pWorld: Vec3): Vec3 => {
    const px = pWorld.x + centerShiftX
    const py = pWorld.y - 45
    const pz = pWorld.z + centerShiftZ

    const rx = px * cosY + pz * sinY
    const rz = -px * sinY + pz * cosY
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

  const tfRear = (p: Vec3): Vec3 => p
  const tfFrontFrame = (p: Vec3): Vec3 =>
    rotateAroundAxis(p, hingeOrigin, hingeAxis, frameFoldRad)
  const tfSteer = (p: Vec3): Vec3 =>
    tfFrontFrame(rotateAroundAxis(p, headBot, steerAxis, -steerRad))
  const tfStem = (p: Vec3): Vec3 =>
    tfSteer(rotateAroundAxis(p, stemJointLocal, stemFoldAxis, stemFoldRad))
  const tfSteerDir = (d: Vec3): Vec3 =>
    rotateDir(rotateDir(d, steerAxis, -steerRad), hingeAxis, frameFoldRad)

  const elements: DahonSvgElement[] = []
  let seq = 0
  const nextId = (prefix: string) => `${prefix}-${seq++}`
  const isWire = Boolean(palette.wireframe)

  /** Minimalist uniform pen-weight ribbon/capsule with paper occlusion fill */
  const pushTube = (
    idPrefix: string,
    pts3: Vec3[],
    radiusPx: number,
    fillColor: string,
    strokeWidth = 2.3,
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
    const parts = [`M ${fmt(leftSide[0].x)} ${fmt(leftSide[0].y)}`]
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

  /** Clean single pen stroke line (like a Muji 0.5mm gel pen drawing) */
  const pushLine = (
    idPrefix: string,
    a3: Vec3,
    b3: Vec3,
    strokeColor: string,
    strokeWidth: number,
    depthBias = 0,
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
    })
  }

  /** Airy minimalist 简笔画 wheel: crisp double outline ring + only 4 whisper-thin spokes + orange hub dot */
  const pushWheel = (
    idPrefix: string,
    centerLocal: Vec3,
    radius: number,
    tf: (p: Vec3) => Vec3,
  ) => {
    const segs = 32
    const outerPts: Vec2[] = []
    const innerPts: Vec2[] = []
    const innerR = radius - 3.6

    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2
      outerPts.push(
        project(
          tf({
            x: centerLocal.x + Math.cos(a) * radius,
            y: centerLocal.y + Math.sin(a) * radius,
            z: centerLocal.z,
          }),
        ),
      )
      innerPts.push(
        project(
          tf({
            x: centerLocal.x + Math.cos(a) * innerR,
            y: centerLocal.y + Math.sin(a) * innerR,
            z: centerLocal.z,
          }),
        ),
      )
    }

    const center2 = project(tf(centerLocal))

    // Just 4 airy minimalist spokes (clean cross / diamond rhythm, zero visual clutter)
    for (let s = 0; s < 4; s++) {
      const a = wheelSpinRad + (s / 4) * Math.PI * 2 + Math.PI / 4
      const rimPt = tf({
        x: centerLocal.x + Math.cos(a) * innerR,
        y: centerLocal.y + Math.sin(a) * innerR,
        z: centerLocal.z,
      })
      pushLine(`${idPrefix}-spoke`, tf(centerLocal), rimPt, palette.spoke, 1.15, -0.4)
    }

    const buildLoop = (pts: Vec2[]) =>
      `M ${fmt(pts[0].x)} ${fmt(pts[0].y)} ` +
      pts
        .slice(1)
        .map((p) => `L ${fmt(p.x)} ${fmt(p.y)}`)
        .join(' ') +
      ' Z'

    // Clean airy paper-filled tire ring with crisp charcoal pen outline (matching Noritake/MUJI line art!)
    const tirePath = `${buildLoop(outerPts)} ${buildLoop([...innerPts].reverse())}`
    elements.push({
      id: nextId(`${idPrefix}-tire`),
      depth: center2.z,
      kind: 'path',
      d: tirePath,
      fill: isWire ? 'none' : palette.tireFill,
      stroke: palette.ink,
      strokeWidth: 2.35,
    })

    // Subtle edge-on tread thickness when wheel turns near edge-on
    const wheelNormal = projectDir(
      sub(tf({ x: centerLocal.x, y: centerLocal.y, z: centerLocal.z + 1 }), tf(centerLocal)),
    )
    const edgeOn = Math.max(0, 1 - Math.abs(wheelNormal.z) * 2.2)
    if (edgeOn > 0.08) {
      const topW = tf({ x: centerLocal.x, y: centerLocal.y + radius, z: centerLocal.z })
      const botW = tf({ x: centerLocal.x, y: centerLocal.y - radius, z: centerLocal.z })
      pushTube(`${idPrefix}-tread`, [topW, botW], 2.0 + edgeOn * 2.5, palette.tireFill, 2.2, 0.2)
    }

    // Minimalist signature Dahon P10 orange hub circle
    elements.push({
      id: nextId(`${idPrefix}-hub`),
      depth: center2.z + 2.0,
      kind: 'circle',
      cx: center2.x,
      cy: center2.y,
      r: 5.4,
      fill: isWire ? 'none' : palette.accent,
      stroke: palette.ink,
      strokeWidth: 2.0,
    })
  }

  // ==================== 1. REAR WHEEL & SINGLE CLEAN REAR TRIANGLE ====================
  const rearHubLocal: Vec3 = { x: -45, y: 25.5, z: 0 }
  const bbLocal: Vec3 = { x: -12, y: 24.5, z: 0 }
  const seatClusterLocal: Vec3 = { x: -23, y: 44, z: 0 }
  const seatClampLocal: Vec3 = { x: -26, y: 49.5, z: 0 }

  pushWheel('rear-wheel', rearHubLocal, 25.5, tfRear)

  // Clean single-line minimalist rear stays (zero noisy double-tube overlap!)
  pushLine('chainstay', tfRear(bbLocal), tfRear(rearHubLocal), palette.ink, 2.35, 0.1)
  pushLine('seatstay', tfRear(seatClusterLocal), tfRear(rearHubLocal), palette.ink, 2.35, 0.1)

  // Minimalist crank circle + single clean pedal stroke
  const crCenter = project(tfRear({ ...bbLocal, z: 2 }))
  elements.push({
    id: nextId('crank-ring'),
    depth: crCenter.z + 0.8,
    kind: 'circle',
    cx: crCenter.x,
    cy: crCenter.y,
    r: 7.2,
    fill: isWire ? 'none' : palette.paper,
    stroke: palette.ink,
    strokeWidth: 2.1,
  })
  const pedalPt = tfRear({ x: bbLocal.x + 10.5, y: bbLocal.y - 4.5, z: 3.5 })
  pushLine('crank-arm', tfRear({ ...bbLocal, z: 2.5 }), pedalPt, palette.ink, 2.2, 1.0)
  pushLine(
    'pedal',
    add(pedalPt, { x: -3.2, y: 0, z: 0 }),
    add(pedalPt, { x: 3.2, y: 0, z: 0 }),
    palette.ink,
    2.8,
    1.1,
  )

  // Simple kickstand when folding
  if (frameFold > 0.25) {
    const standTop = tfRear({ x: bbLocal.x - 5, y: bbLocal.y - 2, z: -2 })
    const standTip = tfRear({ x: bbLocal.x - 16, y: 2, z: -6 })
    pushLine('kickstand', standTop, standTip, palette.ink, 2.2, -0.2)
  }

  // ==================== 2. SEAT TUBE, SEATPOST & MINIMALIST SADDLE ====================
  pushLine('seat-tube', tfRear(bbLocal), tfRear(seatClampLocal), palette.ink, 2.6, 0.2)

  const seatAxis = normalize(sub(seatClampLocal, bbLocal))
  const seatExtension = 32 * (1 - seatDrop * 0.84)
  const saddleBase = add(seatClampLocal, scale(seatAxis, seatExtension))
  pushLine('seatpost', tfRear(seatClampLocal), tfRear(saddleBase), palette.ink, 2.5, 0.3)

  // Clean minimalist rounded pill saddle
  pushTube(
    'saddle',
    [
      tfRear(add(saddleBase, { x: -9.5, y: 2.6, z: 0 })),
      tfRear(add(saddleBase, { x: 10.5, y: 2.0, z: 0 })),
    ],
    3.6,
    palette.darkFill,
    2.2,
    1.0,
  )

  // ==================== 3. ICONIC DOLPHIN ARCHED MAIN FRAME + ORANGE CLASP ====================
  const rearArchPts: Vec3[] = [
    { x: -23, y: 41.5, z: 0 },
    { x: -14, y: 45.8, z: 0 },
    { x: -5, y: 47.6, z: 0 },
    { x: 1, y: 48.0, z: 0 },
  ].map(tfRear)
  pushTube('dolphin-rear', rearArchPts, 4.8, palette.frameFill, 2.35, 0.4)

  const frontArchPts: Vec3[] = [
    { x: 1, y: 48.0, z: 0 },
    { x: 12, y: 48.6, z: 0 },
    { x: 24, y: 49.4, z: 0 },
    { x: 35.5, y: 50.2, z: 0 },
  ].map(tfFrontFrame)
  pushTube('dolphin-front', frontArchPts, 4.8, palette.frameFill, 2.35, 0.45)

  // Signature Dahon P10 orange central folding clasp
  pushTube(
    'orange-clasp',
    [tfRear({ x: 1, y: 42.6, z: 0 }), tfRear({ x: 1, y: 53.4, z: 0 })],
    4.2,
    palette.accent,
    2.1,
    2.6,
  )

  // Clean headtube
  pushTube('headtube', [tfFrontFrame(headBot), tfFrontFrame(headTop)], 3.8, palette.frameFill, 2.25, 0.55)

  // ==================== 4. FRONT STEERING ASSEMBLY (FORK + FRONT WHEEL + HANDLEPOST + HEADLIGHT) ====================
  const frontHubLocal: Vec3 = { x: 46, y: 25.5, z: 0 }
  pushWheel('front-wheel', frontHubLocal, 25.5, tfSteer)

  // Single clean front fork stroke (matches minimalist rear stays!)
  pushLine(
    'front-fork',
    tfSteer({ x: headBot.x + 1, y: headBot.y, z: 0 }),
    tfSteer(frontHubLocal),
    palette.ink,
    2.6,
    0.5,
  )

  // Tall Dahon folding handlepost (clean bold stroke!)
  const stemTop: Vec3 = { x: 26.5, y: 95, z: 0 }
  pushLine('handlepost-lower', tfSteer(headTop), tfSteer(stemJointLocal), palette.ink, 3.0, 0.6)
  pushLine('handlepost-upper', tfStem(stemJointLocal), tfStem(stemTop), palette.ink, 2.8, 0.7)

  // Clean minimalist T-bar handlebar with rounded grips
  const barL: Vec3 = { x: stemTop.x - 1, y: stemTop.y + 1, z: -22 }
  const barR: Vec3 = { x: stemTop.x - 1, y: stemTop.y + 1, z: 22 }
  pushLine('handlebar', tfStem(barL), tfStem(barR), palette.ink, 2.6, 0.9)
  pushTube(
    'grip-l',
    [tfStem({ x: stemTop.x - 0.6, y: stemTop.y + 1, z: -13 }), tfStem(barL)],
    2.8,
    palette.darkFill,
    2.0,
    1.0,
  )
  pushTube(
    'grip-r',
    [tfStem({ x: stemTop.x - 0.6, y: stemTop.y + 1, z: 13 }), tfStem(barR)],
    2.8,
    palette.darkFill,
    2.0,
    1.0,
  )

  // ==================== 5. VINTAGE ROUND HEADLIGHT (STEERS WITH HANDLEBAR!) ====================
  const lampRearLocal: Vec3 = { x: 40.5, y: 55.0, z: 0 }
  const lampFrontLocal: Vec3 = { x: 47.0, y: 55.4, z: 0 }

  pushTube('lamp-body', [tfSteer(lampRearLocal), tfSteer(lampFrontLocal)], 6.8, palette.darkFill, 2.2, 1.3)

  const lampFrontW = tfSteer(lampFrontLocal)
  const lampAimW = tfSteerDir({ x: 1, y: 0, z: 0 })
  const lampUpW = tfSteerDir({ x: 0, y: 1, z: 0 })
  const lampRightW = normalize(cross(lampAimW, lampUpW))

  const lensPts: Vec2[] = []
  const lensSegs = 20
  const lensR = 4.4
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
  const facingCamera = lampCamDir.z

  if (facingCamera > -0.35) {
    elements.push({
      id: nextId('lamp-lens'),
      depth: lampCenter2.z + (facingCamera > 0 ? 2.4 : 0.7),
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

  elements.sort((a, b) => a.depth - b.depth)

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
    const len = 105 + hl.sideFactor * 85
    const endX = hl.x + hl.aimX * len
    const endY = hl.y + hl.aimY * len
    const px = -hl.aimY
    const py = hl.aimX
    const nearW = 5.5
    const farW = 36 + hl.sideFactor * 24
    beamLines.push(
      `  <defs>`,
      `    <linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="${fmt(hl.x)}" y1="${fmt(hl.y)}" x2="${fmt(endX)}" y2="${fmt(endY)}">`,
      `      <stop offset="0%" stop-color="#FFD166" stop-opacity="0.42"/>`,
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
