import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

export type StrataNodeId =
  | 'aibijian'
  | 'tutu'
  | 'jxxy'
  | 'mall'
  | 'm1'
  | 'm2'
  | 'data'
  | 'm4'
  | 'm5'

interface StrataNode {
  id: StrataNodeId
  tier: 'app' | 'tenant' | 'infra'
  tierLabel: string
  role: string
  name: string
  domain?: string
  shortSpec: string
  story: string
  relationLabel: string
}

const STRATA_NODES: Record<StrataNodeId, StrataNode> = {
  // L3 · 三大前台应用（直接输入网址或从应用商城进入皆可）
  aibijian: {
    id: 'aibijian',
    tier: 'app',
    tierLabel: '前台应用 · 图文创作（第 1 站）',
    role: '图文创作',
    name: '智能笔尖',
    domain: 'aibijian.com',
    shortSpec: 'AI 图文创作主站 · 单篇 <1 分钟',
    story: '串联选题、AI 写作、配图、排版到多平台分发全链路，单篇图文成稿压进 1 分钟；支持域名直达或由应用商城一键进入。',
    relationLabel: 'L3 前台应用 · 依赖五大共享底座 SDK',
  },
  tutu: {
    id: 'tutu',
    tier: 'app',
    tierLabel: '前台应用 · AI 作图（第 2 站）',
    role: 'AI 作图',
    name: '超级图图',
    domain: 'tutu.aismrti.com',
    shortSpec: '异步队列出图 · 版权校验',
    story: '面向创作者的 AI 视觉生成端，通过 AI 创作网关调度多生图模型，并以 RocketMQ 异步队列解耦长耗时任务与版权校验。',
    relationLabel: 'L3 前台应用 · 依赖五大共享底座 SDK',
  },
  jxxy: {
    id: 'jxxy',
    tier: 'app',
    tierLabel: '前台应用 · 学习中心（第 3 站）',
    role: '学习中心',
    name: '觉醒学院',
    domain: 'jxxy.aismrti.com',
    shortSpec: '课程交付 · 留存追踪',
    story: '承接创作者课程交付与社群留存，直接复用用户中心、支付中心与笔尖数据底座，无需单独维护账号和订单体系。',
    relationLabel: 'L3 前台应用 · 依赖五大共享底座 SDK',
  },

  // L2 · 统一租户与管理平台（通栏控制面 · 第 4 站）
  mall: {
    id: 'mall',
    tier: 'tenant',
    tierLabel: '租户与管理平台（第 4 站）',
    role: '多租户中心',
    name: '应用商城',
    domain: 'aiawaken.com',
    shortSpec: '多店铺隔离 · 统一入口与三级分销控制面',
    story: '面向全矩阵用户的多租户控制面：以 businessId 实现单账号多店铺行级隔离，集中承载前台三端入口分发、租户开通、权限配置与三级分销管理。',
    relationLabel: 'L2 控制面 · 统管图文创作、AI 作图与学习中心租户治理',
  },

  // L1 · 五大共享基建底座（统一 SDK 接入 · 含第 5 站「笔尖数据」）
  m1: {
    id: 'm1',
    tier: 'infra',
    tierLabel: '共享底座 · 01',
    role: '用户中心',
    name: '用户中心',
    shortSpec: 'businessId 多租户隔离',
    story: '沉淀跨站统一账号与 businessId 租户隔离模型，支持单账号无缝切换多店铺与多应用，新站点引入 SDK 即可复用。',
    relationLabel: 'L1 共享底座 · 统一 SDK 跨站接入',
  },
  m2: {
    id: 'm2',
    tier: 'infra',
    tierLabel: '共享底座 · 02',
    role: '支付中心',
    name: '支付中心',
    shortSpec: '幂等回调 · 防并发超扣',
    story: '设计「平台币 + 会员 + 积分」三级计费模型与单向支付状态机，通过回调幂等校验与原子扣减防并发超扣，保障订单退款与分销对账一致。',
    relationLabel: 'L1 共享底座 · 统一 SDK 跨站接入',
  },
  data: {
    id: 'data',
    tier: 'infra',
    tierLabel: '共享底座 · 03 · 独立数据站（第 5 站）',
    role: '笔尖数据',
    name: '笔尖数据',
    domain: 'bijiandata.com',
    shortSpec: '独立站点兼数据中台',
    story: '兼具双重身份：对外是独立域名运行的爆款与媒体数据站点（第 5 站），对内作为全矩阵共享数据底座，沉淀爆款选题与财务流水反哺前台业务。',
    relationLabel: '第 5 站（独立数据站）+ L1 全站共享数据中台',
  },
  m4: {
    id: 'm4',
    tier: 'infra',
    tierLabel: '共享底座 · 04',
    role: 'SSO 单点',
    name: 'SSO 单点登录',
    shortSpec: 'JWE 跨 5 站令牌',
    story: '基于 JWE 签发跨五站统一身份令牌，用户在应用商城、三大前台应用与笔尖数据之间免密跳转，保持登录态与权限上下文一致。',
    relationLabel: 'L1 共享底座 · 贯通全部 5 个独立域名',
  },
  m5: {
    id: 'm5',
    tier: 'infra',
    tierLabel: '共享底座 · 05',
    role: '创作网关',
    name: 'AI 创作网关',
    shortSpec: '多模型路由 · B 端 APIKey',
    story: '中心化管控多模型密钥、路由降级与调用成本监控，既承接图文创作与作图高频并发，也通过租户体系对外开放 B 端 APIKey 接入。',
    relationLabel: 'L1 共享底座 · 支撑前台并发与 B 端开放接入',
  },
}

const APP_IDS: StrataNodeId[] = ['aibijian', 'tutu', 'jxxy']
const INFRA_IDS: StrataNodeId[] = ['m1', 'm2', 'data', 'm4', 'm5']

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

  // Two-Ink Porcelain Blueprint Palette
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
          LEFT 8 COLS: Pure Wire-Free 3-Layer Architectural Slab Section
          L3 前台应用（作文 · 作图 · 学习中心 — 直达域名或由商城进入）
          L2 租户平台（应用商城 — 统一租户中心与后台管理，通栏承载）
          L1 共享底座（用户 · 支付 · 笔尖数据 · SSO · 创作网关 — 全站共用）
         ==================================================================== */}
      <div className="lg:col-span-8 flex flex-col justify-center gap-3.5">
        {/* TIER 03 · 三大前台应用 */}
        <div className="grid grid-cols-1 md:grid-cols-[84px_1fr] items-stretch gap-2.5 md:gap-4">
          <div className="flex md:flex-col justify-between md:justify-center md:text-right md:pr-2 py-1">
            <span className="font-mono-tech text-[11px]" style={{ color: vermilion }}>
              L3
            </span>
            <span className="text-[12.5px] font-medium leading-snug" style={{ color: ink }}>
              前台应用
            </span>
            <span className="hidden md:block text-[11.5px]" style={{ color: muted }}>
              三端直达
            </span>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-3 border divide-y sm:divide-y-0 sm:divide-x bg-white/90"
            style={{ borderColor: ruleStrong }}
          >
            {APP_IDS.map((id) => {
              const node = STRATA_NODES[id]
              const isSelected = selectedId === id
              return (
                <button
                  key={id}
                  type="button"
                  onMouseEnter={() => selectNode(id)}
                  onFocus={() => selectNode(id)}
                  onClick={() => selectNode(id)}
                  className="relative cursor-pointer px-5 py-6 text-left transition-colors duration-200 flex flex-col justify-between gap-4"
                  style={{
                    borderColor: rule,
                    backgroundColor: isSelected ? 'rgba(196, 85, 55, 0.065)' : 'transparent',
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
                        backgroundColor: vermilion,
                        opacity: isSelected ? 1 : 0,
                      }}
                    />
                  </div>

                  <div>
                    <div className="font-serif-cn text-[20px] sm:text-[22px] font-semibold leading-snug" style={{ color: ink }}>
                      {node.name}
                    </div>
                    <div className="text-[12.5px] mt-1.5 leading-snug" style={{ color: muted }}>
                      {node.shortSpec}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* TIER 02 · 应用商城（通栏租户与管理平台） */}
        <div className="grid grid-cols-1 md:grid-cols-[84px_1fr] items-stretch gap-2.5 md:gap-4">
          <div className="flex md:flex-col justify-between md:justify-center md:text-right md:pr-2 py-1">
            <span className="font-mono-tech text-[11px]" style={{ color: cobalt }}>
              L2
            </span>
            <span className="text-[12.5px] font-medium leading-snug" style={{ color: ink }}>
              租户平台
            </span>
            <span className="hidden md:block text-[11.5px]" style={{ color: muted }}>
              统一管理
            </span>
          </div>

          {(() => {
            const node = STRATA_NODES.mall
            const isSelected = selectedId === 'mall'
            return (
              <button
                type="button"
                onMouseEnter={() => selectNode('mall')}
                onFocus={() => selectNode('mall')}
                onClick={() => selectNode('mall')}
                className="relative cursor-pointer w-full border px-5 sm:px-6 py-5 text-left transition-colors duration-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                style={{
                  borderColor: isSelected ? vermilion : ruleStrong,
                  backgroundColor: isSelected
                    ? 'rgba(196, 85, 55, 0.08)'
                    : 'rgba(30, 77, 140, 0.06)',
                }}
              >
                {isSelected ? (
                  <span
                    className="absolute inset-y-0 left-0 w-[3px]"
                    style={{ backgroundColor: vermilion }}
                  />
                ) : null}

                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-serif-cn text-[20px] sm:text-[22px] font-semibold" style={{ color: ink }}>
                      {node.name}
                    </span>
                    <span
                      className="text-[12.5px] font-medium"
                      style={{ color: isSelected ? vermilion : cobalt }}
                    >
                      {node.role}
                    </span>
                  </div>
                  <div className="text-[13px] leading-snug" style={{ color: body }}>
                    {node.shortSpec}
                  </div>
                </div>

                <div className="font-mono-tech text-[12px] shrink-0" style={{ color: isSelected ? vermilion : cobalt }}>
                  {node.domain}
                </div>
              </button>
            )
          })()}
        </div>

        {/* TIER 01 · 五大共享基建底座（全站共用 · 含 03 笔尖数据） */}
        <div className="grid grid-cols-1 md:grid-cols-[84px_1fr] items-stretch gap-2.5 md:gap-4">
          <div className="flex md:flex-col justify-between md:justify-center md:text-right md:pr-2 py-1">
            <span className="font-mono-tech text-[11px]" style={{ color: ink }}>
              L1
            </span>
            <span className="text-[12.5px] font-medium leading-snug" style={{ color: ink }}>
              共享底座
            </span>
            <span className="hidden md:block text-[11.5px]" style={{ color: muted }}>
              统一 SDK
            </span>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x bg-[#152338] text-[#F3F6FA]"
            style={{ borderColor: 'rgba(243, 246, 250, 0.14)' }}
          >
            {INFRA_IDS.map((id, idx) => {
              const node = STRATA_NODES[id]
              const isSelected = selectedId === id
              const isDataHub = id === 'data'
              return (
                <button
                  key={id}
                  type="button"
                  onMouseEnter={() => selectNode(id)}
                  onFocus={() => selectNode(id)}
                  onClick={() => selectNode(id)}
                  className="relative cursor-pointer px-4 py-5 text-left transition-colors duration-200 flex flex-col justify-between gap-3"
                  style={{
                    borderColor: 'rgba(243, 246, 250, 0.14)',
                    backgroundColor: isSelected
                      ? 'rgba(196, 85, 55, 0.24)'
                      : isDataHub
                        ? 'rgba(122, 168, 230, 0.08)'
                        : 'transparent',
                  }}
                >
                  {isSelected ? (
                    <span
                      className="absolute inset-x-0 top-0 h-[2.5px]"
                      style={{ backgroundColor: vermilion }}
                    />
                  ) : null}

                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px]" style={{ color: isSelected ? '#F29A7D' : '#8DB4E8' }}>
                      0{idx + 1}
                    </span>
                    {isDataHub ? (
                      <span className="text-[10.5px]" style={{ color: isSelected ? '#F29A7D' : '#8DB4E8' }}>
                        独立站
                      </span>
                    ) : null}
                  </div>
                  <div>
                    <div className="font-serif-cn text-[16px] font-semibold leading-snug text-[#F3F6FA]">
                      {node.role}
                    </div>
                    <div className="text-[12px] mt-1 leading-snug text-[#F3F6FA]/68">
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

        {/* Concise Matrix Topology & Runtime Footer (Zero Duplicate Cover KPIs!) */}
        <div
          className="pt-5 border-t space-y-2.5 text-[12px]"
          style={{ borderColor: ruleStrong }}
        >
          <div style={{ color: body }}>
            <span className="font-medium" style={{ color: ink }}>5 站构成：</span>
            L3 三端应用 + L2 应用商城 + L1 笔尖数据（独立数据站）
          </div>
          <div className="font-mono-tech text-[11.5px]" style={{ color: muted }}>
            SpringBoot · Nacos · RocketMQ · OpenResty · Docker · Vue3
          </div>
        </div>
      </div>
    </div>
  )
}
