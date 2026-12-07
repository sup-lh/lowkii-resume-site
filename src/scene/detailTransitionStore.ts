/**
 * Zero-rerender GSAP-driven transition choreography store for entering & exiting /note/<slug>:
 *
 *  - Remembers whether user entered from 'stage' (big painting hero -> shrink 100%->58% + pad glides left)
 *    or 'shelf' ([ FULL CATALOGUE ] -> flanking books sink down + painting rises up + pad glides left)
 *  - Plays exact silky reverse animation when pressing ESC / clicking [ESC] TO HOME / [ESC] TO SHELF!
 */

import gsap from 'gsap'

export type DetailEntrySource = 'stage' | 'shelf'
export type DetailTransitionPhase = 'idle' | 'entering' | 'open' | 'exiting'

export interface DetailTransitionSnapshot {
  phase: DetailTransitionPhase
  source: DetailEntrySource
  progress: number // 0 = home/shelf, 1 = detail route fully settled
  anchorPadIndex: number
}

type Listener = (snap: DetailTransitionSnapshot) => void

const state: DetailTransitionSnapshot = {
  phase: 'idle',
  source: 'stage',
  progress: 0,
  anchorPadIndex: 0,
}

const listeners = new Set<Listener>()
let activeTween: gsap.core.Tween | null = null

function emit() {
  const snap: DetailTransitionSnapshot = { ...state }
  for (const fn of listeners) fn(snap)
}

export function getDetailTransition(): DetailTransitionSnapshot {
  return state
}

export function subscribeDetailTransition(fn: Listener): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function startDetailEnter(
  source: DetailEntrySource,
  anchorPadIndex: number,
  instant = false,
  onComplete?: () => void,
) {
  activeTween?.kill()
  state.source = source
  state.anchorPadIndex = anchorPadIndex

  if (instant) {
    state.phase = 'open'
    state.progress = 1
    emit()
    onComplete?.()
    return
  }

  state.phase = 'entering'
  state.progress = 0
  emit()

  activeTween = gsap.to(state, {
    progress: 1,
    duration: source === 'shelf' ? 0.76 : 0.66,
    ease: 'power3.inOut',
    onUpdate: emit,
    onComplete: () => {
      activeTween = null
      state.phase = 'open'
      state.progress = 1
      emit()
      onComplete?.()
    },
  })
}

export function startDetailExit(
  anchorPadIndex: number,
  instant = false,
  onComplete?: () => void,
) {
  activeTween?.kill()
  state.anchorPadIndex = anchorPadIndex

  if (instant) {
    state.phase = 'idle'
    state.progress = 0
    emit()
    onComplete?.()
    return
  }

  state.phase = 'exiting'
  emit()

  activeTween = gsap.to(state, {
    progress: 0,
    duration: state.source === 'shelf' ? 0.72 : 0.60,
    ease: 'power3.inOut',
    onUpdate: emit,
    onComplete: () => {
      activeTween = null
      state.phase = 'idle'
      state.progress = 0
      emit()
      onComplete?.()
    },
  })
}

export function resetDetailTransition() {
  activeTween?.kill()
  activeTween = null
  state.phase = 'idle'
  state.progress = 0
  emit()
}
