import { useEffect, useRef, useState } from 'react'

/**
 * MagneticCursor
 * KVART / Geode-inspired ultra-subtle desktop cursor ring.
 * Reads `data-cursor="OPEN"` / `"PLAY"` / `"VIEW"` attributes on hovered elements.
 * Zero React rerenders during pointer movement (transforms updated via rAF).
 */
export function MagneticCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null)
  const dotRef = useRef<HTMLDivElement | null>(null)
  const [label, setLabel] = useState<string>('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)')
    if (!mq.matches) return

    const pos = { tx: -100, ty: -100, x: -100, y: -100 }
    let shown = false
    let currentLabel = ''

    const onMove = (e: PointerEvent) => {
      pos.tx = e.clientX
      pos.ty = e.clientY
      if (!shown) {
        pos.x = e.clientX
        pos.y = e.clientY
        shown = true
        setVisible(true)
      }
      const target = e.target as HTMLElement | null
      const cursorEl = target?.closest?.('[data-cursor]') as HTMLElement | null
      const nextLabel = cursorEl?.getAttribute('data-cursor') ?? ''
      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel
        setLabel(nextLabel)
      }
    }

    const onLeave = () => {
      shown = false
      setVisible(false)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    let rafId = 0
    const tick = () => {
      rafId = requestAnimationFrame(tick)
      pos.x += (pos.tx - pos.x) * 0.16
      pos.y += (pos.ty - pos.y) * 0.16
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.tx}px, ${pos.ty}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
      }
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  if (!visible) return null

  const expanded = Boolean(label)

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#D45B33] transition-opacity duration-150"
        style={{ opacity: expanded ? 0 : 0.9 }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ease-out"
        style={{
          width: expanded ? 68 : 30,
          height: expanded ? 68 : 30,
          border: expanded ? '1px solid rgba(212, 91, 51, 0.85)' : '1px solid rgba(212, 91, 51, 0.45)',
          backgroundColor: expanded ? 'rgba(212, 91, 51, 0.92)' : 'transparent',
          backdropFilter: expanded ? 'blur(4px)' : undefined,
        }}
      >
        {expanded ? (
          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#FAF8F4]">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  )
}
