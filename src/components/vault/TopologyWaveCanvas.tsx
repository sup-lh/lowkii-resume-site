import { useEffect, useRef } from 'react'

/**
 * Obsidian & Champagne-Brass Concentric Wave Shader
 * Extracted & re-tokenized from ui-vault (`topology-laser-vortex` / TopologyZoomStage.tsx)
 * Runs on Beat 6 Obsidian finale (#18181A × #DFBF80) with subtle mouse-tracked ripples & Canvas2D fallback.
 */
const VERTEX_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 m = (u_mouse - 0.5) * vec2(0.18, 0.14);

  // Anchor ripple focus softly behind the right-side brass art plate
  vec2 center = vec2(0.28 * aspect, -0.02) + m * 0.6;
  vec2 q = (p - center) * vec2(1.0, 1.15);

  float angle = atan(q.y, q.x);
  float rRaw = length(q);
  float wobble = sin(angle * 2.0 + u_time * 0.45) * 0.012 + cos(angle * 3.0 - u_time * 0.35) * 0.008;
  float r = max(0.0001, rRaw + wobble * smoothstep(0.02, 0.32, rRaw));

  float wavePhase = r * 44.0 - u_time * 0.85;
  float wave = sin(wavePhase);
  float crest = smoothstep(0.76, 0.99, wave);

  // Obsidian charcoal base #18181A + delicate champagne-brass #DFBF80 topographic rings
  vec3 obsidian = vec3(0.094, 0.094, 0.102);
  vec3 charcoal = vec3(0.132, 0.128, 0.136);
  vec3 brass = vec3(0.875, 0.749, 0.502);

  float falloff = smoothstep(1.25, 0.08, rRaw);
  vec3 col = mix(obsidian, charcoal, smoothstep(-0.7, 0.7, wave) * 0.48 * falloff);
  col = mix(col, brass, crest * 0.165 * falloff);

  // Soft dark scrim behind left-side typography for crystal readability
  float leftScrim = smoothstep(0.68, 0.12, uv.x);
  col = mix(col, obsidian, leftScrim * 0.72);

  gl_FragColor = vec4(col, 1.0);
}
`

export function TopologyWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: 0.65, y: 0.5 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const gl = canvas.getContext('webgl', { antialias: true, powerPreference: 'high-performance' })
    let rafId = 0
    const startTime = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      if (gl) gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    if (gl) {
      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type)
        if (!shader) return null
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader)
          return null
        }
        return shader
      }
      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER)
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
      const program = gl.createProgram()
      if (vs && fs && program) {
        gl.attachShader(program, vs)
        gl.attachShader(program, fs)
        gl.linkProgram(program)
        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program)
          const buf = gl.createBuffer()
          gl.bindBuffer(gl.ARRAY_BUFFER, buf)
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW,
          )
          const posLoc = gl.getAttribLocation(program, 'a_pos')
          gl.enableVertexAttribArray(posLoc)
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

          const uRes = gl.getUniformLocation(program, 'u_res')
          const uTime = gl.getUniformLocation(program, 'u_time')
          const uMouse = gl.getUniformLocation(program, 'u_mouse')

          const renderGl = (now: number) => {
            const t = reduced ? 0 : (now - startTime) * 0.001
            gl.uniform2f(uRes, canvas.width, canvas.height)
            gl.uniform1f(uTime, t)
            gl.uniform2f(uMouse, mouseRef.current.x, 1.0 - mouseRef.current.y)
            gl.drawArrays(gl.TRIANGLES, 0, 6)
            if (!reduced) rafId = requestAnimationFrame(renderGl)
          }
          rafId = requestAnimationFrame(renderGl)
          return () => {
            cancelAnimationFrame(rafId)
            window.removeEventListener('resize', resize)
            window.removeEventListener('pointermove', onPointerMove)
          }
        }
      }
    }

    // Canvas2D Fallback
    const ctx = canvas.getContext('2d')
    const render2d = (now: number) => {
      if (!ctx) return
      const t = reduced ? 0 : (now - startTime) * 0.001
      ctx.fillStyle = '#18181A'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      const cx = canvas.width * 0.72
      const cy = canvas.height * 0.5
      for (let i = 1; i <= 14; i++) {
        const r = ((i * 48 + t * 22) % 680) + 12
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(223, 191, 128, ${Math.max(0, 0.14 - r / 5200)})`
        ctx.lineWidth = 1.2
        ctx.stroke()
      }
      if (!reduced) rafId = requestAnimationFrame(render2d)
    }
    rafId = requestAnimationFrame(render2d)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 block w-full h-full" />
}
