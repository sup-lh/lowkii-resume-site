import { useEffect, useRef } from 'react'

/**
 * Interactive WebGL1 14-Orb Metaball Liquid Inverse Field
 * Extracted & re-tokenized from ui-vault (`jed-bridges-metaball` / JedBridgesScene.tsx)
 *
 * Palette re-tokenized to our archival warm-bone paper (#FAF9F5), carved subtle serif LOWKII watermark,
 * terracotta liquid metaballs (#C46444), and instant obsidian-ink (#141413) inversion inside the fluid boundary.
 * Includes full Canvas2D fallback & click splash physics.
 */
interface SplashOrb {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  life: number
  maxLife: number
}

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

const FRAG_SRC = `
precision highp float;
varying vec2 vUv;

uniform vec2 uRes;
uniform sampler2D uTextTex;
uniform vec3 uOrbs[14];

void main() {
  vec2 fragPx = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);
  float textAlpha = texture2D(uTextTex, vec2(vUv.x, 1.0 - vUv.y)).a;

  // Warm archival paper #FAF9F5 with delicate carved bottom serif LOWKII watermark
  vec3 paper = vec3(0.980, 0.976, 0.961);
  vec3 carved = vec3(0.925, 0.916, 0.894);
  vec3 baseCol = mix(paper, carved, textAlpha * 0.9);

  // Smooth 14-orb metaball field
  float field = 0.0;
  for (int i = 0; i < 14; i++) {
    vec3 orb = uOrbs[i];
    if (orb.z > 0.5) {
      vec2 d = fragPx - orb.xy;
      float r2 = orb.z * orb.z;
      field += r2 / (dot(d, d) + 1.0);
    }
  }

  // Razor-sharp anti-aliased liquid boundary
  float mask = smoothstep(0.994, 1.006, field);

  // Inside terracotta #C46444 liquid blob -> razor-sharp obsidian #141413 inverted typography!
  vec3 terracotta = vec3(0.769, 0.392, 0.267);
  vec3 obsidian = vec3(0.078, 0.078, 0.075);
  vec3 liquidCol = mix(terracotta, obsidian, textAlpha);

  vec3 finalCol = mix(baseCol, liquidCol, mask);
  gl_FragColor = vec4(finalCol, 1.0);
}
`

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function renderWatermarkCanvas(width: number, height: number, dpr: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.floor(width * dpr))
  canvas.height = Math.max(1, Math.floor(height * dpr))
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.scale(dpr, dpr)

  const word = 'LOWKII'
  const targetWidth = width * 0.92
  const baseFontSize = Math.min(height * 0.34, width * 0.25)

  ctx.save()
  ctx.fillStyle = '#000000'
  ctx.textBaseline = 'alphabetic'
  ctx.font = `400 ${baseFontSize}px "Instrument Serif", Georgia, serif`

  const letters = word.split('')
  const kernOffsets = [0, -0.04, -0.03, -0.025, -0.02, -0.02]
  let totalW = 0
  const widths = letters.map((ch, idx) => {
    const w = ctx.measureText(ch).width
    const k = idx === 0 ? 0 : (kernOffsets[idx] ?? 0) * baseFontSize
    totalW += w + k
    return { ch, w, k }
  })

  const scaleX = targetWidth / Math.max(1, totalW)
  const scaleY = Math.min(1.18, (height * 0.32) / Math.max(1, baseFontSize * 0.72))
  const startX = (width - totalW * scaleX) / 2
  const baselineY = height - Math.max(76, height * 0.11)

  ctx.translate(startX, baselineY)
  ctx.scale(scaleX, scaleY)

  let penX = 0
  for (const item of widths) {
    penX += item.k
    ctx.fillText(item.ch, penX, 0)
    penX += item.w
  }
  ctx.restore()

  return canvas
}

export function JedMetaballCanvas({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef({
    x: 0.84,
    y: 0.22,
    tx: 0.84,
    ty: 0.22,
    vx: 0,
    vy: 0,
    active: false,
  })
  const splashesRef = useRef<SplashOrb[]>([])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let width = container.clientWidth || window.innerWidth
    let height = container.clientHeight || window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    canvas.width = Math.max(1, Math.floor(width * dpr))
    canvas.height = Math.max(1, Math.floor(height * dpr))

    const gl = canvas.getContext('webgl', { alpha: false, antialias: true })
    let rafId = 0
    let disposed = false

    const computeOrbs = (t: number, w: number, h: number): number[] => {
      const data = new Array<number>(14 * 3).fill(0)
      const scale = Math.min(w, h)
      const p = pointerRef.current

      // Smooth viscous pointer follow
      const prevX = p.x
      const prevY = p.y
      p.x += (p.tx - p.x) * 0.085
      p.y += (p.ty - p.y) * 0.085
      p.vx = (p.x - prevX) * w
      p.vy = (p.y - prevY) * h

      // Sculptural ambient corner anchors framing the clean center typography & top-right nav
      const anchors: [number, number, number][] = [
        [w * (0.97 + Math.sin(t * 0.42) * 0.016), h * (0.29 + Math.cos(t * 0.36) * 0.02), scale * 0.13],
        [w * (0.94 + Math.cos(t * 0.38) * 0.015), h * (0.40 + Math.sin(t * 0.33) * 0.018), scale * 0.09],
        [w * (0.07 + Math.sin(t * 0.35 + 1.2) * 0.022), h * (0.84 + Math.cos(t * 0.4) * 0.02), scale * 0.155],
        [w * (0.17 + Math.cos(t * 0.44) * 0.018), h * (0.92 + Math.sin(t * 0.31) * 0.015), scale * 0.11],
        [w * (0.91 + Math.sin(t * 0.3 + 2.4) * 0.02), h * (0.81 + Math.cos(t * 0.36) * 0.02), scale * 0.115],
      ]

      anchors.forEach(([ax, ay, ar], idx) => {
        data[idx * 3] = ax * dpr
        data[idx * 3 + 1] = ay * dpr
        data[idx * 3 + 2] = ar * dpr
      })

      // Interactive cursor-driven liquid cluster (3 coupled viscous orbs)
      const speed = Math.min(34, Math.hypot(p.vx, p.vy))
      const cursorR = scale * (p.active ? 0.082 + speed * 0.0006 : 0.064)
      const cx = p.x * w
      const cy = p.y * h

      data[5 * 3] = cx * dpr
      data[5 * 3 + 1] = cy * dpr
      data[5 * 3 + 2] = cursorR * dpr

      data[6 * 3] = (cx - p.vx * 1.9 + Math.cos(t * 1.4) * 18) * dpr
      data[6 * 3 + 1] = (cy - p.vy * 1.9 + Math.sin(t * 1.4) * 14) * dpr
      data[6 * 3 + 2] = cursorR * 0.66 * dpr

      data[7 * 3] = (cx - p.vx * 3.4 - Math.sin(t * 1.1) * 16) * dpr
      data[7 * 3 + 1] = (cy - p.vy * 3.4 + Math.cos(t * 1.2) * 16) * dpr
      data[7 * 3 + 2] = cursorR * 0.45 * dpr

      // Click splash droplets (slots 8..13)
      const activeSplashes: SplashOrb[] = []
      for (const s of splashesRef.current) {
        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.94
        s.vy *= 0.94
        s.life += 1
        if (s.life < s.maxLife) activeSplashes.push(s)
      }
      splashesRef.current = activeSplashes.slice(-6)
      splashesRef.current.forEach((s, idx) => {
        const slot = 8 + idx
        if (slot < 14) {
          const fade = Math.sin((1 - s.life / s.maxLife) * Math.PI * 0.5)
          data[slot * 3] = s.x * dpr
          data[slot * 3 + 1] = s.y * dpr
          data[slot * 3 + 2] = s.radius * fade * dpr
        }
      })

      return data
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointerRef.current.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
      pointerRef.current.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
      pointerRef.current.active = true
    }

    const onPointerDown = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const sx = e.clientX - rect.left
      const sy = e.clientY - rect.top
      for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 2 * i) / 4 + Math.random() * 0.8
        const spd = 3.2 + Math.random() * 4.2
        splashesRef.current.push({
          x: sx,
          y: sy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          radius: 26 + Math.random() * 24,
          life: 0,
          maxLife: 46 + Math.floor(Math.random() * 18),
        })
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC)
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
      const prog = gl.createProgram()
      if (vs && fs && prog) {
        gl.attachShader(prog, vs)
        gl.attachShader(prog, fs)
        gl.linkProgram(prog)
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          gl.useProgram(prog)

          const buf = gl.createBuffer()
          gl.bindBuffer(gl.ARRAY_BUFFER, buf)
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW,
          )
          const posLoc = gl.getAttribLocation(prog, 'aPos')
          gl.enableVertexAttribArray(posLoc)
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

          const tex = gl.createTexture()
          const uploadText = () => {
            const textCanvas = renderWatermarkCanvas(width, height, dpr)
            gl.activeTexture(gl.TEXTURE0)
            gl.bindTexture(gl.TEXTURE_2D, tex)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas)
          }
          uploadText()
          void document.fonts?.ready.then(() => {
            if (!disposed) uploadText()
          })

          const uRes = gl.getUniformLocation(prog, 'uRes')
          const uTextTex = gl.getUniformLocation(prog, 'uTextTex')
          const uOrbs = gl.getUniformLocation(prog, 'uOrbs')
          gl.uniform1i(uTextTex, 0)

          const onResize = () => {
            width = container.clientWidth || window.innerWidth
            height = container.clientHeight || window.innerHeight
            canvas.width = Math.max(1, Math.floor(width * dpr))
            canvas.height = Math.max(1, Math.floor(height * dpr))
            gl.viewport(0, 0, canvas.width, canvas.height)
            uploadText()
          }
          window.addEventListener('resize', onResize)
          gl.viewport(0, 0, canvas.width, canvas.height)

          const start = performance.now()
          const tick = (now: number) => {
            if (disposed) return
            const t = reduced ? 0 : (now - start) * 0.001
            gl.uniform2f(uRes, canvas.width, canvas.height)
            gl.uniform3fv(uOrbs, new Float32Array(computeOrbs(t, width, height)))
            gl.drawArrays(gl.TRIANGLES, 0, 6)
            if (!reduced) rafId = requestAnimationFrame(tick)
          }
          rafId = requestAnimationFrame(tick)

          return () => {
            disposed = true
            cancelAnimationFrame(rafId)
            window.removeEventListener('resize', onResize)
            window.removeEventListener('pointermove', onPointerMove)
            window.removeEventListener('pointerdown', onPointerDown)
          }
        }
      }
    }

    // Graceful Canvas2D Fallback
    const ctx2d = canvas.getContext('2d')
    const start = performance.now()
    const drawFallback = (now: number) => {
      if (disposed || !ctx2d) return
      const t = reduced ? 0 : (now - start) * 0.001
      ctx2d.fillStyle = '#FAF9F5'
      ctx2d.fillRect(0, 0, canvas.width, canvas.height)
      const orbs = computeOrbs(t, width, height)
      ctx2d.fillStyle = 'rgba(196, 100, 68, 0.86)'
      for (let i = 0; i < 14; i++) {
        const r = orbs[i * 3 + 2]
        if (r > 1) {
          ctx2d.beginPath()
          ctx2d.arc(orbs[i * 3], orbs[i * 3 + 1], r, 0, Math.PI * 2)
          ctx2d.fill()
        }
      }
      if (!reduced) rafId = requestAnimationFrame(drawFallback)
    }
    rafId = requestAnimationFrame(drawFallback)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [])

  return (
    <div ref={containerRef} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  )
}
