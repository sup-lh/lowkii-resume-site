import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Check, Copy, Download, FileCode2, Layers, Sparkles } from 'lucide-react'
import { EDITORIAL_CHAPTERS } from '../data/editorialChapters'
import { LowkiiSignature } from './LowkiiSignature'
import { PaperGrainOverlay } from './PaperStageBackdrop'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface LlmsDossierViewProps {
  onClose: () => void
  onOpenChapter: (slug: string) => void
}

const PRIMARY_OUTCOMES = [
  { metric: '142 家', sub: '866 万 ARR', label: '华南老客服务盘 · Q4 实际 NDR 106.65%' },
  { metric: '+240%', sub: '日消耗', label: '区域 AI 日耗 8.8 万 → 30 万（累计 1,448 万+）' },
  { metric: '1→9 人', sub: '11/11 持证', label: '广深在岗 FDE 梯队 · 飞书官方认证' },
] as const

const SECONDARY_OUTCOMES = [
  { metric: '5 站 · 20W+/月', label: '3 人团队 0→1 上线 AI SaaS · 1.5 万+ 注册' },
  { metric: '统一 SDK', label: '五大共享底座跨 5 站接入 · 上新周期压至 1 个月' },
  { metric: '91.8%', label: '售前智能派单官方留痕（168 / 183）' },
] as const

const STACK_ROWS = [
  {
    group: '后端与分布式',
    items: 'Go (Gin · big.Rat) · Java (SpringBoot) · Node.js (NestJS) · Python · PostgreSQL (pgvector) · Redis · Nacos · RocketMQ · OpenResty · Docker',
  },
  {
    group: 'AI 与 Agent 工程',
    items: 'Multi-Agent · Hybrid RAG & Rerank · Dify 内网私有化 · 飞书 Tag / Aily · Agent Skills & MCP · Hook 调用溯源 · 离线盲测 · Browser RPA',
  },
  {
    group: '前端与原生客户端',
    items: 'TypeScript · React 19 · Next.js · Vue 3 · Motion · Tailwind CSS · Swift 5.10 (macOS 原生 · CoreBluetooth · whisper.cpp)',
  },
] as const

function buildExecutivePrompt(rawMarkdown: string): string {
  return [
    '你是一位顶尖技术创始人兼 CTO。请基于以下经过核实的候选人结构化档案，用 60 秒可读完的中文结论评估 Lowkii：',
    '1. 核心稀缺能力组合（从 0→1 商业化、企业内网复杂交付到团队机制沉淀）',
    '2. 最匹配的 2–3 类岗位定位与业务阶段（例如 AI 应用架构师 / FDE 负责人 / 0→1 技术合伙）',
    '3. 建议在初面中深挖的 3 个高区分度架构问题',
    '',
    '---',
    '',
    rawMarkdown.trim(),
  ].join('\n')
}

export function LlmsDossierView({ onClose, onOpenChapter }: LlmsDossierViewProps) {
  const [rawText, setRawText] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'structured' | 'raw'>('structured')
  const [copiedKey, setCopiedKey] = useState<'raw' | 'prompt' | null>(null)

  useEffect(() => {
    let active = true
    fetch('/llms.txt')
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((text) => {
        if (!active) return
        setRawText(text)
        setLoading(false)
      })
      .catch(() => {
        if (!active) return
        setRawText('# Lowkii — AI Application Architect\n\nUnable to load /llms.txt directly. Visit https://lowkii.exonflow.com/llms.txt')
        setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const stats = useMemo(() => {
    const lines = rawText ? rawText.split('\n').length : 0
    const chars = rawText.length
    const estTokens = Math.max(1, Math.round(chars / 3.6))
    return { lines, chars, estTokens }
  }, [rawText])

  const copyPayload = async (kind: 'raw' | 'prompt') => {
    const payload = kind === 'prompt' ? buildExecutivePrompt(rawText) : rawText
    if (!payload) return
    try {
      await navigator.clipboard.writeText(payload)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = payload
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    hapticSound.pop(kind === 'prompt' ? 660 : 580)
    setCopiedKey(kind)
    window.setTimeout(() => setCopiedKey(null), 2200)
  }

  const downloadRaw = () => {
    if (!rawText) return
    hapticSound.tick(620)
    const blob = new Blob([rawText], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'lowkii-llms.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <motion.div
      data-lenis-prevent
      data-llms-scroller="true"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-y-contain bg-[#EFEAE2] text-[#141413]"
    >
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <PaperGrainOverlay opacity={0.032} />
      </div>
      {/* Floating Minimal Header */}
      <header className="sticky top-0 z-30 h-16 px-6 sm:px-10 lg:px-16 flex items-center justify-between bg-[#EFEAE2]/88 backdrop-blur-xl">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer inline-flex items-center gap-2 text-[13.5px] font-medium text-[#141413] hover:text-[#C8552E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回展厅</span>
        </button>

        <div className="hidden sm:block text-[12.5px] text-[#756D63]">
          Agent 结构化事实档案
        </div>

        <a
          href="/llms.txt"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#141413] hover:text-[#C8552E] transition-colors"
        >
          <span>原始文本</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </header>

      <main className="relative z-10 max-w-[1180px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 space-y-12">
        {/* Hero Band */}
        <section className="space-y-6 pb-8 border-b border-[#141413]/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <LowkiiSignature className="w-[104px] h-auto" />
            <div className="font-mono-tech text-[12px] text-[#756D63]">
              {stats.lines} 行 · /llms.txt
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="font-archivo text-[clamp(30px,3.4vw,50px)] font-black leading-[1.12] tracking-[-0.025em]">
              面向 AI Agent 与决策者的结构化事实档案
            </h1>
            <p className="text-[15.5px] leading-[1.82] text-[#141413] font-medium max-w-[74ch]">
              AI 应用架构师与 FDE 团队负责人，专注企业级 AI 系统落地与商业化架构，既能写进生产，也能沉淀为团队可复用的交付标准。
            </p>
            <p className="text-[14.5px] leading-[1.8] text-[#5C544B] max-w-[76ch]">
              汇总已核实的量化实绩、问题—决策—结果档案与代码仓库，支持 AI 工具直接抓取{' '}
              <code className="font-mono-tech text-[13px] px-1.5 py-0.5 rounded bg-[#141413]/[0.06] text-[#141413]">
                /llms.txt
              </code>{' '}
              或一键复制评估提示词审阅。
            </p>
          </div>

          {/* Primary Action Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => copyPayload('raw')}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#141413] text-[#FAF8F4] text-[13.5px] font-medium hover:opacity-88 transition-opacity disabled:opacity-50"
            >
              {copiedKey === 'raw' ? <Check className="w-4 h-4 text-[#DFB27C]" /> : <Copy className="w-4 h-4" />}
              <span>{copiedKey === 'raw' ? '已复制完整 Markdown ✓' : '一键复制完整 Markdown'}</span>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => copyPayload('prompt')}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C8552E] text-[#FAF8F4] text-[13.5px] font-medium hover:bg-[#D56038] transition-colors disabled:opacity-50"
            >
              {copiedKey === 'prompt' ? (
                <Check className="w-4 h-4" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>{copiedKey === 'prompt' ? '已复制评估 Prompt ✓' : '复制「60 秒决策评估」Prompt'}</span>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={downloadRaw}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#141413]/[0.06] text-[13.5px] text-[#141413] hover:bg-[#141413]/[0.12] transition-colors disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>下载 .txt</span>
            </button>

            {/* View Switcher */}
            <div className="sm:ml-auto inline-flex items-center rounded-full bg-[#141413]/[0.06] p-1">
              <button
                type="button"
                onClick={() => {
                  hapticSound.tick(580)
                  setViewMode('structured')
                }}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] transition-colors ${
                  viewMode === 'structured' ? 'bg-[#141413] text-[#FAF8F4]' : 'text-[#55534E] hover:text-[#141413]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>结构化速览</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  hapticSound.tick(640)
                  setViewMode('raw')
                }}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] transition-colors ${
                  viewMode === 'raw' ? 'bg-[#141413] text-[#FAF8F4]' : 'text-[#55534E] hover:text-[#141413]'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>原始 Markdown</span>
              </button>
            </div>
          </div>
        </section>

        {viewMode === 'structured' ? (
          <div className="space-y-12">
            {/* Asymmetric Open-Canvas Proof Ledger (Zero 3×2 Equal Card Wall, Zero Orphan Wraps!) */}
            <section className="space-y-8">
              <h2 className="font-archivo text-[22px] font-extrabold tracking-[-0.02em]">核心量化实绩</h2>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end pb-8 border-b border-[#141413]/12">
                {PRIMARY_OUTCOMES.map((item, idx) => (
                  <div
                    key={item.metric}
                    className={
                      idx === 0
                        ? 'md:col-span-5 space-y-2'
                        : idx === 1
                          ? 'md:col-span-3 md:border-l md:border-[#141413]/12 md:pl-7 space-y-2'
                          : 'md:col-span-4 md:border-l md:border-[#141413]/12 md:pl-7 space-y-2'
                    }
                  >
                    <div className="flex items-baseline gap-2 whitespace-nowrap">
                      <span
                        className={
                          idx === 0
                            ? 'font-archivo font-black text-[clamp(42px,4.4vw,62px)] leading-[0.9] tracking-[-0.045em] text-[#141413]'
                            : idx === 1
                              ? 'font-display-serif italic text-[clamp(40px,4.2vw,58px)] leading-[0.92] text-[#C8552E]'
                              : 'font-archivo font-extrabold text-[clamp(30px,3vw,42px)] leading-none tracking-[-0.03em] text-[#141413]'
                        }
                      >
                        {item.metric}
                      </span>
                      <span className="font-mono-tech text-[12px] text-[#C8552E]">{item.sub}</span>
                    </div>
                    <div className="text-[13.5px] leading-relaxed text-[#524B43]">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                {SECONDARY_OUTCOMES.map((item) => (
                  <div key={item.metric} className="space-y-1.5">
                    <div className="font-archivo font-extrabold text-[22px] leading-tight text-[#141413]">
                      {item.metric}
                    </div>
                    <div className="text-[13.5px] leading-relaxed text-[#524B43]">{item.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Borderless Deep Routes Ledger */}
            <section className="space-y-5 pt-4">
              <h2 className="font-archivo text-[22px] font-extrabold tracking-[-0.02em]">深度工程档案直达</h2>
              <div className="border-y border-[#141413]/12 divide-y divide-[#141413]/10">
                {EDITORIAL_CHAPTERS.map((chapter) => (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => onOpenChapter(chapter.id)}
                    className="group cursor-pointer w-full text-left py-5 px-3 sm:px-4 hover:bg-[#141413] hover:text-[#F4EFE6] transition-colors grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                  >
                    <div className="md:col-span-4 flex items-baseline gap-3">
                      <span className="font-display-serif italic text-[22px] text-[#C8552E] group-hover:text-[#DFB27C]">
                        {chapter.index}
                      </span>
                      <span className="font-archivo text-[18px] font-bold">{chapter.title}</span>
                    </div>
                    <p className="md:col-span-7 text-[13.5px] leading-[1.7] opacity-72">{chapter.oneLiner}</p>
                    <div className="md:col-span-1 flex justify-end">
                      <ArrowUpRight className="w-4 h-4 opacity-45 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Borderless Technical Stack Matrix */}
            <section className="space-y-5 pt-4">
              <h2 className="font-archivo text-[22px] font-extrabold tracking-[-0.02em]">技术栈与工程矩阵</h2>
              <div className="border-y border-[#141413]/12 divide-y divide-[#141413]/10">
                {STACK_ROWS.map((row) => (
                  <div key={row.group} className="grid grid-cols-1 md:grid-cols-12 gap-3 py-5">
                    <div className="md:col-span-3 font-semibold text-[14px] text-[#C8552E]">{row.group}</div>
                    <div className="md:col-span-9 font-mono-tech text-[13px] leading-[1.8] text-[#48423B]">
                      {row.items}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Direct Contact Strip */}
            <section className="rounded-[24px] bg-[#11100F] text-[#F4EFE6] p-7 sm:p-9 flex flex-wrap items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="text-[12.5px] text-[#DFB27C]">直接联络</div>
                <div className="font-archivo text-[22px] font-bold">
                  AI 应用架构师 · FDE 负责人 · 0→1 技术合伙
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[13px]">
                <a
                  href="mailto:suplin00001@gmail.com"
                  className="px-5 py-2.5 rounded-full bg-[#C8552E] text-[#FAF8F4] hover:bg-[#D56038] transition-colors"
                >
                  suplin00001@gmail.com
                </a>
                <a
                  href="https://github.com/sup-lh"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#EFEAE2]/10 hover:bg-[#EFEAE2]/20 transition-colors"
                >
                  <span>github.com/sup-lh</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </section>
          </div>
        ) : (
          <section className="rounded-[24px] bg-[#11100F] text-[#EAE6DC] overflow-hidden">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between font-mono-tech text-[12px] text-[#B5B0A6]">
              <span>public/llms.txt · UTF-8 Markdown</span>
              <span>{stats.chars.toLocaleString()} chars</span>
            </div>
            <pre className="p-6 sm:p-8 overflow-x-auto font-mono-tech text-[13px] leading-[1.82] whitespace-pre-wrap break-words">
              {loading ? 'Loading /llms.txt ...' : rawText}
            </pre>
          </section>
        )}
      </main>
    </motion.div>
  )
}
