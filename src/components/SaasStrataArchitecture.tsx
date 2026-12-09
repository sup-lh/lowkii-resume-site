import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

export type StrataNodeId =
  | 'aibijian'
  | 'tutu'
  | 'jxxy'
  | 'mall'
  | 'data'
  | 'm1'
  | 'm2'
  | 'm3'
  | 'm4'
  | 'm5'

interface StrataNode {
  id: StrataNodeId
  tier: 'app' | 'hub' | 'infra'
  tierLabel: string
  role: string
  name: string
  domain?: string
  shortSpec: string
  story: string
  relationLabel: string
  connected: StrataNodeId[]
}

const STRATA_NODES: Record<StrataNodeId, StrataNode> = {
  // L3 · 前台应用层（作文 / 作图 / 学习中心）
  aibijian: {
    id: 'aibijian',
    tier: 'app',
    tierLabel: '前台应用 · 作文',
    role: '作文',
    name: '智能笔尖',
    domain: 'aibijian.com',
    shortSpec: 'AI 爆款图文主站 · 20W+/月',
    story: '打通选题、写作、配图、排版到多平台分发，单篇图文压进 1 分钟；依托租户与数据枢纽反哺选题，跑出 1.5 万+ 注册与 20W+/月主营收。',
    relationLabel: '接入双枢纽 · 复用 5/5 基建',
    connected: ['aibijian', 'mall', 'data', 'm1', 'm2', 'm3', 'm4', 'm5'],
  },
  tutu: {
    id: 'tutu',
    tier: 'app',
    tierLabel: '前台应用 · 作图',
    role: '作图',
    name: '超级图图',
    domain: 'tutu.aismrti.com',
    shortSpec: 'AI 视觉作图 · 异步排程',
    story: '面向创作者的 AI 图像生成端，由创作网关统一调度绘图模型，结合 RocketMQ 异步排程与版权校验形成稳定出图闭环。',
    relationLabel: '接入租户中心 · 复用 4/5 基建',
    connected: ['tutu', 'mall', 'm1', 'm2', 'm4', 'm5'],
  },
  jxxy: {
    id: 'jxxy',
    tier: 'app',
    tierLabel: '前台应用 · 学习中心',
    role: '学习中心',
    name: '觉醒学院',
    domain: 'jxxy.aismrti.com',
    shortSpec: '体系化课程 · 学员留存',
    story: '承接自媒体创作者的课程交付与社群成长，直接复用账号、支付与数据中台追踪学员完课与复购留存。',
    relationLabel: '接入双枢纽 · 复用 4/5 基建',
    connected: ['jxxy', 'mall', 'data', 'm1', 'm2', 'm3', 'm4'],
  },

  // L2 · 平台枢纽层（多租户中心 × 数据中台）
  mall: {
    id: 'mall',
    tier: 'hub',
    tierLabel: '平台枢纽 · 多租户中心',
    role: '多租户中心',
    name: '应用商城',
    domain: 'aiawaken.com',
    shortSpec: 'businessId 租户隔离 · 多店铺分发与三级分销',
    story: '整个矩阵的多租户治理中枢：以 businessId 实现单账号多店铺隔离，统筹作文、作图与学习中心的应用编排、会员权益与三级分销结算。',
    relationLabel: '向上统筹 3 大前台 · 向下挂载 4 项基建',
    connected: ['mall', 'aibijian', 'tutu', 'jxxy', 'm1', 'm2', 'm4', 'm5'],
  },
  data: {
    id: 'data',
    tier: 'hub',
    tierLabel: '平台枢纽 · 数据中台',
    role: '数据中台',
    name: '笔尖数据',
    domain: 'bijiandata.com',
    shortSpec: '跨平台爆款文章与财务流水沉淀 · 双向反哺业务',
    story: '既是独立运行的跨平台媒体数据站，也是驱动矩阵增长的数据中台：向下汇总五站文章与账务流水，向上实时反哺智能笔尖爆款选题与觉醒学院课程迭代。',
    relationLabel: '向上反哺作文与学习 · 向下贯通数据底座',
    connected: ['data', 'aibijian', 'jxxy', 'm1', 'm3', 'm4'],
  },

  // L1 · 共享基建中台（5 大通用中台 · 100% SDK 复用）
  m1: {
    id: 'm1',
    tier: 'infra',
    tierLabel: '基建中台 · 01',
    role: '用户中心',
    name: '用户中心',
    shortSpec: '多租户账号隔离',
    story: '沉淀跨站统一账号体系与 businessId 租户隔离模型，支持单用户无缝切换多店铺与多应用，无需重复建设用户表。',
    relationLabel: '支撑全站 3 应用 × 2 枢纽',
    connected: ['m1', 'mall', 'data', 'aibijian', 'tutu', 'jxxy'],
  },
  m2: {
    id: 'm2',
    tier: 'infra',
    tierLabel: '基建中台 · 02',
    role: '支付中心',
    name: '支付中心',
    shortSpec: '三级计费状态机',
    story: '设计「平台币 + 会员 + 应用积分」三级计费体系与严格支付状态机，统一处理订单回调、退款与租户分销对账，保障账务零误差。',
    relationLabel: '支撑租户中心与 3 大变现应用',
    connected: ['m2', 'mall', 'aibijian', 'tutu', 'jxxy'],
  },
  m3: {
    id: 'm3',
    tier: 'infra',
    tierLabel: '基建中台 · 03',
    role: '数据底座',
    name: '数据底座',
    shortSpec: '跨站内容与流水',
    story: '提供统一的跨站文章采集、行为事件与财务流水沉淀管道，直接支撑笔尖数据中台与主站经营复盘。',
    relationLabel: '直连笔尖数据中台 · 反哺作文与学习',
    connected: ['m3', 'data', 'aibijian', 'jxxy'],
  },
  m4: {
    id: 'm4',
    tier: 'infra',
    tierLabel: '基建中台 · 04',
    role: 'SSO 单点',
    name: 'SSO 单点登录',
    shortSpec: 'JWE 跨站令牌',
    story: '基于 JWE 签发跨五站统一身份令牌，用户在作文、作图、学习、数据与租户商城之间一键免密跳转，打通全域转化漏斗。',
    relationLabel: '贯通全站 5 个独立域名',
    connected: ['m4', 'mall', 'data', 'aibijian', 'tutu', 'jxxy'],
  },
  m5: {
    id: 'm5',
    tier: 'infra',
    tierLabel: '基建中台 · 05',
    role: '创作网关',
    name: 'AI 创作网关',
    shortSpec: '多模型与 B 端 API',
    story: '中心化管控多模型密钥、路由降级与单次调用成本监控，既支撑作文/作图高频并发，又通过租户中心对外开放 B 端 APIKey 接入。',
    relationLabel: '驱动作文 · 作图 · B 端开放 API',
    connected: ['m5', 'mall', 'aibijian', 'tutu'],
  },
}

const APP_IDS: StrataNodeId[] = ['aibijian', 'tutu', 'jxxy']
const HUB_IDS: StrataNodeId[] = ['mall', 'data']
const INFRA_IDS: StrataNodeId[] = ['m1', 'm2', 'm3', 'm4', 'm5']

// X coordinates (out of 600) aligning cleanly to grid centers:
// 3 apps -> 100, 300, 500
// 2 hubs -> 150, 450
// 5 infra -> 60, 180, 300, 420, 540
const APP_X: Record<string, number> = { aibijian: 100, tutu: 300, jxxy: 500 }
const HUB_X: Record<string, number> = { mall: 150, data: 450 }
const INFRA_X: Record<string, number> = { m1: 60, m2: 180, m3: 300, m4: 420, m5: 540 }

// True topology edges (purely 90-degree orthogonal conduits — zero diagonal spaghetti!)
const UPPER_EDGES: Array<{ app: StrataNodeId; hub: StrataNodeId; busY: number }> = [
  { app: 'aibijian', hub: 'mall', busY: 14 },
  { app: 'tutu', hub: 'mall', busY: 22 },
  { app: 'jxxy', hub: 'mall', busY: 30 },
  { app: 'aibijian', hub: 'data', busY: 22 },
  { app: 'jxxy', hub: 'data', busY: 14 },
]

const LOWER_EDGES: Array<{ hub: StrataNodeId; infra: StrataNodeId; busY: number }> = [
  { hub: 'mall', infra: 'm1', busY: 14 },
  { hub: 'mall', infra: 'm2', busY: 20 },
  { hub: 'mall', infra: 'm4', busY: 28 },
  { hub: 'mall', infra: 'm5', busY: 34 },
  { hub: 'data', infra: 'm1', busY: 28 },
  { hub: 'data', infra: 'm3', busY: 16 },
  { hub: 'data', infra: 'm4', busY: 22 },
]

interface SaasStrataArchitectureProps {
  variant?: 'stage' | 'detail'
  initialSelected?: StrataNodeId
}

export function SaasStrataArchitecture({
  variant = 'stage',
  initialSelected = 'aibijian',
}: SaasStrataArchitectureProps) {
  const [selectedId, setSelectedId] = useState<StrataNodeId>(initialSelected)
  const activeNode = STRATA_NODES[selectedId]
  const activeSet = new Set<StrataNodeId>(activeNode.connected)

  // Two-Ink Blueprint Palette (Porcelain Paper #F3F6FA × Cobalt #1E4D8C × Vermilion #C45537)
  const ink = '#142238'
  const body = '#3E506B'
  const muted = '#6E8099'
  const cobalt = '#1E4D8C'
  const vermilion = '#C45537'
  const rule = 'rgba(20, 34, 56, 0.12)'
  const ruleStrong = 'rgba(20, 34, 56, 0.22)'

  const selectNode = (id: StrataNodeId) => {
    if (id !== selectedId) {
      hapticSound.tick(560)
      setSelectedId(id)
    }
  }

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
      {/* ====================================================================
          LEFT 8 COLS: Two-Ink 3-Tier Architectural Cross-Section
          Left Elevation Axis (前台应用 / 平台枢纽 / 共享基建) + Edge-to-Edge 90° Orthogonal Buses!
         ==================================================================== */}
      <div className="lg:col-span-8 flex flex-col justify-center">
        {/* TIER 03 · 前台应用层 */}
        <div className="grid grid-cols-1 md:grid-cols-[88px_1fr] items-stretch gap-3 md:gap-4">
          <div className="flex md:flex-col justify-between md:justify-center md:text-right md:pr-2 py-1">
            <span className="font-mono-tech text-[11px]" style={{ color: vermilion }}>
              L3
            </span>
            <span className="text-[12.5px] font-medium leading-snug" style={{ color: ink }}>
              前台应用
            </span>
            <span className="hidden md:block text-[11.5px]" style={{ color: muted }}>
              三端业务
            </span>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-3 border divide-y sm:divide-y-0 sm:divide-x bg-white/88"
            style={{ borderColor: ruleStrong }}
          >
            {APP_IDS.map((id) => {
              const node = STRATA_NODES[id]
              const isSelected = selectedId === id
              const isLinked = activeSet.has(id)
              return (
                <button
                  key={id}
                  type="button"
                  onMouseEnter={() => selectNode(id)}
                  onFocus={() => selectNode(id)}
                  onClick={() => selectNode(id)}
                  className="relative cursor-pointer px-4 sm:px-5 py-5 sm:py-6 text-left transition-all duration-200 flex flex-col justify-between gap-3"
                  style={{
                    borderColor: rule,
                    backgroundColor: isSelected
                      ? 'rgba(196, 85, 55, 0.065)'
                      : isLinked
                        ? 'rgba(30, 77, 140, 0.045)'
                        : 'transparent',
                    opacity: isLinked ? 1 : 0.42,
                  }}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId={`strata-app-ridge-${variant}`}
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-x-0 top-0 h-[2.5px]"
                      style={{ backgroundColor: vermilion }}
                    />
                  ) : null}

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[12px] font-medium"
                      style={{ color: isSelected ? vermilion : cobalt }}
                    >
                      {node.role}
                    </span>
                    <span
                      className="w-1.5 h-1.5 rounded-full transition-opacity"
                      style={{
                        backgroundColor: isSelected ? vermilion : cobalt,
                        opacity: isLinked ? 1 : 0.25,
                      }}
                    />
                  </div>

                  <div>
                    <div className="font-serif-cn text-[19px] sm:text-[22px] font-semibold leading-snug" style={{ color: ink }}>
                      {node.name}
                    </div>
                    <div className="text-[12px] mt-1.5 leading-snug" style={{ color: muted }}>
                      {node.shortSpec}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* ORTHOGONAL BUS A: Edge-to-Edge L3 Apps ↔ L2 Hubs (Zero broken wires!) */}
        <div className="grid grid-cols-1 md:grid-cols-[88px_1fr] gap-3 md:gap-4">
          <div className="hidden md:block" />
          <svg
            viewBox="0 0 600 44"
            preserveAspectRatio="none"
            className="w-full h-[38px] sm:h-[44px] shrink-0 overflow-visible block"
            aria-hidden="true"
          >
            {UPPER_EDGES.map((edge, idx) => {
              const x1 = APP_X[edge.app]
              const x2 = HUB_X[edge.hub]
              const active = activeSet.has(edge.app) && activeSet.has(edge.hub)
              const direct = selectedId === edge.app || selectedId === edge.hub
              const d = `M ${x1} 0 L ${x1} ${edge.busY} L ${x2} ${edge.busY} L ${x2} 44`
              return (
                <path
                  key={`u-${idx}`}
                  d={d}
                  fill="none"
                  stroke={direct && active ? vermilion : active ? cobalt : 'rgba(20, 34, 56, 0.12)'}
                  strokeWidth={direct && active ? 1.8 : active ? 1.3 : 1}
                  strokeDasharray={active ? undefined : '3 3'}
                  style={{ transition: 'stroke 220ms ease, stroke-width 220ms ease' }}
                />
              )
            })}
            {HUB_IDS.map((hubId) => {
              const linked = activeSet.has(hubId)
              return (
                <circle
                  key={`u-dot-${hubId}`}
                  cx={HUB_X[hubId]}
                  cy="42"
                  r="2.8"
                  fill={selectedId === hubId ? vermilion : linked ? cobalt : 'rgba(20, 34, 56, 0.22)'}
                />
              )
            })}
          </svg>
        </div>

        {/* TIER 02 · 平台枢纽层（应用商城·多租户中心 × 笔尖数据·数据中台） */}
        <div className="grid grid-cols-1 md:grid-cols-[88px_1fr] items-stretch gap-3 md:gap-4">
          <div className="flex md:flex-col justify-between md:justify-center md:text-right md:pr-2 py-1">
            <span className="font-mono-tech text-[11px]" style={{ color: cobalt }}>
              L2
            </span>
            <span className="text-[12.5px] font-medium leading-snug" style={{ color: ink }}>
              平台枢纽
            </span>
            <span className="hidden md:block text-[11.5px]" style={{ color: muted }}>
              租户 × 数据
            </span>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 border divide-y sm:divide-y-0 sm:divide-x"
            style={{
              borderColor: ruleStrong,
              backgroundColor: 'rgba(30, 77, 140, 0.045)',
            }}
          >
            {HUB_IDS.map((id) => {
              const node = STRATA_NODES[id]
              const isSelected = selectedId === id
              const isLinked = activeSet.has(id)
              return (
                <button
                  key={id}
                  type="button"
                  onMouseEnter={() => selectNode(id)}
                  onFocus={() => selectNode(id)}
                  onClick={() => selectNode(id)}
                  className="relative cursor-pointer px-5 py-5 text-left transition-all duration-200 flex items-center justify-between gap-4"
                  style={{
                    borderColor: ruleStrong,
                    backgroundColor: isSelected
                      ? 'rgba(196, 85, 55, 0.08)'
                      : isLinked
                        ? 'rgba(255, 255, 255, 0.72)'
                        : 'transparent',
                    opacity: isLinked ? 1 : 0.44,
                  }}
                >
                  {isSelected ? (
                    <span
                      className="absolute inset-y-0 left-0 w-[3px]"
                      style={{ backgroundColor: vermilion }}
                    />
                  ) : null}

                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-serif-cn text-[19px] sm:text-[20px] font-semibold" style={{ color: ink }}>
                        {node.name}
                      </span>
                      <span
                        className="text-[12px] font-medium"
                        style={{ color: isSelected ? vermilion : cobalt }}
                      >
                        {node.role}
                      </span>
                    </div>
                    <div className="text-[12.5px] mt-1.5 leading-snug" style={{ color: body }}>
                      {node.shortSpec}
                    </div>
                  </div>

                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{
                      backgroundColor: isSelected ? vermilion : isLinked ? cobalt : 'rgba(20, 34, 56, 0.18)',
                    }}
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* ORTHOGONAL BUS B: Edge-to-Edge L2 Hubs ↔ L1 Infrastructure Bedrock */}
        <div className="grid grid-cols-1 md:grid-cols-[88px_1fr] gap-3 md:gap-4">
          <div className="hidden md:block" />
          <svg
            viewBox="0 0 600 44"
            preserveAspectRatio="none"
            className="w-full h-[38px] sm:h-[44px] shrink-0 overflow-visible block"
            aria-hidden="true"
          >
            {LOWER_EDGES.map((edge, idx) => {
              const x1 = HUB_X[edge.hub]
              const x2 = INFRA_X[edge.infra]
              const active = activeSet.has(edge.hub) && activeSet.has(edge.infra)
              const direct = selectedId === edge.hub || selectedId === edge.infra
              const d = `M ${x1} 0 L ${x1} ${edge.busY} L ${x2} ${edge.busY} L ${x2} 44`
              return (
                <path
                  key={`l-${idx}`}
                  d={d}
                  fill="none"
                  stroke={direct && active ? vermilion : active ? cobalt : 'rgba(20, 34, 56, 0.12)'}
                  strokeWidth={direct && active ? 1.8 : active ? 1.3 : 1}
                  strokeDasharray={active ? undefined : '3 3'}
                  style={{ transition: 'stroke 220ms ease, stroke-width 220ms ease' }}
                />
              )
            })}
            {INFRA_IDS.map((infraId) => {
              const linked = activeSet.has(infraId)
              return (
                <circle
                  key={`l-dot-${infraId}`}
                  cx={INFRA_X[infraId]}
                  cy="42"
                  r="2.6"
                  fill={selectedId === infraId ? vermilion : linked ? cobalt : 'rgba(20, 34, 56, 0.22)'}
                />
              )
            })}
          </svg>
        </div>

        {/* TIER 01 · 共享基建中台（Load-Bearing Bedrock Slab — Deep Prussian Ink） */}
        <div className="grid grid-cols-1 md:grid-cols-[88px_1fr] items-stretch gap-3 md:gap-4">
          <div className="flex md:flex-col justify-between md:justify-center md:text-right md:pr-2 py-1">
            <span className="font-mono-tech text-[11px]" style={{ color: ink }}>
              L1
            </span>
            <span className="text-[12.5px] font-medium leading-snug" style={{ color: ink }}>
              共享基建
            </span>
            <span className="hidden md:block text-[11.5px]" style={{ color: muted }}>
              100% SDK
            </span>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x bg-[#152338] text-[#F3F6FA]"
            style={{ borderColor: 'rgba(243, 246, 250, 0.14)' }}
          >
            {INFRA_IDS.map((id, idx) => {
              const node = STRATA_NODES[id]
              const isSelected = selectedId === id
              const isLinked = activeSet.has(id)
              return (
                <button
                  key={id}
                  type="button"
                  onMouseEnter={() => selectNode(id)}
                  onFocus={() => selectNode(id)}
                  onClick={() => selectNode(id)}
                  className="relative cursor-pointer px-3.5 py-5 text-left transition-all duration-200 flex flex-col justify-between gap-2.5"
                  style={{
                    borderColor: 'rgba(243, 246, 250, 0.14)',
                    backgroundColor: isSelected
                      ? 'rgba(196, 85, 55, 0.22)'
                      : isLinked
                        ? 'rgba(255, 255, 255, 0.05)'
                        : 'transparent',
                    opacity: isLinked ? 1 : 0.42,
                  }}
                >
                  {isSelected || isLinked ? (
                    <span
                      className="absolute inset-x-0 top-0 h-[2px]"
                      style={{
                        backgroundColor: isSelected ? vermilion : '#7AA8E6',
                      }}
                    />
                  ) : null}

                  <div className="font-mono-tech text-[11px]" style={{ color: isSelected ? '#F29A7D' : '#8DB4E8' }}>
                    0{idx + 1}
                  </div>
                  <div>
                    <div className="font-serif-cn text-[15.5px] font-semibold leading-snug text-[#F3F6FA]">
                      {node.role}
                    </div>
                    <div className="text-[11.5px] mt-1 leading-snug text-[#F3F6FA]/68">
                      {node.shortSpec}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* ====================================================================
          RIGHT 4 COLS: Still Stationary Focal Inspector (Borderless 1px Hairline!)
         ==================================================================== */}
      <div
        className="lg:col-span-4 lg:border-l lg:pl-8 xl:pl-10 flex flex-col justify-between gap-6 py-1"
        style={{ borderColor: ruleStrong }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="space-y-4"
          >
            <div className="text-[12.5px] font-medium" style={{ color: vermilion }}>
              {activeNode.tierLabel}
            </div>

            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-serif-cn text-[clamp(26px,2.2vw,34px)] font-semibold leading-tight" style={{ color: ink }}>
                {activeNode.name}
              </h3>
              {activeNode.domain ? (
                <span className="font-mono-tech text-[12px] shrink-0" style={{ color: cobalt }}>
                  {activeNode.domain}
                </span>
              ) : null}
            </div>

            <p className="text-[15px] leading-[1.85]" style={{ color: body }}>
              {activeNode.story}
            </p>

            <div className="pt-4 border-t text-[13px] font-medium" style={{ borderColor: rule, color: cobalt }}>
              {activeNode.relationLabel}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Stationary Global Proof Footer (Never jumps while inspecting nodes!) */}
        <div
          className="pt-5 border-t grid grid-cols-2 gap-x-5 gap-y-4"
          style={{ borderColor: ruleStrong }}
        >
          <div>
            <div className="font-display-serif text-[32px] leading-none" style={{ color: vermilion }}>
              20W+<span className="font-sans text-[13px] font-medium ml-0.5">/月</span>
            </div>
            <div className="text-[12.5px] mt-1.5" style={{ color: muted }}>
              主营收 GMV
            </div>
          </div>
          <div>
            <div className="font-display-serif text-[32px] leading-none" style={{ color: ink }}>
              1.5<span className="font-sans text-[13px] font-medium ml-0.5">万+</span>
            </div>
            <div className="text-[12.5px] mt-1.5" style={{ color: muted }}>
              注册用户与千级日活
            </div>
          </div>
          <div className="col-span-2 pt-3 border-t space-y-1 text-[12px]" style={{ borderColor: rule }}>
            <div className="flex items-center justify-between" style={{ color: muted }}>
              <span>上新周期 3–4 个月 → 1 个月</span>
              <span style={{ color: ink }}>3 人全栈运维</span>
            </div>
            <div className="font-mono-tech text-[11.5px]" style={{ color: muted }}>
              SpringBoot · Nacos · RocketMQ · OpenResty
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
