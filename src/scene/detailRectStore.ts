/**
 * Lightweight zero-rerender DOM registry bridging each book chapter's Band-1 painting element
 * inside the scrollable /note/<slug> Detail Route to its 3D TwinRingPadUnit in useFrame!
 */

const paintingEls = new Map<number, HTMLElement | null>()

export function registerDetailPaintingEl(index: number, el: HTMLElement | null) {
  if (el) paintingEls.set(index, el)
  else paintingEls.delete(index)
}

export function getDetailPaintingRect(index: number): DOMRect | null {
  const el = paintingEls.get(index)
  if (!el) return null
  return el.getBoundingClientRect()
}
