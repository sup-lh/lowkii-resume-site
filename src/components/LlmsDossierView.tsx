import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Check, Copy, Download, FileCode2, Layers, Sparkles } from 'lucide-react'
import { EDITORIAL_CHAPTERS } from '../data/editorialChapters'
import { LowkiiSignature } from './LowkiiSignature'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface LlmsDossierViewProps {
  onClose: () => void
  onOpenChapter: (slug: string) => void
}

const VERIFIED_OUTCOMES = [
  { metric: '142 家 · 866 万 ARR', label: '企业级老客服务盘 · Q4 实际 NDR 106.65%' },
  { metric: '+240%', label: '区域 AI 日消耗 8.8 万 → 30 万（累计 1,448 万+ 点）' },
  { metric: '1 → 9 人', label: '广深 FDE 在岗梯队（11/11 飞书官方认证）' },
  { metric: '5 款 · 20W+/月', label: '3 人团队 0→1 上线 5 款 AI SaaS · 1.5 万+ 注册' },
  { metric: '100% SDK', label: '五大共享中台跨站复用 · 新平台上新 3–4 月 → 1 月' },
  { metric: '91.8%', label: '售前智能派单官方有效留痕（168 / 183 闭环）' },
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
        setRawText('# Lowkii — AI Application Architect\n\nUnable to load /llms.txt directly. Visit https://notes.exonflow.com/llms.txt')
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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#FAF9F5] text-[#141413]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(20, 20, 19, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(20, 20, 19, 0.032) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    >
      {/* Top Minimal Sticky Header */}
      <header className="sticky top-0 z-30 h-16 px-6 sm:px-10 lg:px-16 flex items-center justify-between border-b border-[#141413]/10 bg-[#FAF9F5]/92 backdrop-blur-md">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer inline-flex items-center gap-2 text-[13.5px] text-[#141413] hover:opacity-65 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回五维展厅</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 font-mono-tech text-[12px] text-[#78756E]">
          <span className="text-[#C46444]">✳</span>
          <span>LLM CONTEXT DOSSIER · SPEC v2</span>
        </div>

        <a
          href="/llms.txt"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono-tech text-[12px] text-[#141413] hover:text-[#C46444] transition-colors"
        >
          <span>RAW TEXT</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </header>

      <main className="max-w-[1180px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 space-y-10">
        {/* Hero Band */}
        <section className="space-y-6 border-b border-[#141413]/14 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <LowkiiSignature className="w-[104px] h-auto" />
            <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[12px] text-[#55534E]">
              <span className="px-2.5 py-1 border border-[#141413]/12 bg-white/70">
                ~{stats.estTokens.toLocaleString()} TOKENS
              </span>
              <span className="px-2.5 py-1 border border-[#141413]/12 bg-white/70">
                {stats.lines} LINES
              </span>
              <span className="px-2.5 py-1 border border-[#C46444]/30 text-[#C46444] bg-[#C46444]/6">
                SINGLE SOURCE · VERIFIED
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="font-serif-cn text-[clamp(30px,3.2vw,48px)] font-semibold leading-[1.18] tracking-[-0.02em]">
              面向 AI Agent 与决策者的结构化事实档案
            </h1>
            <p className="text-[16px] leading-[1.82] text-[#4A4945] max-w-[82ch]">
              此独立路由汇总 Lowkii 全部已核实的量化结果、架构权衡、代码仓库与五维展厅深链，既支持 Claude / ChatGPT / Cursor 直接抓取纯文本端点，也可一键复制决策评估提示词快速审阅。
            </p>
          </div>

          {/* Primary Action Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => copyPayload('raw')}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#141413] text-[#FAF9F5] text-[14px] font-medium hover:opacity-88 transition-opacity disabled:opacity-50"
            >
              {copiedKey === 'raw' ? <Check className="w-4 h-4 text-[#DFBF80]" /> : <Copy className="w-4 h-4" />}
              <span>{copiedKey === 'raw' ? '已复制完整 Markdown ✓' : '一键复制完整 Markdown'}</span>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => copyPayload('prompt')}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-[#C46444]/45 bg-[#C46444]/8 text-[#141413] text-[14px] font-medium hover:bg-[#C46444]/15 transition-colors disabled:opacity-50"
            >
              {copiedKey === 'prompt' ? (
                <Check className="w-4 h-4 text-[#C46444]" />
              ) : (
                <Sparkles className="w-4 h-4 text-[#C46444]" />
              )}
              <span>{copiedKey === 'prompt' ? '已复制评估 Prompt ✓' : '复制「60 秒决策评估」Prompt'}</span>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={downloadRaw}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-3 rounded-[2px] border border-[#141413]/18 bg-white/75 text-[13.5px] text-[#141413] hover:border-[#141413] transition-colors disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>下载 .txt</span>
            </button>

            {/* View Switcher */}
            <div className="ml-auto inline-flex items-center border border-[#141413]/16 bg-white/80 p-1">
              <button
                type="button"
                onClick={() => {
                  hapticSound.tick(580)
                  setViewMode('structured')
                }}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] transition-colors ${
                  viewMode === 'structured' ? 'bg-[#141413] text-[#FAF9F5]' : 'text-[#55534E] hover:text-[#141413]'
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
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] transition-colors ${
                  viewMode === 'raw' ? 'bg-[#141413] text-[#FAF9F5]' : 'text-[#55534E] hover:text-[#141413]'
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
            {/* Verified Metrics Ledger */}
            <section className="space-y-4">
              <h2 className="font-serif-cn text-[22px] font-semibold">核心量化实绩</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-[#141413]/14 bg-white/72">
                {VERIFIED_OUTCOMES.map((item, idx) => (
                  <div
                    key={item.metric}
                    className={`p-6 border-[#141413]/10 ${idx % 3 !== 0 ? 'lg:border-l' : ''} ${
                      idx >= 3 ? 'lg:border-t' : ''
                    } ${idx >= 1 ? 'border-t sm:border-t-0' : ''} ${idx >= 2 ? 'sm:border-t' : ''}`}
                  >
                    <div className="font-display-serif text-[32px] leading-tight text-[#141413] mb-1.5">
                      {item.metric}
                    </div>
                    <div className="text-[13.5px] leading-relaxed text-[#55534E]">{item.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Six Deep Routes */}
            <section className="space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-serif-cn text-[22px] font-semibold">核心工程实录直达</h2>
                <span className="font-mono-tech text-[12px] text-[#78756E]">CANONICAL CHAPTER ROUTES</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 border border-[#141413]/14 bg-white/72">
                {EDITORIAL_CHAPTERS.map((chapter, idx) => (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => onOpenChapter(chapter.id)}
                    className={`group cursor-pointer text-left p-6 border-[#141413]/10 hover:bg-[#141413]/[0.03] transition-colors flex flex-col justify-between gap-3 ${
                      idx % 2 === 1 ? 'md:border-l' : ''
                    } ${idx >= 2 ? 'border-t' : ''} ${idx === 1 ? 'border-t md:border-t-0' : ''}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-tech text-[12px]" style={{ color: '#C46444' }}>
                        {chapter.code} · /note/{chapter.id}
                      </span>
                      <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <div className="font-serif-cn text-[20px] font-semibold">{chapter.title}</div>
                    <p className="text-[13.5px] leading-[1.75] text-[#55534E]">{chapter.oneLiner}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Technical Stack Matrix */}
            <section className="space-y-4">
              <h2 className="font-serif-cn text-[22px] font-semibold">技术栈与工程矩阵</h2>
              <div className="border border-[#141413]/14 bg-white/72 divide-y divide-[#141413]/10">
                {STACK_ROWS.map((row) => (
                  <div key={row.group} className="grid grid-cols-1 md:grid-cols-12 gap-3 p-6">
                    <div className="md:col-span-3 font-medium text-[14.5px] text-[#141413]">{row.group}</div>
                    <div className="md:col-span-9 font-mono-tech text-[13px] leading-[1.8] text-[#4A4945]">
                      {row.items}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Direct Contact Strip */}
            <section className="border border-[#141413]/16 bg-[#18181A] text-[#F2EEE6] p-7 sm:p-8 flex flex-wrap items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="font-mono-tech text-[12px] text-[#DFBF80]">DIRECT CONTACT · COLLABORATION</div>
                <div className="font-serif-cn text-[22px] font-semibold">
                  AI 应用架构师 · FDE 负责人 · 0→1 技术合伙
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 font-mono-tech text-[13px]">
                <a
                  href="mailto:suplin00001@gmail.com"
                  className="px-4 py-2.5 border border-[#DFBF80]/45 text-[#DFBF80] hover:bg-[#DFBF80] hover:text-[#18181A] transition-colors"
                >
                  suplin00001@gmail.com
                </a>
                <a
                  href="https://github.com/sup-lh"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-white/18 hover:border-white/50 transition-colors"
                >
                  <span>github.com/sup-lh</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </section>
          </div>
        ) : (
          <section className="border border-[#141413]/16 bg-[#18181A] text-[#EAE6DC] overflow-hidden">
            <div className="px-6 py-3.5 border-b border-white/10 flex items-center justify-between font-mono-tech text-[12px] text-[#B5B0A6]">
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
