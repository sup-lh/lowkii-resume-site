import * as THREE from 'three'

let cachedCottonBump: THREE.CanvasTexture | null = null
let cachedPaperBump: THREE.CanvasTexture | null = null

/**
 * Generates a tileable procedural woven cotton-board bump texture (0 external network calls!)
 * so grazing studio light reveals authentic tactile paper/linen grain across the B3-3 cover.
 */
export function getCottonBumpTexture(): THREE.CanvasTexture {
  if (cachedCottonBump) return cachedCottonBump
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(size, size)
  const data = img.data

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Subtle linen warp/weft crosshatch + organic recycled cotton flecks
      const warp = Math.sin(x * 0.85) * 14
      const weft = Math.sin(y * 0.85 + (x % 4 === 0 ? 1.2 : 0)) * 14
      const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
      const noise = (seed - Math.floor(seed) - 0.5) * 28
      const val = Math.max(0, Math.min(255, Math.round(128 + warp + weft + noise)))
      const idx = (y * size + x) * 4
      data[idx] = val
      data[idx + 1] = val
      data[idx + 2] = val
      data[idx + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3.5, 4.5)
  cachedCottonBump = tex
  return tex
}

export function getPaperFiberBumpTexture(): THREE.CanvasTexture {
  if (cachedPaperBump) return cachedPaperBump
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(size, size)
  const data = img.data

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const seed = Math.sin(x * 17.13 + y * 91.7) * 29483.12
      const fine = (seed - Math.floor(seed) - 0.5) * 34
      const val = Math.max(0, Math.min(255, Math.round(128 + fine)))
      const idx = (y * size + x) * 4
      data[idx] = val
      data[idx + 1] = val
      data[idx + 2] = val
      data[idx + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(2.5, 3.2)
  cachedPaperBump = tex
  return tex
}
