import { ArrowLeft, ArrowRight, BookOpen, Layers, X } from 'lucide-react'
import { FIELD_PADS, type FieldPadMeta } from '../../spec/scene-contract'
import type { GalleryStateName, ReadingMode } from '../../spec/interaction.machine'
import type { GalleryActor } from '../debug/sceneDebugProbe'

const CHAPTER_LABELS: Record<string, string[]> = {
  'fde-engine': ['交付资产库', '售前自动派单', 'Tag 数字同事', '团队与老客盘', '区域消耗数据'],
  'enterprise-private-ai': ['澎尼科技 P0', '广联智通 P1', '1 小时财税套件', '莎诺与精欧', '翰林与 Miutenn'],
  'rag-multi-agent': ['白鹿会 RAG V1', '白鹿会 V2→V3', '一方蔚选品', '氦星与云泽', 'AI 方案研究院'],
  'smart-nib-matrix': ['主营收 SaaS', '5 款上线产品', '五大复用中台', '计费与 AI 网关', '分布式与运维'],
  'career-chronicle': ['数智玄策·阶段三', '数智玄策·阶段一二', '知墨觉醒·产品线', '知墨觉醒·中台线', '档案总览'],
  'builder-manifesto': ['判断 01', '判断 02', '判断 03', '技术栈与双轨站', '联系方式'],
}

interface GalleryHudProps {
  actor: GalleryActor
  galleryState: GalleryStateName
  activePad: FieldPadMeta | null
  hoveredPad: FieldPadMeta | null
  hoveredTabIndex: number | null
  currentSheet: number
  readingMode: ReadingMode
  isDebugMode: boolean
}

export function GalleryHud({
  actor,
  galleryState,
  activePad,
  hoveredPad,
  hoveredTabIndex,
  currentSheet,
  readingMode,
  isDebugMode,
}: GalleryHudProps) {
  const displayPad = activePad ?? hoveredPad
  const chapters = activePad
    ? (CHAPTER_LABELS[activePad.id] ?? ['CH.01', 'CH.02', 'CH.03', 'CH.04', 'CH.05'])
    : []

  const isInspect = galleryState === 'PAD_INSPECT'
  const isReading =
    galleryState === 'SPREAD_READING' ||
    galleryState === 'DESK_FLIP_READING' ||
    galleryState === 'PAGE_TURNING'

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between px-5 sm:px-9 py-5 sm:py-6">
      {/* Top Minimal Daylight Publisher Bar */}
      <header className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => actor.send({ type: 'RETURN_TO_SHELF' })}
          className="pointer-events-auto cursor-pointer flex items-baseline gap-2.5 text-[#1E1C1A] hover:opacity-75 transition-opacity"
        >
          <span className="font-display-serif italic text-[22px] sm:text-[25px] tracking-[-0.02em] leading-none">
            Lowkii
          </span>
          <span className="hidden sm:inline font-mono-tech text-[11px] tracking-[0.08em] text-[#7D776E]">
            FIELD NOTES · 01–06
          </span>
        </button>

        {/* Quiet 01..06 Pad Switcher */}
        <nav
          aria-label="Field Note Index"
          className="pointer-events-auto flex items-center gap-1 sm:gap-2 font-mono-tech text-[11.5px]"
        >
          {FIELD_PADS.map((pad) => {
            const selected = activePad?.id === pad.id
            return (
              <button
                key={pad.id}
                type="button"
                onClick={() => actor.send({ type: 'SELECT_PAD', padId: pad.id })}
                className={`cursor-pointer px-2 py-1 rounded transition-all ${
                  selected
                    ? 'bg-[#1E1C1A] text-[#FAF8F3] font-semibold'
                    : 'text-[#6E685F] hover:text-[#1E1C1A] hover:bg-[#1E1C1A]/6'
                }`}
              >
                {pad.index}
              </button>
            )
          })}
          {isDebugMode && (
            <span className="hidden md:inline-block ml-2 px-2 py-0.5 rounded bg-[#E6D7BE] text-[#4C3F2D] text-[10px] tracking-[0.06em]">
              PHASE 2 · {galleryState}
            </span>
          )}
        </nav>
      </header>

      {/* Center-Left Editorial Overlay during T1 (PAD_INSPECT) */}
      {isInspect && activePad && (
        <aside className="pointer-events-auto my-auto max-w-[360px] space-y-5 animate-fade-in">
          <div className="space-y-2">
            <div className="font-mono-tech text-[11px] tracking-[0.12em] text-[#9A6343]">
              [ {activePad.code} · {activePad.subtitle.toUpperCase()} ]
            </div>
            <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] leading-[1.22] text-[#1E1C1A]">
              {activePad.title}
            </h1>
          </div>

          {/* 5 Interactive Sticky-Tab Chapter Jumpers (synced live with 3D Index_Tab_01..05!) */}
          <div className="space-y-1 border-t border-[#1E1C1A]/12 pt-3">
            {chapters.map((label, idx) => {
              const tabNum = idx + 1
              const isTabHot = hoveredTabIndex === tabNum
              return (
                <button
                  key={label}
                  type="button"
                  onMouseEnter={() => actor.send({ type: 'HOVER_TAB', tabIndex: tabNum })}
                  onMouseLeave={() => actor.send({ type: 'HOVER_TAB', tabIndex: null })}
                  onClick={() => actor.send({ type: 'OPEN_TAB', tabIndex: tabNum })}
                  className={`cursor-pointer w-full flex items-center justify-between py-1.5 px-2 -mx-2 rounded text-left transition-colors ${
                    isTabHot ? 'bg-[#1E1C1A]/6 text-[#1E1C1A]' : 'text-[#5C574F] hover:text-[#1E1C1A]'
                  }`}
                >
                  <span className="font-mono-tech text-[11px] text-[#9A6343]">0{tabNum}</span>
                  <span className="flex-1 ml-3 text-[13.5px]">{label}</span>
                  <span className="font-mono-tech text-[11px] opacity-50">→</span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => actor.send({ type: 'OPEN_SPREAD', sheet: 1 })}
              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1E1C1A] text-[#FAF8F3] font-mono-tech text-[12px] hover:bg-[#33302C] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>180° 摊开阅读</span>
            </button>
            <button
              type="button"
              onClick={() => actor.send({ type: 'ENTER_DESK_FLIP', sheet: 1 })}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#1E1C1A]/20 text-[#1E1C1A] font-mono-tech text-[12px] hover:bg-[#1E1C1A]/6 transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>360° 立架速查</span>
            </button>
            <button
              type="button"
              onClick={() => actor.send({ type: 'RETURN_TO_SHELF' })}
              className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-2 text-[#6E685F] hover:text-[#1E1C1A] font-mono-tech text-[11.5px] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>放回展台</span>
            </button>
          </div>
        </aside>
      )}

      {/* Bottom Quiet Status / Reading Controls Bar */}
      <footer className="flex items-center justify-between gap-4 font-mono-tech text-[11.5px] text-[#6E685F]">
        {galleryState === 'SHELF_IDLE' ? (
          <>
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C46842]" />
              <span className="truncate text-[#1E1C1A] font-medium">
                {displayPad
                  ? `${displayPad.code} · ${displayPad.title}`
                  : 'AI-Native Builder · 6 册工程实战便签'}
              </span>
            </div>
            <span className="hidden sm:inline text-[#8D867B]">
              点击任意便签本抽出 · 按 1–6 切换
            </span>
          </>
        ) : isReading && activePad ? (
          <>
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                disabled={currentSheet <= 1}
                onClick={() => actor.send({ type: 'TURN_PREV' })}
                className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#1E1C1A]/15 bg-[#FAF8F3]/85 backdrop-blur-sm text-[#1E1C1A] disabled:opacity-30 hover:bg-[#FAF8F3]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>上一页</span>
              </button>
              <button
                type="button"
                disabled={currentSheet >= 5}
                onClick={() => actor.send({ type: 'TURN_NEXT' })}
                className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#1E1C1A]/15 bg-[#FAF8F3]/85 backdrop-blur-sm text-[#1E1C1A] disabled:opacity-30 hover:bg-[#FAF8F3]"
              >
                <span>下一页</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="hidden md:flex items-center gap-2 text-[#1E1C1A]">
              <span className="text-[#9A6343]">{activePad.code}</span>
              <span>·</span>
              <span>
                0{currentSheet} {chapters[currentSheet - 1] ?? ''} ({currentSheet}/5)
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  actor.send(
                    readingMode === 'spread180'
                      ? { type: 'ENTER_DESK_FLIP' }
                      : { type: 'EXIT_DESK_FLIP' },
                  )
                }
                className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#1E1C1A]/15 bg-[#FAF8F3]/85 backdrop-blur-sm text-[#1E1C1A] hover:bg-[#FAF8F3]"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{readingMode === 'spread180' ? '360° 立架' : '180° 平摊'}</span>
              </button>
              <button
                type="button"
                onClick={() => actor.send({ type: 'CLOSE_SPREAD' })}
                className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#1E1C1A] text-[#FAF8F3] hover:bg-[#33302C]"
              >
                <span>合上 [Esc]</span>
              </button>
            </div>
          </>
        ) : (
          <div className="text-[#8D867B]">
            {activePad ? `${activePad.code} · ${activePad.title}` : ''}
          </div>
        )}
      </footer>
    </div>
  )
}
