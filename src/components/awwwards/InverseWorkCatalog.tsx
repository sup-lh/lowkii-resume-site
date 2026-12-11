import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import type { RevealOrigin } from '../../App'
import { hapticSound } from '../../utils/hapticSound'

interface CatalogWorkItem {
  num: string
  title: string
  tag: string
  problem: string
  decision: string
  outcome: string
  metricBig: string
  metricLabel: string
  slug: string
  liveUrl?: string
  liveLabel?: string
  angle: number
}

const SELECTED_WORKS: readonly CatalogWorkItem[] = [
  {
    num: '01',
    title: 'REEYO 经营决策工作台',
    tag: '在线 · Go 1.27 · big.Rat',
    problem: '多店铺经营数据口径分散，外挂式 AI 易编造数字且存在越权风险。',
    decision: 'Go 1.27 双进程 + OpenAPI 3.0 契约优先（oapi-codegen）与 sqlc，Go AST 锁死行级权限，AI 归因经 math/big.Rat 逐数验算并支持 LMDI 降级。',
    outcome: '在线覆盖 M1–M7 七大模块与 23 项 OKR，数据三态诚实隔离并完成三副本灾备演练。',
    metricBig: 'big.Rat',
    metricLabel: '有理数逐数验算防幻觉',
    slug: 'builder-craft',
    liveUrl: 'https://tkpanel.exonflow.com',
    liveLabel: 'tkpanel.exonflow.com',
    angle: 0,
  },
  {
    num: '02',
    title: 'Miutenn 海外增长工作台',
    tag: '在线 · Node 22 · PG17 · Meta API',
    problem: '海外内容排期、广告调预算与飞书表台账割裂，跨区同步链路长。',
    decision: '本地 PG17 毫秒直读联动韩国执行节点（7 条 Cron），打通 Meta API v25.0 与飞书 6 表双向同步。',
    outcome: '读库延迟 <5ms，Meta 10/10 端点探活稳定，支撑 41 条视频自动双发与广告赛马裁决。',
    metricBig: '<5ms',
    metricLabel: '本地 PG17 读库延迟',
    slug: 'builder-craft',
    liveUrl: 'https://miutenn.exonflow.com',
    liveLabel: 'miutenn.exonflow.com',
    angle: 60,
  },
  {
    num: '03',
    title: 'DoudouAI · 8 微服务 DDD 集群',
    tag: '私有 · Go · gRPC Stream · OTel',
    problem: '多模态创作涉及鉴权、权益、计费与长任务编排，单体架构难以解耦维护。',
    decision: '按 DDD 拆分 Gateway、Auth、Billing、Creation、Flow 与 gRPC Stream EventBus 等 8 服务，配套 Asynq 视频编译与知识官 SaaS。',
    outcome: '完整落地 Consul、RabbitMQ、Wire 与 OTel 链路追踪，形成可复用的后端微服务骨架。',
    metricBig: '8 服务',
    metricLabel: 'Go DDD 微服务集群',
    slug: 'builder-craft',
    angle: 120,
  },
  {
    num: '04',
    title: '标杆客户架构交付',
    tag: '内网 Dify · RAG V1→V3 · Multi-Agent',
    problem: '企业落地常受限于内网隔离、异构协同、无专职运维与选品幻觉。',
    decision: '按约束选型：澎尼沉回内网 Docker Dify；广联智通走 Python 中转与 SAP 只读红线；白鹿会弃自研转零运维 + MCP；一方蔚/氦星引入硬红线与盲审。',
    outcome: '广联智通套件月活 616，一方蔚准确率 30%→60%，氦星选品由 2–3 小时压缩至 10–15 分钟。',
    metricBig: '616',
    metricLabel: '广联智通跨端套件月活',
    slug: 'flagship-clients',
    angle: 180,
  },
  {
    num: '05',
    title: '知墨觉醒 AI · 五大共享底座',
    tag: '2025 · 3 人核心团队 · 5 站商业矩阵',
    problem: '3 人核心团队需一年内连续上线 5 个独立域名站点，重复建设底层能力难以承接。',
    decision: '底层将用户、支付、笔尖数据（独立数据站兼数据中台）、SSO 与创作网关沉淀为统一 SDK，中层由应用商城统管多租户与分销。',
    outcome: '支撑图文创作、AI 作图、学习中心、商城与数据站 5 站矩阵（1.5 万+ 注册、20W+/月 GMV），新站周期压缩至 1 个月。',
    metricBig: '20W+',
    metricLabel: '智能笔尖月主营收 GMV',
    slug: 'smart-nib-matrix',
    angle: 240,
  },
  {
    num: '06',
    title: '1→9 FDE 梯队与工程工具链',
    tag: '数智玄策 2026 · 豆桥 Apache-2.0',
    problem: '142 家老客盘下交付易陷入 1v1 救火，新人上手慢且方法难以沉淀。',
    decision: '亲自主笔 39 项案例抽离 58 套标准套件，落地智能派单、主副带教与双轨考核，并开源端侧语音键「豆桥」。',
    outcome: '团队 1→9 人在岗（11/11 持证），统筹 866 万 ARR、Q4 NDR 106.65%，区域日耗提升 240%。',
    metricBig: '142 家',
    metricLabel: '866万 ARR · NDR 106.65%',
    slug: 'fde-engine',
    liveUrl: 'https://github.com/sup-lh/beanbridge',
    liveLabel: 'github.com/sup-lh/beanbridge',
    angle: 300,
  },
] as const

interface InverseWorkCatalogProps {
  onOpenChapter: (slug: string, origin?: RevealOrigin) => void
}

/**
 * InverseWorkCatalog (ACT 5B)
 * - Desktop (`lg+`): KVART inverse-highlight list + sticky Ventra rotating optical aperture dial.
 * - Phone & Tablet (`< lg`): Full untruncated titles + touch-native inline expandable preview
 *   inside the highlighted row so tapping selects & previews proof + live URL without scrolling down!
 */
export function InverseWorkCatalog({ onOpenChapter }: InverseWorkCatalogProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeWork = SELECTED_WORKS[activeIdx]

  return (
    <section
      id="work"
      className="relative w-full scroll-mt-16 bg-[#11100F] text-[#F4EFE6] pt-28 pb-24 lg:py-36 px-5 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Ventra-style Giant Low-Contrast WORK Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-12 right-[-2vw] font-archivo font-black uppercase leading-none tracking-[-0.05em]"
        style={{
          fontSize: 'clamp(120px, 23vw, 360px)',
          color: 'rgba(244, 239, 230, 0.026)',
        }}
      >
        WORK
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto space-y-10 sm:space-y-14 lg:space-y-16">
        {/* Bold Asymmetric Masthead (Zero instructional noise!) */}
        <div>
          <h2 className="font-archivo text-[clamp(30px,6.2vw,74px)] font-black leading-[1.04] tracking-[-0.035em] flex flex-wrap items-baseline gap-x-3">
            <span>深度实证档案</span>
            <span className="font-display-serif italic font-normal text-[#DFB27C]">Archives.</span>
          </h2>
        </div>

        {/* Main 12-Col Layout: Left 7 Cols KVART Inverse List + Right 5 Cols Desktop Optical Aperture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT 7 COLS: KVART-Style Full-Bleed Inverse-Highlight Monumental List */}
          <div className="lg:col-span-7 divide-y divide-[#F4EFE6]/10 border-y border-[#F4EFE6]/10">
            {SELECTED_WORKS.map((item, idx) => {
              const isAct = idx === activeIdx
              return (
                <div
                  key={item.num}
                  className="transition-colors duration-300"
                  style={{
                    backgroundColor: isAct ? '#EFEAE2' : 'transparent',
                    color: isAct ? '#11100F' : '#F4EFE6',
                  }}
                >
                  <button
                    type="button"
                    data-cursor="OPEN"
                    onMouseEnter={() => {
                      if (idx !== activeIdx) {
                        hapticSound.tick(520 + idx * 45)
                        setActiveIdx(idx)
                      }
                    }}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={(e) => {
                      const isDesktop = window.matchMedia('(min-width: 1024px)').matches
                      if (isDesktop || isAct) {
                        onOpenChapter(item.slug, { x: e.clientX, y: e.clientY })
                      } else {
                        hapticSound.tick(520 + idx * 45)
                        setActiveIdx(idx)
                      }
                    }}
                    className="group relative cursor-pointer w-full text-left py-5 sm:py-6 lg:py-7 px-4 sm:px-6 flex items-start sm:items-center justify-between gap-4 sm:gap-6"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                      <span
                        className="font-archivo text-[clamp(18px,2vw,30px)] font-black leading-none shrink-0"
                        style={{ color: isAct ? '#C8552E' : 'rgba(244, 239, 230, 0.28)' }}
                      >
                        {item.num}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <div className="font-archivo text-[clamp(18px,4.4vw,30px)] lg:text-[clamp(20px,2vw,30px)] font-bold leading-snug tracking-[-0.02em]">
                          {item.title}
                        </div>
                        <div
                          className="font-mono-tech text-[11px] sm:text-[11.5px] leading-snug"
                          style={{ color: isAct ? '#5C534B' : 'rgba(244, 239, 230, 0.44)' }}
                        >
                          {item.tag}
                        </div>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="w-5 h-5 shrink-0 mt-1 sm:mt-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      style={{ color: isAct ? '#C8552E' : 'rgba(244, 239, 230, 0.32)' }}
                    />
                  </button>

                  {/* Phone & Tablet Inline Preview Drawer inside Active Highlight Row */}
                  <AnimatePresence initial={false}>
                    {isAct ? (
                      <motion.div
                        key={`mob-detail-${item.num}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26 }}
                        className="lg:hidden overflow-hidden"
                      >
                        <div className="px-4 sm:px-6 pb-6 pt-1 space-y-4">
                          <div className="flex items-baseline gap-3 pt-2 border-t border-[#11100F]/10">
                            <span className="font-archivo text-[26px] font-black leading-none text-[#C8552E]">
                              {item.metricBig}
                            </span>
                            <span className="text-[12px] text-[#5C534B]">{item.metricLabel}</span>
                          </div>
                          <div className="space-y-2 text-[13px] sm:text-[14px] leading-[1.7] text-[#3A342E]">
                            <div className="flex gap-2.5">
                              <span className="shrink-0 font-mono-tech text-[11px] text-[#7A7066] pt-0.5">问题</span>
                              <span>{item.problem}</span>
                            </div>
                            <div className="flex gap-2.5">
                              <span className="shrink-0 font-mono-tech text-[11px] text-[#C8552E] font-medium pt-0.5">决策</span>
                              <span className="text-[#141413]">{item.decision}</span>
                            </div>
                            <div className="flex gap-2.5">
                              <span className="shrink-0 font-mono-tech text-[11px] text-[#7A7066] pt-0.5">结果</span>
                              <span>{item.outcome}</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <button
                              type="button"
                              onClick={(e) => onOpenChapter(item.slug, { x: e.clientX, y: e.clientY })}
                              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#11100F] text-[#FAF8F4] text-[13px] font-medium"
                            >
                              <span>展开完整深读档案</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                            {item.liveUrl ? (
                              <a
                                href={item.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-mono-tech text-[12px] text-[#C8552E] underline underline-offset-4"
                              >
                                <span>{item.liveLabel}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* RIGHT 5 COLS (Desktop lg+): Ventra-Inspired Rotating Optical Aperture Dial + Clean Spec Spotlight */}
          <div className="hidden lg:flex lg:col-span-5 lg:sticky lg:top-28 flex-col items-start gap-9 pt-2">
            {/* Rotating Precision Optical Aperture Ring */}
            <div className="relative w-[270px] h-[270px] flex items-center justify-center self-center">
              <motion.svg
                viewBox="0 0 260 260"
                className="w-full h-full"
                animate={{ rotate: activeWork.angle }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                aria-hidden="true"
              >
                <circle
                  cx="130"
                  cy="130"
                  r="122"
                  fill="none"
                  stroke="rgba(244, 239, 230, 0.14)"
                  strokeWidth="1"
                />
                <circle
                  cx="130"
                  cy="130"
                  r="98"
                  fill="none"
                  stroke="rgba(223, 178, 124, 0.28)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                {Array.from({ length: 36 }).map((_, i) => {
                  const rad = (i * 10 * Math.PI) / 180
                  const isMajor = i % 6 === 0
                  const r1 = isMajor ? 108 : 114
                  const r2 = 122
                  return (
                    <line
                      key={i}
                      x1={130 + Math.cos(rad) * r1}
                      y1={130 + Math.sin(rad) * r1}
                      x2={130 + Math.cos(rad) * r2}
                      y2={130 + Math.sin(rad) * r2}
                      stroke={isMajor ? '#D45B33' : 'rgba(244, 239, 230, 0.24)'}
                      strokeWidth={isMajor ? 1.8 : 1}
                    />
                  )
                })}
                {[0, 60, 120].map((deg) => {
                  const rad = (deg * Math.PI) / 180
                  return (
                    <line
                      key={deg}
                      x1={130 - Math.cos(rad) * 76}
                      y1={130 - Math.sin(rad) * 76}
                      x2={130 + Math.cos(rad) * 76}
                      y2={130 + Math.sin(rad) * 76}
                      stroke="rgba(212, 91, 51, 0.34)"
                      strokeWidth="1"
                    />
                  )
                })}
              </motion.svg>

              {/* Center Live Metric Jewel Inside Aperture */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWork.num}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.24 }}
                    className="space-y-1"
                  >
                    <div className="font-archivo text-[40px] font-black leading-none text-[#EFEAE2]">
                      {activeWork.metricBig}
                    </div>
                    <div className="text-[11.5px] text-[#DFB27C] leading-snug max-w-[14ch] mx-auto">
                      {activeWork.metricLabel}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Active Narrative & Direct Links */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`proof-${activeWork.num}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="space-y-5 w-full"
              >
                <div className="space-y-3 text-[14px] leading-[1.78]">
                  <div className="grid grid-cols-[36px_1fr] gap-3 items-baseline">
                    <span className="font-mono-tech text-[11px] text-[#F4EFE6]/42">问题</span>
                    <span className="text-[#F4EFE6]/68">{activeWork.problem}</span>
                  </div>
                  <div className="grid grid-cols-[36px_1fr] gap-3 items-baseline">
                    <span className="font-mono-tech text-[11px] text-[#DFB27C]">决策</span>
                    <span className="text-[#F4EFE6]/92">{activeWork.decision}</span>
                  </div>
                  <div className="grid grid-cols-[36px_1fr] gap-3 items-baseline">
                    <span className="font-mono-tech text-[11px] text-[#F4EFE6]/42">结果</span>
                    <span className="text-[#F4EFE6]/74">{activeWork.outcome}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <button
                    type="button"
                    data-cursor="OPEN"
                    onClick={(e) => onOpenChapter(activeWork.slug, { x: e.clientX, y: e.clientY })}
                    className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D45B33] text-[#FAF8F4] text-[13.5px] font-medium hover:bg-[#E06840] transition-colors"
                  >
                    <span>展开完整深读档案</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {activeWork.liveUrl ? (
                    <a
                      href={activeWork.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-[12.5px] text-[#DFB27C] hover:text-[#F4EFE6] transition-colors"
                    >
                      <span>{activeWork.liveLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
