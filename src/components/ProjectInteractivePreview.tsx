import { useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import type { ResumeProject } from '../data/resumeData'

interface ProjectInteractivePreviewProps {
  project: ResumeProject
}

/**
 * Interactive minimalist UI demo embedded inside each project card,
 * directly inspired by oiloil.org's Vibe Hub & Selector interactive cards.
 */
export function ProjectInteractivePreview({ project }: ProjectInteractivePreviewProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const cases = project.cases
  const current = cases[activeIdx] ?? cases[0]

  const prev = () => setActiveIdx((i) => (i - 1 + cases.length) % cases.length)
  const next = () => setActiveIdx((i) => (i + 1) % cases.length)

  return (
    <div className="w-full rounded-[18px] border border-[#141414]/10 bg-[#FCFCFB] p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      {/* Top window chrome + interactive case switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#141414]/7">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#141414]/18" />
          <span className="w-2 h-2 rounded-full bg-[#141414]/12" />
          <span className="w-2 h-2 rounded-full bg-[#141414]/12" />
          <span className="ml-1.5 font-mono-tech text-[10px] tracking-wider text-[#9A9A9A] uppercase">
            N°{project.index} ARCH
          </span>
        </div>

        <div className="flex items-center gap-1">
          {cases.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-2 py-0.5 rounded-full text-[11px] transition-colors cursor-pointer ${
                idx === activeIdx
                  ? 'bg-[#141414] text-white font-medium'
                  : 'text-[#777777] hover:text-[#141414] hover:bg-[#141414]/5'
              }`}
            >
              {c.tabLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Case title & subtitle */}
      <div>
        <div className="text-[14px] font-semibold text-[#141414] leading-snug">
          {current.title}
        </div>
        <div className="mt-0.5 text-[12px] text-[#7A7A7A]">{current.subtitle}</div>
      </div>

      {/* Crisp minimalist pipeline flow */}
      <div className="flex flex-wrap items-center gap-1.5 py-2.5 px-3 rounded-xl bg-white border border-[#141414]/8">
        {current.flow.map((node, idx) => (
          <div key={node} className="inline-flex items-center gap-1.5">
            <span
              className={`px-2 py-1 rounded-md text-[11px] leading-none border ${
                idx === 1
                  ? 'bg-[#FFF9DB] border-[#FFE382] text-[#141414] font-medium'
                  : idx === current.flow.length - 1
                    ? 'bg-[#FFF4EC] border-[#FF6B1A]/30 text-[#141414] font-medium'
                    : 'bg-[#FAFAFA] border-[#141414]/10 text-[#333333]'
              }`}
            >
              {node}
            </span>
            {idx < current.flow.length - 1 && (
              <ArrowRight className="w-3 h-3 text-[#BBBBBB] shrink-0" />
            )}
          </div>
        ))}
      </div>

      {/* Real quantified metrics */}
      <div className="grid grid-cols-2 gap-2.5">
        {current.metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xl bg-white border border-[#141414]/8 px-3 py-2"
          >
            <div className="font-mono-tech text-[10px] text-[#9A9A9A]">{m.label}</div>
            <div className="mt-0.5 text-[13px] font-semibold text-[#141414] tracking-tight">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom caption + slide controls (exact oiloil.org Vibe Hub style) */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#141414]/7">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={prev}
            aria-label="上一个架构视图"
            className="w-6 h-6 rounded-md border border-[#141414]/12 bg-white flex items-center justify-center text-[#666666] hover:text-[#141414] hover:border-[#141414]/30 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="下一个架构视图"
            className="w-6 h-6 rounded-md border border-[#141414]/12 bg-white flex items-center justify-center text-[#666666] hover:text-[#141414] hover:border-[#141414]/30 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <div className="ml-1 flex items-center gap-1">
            {cases.map((c, idx) => (
              <span
                key={c.id}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIdx ? 'w-4 bg-[#141414]' : 'w-1.5 bg-[#141414]/20'
                }`}
              />
            ))}
          </div>
        </div>

        <span className="font-mono-tech text-[10px] text-[#9A9A9A] tabular-nums">
          {String(activeIdx + 1).padStart(2, '0')} / {String(cases.length).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}
