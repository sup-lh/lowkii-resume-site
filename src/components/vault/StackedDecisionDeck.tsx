import { useState } from 'react'
import { motion } from 'motion/react'
import { hapticSound } from '../../utils/hapticSound'

/**
 * Staggered Depth Card Stack
 * Extracted from ui-vault (`microcraft-six-interactions` / StackedCardsDemo.tsx)
 * Zero SVGs. Click anywhere to fan out or collapse with bottom-first reverse stagger & sequential ticks.
 */
interface DecisionCard {
  id: string
  stage: string
  client: string
  title: string
  detail: string
  outcome: string
}

const DECISIONS: DecisionCard[] = [
  {
    id: 'd1',
    stage: '取舍 01',
    client: '白鹿会 RAG',
    title: '主动停掉自研 Go+pgvector 迁回零运维飞书',
    detail: '客户缺少专职 IT，硬撑独立服务器不如先迁零运维生态，再用 MCP 补齐小程序边界。',
    outcome: 'V1 → V2 → V3',
  },
  {
    id: 'd2',
    stage: '取舍 02',
    client: '一方蔚选品',
    title: '放弃让大模型直接给结论，前置硬红线熔断',
    detail: '认证与侵权规则写死在代码层，叠加 10 组离线盲测与属性占位矩阵做人机协同。',
    outcome: '30% → 60%',
  },
  {
    id: 'd3',
    stage: '取舍 03',
    client: '氦星科技',
    title: '把 4 万字 Prompt 拆成五段流水线与四角色盲审',
    detail: '用多维表当状态中枢避开纯自主 Agent 死循环，四角色独立盲审大幅压缩调研时长。',
    outcome: '2–3h → 10–15m',
  },
  {
    id: 'd4',
    stage: '取舍 04',
    client: '云泽 Beelink',
    title: '设立白底主图止损阀，物理硬约束防商品幻觉',
    detail: '放弃全量黑盒出图，前置白底校验阀并配合 Python 浏览器 RPA 采数形成闭环。',
    outcome: '2 周 → 2 天',
  },
]

const CARD_HEIGHT = 108
const EXPANDED_GAP = 12
const STACK_PEEK = 18

export function StackedDecisionDeck({
  bgSurface,
  accentColor,
  textColor,
  bodyColor,
  mutedColor,
  ruleColor,
  ruleStrong,
}: {
  bgSurface: string
  accentColor: string
  textColor: string
  bodyColor: string
  mutedColor: string
  ruleColor: string
  ruleStrong: string
}) {
  const [expanded, setExpanded] = useState(false)

  const toggle = () => {
    setExpanded((prev) => {
      const next = !prev
      if (next) {
        DECISIONS.forEach((_, idx) => {
          window.setTimeout(() => hapticSound.tick(520 + idx * 90), idx * 50)
        })
      } else {
        hapticSound.pop(420)
      }
      return next
    })
  }

  const containerHeight = expanded
    ? DECISIONS.length * CARD_HEIGHT + (DECISIONS.length - 1) * EXPANDED_GAP
    : CARD_HEIGHT + (DECISIONS.length - 1) * STACK_PEEK + 10

  return (
    <div className="mb-14">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <div className="text-[12.5px] font-medium tracking-[0.04em]" style={{ color: accentColor }}>
            关键架构决策叠卡
          </div>
        </div>
        <button
          type="button"
          onClick={toggle}
          className="cursor-pointer border px-3.5 py-1.5 font-mono-tech text-[11.5px] transition-opacity hover:opacity-80"
          style={{
            borderColor: ruleStrong,
            backgroundColor: expanded ? textColor : 'transparent',
            color: expanded ? bgSurface : textColor,
          }}
        >
          {expanded ? '逆序收叠 ▲' : '展开全部决策 (4) ▼'}
        </button>
      </div>

      <motion.div
        animate={{ height: containerHeight }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="relative w-full"
      >
        {DECISIONS.map((card, index) => {
          const zIndex = DECISIONS.length - index
          const stackedY = index * STACK_PEEK
          const expandedY = index * (CARD_HEIGHT + EXPANDED_GAP)
          const stackedScale = 1 - index * 0.032
          const stackedOpacity = 1 - index * 0.14
          const staggerDelay = expanded
            ? index * 0.05
            : (DECISIONS.length - 1 - index) * 0.036

          return (
            <motion.div
              key={card.id}
              onClick={toggle}
              initial={false}
              animate={{
                y: expanded ? expandedY : stackedY,
                scale: expanded ? 1 : stackedScale,
                opacity: expanded ? 1 : stackedOpacity,
              }}
              transition={{
                type: 'spring',
                stiffness: 340,
                damping: 26,
                mass: 0.88,
                delay: staggerDelay,
              }}
              style={{
                zIndex,
                height: CARD_HEIGHT,
                originX: 0.5,
                originY: 0,
                backgroundColor: bgSurface,
                borderColor: index === 0 || expanded ? ruleStrong : ruleColor,
              }}
              className="absolute inset-x-0 top-0 border p-5 cursor-pointer flex flex-col justify-between select-none"
            >
              <div className="flex items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-mono-tech text-[11px] shrink-0" style={{ color: accentColor }}>
                    {card.stage} · {card.client}
                  </span>
                  <h4 className="font-serif-cn text-[16px] sm:text-[17px] font-semibold truncate" style={{ color: textColor }}>
                    {card.title}
                  </h4>
                </div>
                <span className="font-mono-tech text-[11.5px] shrink-0 font-medium" style={{ color: accentColor }}>
                  {card.outcome}
                </span>
              </div>

              <motion.p
                animate={{ opacity: expanded || index === 0 ? 1 : 0.2 }}
                transition={{ duration: 0.2 }}
                className="text-[13.5px] leading-snug truncate"
                style={{ color: expanded || index === 0 ? bodyColor : mutedColor }}
              >
                {card.detail}
              </motion.p>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
