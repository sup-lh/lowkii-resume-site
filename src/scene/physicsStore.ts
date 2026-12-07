import initialPhysics from '../../presets/physics.locked.json'
import initialLighting from '../../presets/lighting.locked.json'

export type PhysicsPreset = typeof initialPhysics
export type LightingPreset = typeof initialLighting

function cloneJson<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T
}

let currentPhysics: PhysicsPreset = cloneJson(initialPhysics)
const listeners = new Set<() => void>()

export function getPhysicsPreset(): PhysicsPreset {
  return currentPhysics
}

export function getLightingPreset(): LightingPreset {
  return initialLighting
}

export function subscribePhysics(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function notifyPhysicsChange(): void {
  for (const fn of listeners) {
    fn()
  }
}

export function resetPhysicsPreset(): PhysicsPreset {
  currentPhysics = cloneJson(initialPhysics)
  notifyPhysicsChange()
  return currentPhysics
}

export function serializeLockedPhysics(): string {
  const payload = {
    ...cloneJson(currentPhysics),
    _locked: true,
    _note: 'Locked by AD/TD via Tweakpane in Phase 2',
  }
  return JSON.stringify(payload, null, 2) + '\n'
}
