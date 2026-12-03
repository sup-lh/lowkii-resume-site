import { useState } from 'react'
import { ArrowRight, Check, Github, Mail, MapPin, Phone } from 'lucide-react'
import { RESUME_PROFILE } from '../data/resumeData'

/**
 * Exact oiloil.org Section 02 ("联系 / ELSEWHERE") + Minimalist Footer.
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
      index: '01',
      key: 'email',
      label: 'Email',
      value: RESUME_PROFILE.email,
      icon: Mail,
      action: () => handleCopy('email', RESUME_PROFILE.email),
      href: `mailto:${RESUME_PROFILE.email}`,
      copyable: true,
    },
    {
      index: '02',
      key: 'phone',
      label: 'Phone',
      value: RESUME_PROFILE.phoneDisplay,
      icon: Phone,
      action: () => handleCopy('phone', RESUME_PROFILE.phone),
      copyable: true,
    },
    {
      index: '03',
      key: 'github',
      label: 'GitHub',
      value: RESUME_PROFILE.githubHandle,
      icon: Github,
      href: RESUME_PROFILE.githubUrl,
      external: true,
    },
    {
      index: '04',
      key: 'location',
      label: 'Base',
      value: `${RESUME_PROFILE.location} · ${RESUME_PROFILE.education.school} (${RESUME_PROFILE.education.graduated})`,
      icon: MapPin,
      copyable: false,
    },
  ]

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 pt-20 pb-24 px-6 sm:px-4 overflow-hidden"
    >
      <div className="relative max-w-[780px] mx-auto">
        {/* Top-right giant hollow "02" watermark */}
        <span
          aria-hidden="true"
          className="oil-outline-num-lg hidden sm:block absolute -top-14 right-0 text-[152px] z-0"
        >
          02
        </span>

        {/* Section Eyebrow */}
        <div className="relative z-10 mb-8 text-[13px] font-bold tracking-[0.06em] text-[#141414]">
          联系 <span className="text-[#9A9A9A] font-normal">/ ELSEWHERE</span>
        </div>

        {/* Hair-lined list rows matching oiloil.org */}
        <div className="relative z-10 border-t border-[#141414]/10">
          {rows.map((row) => {
            const Icon = row.icon
            const isCopied = copiedKey === row.key

            const inner = (
              <div className="group py-5 border-b border-[#141414]/10 flex items-center justify-between gap-4 transition-colors hover:bg-white/70 px-1 -mx-1 rounded-lg">
                <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                  <div className="w-9 h-9 rounded-xl border border-[#141414]/10 bg-white flex items-center justify-center text-[#141414] shrink-0 group-hover:border-[#141414]/30 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#AAAAAA] shrink-0">
                    {row.index}
                  </span>
                  <span className="text-[18px] sm:text-[20px] font-bold tracking-tight text-[#141414] w-20 sm:w-28 shrink-0">
                    {row.label}
                  </span>
                  <span className="font-mono-tech text-[12.5px] sm:text-[13px] text-[#7A7A7A] truncate">
                    {row.value}
                  </span>
                </div>

                <div className="shrink-0 flex items-center gap-1.5 text-[11px] font-mono-tech text-[#9A9A9A] group-hover:text-[#141414] transition-colors">
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#141414]" />
                      <span className="text-[#141414]">已复制</span>
                    </>
                  ) : row.copyable ? (
                    <>
                      <span className="hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity">
                        点击复制
                      </span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  ) : row.href ? (
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  ) : null}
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
                  className="block"
                >
                  {inner}
                </a>
              )
            }

            if (row.copyable && row.action) {
              return (
                <button
                  key={row.key}
                  type="button"
                  onClick={row.action}
                  className="block w-full text-left cursor-pointer"
                >
                  {inner}
                </button>
              )
            }

            return <div key={row.key}>{inner}</div>
          })}
        </div>

        {/* Bottom-right hollow wordmark "lowkii" matching oiloil.org's hollow "oil" */}
        <div
          aria-hidden="true"
          className="oil-outline-num-lg hidden sm:block text-right text-[118px] leading-none mt-8 -mb-10 select-none"
        >
          lowkii
        </div>

        {/* Quiet minimalist footer */}
        <footer className="relative z-10 mt-16 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono-tech text-[11px] text-[#9A9A9A]">
          <span>© 2026 {RESUME_PROFILE.handle}® · {RESUME_PROFILE.name}</span>
          <span>{RESUME_PROFILE.tagline}</span>
        </footer>
      </div>
    </section>
  )
}
