import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { RESUME_PROFILE } from '../data/resumeData'
import { CurvedSection } from './CurvedViewportFrame'
import { LowkiiWordmark2D } from './LowkiiWordmark2D'

/**
 * Pure borderless hairline contact ledger ("联系") + Minimalist Footer.
 */
export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      // Fallback ignored silently
    }
  }

  const rows = [
    {
      key: 'detail',
      label: '详情版',
      value: 'lowkii.exonflow.com · 3D 架构展厅与 10 支 FDE 实拍演示',
      href: RESUME_PROFILE.detailSiteUrl,
      external: true,
      cursorLabel: 'FULL',
    },
    {
      key: 'email',
      label: 'Email',
      value: RESUME_PROFILE.email,
      action: () => handleCopy('email', RESUME_PROFILE.email),
      copyable: true,
      cursorLabel: 'COPY',
    },
    {
      key: 'github',
      label: 'GitHub',
      value: RESUME_PROFILE.githubHandle,
      href: RESUME_PROFILE.githubUrl,
      external: true,
      cursorLabel: 'OPEN',
    },
    {
      key: 'llms',
      label: 'LLMs',
      value: '/llms.txt · AI Agent 结构化事实档案',
      href: '/llms.txt',
      external: true,
      cursorLabel: 'READ',
    },
  ]

  return (
    <CurvedSection
      id="contact"
      className="relative scroll-mt-20 sm:scroll-mt-24 pt-16 sm:pt-20 pb-24 sm:pb-32 px-5 sm:px-4 overflow-hidden"
    >
      <div className="relative max-w-[780px] mx-auto">
        {/* Top-right giant hollow "04" watermark */}
        <span
          aria-hidden="true"
          className="oil-outline-num-lg hidden sm:block absolute -top-12 right-0 text-[152px] z-0"
        >
          04
        </span>

        <div className="relative z-10 mb-10">
          <h2 className="text-[32px] sm:text-[38px] font-bold tracking-[-0.03em] text-[var(--ink)] oil-tab-active inline-block leading-none pb-1">
            联系
          </h2>
        </div>

        <div className="relative z-10 border-t border-[var(--rule)]">
          {rows.map((row) => {
            const isCopied = copiedKey === row.key

            const inner = (
              <div className="group py-5 border-b border-[var(--rule)] flex items-center justify-between gap-4 transition-colors hover:bg-[var(--surface)]/55 px-2 -mx-2">
                <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                  <span className="text-[17px] sm:text-[20px] font-bold tracking-[-0.02em] text-[var(--ink)] w-16 sm:w-28 shrink-0">
                    {row.label}
                  </span>
                  <span className="text-[14px] sm:text-[15px] text-[var(--ink-muted)] truncate">
                    {row.value}
                  </span>
                </div>

                <div className="shrink-0 flex items-center gap-1.5 text-[13px] text-[var(--ink-faint)] group-hover:text-[var(--ink)] transition-colors">
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--ink)]" />
                      <span className="text-[var(--ink)]">已复制</span>
                    </>
                  ) : row.copyable ? (
                    <>
                      <span className="hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity">
                        复制
                      </span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </>
                  ) : (
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  )}
                </div>
              </div>
            )

            if (row.external && row.href) {
              return (
                <a
                  key={row.key}
                  href={row.href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-label={row.cursorLabel}
                  className="cursor-target block"
                >
                  {inner}
                </a>
              )
            }

            return (
              <button
                key={row.key}
                type="button"
                onClick={row.action}
                data-cursor-label={row.cursorLabel}
                className="cursor-target block w-full text-left cursor-pointer"
              >
                {inner}
              </button>
            )
          })}
        </div>

        {/* Quiet minimalist footer: left fountain-pen Lowkii signature, right Shenzhen skyline */}
        <footer className="relative z-10 mt-20 pt-6 flex items-end justify-between gap-4">
          <LowkiiWordmark2D
            variant="watermark"
            className="w-[108px] sm:w-[122px] h-auto text-[var(--ink)] opacity-75 hover:opacity-100 transition-opacity -ml-2"
          />

          {/* Minimalist 2D ink-line Shenzhen Skyline: Shun Hing Twin Spires, Spring Bamboo (春笋), Ping An Finance Centre, KK100 */}
          <svg
            viewBox="0 0 132 42"
            className="w-[126px] h-[40px] text-[var(--ink)] opacity-75 hover:opacity-100 transition-opacity"
            fill="none"
            role="img"
            aria-label="深圳地标天际线：地王大厦、华润春笋、平安金融中心与京基100"
          >
            <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
              {/* Ground baseline */}
              <line x1="4" y1="38" x2="128" y2="38" strokeOpacity="0.28" strokeWidth="1" />

              {/* Shun Hing Square (地王大厦) — twin spires */}
              <path d="M 14 38 L 14 19 L 26 19 L 26 38" fill="#FFFFFF" />
              <line x1="17.5" y1="19" x2="17.5" y2="11" />
              <line x1="22.5" y1="19" x2="22.5" y2="11" />
              <line x1="20" y1="22" x2="20" y2="38" strokeOpacity="0.25" strokeWidth="0.9" />

              {/* China Resources Tower "Spring Bamboo" (华润春笋) — iconic tapered bullet silhouette */}
              <path
                d="M 38 38 C 38.5 26 41 16 46 10 C 51 16 53.5 26 54 38 Z"
                fill="#FFE382"
                fillOpacity="0.58"
              />
              <path d="M 41 26 Q 46 24.5 51 26" strokeOpacity="0.35" strokeWidth="0.9" />
              <path d="M 42.8 19 Q 46 18 49.2 19" strokeOpacity="0.35" strokeWidth="0.9" />
              <path d="M 39.5 32.5 Q 46 31 52.5 32.5" strokeOpacity="0.35" strokeWidth="0.9" />

              {/* Ping An Finance Centre (平安金融中心) — tallest tapered faceted tower + spire beacon */}
              <path d="M 67 38 L 69.5 14 L 74 7 L 78.5 14 L 81 38 Z" fill="#FFFFFF" />
              <line x1="74" y1="7" x2="74" y2="38" strokeOpacity="0.32" strokeWidth="1" />
              <line x1="74" y1="7" x2="74" y2="3.5" strokeWidth="1.2" />
              <circle cx="74" cy="3" r="1.6" fill="#FF6B1A" stroke="none" className="scene-pulse" />

              {/* KK100 (京基100) — sleek arched-crown skyscraper */}
              <path d="M 94 38 L 94 15 Q 100 10.5 106 15 L 106 38 Z" fill="#FFFFFF" />
              <line x1="97" y1="16" x2="97" y2="38" strokeOpacity="0.24" strokeWidth="0.9" />
              <line x1="103" y1="16" x2="103" y2="38" strokeOpacity="0.24" strokeWidth="0.9" />

              {/* Low-rise bay silhouette on far right */}
              <path d="M 114 38 L 114 27 L 122 27 L 122 38" fill="#FFFFFF" strokeOpacity="0.65" />
            </g>
          </svg>
        </footer>
      </div>
    </CurvedSection>
  )
}
