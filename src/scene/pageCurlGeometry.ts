import * as THREE from 'three'
import { TWINRING_PAD_SPEC } from '../../spec/scene-contract'

const SHEET_W = TWINRING_PAD_SPEC.vellumWidth
const SHEET_H = TWINRING_PAD_SPEC.vellumHeight
const LEFT_OFFSET = 0.0065

export interface CurlableSheetHandle {
  mesh: THREE.Mesh
  basePositions: Float32Array
  baseZ: number
  lastProgress: number
  lastStrength: number
}

/**
 * Capture pristine rest-pose vertex coordinates of a Blender 24x16 vellum sheet mesh
 * (glTF Y-up: X = width from twin-ring spine, Y = height, Z = normal toward front viewer).
 */
export function createCurlableSheetHandle(mesh: THREE.Mesh): CurlableSheetHandle {
  // Clone geometry so each pad & sheet deforms independently without mutating cached GLB
  const geo = mesh.geometry.clone()
  mesh.geometry = geo
  const posAttr = geo.attributes.position as THREE.BufferAttribute
  const basePositions = new Float32Array(posAttr.array as Float32Array)
  return {
    mesh,
    basePositions,
    baseZ: mesh.position.z,
    lastProgress: -1,
    lastStrength: -1,
  }
}

/**
 * Apply physically anchored twin-ring page-turn & organic diagonal paper curl!
 * - progress = 0.0 -> sheet rests flat on right side (+X)
 * - progress = 0.5 -> sheet arcs gracefully overhead with diagonal corner lag (zero ring clipping!)
 * - progress = 1.0 -> sheet rests flat on left side (-X)
 */
export function updateSheetCurl(
  handle: CurlableSheetHandle,
  progress: number,
  curlStrength: number,
  sheetStackIndex: number,
  totalSheets: number,
): void {
  const p = Math.max(0, Math.min(1, progress))
  const s = Math.max(0, Math.min(0.8, curlStrength))
  if (
    Math.abs(p - handle.lastProgress) < 0.0004 &&
    Math.abs(s - handle.lastStrength) < 0.0004
  ) {
    return
  }
  handle.lastProgress = p
  handle.lastStrength = s

  const geo = handle.mesh.geometry
  const posAttr = geo.attributes.position as THREE.BufferAttribute
  const arr = posAttr.array as Float32Array
  const base = handle.basePositions

  // Smooth S-curve angular sweep around the twin-ring axis (0 -> -PI around +Y)
  // Note: in Three.js Y-up, rotating (+X) toward viewer (+Z) then to (-X) is NEGATIVE angle around +Y:
  //   x' = x * cos(a) + z * sin(a)  -> for a = -PI/2: sin(-PI/2) = -1 -> WAIT! Check right-hand rule!
  // Let's verify explicitly:
  //   For angle phi in [0, PI]:
  //     x_rot = r * cos(phi)   (phi=0 -> +r right, phi=PI/2 -> 0 center, phi=PI -> -r left!)
  //     z_rot = r * sin(phi)   (phi=0 -> 0 flat,   phi=PI/2 -> +r TOWARD VIEWER/UP, phi=PI -> 0 flat!)
  // Exact and sign-bug-proof!
  const basePhi = p * Math.PI
  const archEnv = Math.sin(p * Math.PI) // 0 at rest ends, 1.0 at mid-turn!

  // Clean Z-stacking separation so sheets never z-fight on either right (p=0) or left (p=1)
  const rightStackZ = (totalSheets - sheetStackIndex) * 0.0011
  const leftStackZ = (sheetStackIndex + 1) * 0.0011
  const restZOffset = rightStackZ * (1 - p) + leftStackZ * p

  for (let i = 0; i < base.length; i += 3) {
    const x0 = base[i]
    const y0 = base[i + 1]
    const z0 = base[i + 2]

    // u: 0 at twin-ring binding edge, 1 at outer right edge
    const u = Math.max(0, Math.min(1, (x0 - LEFT_OFFSET) / SHEET_W))
    // v: 0 at bottom edge, 1 at top edge (diagonal corner bias lifts upper/lower edge naturally)
    const v = Math.max(0, Math.min(1, (y0 + SHEET_H * 0.5) / SHEET_H))

    // Angular lag increases quadratically with distance from spine -> genuine paper curl arc!
    const diagonalBias = 0.72 + 0.28 * (1 - v)
    const lagAngle = -archEnv * s * 1.15 * Math.pow(u, 1.55) * diagonalBias
    const phi = Math.max(0, Math.min(Math.PI, basePhi + lagAngle))

    // Gentle outward billow perpendicular to sheet plane during mid-turn
    const billow = archEnv * s * 0.028 * Math.sin(u * Math.PI) * (0.7 + 0.3 * v)

    // Keep spine edge (u=0) anchored cleanly at radius LEFT_OFFSET around the brass rings
    const r = x0
    const nx = r * Math.cos(phi) - (z0 + billow) * Math.sin(phi)
    const nz = r * Math.sin(phi) + (z0 + billow) * Math.cos(phi) + restZOffset

    // Subtle organic vertical lift at outer edge during mid-turn
    const ny = y0 + archEnv * s * 0.008 * Math.pow(u, 2) * (v - 0.5)

    arr[i] = nx
    arr[i + 1] = ny
    arr[i + 2] = nz
  }

  posAttr.needsUpdate = true
  geo.computeVertexNormals()
}
