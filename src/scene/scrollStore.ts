/**
 * Lenis-Grade Dual-Track Curved Damping Scroll Store:
 *
 *  - raw:    exact native browser scroll progress (0..6)
 *  - bg:     velvety exponential curved damping for the DOM oil paintings (bgK = 6.8)
 *            so even stepped mouse wheels & flicks glide with cohesive luxury inertia!
 *  - ribbon: smooth horizontal serif title ribbon tracking (ribbonK = 7.5)
 *  - hero:   heavier 2nd-order damped physical spring (omega = 3.9, zeta = 0.92)
 *            so slow scroll stays harmoniously paired, while fast flicks produce
 *            unmistakable weighty lag & aerodynamic 3D whip behind the gliding paintings!
 */

export const MAX_SCROLL_PROGRESS = 6.0

export interface ScrollPhysicsSnapshot {
  raw: number
  bg: number
  hero: number
  ribbon: number
  velocity: number
  lag: number
}

type ProgressListener = (snap: ScrollPhysicsSnapshot) => void
type NavigatorFn = (progress: number, instant?: boolean) => void

const state = {
  raw: 0,
  bg: 0,
  hero: 0,
  heroVel: 0,
  ribbon: 0,
  snapped: false,
}

const listeners = new Set<ProgressListener>()
let navigatorFn: NavigatorFn | null = null

export function clampProgress(p: number): number {
  return Math.max(0, Math.min(MAX_SCROLL_PROGRESS, p))
}

export function setTargetScrollProgress(p: number) {
  state.raw = clampProgress(p)
  state.snapped = false
}

export function snapScrollProgress(p: number) {
  const clamped = clampProgress(p)
  state.raw = clamped
  state.bg = clamped
  state.hero = clamped
  state.heroVel = 0
  state.ribbon = clamped
  state.snapped = true
  emitSnapshot()
}

function makeSnapshot(): ScrollPhysicsSnapshot {
  return {
    raw: state.raw,
    bg: state.bg,
    hero: state.hero,
    ribbon: state.ribbon,
    velocity: state.heroVel,
    lag: state.bg - state.hero,
  }
}

function emitSnapshot() {
  const snap = makeSnapshot()
  for (const fn of listeners) fn(snap)
}

export function stepScrollProgress(deltaSec: number): ScrollPhysicsSnapshot {
  if (!state.snapped) {
    const dt = Math.min(0.05, Math.max(0.001, deltaSec))

    // 1. Lenis-grade velvety curved damping for DOM oil paintings & top serif ribbon
    const bgK = 1 - Math.exp(-dt * 6.8)
    state.bg += (state.raw - state.bg) * bgK

    const ribbonK = 1 - Math.exp(-dt * 7.6)
    state.ribbon += (state.raw - state.ribbon) * ribbonK

    // 2. Weightier 2nd-order curved spring for 3D Twin-Ring Pads (noticeable cinematic lag on fast flicks!)
    const omega = 3.9
    const zeta = 0.92
    const stiffness = omega * omega
    const damping = 2 * zeta * omega

    const displacement = state.raw - state.hero
    const accel = displacement * stiffness - state.heroVel * damping
    state.heroVel += accel * dt
    state.hero += state.heroVel * dt

    if (Math.abs(displacement) < 0.0004 && Math.abs(state.heroVel) < 0.0006) {
      state.hero = state.raw
      state.heroVel = 0
    }
    if (Math.abs(state.raw - state.bg) < 0.0003) state.bg = state.raw
    if (Math.abs(state.raw - state.ribbon) < 0.0003) state.ribbon = state.raw
  }

  const snap = makeSnapshot()
  for (const fn of listeners) fn(snap)
  return snap
}

export function getScrollProgress(): ScrollPhysicsSnapshot {
  return makeSnapshot()
}

export function subscribeScroll(fn: ProgressListener): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function registerScrollNavigator(fn: NavigatorFn | null) {
  navigatorFn = fn
}

export function scrollToProgress(progress: number, instant = false) {
  const clamped = clampProgress(progress)
  if (navigatorFn) {
    navigatorFn(clamped, instant)
  } else if (instant) {
    snapScrollProgress(clamped)
  } else {
    setTargetScrollProgress(clamped)
  }
}
