import { useEffect, useState } from 'react'

/**
 * Far-left vertical scroll progress rail matching oiloil.org's exact minimalist signature (00 -> 99).
 */
export function ScrollRail() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const update = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll))
      setPct(Math.round(ratio * 99))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="hidden xl:flex flex-col items-center gap-3 fixed left-6 top-1/2 -translate-y-1/2 z-30 pointer-events-none select-none"
    >
      <div className="relative w-px h-28 bg-[#141414]/12 overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full bg-[#141414] transition-all duration-150 ease-out"
          style={{ height: `${Math.max(4, pct)}%` }}
        />
      </div>
      <span className="font-mono-tech text-[10px] tracking-widest text-[#141414]/40 tabular-nums">
        {String(pct).padStart(2, '0')}
      </span>
    </div>
  )
}
