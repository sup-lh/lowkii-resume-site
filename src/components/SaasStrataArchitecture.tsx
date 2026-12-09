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
    tierLabel: '前台应用 · 作文',
    role: '作文',
    name: '智能笔尖',
    domain: 'aibijian.com',
    shortSpec: 'AI 爆款图文主站 · 20W+/月',
    story: '打通选题、写作、配图、排版到多平台分发，单篇图文压进 1 分钟；既可直达域名使用，也可从应用商城一键进入，沉淀 1.5 万+ 注册与 20W+/月主营收。',
    relationLabel: '直达网址或由应用商城进入 · 共用五大基建底座',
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
    relationLabel: '直达网址或由应用商城进入 · 共用五大基建底座',
  },
  jxxy: {
    id: 'jxxy',
    tier: 'app',
    tierLabel: '前台应用 · 学习中心',
    role: '学习中心',
    name: '觉醒学院',
    domain: 'jxxy.aismrti.com',
    shortSpec: '体系化课程 · 学员留存',
    story: '承接自媒体创作者的课程交付与社群成长，直接复用账号、支付与笔尖数据追踪学员完课与长期留存。',
    relationLabel: '直达网址或由应用商城进入 · 共用五大基建底座',
  },

  // L2 · 统一租户与管理平台（通栏控制面）
  mall: {
    id: 'mall',
    tier: 'tenant',
    tierLabel: '租户与管理平台',
    role: '多租户中心',
    name: '应用商城',
    domain: 'aiawaken.com',
    shortSpec: '所有用户的租户中心 · 统一入口、多店铺隔离与分销管理',
    story: '面向所有用户的多租户应用平台：以 businessId 实现单账号多店铺隔离，承担三大前台应用的统一入口、租户开通、权限配置与三级分销管理。',
    relationLabel: '统筹作文 · 作图 · 学习中心的租户与后台管理',
  },

  // L1 · 五大共享基建底座（全站共用 · 100% SDK 复用）
  m1: {
    id: 'm1',
    tier: 'infra',
    tierLabel: '共享底座 · 01',
    role: '用户中心',
    name: '用户中心',
    shortSpec: '多租户账号隔离',
    story: '沉淀跨站统一账号体系与 businessId 租户隔离模型，支持单用户无缝切换多店铺与多应用，无需重复建设用户体系。',
    relationLabel: '全站共享基建 · 核心 SDK 100% 复用',
  },
  m2: {
    id: 'm2',
    tier: 'infra',
    tierLabel: '共享底座 · 02',
    role: '支付中心',
    name: '支付中心',
    shortSpec: '三级计费状态机',
    story: '设计「平台币 + 会员 + 应用积分」三级计费体系与严格支付状态机，统一处理订单回调、退款与租户分销对账，保障账务一致。',
    relationLabel: '全站共享基建 · 核心 SDK 100% 复用',
  },
  data: {
    id: 'data',
    tier: 'infra',
    tierLabel: '共享底座 · 03 · 数据中台',
    role: '笔尖数据',
    name: '笔尖数据',
    domain: 'bijiandata.com',
    shortSpec: '爆款与财务流水',
    story: '既是独立运行的跨平台媒体数据站，也是全矩阵的数据底座：统一沉淀跨站文章、爆款选题与财务流水，反哺智能笔尖创作与觉醒学院运营。',
    relationLabel: '全站共享数据中台 · 反哺前台业务决策',
  },
  m4: {
    id: 'm4',
    tier: 'infra',
    tierLabel: '共享底座 · 04',
    role: 'SSO 单点',
    name: 'SSO 单点登录',
    shortSpec: 'JWE 跨站令牌',
    story: '基于 JWE 签发跨五站统一身份令牌，用户在应用商城、三大创作端与笔尖数据之间一键免密跳转，无感打通全域转化链路。',
    relationLabel: '全站共享基建 · 贯通 5 个独立域名',
  },
  m5: {
    id: 'm5',
    tier: 'infra',
    tierLabel: '共享底座 · 05',
    role: '创作网关',
    name: 'AI 创作网关',
    shortSpec: '多模型与 API',
    story: '中心化管控多模型密钥、路由降级与调用成本监控，既支撑作文/作图高频并发，又通过租户体系对外开放 B 端 APIKey 接入。',
    relationLabel: '全站共享基建 · 支撑创作与 B 端开放 API',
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
                        数据中台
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

        {/* Stationary Global Proof Footer */}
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
