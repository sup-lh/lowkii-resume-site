import { motion } from 'motion/react'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

/* ============================================================================
   INSTRUMENT 01 · FDE Delivery Engine Telemetry & Consumption Rig
   Replaces cartoon hands bitmap with a crisp Still-Precision architectural rig:
   - Live 4-node delivery loop with directional signal bus
   - Real consumption growth curve (8.8万 -> 30万/日, +240%)
   - 11/11 FDE Squad official certification LED matrix
   ============================================================================ */
export function FdeEngineInstrument({
  mode,
  accent,
  text,
  muted,
  rule,
  ruleStrong,
}: {
  mode: 'core' | 'growth'
  accent: string
  text: string
  muted: string
  rule: string
  ruleStrong: string
}) {
  const isGrowth = mode === 'growth'

  const nodes = [
    { id: 'frontline', code: '01', label: '一线深耕打样 · 主笔案例', stat: '39 项', active: !isGrowth },
    { id: 'kits', code: '02', label: '实战复盘沉淀 · 标准套件', stat: '58 套', active: isGrowth },
    { id: 'dispatch', code: '03', label: '跨角色统筹 · 有效留痕', stat: '91.8%', active: !isGrowth },
    { id: 'ndrs', code: '04', label: '带队拿结果 · 老客 NDR', stat: '106.65%', active: isGrowth },
  ]

  const curvePath = isGrowth
    ? 'M 14 114 C 66 110, 108 98, 160 76 C 212 54, 266 36, 336 16'
    : 'M 14 102 C 74 96, 128 84, 184 68 C 236 54, 286 44, 336 30'

  const areaPath = `${curvePath} L 336 126 L 14 126 Z`

  return (
    <div
      className="w-full border bg-[#FCFBF8]/92 backdrop-blur-xs flex flex-col justify-between"
      style={{ borderColor: ruleStrong }}
    >
      {/* Top Instrument Header */}
      <div
        className="px-6 py-3.5 border-b flex items-center justify-between font-mono-tech text-[11.5px]"
        style={{ borderColor: rule }}
      >
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
          <span style={{ color: text }}>FRONTLINE EXECUTION → TEAM SCALE</span>
        </div>
        <span style={{ color: accent }}>{isGrowth ? 'AMPLIFIED OUTCOMES' : 'EXECUTION & TEAM'}</span>
      </div>

      {/* Middle: Consumption Trajectory Chart */}
      <div className="px-6 pt-5 pb-4 border-b" style={{ borderColor: rule }}>
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <div>
            <div className="text-[12px]" style={{ color: muted }}>
              {isGrowth ? '华南区域 AI 日消耗跃升曲线' : '广深老客盘 142 家 · 866 万 ARR 服务覆盖'}
            </div>
            <div className="font-display-serif text-[32px] leading-tight mt-0.5" style={{ color: text }}>
              {isGrowth ? '8.8万 → 30万' : '142 家 · 866万'}
              <span className="font-mono-tech text-[13px] ml-2" style={{ color: accent }}>
                {isGrowth ? '+240% / 日' : '45 家 AI 达标'}
              </span>
            </div>
          </div>
          <div className="text-right font-mono-tech text-[11px]" style={{ color: muted }}>
            <div>CUMULATIVE</div>
            <div className="text-[13px] font-medium" style={{ color: text }}>
              1,448万+ pts
            </div>
          </div>
        </div>

        <svg viewBox="0 0 350 132" className="w-full h-[126px] overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="fde-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.01" />
            </linearGradient>
          </defs>
          {[28, 60, 92, 124].map((y) => (
            <line
              key={y}
              x1="14"
              y1={y}
              x2="336"
              y2={y}
              stroke="rgba(20,20,19,0.08)"
              strokeDasharray={y === 124 ? undefined : '3 4'}
            />
          ))}
          <motion.path
            key={`area-${mode}`}
            d={areaPath}
            fill="url(#fde-area-grad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
          />
          <motion.path
            key={`line-${mode}`}
            d={curvePath}
            fill="none"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
          />
          <circle cx="14" cy={isGrowth ? 114 : 102} r="3.5" fill="#FCFBF8" stroke={text} strokeWidth="1.8" />
          <motion.circle
            key={`end-${mode}`}
            cx="336"
            cy={isGrowth ? 16 : 30}
            r="4.5"
            fill={accent}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.35, delay: 0.5 }}
          />
          <motion.circle
            cx="336"
            cy={isGrowth ? 16 : 30}
            r="10"
            fill="none"
            stroke={accent}
            strokeWidth="1"
            animate={{ r: [7, 15, 7], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>

      {/* Pipeline 4-Node Closed Loop */}
      <div className="grid grid-cols-2 border-b" style={{ borderColor: rule }}>
        {nodes.map((n, idx) => (
          <div
            key={n.id}
            className={`px-5 py-3.5 transition-colors duration-300 ${idx % 2 === 1 ? 'border-l' : ''} ${
              idx >= 2 ? 'border-t' : ''
            }`}
            style={{
              borderColor: rule,
              backgroundColor: n.active ? 'rgba(196, 100, 68, 0.06)' : 'transparent',
            }}
          >
            <div className="flex items-center justify-between font-mono-tech text-[11px] mb-1">
              <span style={{ color: n.active ? accent : muted }}>{n.code}</span>
              <span className="font-semibold text-[13px]" style={{ color: n.active ? accent : text }}>
                {n.stat}
              </span>
            </div>
            <div className="text-[13px] font-medium" style={{ color: text }}>
              {n.label}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom 11/11 Official Certification Matrix */}
      <div className="px-6 py-3.5 flex items-center justify-between gap-4">
        <div className="text-[12.5px]" style={{ color: muted }}>
          广深 FDE 认证梯队 <strong className="font-mono-tech font-medium" style={{ color: text }}>11/11 · 100%</strong>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: 11 }).map((_, idx) => (
            <motion.span
              key={idx}
              initial={{ scaleY: 0.4, opacity: 0.4 }}
              animate={{ scaleY: 1, opacity: idx < 9 ? 1 : 0.42 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="block w-2 h-4 rounded-[1px]"
              style={{ backgroundColor: idx < 9 ? accent : text }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   INSTRUMENT 02 · Enterprise Private AI CAD Topology Schematics
   Replaces goofy cartoon arches/bridges with 4 real engineering topology diagrams
   ============================================================================ */
export function EnterpriseTopologyInstrument({
  caseId,
  accent,
  text,
  muted,
  rule,
}: {
  caseId: 'pengni' | 'glinet' | 'bailu' | 'multiagent'
  accent: string
  text: string
  muted: string
  rule: string
}) {
  if (caseId === 'pengni') {
    return (
      <div className="w-full h-full flex flex-col justify-between gap-5">
        <div className="flex items-center justify-between gap-3 font-mono-tech text-[11px] whitespace-nowrap" style={{ color: muted }}>
          <span>TOPOLOGY 01 · AIR-GAPPED</span>
          <span style={{ color: accent }}>ZERO CLOUD LEAK</span>
        </div>

        <svg viewBox="0 0 460 250" className="w-full h-auto" aria-hidden="true">
          {/* Intranet Security Boundary */}
          <rect
            x="176"
            y="18"
            width="270"
            height="214"
            fill="rgba(223, 148, 112, 0.04)"
            stroke={accent}
            strokeOpacity="0.48"
            strokeDasharray="5 5"
          />
          <text x="190" y="38" fill={accent} fontSize="10.5" fontFamily="monospace" letterSpacing="1.2">
            INTRANET DOCKER ZONE
          </text>

          {/* External Doubao Node */}
          <rect x="14" y="88" width="118" height="72" fill="#21202A" stroke="rgba(242,239,230,0.28)" />
          <text x="28" y="118" fill={text} fontSize="13.5" fontWeight="600">
            豆包工作伙伴
          </text>
          <text x="28" y="139" fill={muted} fontSize="10.5" fontFamily="monospace">
            OpenAPI 长连接
          </text>

          {/* Animated Signal Bus */}
          <line x1="132" y1="124" x2="206" y2="124" stroke={accent} strokeWidth="1.6" />
          <motion.circle
            cx="132"
            cy="124"
            r="3.5"
            fill={accent}
            animate={{ cx: [134, 204] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
          />

          {/* Intranet Docker Dify Core */}
          <rect x="196" y="74" width="134" height="100" fill="#252330" stroke={accent} strokeWidth="1.5" />
          <text x="210" y="106" fill={text} fontSize="13.5" fontWeight="600">
            Docker Dify
          </text>
          <text x="210" y="128" fill={accent} fontSize="10.5" fontFamily="monospace">
            仅关键节点调 AI
          </text>
          <text x="210" y="150" fill={muted} fontSize="10" fontFamily="monospace">
            MAU 146 · 峰值 156
          </text>

          {/* Downstream Intranet Targets */}
          <path d="M 330 104 L 354 104 L 354 84 L 368 84" fill="none" stroke="rgba(242,239,230,0.35)" />
          <path d="M 330 144 L 354 144 L 354 168 L 368 168" fill="none" stroke="rgba(242,239,230,0.35)" />

          <rect x="368" y="58" width="66" height="52" fill="#1E1D27" stroke="rgba(242,239,230,0.22)" />
          <text x="378" y="81" fill={text} fontSize="11.5">
            异步 PDF
          </text>
          <text x="378" y="97" fill={muted} fontSize="10">
            规则审批
          </text>

          <rect x="368" y="142" width="66" height="52" fill="#1E1D27" stroke="rgba(242,239,230,0.22)" />
          <text x="378" y="165" fill={text} fontSize="11.5">
            报关预制
          </text>
          <text x="378" y="181" fill={muted} fontSize="10">
            单机器人
          </text>
        </svg>

        <div className="pt-3 border-t flex items-center justify-between font-mono-tech text-[11.5px]" style={{ borderColor: rule, color: muted }}>
          <span>CLOUD WORKFLOW → LOCAL DOCKER</span>
          <span style={{ color: text }}>CONSUMPTION 68.43%</span>
        </div>
      </div>
    )
  }

  if (caseId === 'glinet') {
    return (
      <div className="w-full h-full flex flex-col justify-between gap-5">
        <div className="flex items-center justify-between font-mono-tech text-[11.5px]" style={{ color: muted }}>
          <span>TOPOLOGY 02 · CROSS-ECOSYSTEM SYNC</span>
          <span style={{ color: accent }}>SAP WRITEBACK LOCKED</span>
        </div>

        <svg viewBox="0 0 460 250" className="w-full h-auto" aria-hidden="true">
          {/* Feishu Left */}
          <rect x="10" y="42" width="134" height="72" fill="#21202A" stroke="rgba(242,239,230,0.28)" />
          <text x="24" y="72" fill={text} fontSize="13.5" fontWeight="600">
            飞书统一入口
          </text>
          <text x="24" y="93" fill={muted} fontSize="10" fontFamily="monospace">
            500+ 人 · MAU 616
          </text>

          {/* Python Relay Center */}
          <rect x="174" y="34" width="112" height="88" fill="#252330" stroke={accent} strokeWidth="1.5" />
          <text x="188" y="68" fill={text} fontSize="13" fontWeight="600">
            Python 中转
          </text>
          <text x="188" y="88" fill={accent} fontSize="10.5" fontFamily="monospace">
            双端自建应用
          </text>
          <text x="188" y="106" fill={muted} fontSize="10" fontFamily="monospace">
            双向状态同步
          </text>

          {/* DingTalk Right */}
          <rect x="316" y="42" width="134" height="72" fill="#21202A" stroke="rgba(242,239,230,0.28)" />
          <text x="330" y="72" fill={text} fontSize="13.5" fontWeight="600">
            钉钉审批引擎
          </text>
          <text x="330" y="93" fill={muted} fontSize="10" fontFamily="monospace">
            历史流程无感回写
          </text>

          {/* Bidirectional Lines */}
          <line x1="144" y1="78" x2="174" y2="78" stroke={accent} strokeWidth="1.6" />
          <line x1="286" y1="78" x2="316" y2="78" stroke={accent} strokeWidth="1.6" />
          <motion.circle
            cx="148"
            cy="78"
            r="3.2"
            fill={accent}
            animate={{ cx: [148, 312, 148] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Read-Only SAP Reconciliation Branch */}
          <line x1="230" y1="122" x2="230" y2="160" stroke="rgba(242,239,230,0.32)" strokeDasharray="4 4" />
          <rect x="94" y="160" width="272" height="68" fill="#1D1B24" stroke={accent} strokeOpacity="0.55" />
          <text x="230" y="186" textAnchor="middle" fill={accent} fontSize="11" fontFamily="monospace" fontWeight="700">
            READ-ONLY GATEWAY · 严禁写回
          </text>
          <text x="230" y="210" textAnchor="middle" fill={text} fontSize="12.5">
            电商 — SAP 零幻觉自动对账 & IT 工单
          </text>
        </svg>

        <div className="pt-3 border-t flex items-center justify-between font-mono-tech text-[11.5px]" style={{ borderColor: rule, color: muted }}>
          <span>NO IFRAME EMBEDDING · PURE API RELAY</span>
          <span style={{ color: text }}>ZERO ERP RISK</span>
        </div>
      </div>
    )
  }

  if (caseId === 'bailu') {
    const gens = [
      { code: 'V1', title: 'Go + pgvector 自研独立站', detail: '双协程向量/联网检索 + Rerank 门控 + PDF 语义切片', tag: 'ai.bailuclub.com', highlight: false },
      { code: 'V2', title: '主动弃自研 → 零运维飞书空间', detail: '客户无专职 IT，果断止损服务器维护；三轨意图路由 + 毛利 BI', tag: 'OPS ↓ 100%', highlight: true },
      { code: 'V3', title: '单库复用 + MCP / OpenAPI 轻桥接', detail: '诊断原图检索与小程序鉴权边界，零双库维护平滑补齐多端', tag: 'HYBRID BRIDGE', highlight: false },
    ]
    return (
      <div className="w-full h-full flex flex-col justify-between gap-5">
        <div className="flex items-center justify-between font-mono-tech text-[11.5px]" style={{ color: muted }}>
          <span>TOPOLOGY 03 · RAG V1 → V2 → V3 EVOLUTION</span>
          <span style={{ color: accent }}>PRAGMATIC TRADE-OFF</span>
        </div>

        <div className="space-y-3 my-auto">
          {gens.map((g) => (
            <div
              key={g.code}
              className="p-4 border flex items-start justify-between gap-4"
              style={{
                borderColor: g.highlight ? accent : 'rgba(242,239,230,0.16)',
                backgroundColor: g.highlight ? 'rgba(223, 148, 112, 0.09)' : 'rgba(255,255,255,0.025)',
              }}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display-serif italic text-[22px] leading-none" style={{ color: g.highlight ? accent : text }}>
                    {g.code}
                  </span>
                  <span className="text-[14.5px] font-semibold" style={{ color: text }}>
                    {g.title}
                  </span>
                </div>
                <div className="text-[12.5px] leading-relaxed" style={{ color: muted }}>
                  {g.detail}
                </div>
              </div>
              <span
                className="font-mono-tech text-[10.5px] shrink-0 px-2 py-0.5 border"
                style={{ borderColor: g.highlight ? accent : rule, color: g.highlight ? accent : muted }}
              >
                {g.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t flex items-center justify-between font-mono-tech text-[11.5px]" style={{ borderColor: rule, color: muted }}>
          <span>ARCHITECTURE FOLLOWS TEAM CAPACITY</span>
          <span style={{ color: text }}>ZERO DEDICATED IT NEEDED</span>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col justify-between gap-5">
      <div className="flex items-center justify-between font-mono-tech text-[11.5px]" style={{ color: muted }}>
        <span>TOPOLOGY 04 · MULTI-AGENT BLIND REVIEW</span>
        <span style={{ color: accent }}>HARD REDLINE GUARD</span>
      </div>

      <div className="grid grid-cols-12 gap-4 items-center my-auto">
        <div className="col-span-6 p-3 border border-white/12 bg-white/[0.02]">
          <svg viewBox="0 0 240 168" className="w-full h-[156px]" aria-hidden="true">
            <circle cx="120" cy="84" r="56" fill="none" stroke={accent} strokeOpacity="0.4" strokeDasharray="4 4" />
            <circle cx="120" cy="84" r="24" fill="#252330" stroke={accent} strokeWidth="1.4" />
            <text x="120" y="81" textAnchor="middle" fill={text} fontSize="10" fontWeight="600">
              硬红线
            </text>
            <text x="120" y="94" textAnchor="middle" fill={accent} fontSize="9" fontFamily="monospace">
              熔断门控
            </text>
            {[
              { x: 120, y: 18, label: '认证/侵权' },
              { x: 202, y: 84, label: '四角色盲审' },
              { x: 120, y: 150, label: '多维表中枢' },
              { x: 38, y: 84, label: '白盒止损阀' },
            ].map((node) => (
              <g key={node.label}>
                <rect x={node.x - 34} y={node.y - 13} width="68" height="26" fill="#1B1A23" stroke="rgba(242,239,230,0.3)" />
                <text x={node.x} y={node.y + 4} textAnchor="middle" fill={text} fontSize="10.5" fontWeight="600">
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="col-span-6 space-y-2.5">
          {[
            { name: '一方蔚 · 英国 9 品类', delta: '30% → 60%', sub: '10 组离线盲测 · 移交研发' },
            { name: '氦星 · 四角色圆桌选品', delta: '2–3h → 10–15m', sub: '4 万字 Prompt 拆五段流水' },
            { name: '云泽 · 白盒主图 & RPA', delta: '2 周 → 2 天', sub: '物理硬约束 · 采数 95%+' },
          ].map((row) => (
            <div key={row.name} className="p-3 border border-white/12 bg-white/[0.025]">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12.5px] font-medium" style={{ color: text }}>{row.name}</span>
                <span className="font-mono-tech text-[11.5px] font-semibold" style={{ color: accent }}>{row.delta}</span>
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: muted }}>{row.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t flex items-center justify-between font-mono-tech text-[11.5px]" style={{ borderColor: rule, color: muted }}>
        <span>AI SOLUTION RESEARCH INSTITUTE</span>
        <span style={{ color: text }}>12 TOPICS PUBLISHED</span>
      </div>
    </div>
  )
}

/* ============================================================================
   INSTRUMENT 03 · Smart Nib 5×5 SaaS-to-Midplatform Bus Matrix
   Replaces cartoon fountain pen bitmap with a live cobalt signal-routing schematic
   ============================================================================ */
export function SaasBusInstrument({
  activeProductName,
  activeDeps,
  accent,
  text,
  muted,
  rule,
}: {
  activeProductName: string
  activeDeps: readonly string[]
  accent: string
  text: string
  muted: string
  rule: string
}) {
  const slots = ['M1', 'M2', 'M3', 'M4', 'M5'] as const

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between font-mono-tech text-[11px]" style={{ color: muted }}>
        <span>LIVE SDK BUS · {activeDeps.length}/5 ACTIVE</span>
        <span style={{ color: accent }}>100% SDK REUSE</span>
      </div>

      <svg viewBox="0 0 380 156" className="w-full h-[154px]" aria-hidden="true">
        {/* Source Product Chip */}
        <rect x="6" y="46" width="118" height="64" fill="#FFFFFF" stroke={accent} strokeWidth="1.6" />
        <text x="65" y="74" textAnchor="middle" fill={text} fontSize="14.5" fontWeight="600">
          {activeProductName}
        </text>
        <text x="65" y="94" textAnchor="middle" fill={accent} fontSize="10" fontFamily="monospace">
          ACTIVE NODE
        </text>

        {/* Bus Rails to M1..M5 */}
        {slots.map((code, idx) => {
          const linked = activeDeps.includes(code)
          const targetY = 18 + idx * 30
          const path = `M 124 78 C 190 78, 200 ${targetY}, 272 ${targetY}`
          return (
            <g key={code}>
              <path
                d={path}
                fill="none"
                stroke={linked ? accent : 'rgba(24,35,52,0.14)'}
                strokeWidth={linked ? 1.8 : 1}
                strokeDasharray={linked ? undefined : '3 3'}
              />
              {linked ? (
                <motion.circle
                  key={`${activeProductName}-${code}`}
                  r="3.2"
                  fill={accent}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.6, repeat: Infinity, delay: idx * 0.12 }}
                  cx="272"
                  cy={targetY}
                />
              ) : null}
              <rect
                x="278"
                y={targetY - 10}
                width="96"
                height="20"
                fill={linked ? accent : 'rgba(255,255,255,0.72)'}
                stroke={linked ? accent : 'rgba(24,35,52,0.16)'}
              />
              <text
                x="326"
                y={targetY + 4}
                textAnchor="middle"
                fill={linked ? '#FFFFFF' : muted}
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight={linked ? '600' : '400'}
              >
                {code} · {linked ? 'LINKED' : 'IDLE'}
              </text>
            </g>
          )
        })}
      </svg>

      {/* Launch Compression + Distributed Stack Strip */}
      <div className="pt-3.5 border-t space-y-2 text-[12px]" style={{ borderColor: rule }}>
        <div className="flex items-center justify-between gap-4">
          <span style={{ color: muted }}>新站点上新周期压缩</span>
          <span className="font-mono-tech font-medium" style={{ color: text }}>
            3–4 个月 <span style={{ color: accent }}>→ 1 个月</span>
          </span>
        </div>
        <div className="font-mono-tech text-[11px] flex items-center justify-between gap-2" style={{ color: muted }}>
          <span>SpringBoot · Nacos · RocketMQ · OpenResty</span>
          <span style={{ color: accent }}>3 人全栈运维</span>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   INSTRUMENT 04 · RAG Evolution V1/V2/V3 & Multi-Agent Architecture Blueprint
   Replaces cartoon mountain/ring bitmaps AND eliminates the giant empty middle void!
   ============================================================================ */
export function RagEvolutionInstrument({
  gen,
  accent,
  text,
  muted,
  rule,
}: {
  gen: 'V1' | 'V2' | 'V3'
  accent: string
  text: string
  muted: string
  rule: string
}) {
  if (gen === 'V1') {
    return (
      <div className="w-full h-full flex flex-col justify-between gap-6">
        <div className="flex items-center justify-between font-mono-tech text-[11.5px]" style={{ color: muted }}>
          <span>PIPELINE V1 · ai.bailuclub.com</span>
          <span style={{ color: accent }}>GO 1.25 + PGVECTOR + REDIS</span>
        </div>

        <svg viewBox="0 0 540 210" className="w-full h-auto" aria-hidden="true">
          {/* Query Rewrite */}
          <rect x="8" y="68" width="94" height="66" fill="#FFFFFF" stroke="rgba(26,23,20,0.22)" />
          <text x="55" y="96" textAnchor="middle" fill={text} fontSize="13" fontWeight="600">
            Query 改写
          </text>
          <text x="55" y="116" textAnchor="middle" fill={muted} fontSize="10" fontFamily="monospace">
            意图消歧
          </text>

          {/* Fork to Dual Goroutines */}
          <path d="M 102 101 L 136 101 L 136 52 L 166 52" fill="none" stroke={accent} strokeWidth="1.6" />
          <path d="M 102 101 L 136 101 L 136 150 L 166 150" fill="none" stroke={accent} strokeWidth="1.6" />

          <rect x="166" y="22" width="128" height="58" fill="#FFFFFF" stroke={accent} strokeWidth="1.5" />
          <text x="230" y="48" textAnchor="middle" fill={text} fontSize="13" fontWeight="600">
            pgvector 向量库
          </text>
          <text x="230" y="66" textAnchor="middle" fill={accent} fontSize="10" fontFamily="monospace">
            PDF 语义命题切片
          </text>

          <rect x="166" y="122" width="128" height="58" fill="#FFFFFF" stroke="rgba(26,23,20,0.22)" />
          <text x="230" y="148" textAnchor="middle" fill={text} fontSize="13" fontWeight="600">
            联网双协程检索
          </text>
          <text x="230" y="166" textAnchor="middle" fill={muted} fontSize="10" fontFamily="monospace">
            Go 并发拉取
          </text>

          {/* Merge to Rerank Gate */}
          <path d="M 294 52 L 326 52 L 326 101 L 352 101" fill="none" stroke={accent} strokeWidth="1.6" />
          <path d="M 294 150 L 326 150 L 326 101 L 352 101" fill="none" stroke={accent} strokeWidth="1.6" />

          <rect x="352" y="62" width="84" height="78" fill="#1A1714" />
          <text x="394" y="96" textAnchor="middle" fill="#FAF6F0" fontSize="12.5" fontWeight="600">
            Rerank
          </text>
          <text x="394" y="116" textAnchor="middle" fill={accent} fontSize="10" fontFamily="monospace">
            阈值门控
          </text>

          <line x1="436" y1="101" x2="462" y2="101" stroke={accent} strokeWidth="1.6" />

          <rect x="462" y="68" width="70" height="66" fill="#FFFFFF" stroke={accent} strokeWidth="1.5" />
          <text x="497" y="97" textAnchor="middle" fill={text} fontSize="13" fontWeight="600">
            SSE 流
          </text>
          <text x="497" y="115" textAnchor="middle" fill={muted} fontSize="10" fontFamily="monospace">
            溯源输出
          </text>
        </svg>

        <div className="pt-3.5 border-t grid grid-cols-3 gap-4 text-[12.5px]" style={{ borderColor: rule }}>
          <div>
            <div className="font-mono-tech text-[11px]" style={{ color: accent }}>ACCESS CONTROL</div>
            <div style={{ color: text }}>微信白名单 · 四级权限</div>
          </div>
          <div>
            <div className="font-mono-tech text-[11px]" style={{ color: accent }}>ANTI-SHARING</div>
            <div style={{ color: text }}>Redis 单设备会话互斥</div>
          </div>
          <div>
            <div className="font-mono-tech text-[11px]" style={{ color: accent }}>INGESTION</div>
            <div style={{ color: text }}>PDF 异步解析状态机</div>
          </div>
        </div>
      </div>
    )
  }

  if (gen === 'V2') {
    return (
      <div className="w-full h-full flex flex-col justify-between gap-6">
        <div className="flex items-center justify-between font-mono-tech text-[11.5px]" style={{ color: muted }}>
          <span>PIPELINE V2 · ZERO-OPS MIGRATION</span>
          <span style={{ color: accent }}>OPS COST ↓ 100%</span>
        </div>

        <div className="space-y-4">
          {/* Trade-Off Comparison Bars */}
          <div className="p-4 border bg-white/80 space-y-3" style={{ borderColor: rule }}>
            <div className="flex items-center justify-between text-[13px]">
              <span style={{ color: muted }}>自研独立服务器与日常 IT 运维负担</span>
              <span className="font-mono-tech text-[12px]" style={{ color: accent }}>
                果断停掉自研 → 归零
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-[12px]">
              <div className="space-y-1">
                <div className="flex justify-between font-mono-tech text-[11px]" style={{ color: muted }}>
                  <span>V1 自研维护</span>
                  <span>专职 IT 缺位</span>
                </div>
                <div className="h-2 bg-[#1A1714]/15">
                  <div className="h-full w-[88%] bg-[#1A1714]/45" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-mono-tech text-[11px]" style={{ color: accent }}>
                  <span>V2 飞书知识空间</span>
                  <span>运营零代码维护</span>
                </div>
                <div className="h-2 bg-[#1A1714]/10">
                  <div className="h-full w-[14%]" style={{ backgroundColor: accent }} />
                </div>
              </div>
            </div>
          </div>

          {/* 3-Track Intent Router */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { code: 'TRACK A', title: '对内 / 对外知识隔离', desc: 'Aily 第二大脑直连飞书文档' },
              { code: 'TRACK B', title: '三轨意图路由', desc: '元数据防注入熔断护栏' },
              { code: 'TRACK C', title: '电商学院毛利 BI', desc: '结构化经营数据实时核对' },
            ].map((t) => (
              <div key={t.code} className="p-4 border bg-white/75 space-y-1.5" style={{ borderColor: rule }}>
                <div className="font-mono-tech text-[10.5px]" style={{ color: accent }}>{t.code}</div>
                <div className="text-[14px] font-semibold" style={{ color: text }}>{t.title}</div>
                <div className="text-[12px] leading-relaxed" style={{ color: muted }}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3.5 border-t flex items-center justify-between font-mono-tech text-[11.5px]" style={{ borderColor: rule, color: muted }}>
          <span>ARCHITECTURE FOLLOWS ORG CAPACITY</span>
          <span style={{ color: text }}>ZERO DEDICATED IT REQUIRED</span>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full space-y-5">
      <div className="flex items-center justify-between font-mono-tech text-[11.5px]" style={{ color: muted }}>
        <span>PIPELINE V3 · HYBRID BRIDGE × MULTI-AGENT</span>
        <span style={{ color: accent }}>BLIND REVIEW & HARD REDLINE</span>
      </div>

      <div className="grid grid-cols-12 gap-4 items-center">
        {/* 4-Role Roundtable Schematic */}
        <div className="col-span-6 p-4 border bg-white/82" style={{ borderColor: rule }}>
          <svg viewBox="0 0 240 168" className="w-full h-[156px]" aria-hidden="true">
            <circle cx="120" cy="84" r="56" fill="none" stroke={accent} strokeOpacity="0.35" strokeDasharray="4 4" />
            <circle cx="120" cy="84" r="24" fill="#1A1714" />
            <text x="120" y="81" textAnchor="middle" fill="#FAF6F0" fontSize="10" fontWeight="600">
              硬红线
            </text>
            <text x="120" y="94" textAnchor="middle" fill={accent} fontSize="9" fontFamily="monospace">
              熔断门控
            </text>
            {[
              { x: 120, y: 18, label: '认证/侵权' },
              { x: 204, y: 84, label: '四角色盲审' },
              { x: 120, y: 152, label: '多维表中枢' },
              { x: 36, y: 84, label: 'MCP 桥接' },
            ].map((node) => (
              <g key={node.label}>
                <rect x={node.x - 34} y={node.y - 13} width="68" height="26" fill="#FAF6F0" stroke={accent} strokeWidth="1.2" />
                <text x={node.x} y={node.y + 4} textAnchor="middle" fill={text} fontSize="10.5" fontWeight="600">
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Measured Gains */}
        <div className="col-span-6 space-y-3">
          {[
            { name: '一方蔚 · 9 大英国品类', delta: '30% → 60%', sub: '10 组离线盲测 · 准确率翻倍' },
            { name: '氦星 · 四角色圆桌选品', delta: '2–3h → 10–15m', sub: '4 万字提示词拆成五段流水线' },
            { name: '云泽 · 白盒主图止损阀', delta: '2 周 → 2 天', sub: '物理约束 + 浏览器 RPA 95%+' },
          ].map((row) => (
            <div key={row.name} className="p-3 border bg-white/75" style={{ borderColor: rule }}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12.5px] font-medium" style={{ color: text }}>{row.name}</span>
                <span className="font-mono-tech text-[12px] font-semibold" style={{ color: accent }}>{row.delta}</span>
              </div>
              <div className="text-[11.5px] mt-0.5" style={{ color: muted }}>{row.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t flex items-center justify-between font-mono-tech text-[11.5px]" style={{ borderColor: rule, color: muted }}>
        <span>SINGLE KB REUSE + MINI-PROGRAM BRIDGE</span>
        <span style={{ color: text }}>12 RESEARCH TOPICS PUBLISHED</span>
      </div>
    </div>
  )
}

/* ============================================================================
   INSTRUMENT 05 · Independent Craft Interactive Studio Specimens
   Replaces childish potted-plant & compass bitmaps with 4 bespoke engineering artifacts
   ============================================================================ */
export function CraftSpecimenInstrument({
  activeId,
  accent,
  text,
  muted,
  rule,
}: {
  activeId: string
  accent: string
  text: string
  muted: string
  rule: string
}) {
  if (activeId === 'beanbridge') {
    const bars = [22, 46, 78, 54, 92, 64, 38, 84, 96, 60, 44, 74, 88, 52, 34, 68, 48, 28]
    return (
      <div className="w-full border bg-[#161916] text-[#EEF2EC] p-6 space-y-5" style={{ borderColor: 'rgba(25,35,28,0.22)' }}>
        <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#9FB3A2]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#6BB57A]" />
            <span>BEANBRIDGE · MACOS 14+ NATIVE</span>
          </div>
          <span>D3200 BLE · WHISPER.CPP</span>
        </div>

        <div className="h-[92px] flex items-center justify-center gap-1.5 px-4 border border-white/10 bg-black/25">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              animate={{ height: [`${Math.max(16, h * 0.45)}%`, `${h}%`, `${Math.max(18, h * 0.52)}%`] }}
              transition={{ duration: 1.1 + (i % 5) * 0.18, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 rounded-full bg-[#7EC48B]"
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono-tech text-[11px]">
          <div className="p-2.5 border border-white/10 bg-white/[0.03]">
            <div className="text-[#8CA391] text-[9.5px]">ENGINE</div>
            <div className="whitespace-nowrap">Swift 5.10</div>
          </div>
          <div className="p-2.5 border border-white/10 bg-white/[0.03]">
            <div className="text-[#8CA391] text-[9.5px]">ROUTING</div>
            <div className="whitespace-nowrap">Codex · 豆包</div>
          </div>
          <div className="p-2.5 border border-white/10 bg-white/[0.03]">
            <div className="text-[#8CA391] text-[9.5px]">TESTS</div>
            <div className="whitespace-nowrap">65 Automated</div>
          </div>
        </div>
      </div>
    )
  }

  if (activeId === 'skills') {
    const swatches = [
      { name: 'Still V4', bg: '#FFFFFF', ink: '#0F172A', dot: '#2563EB' },
      { name: 'Swiss Paper', bg: '#FDFDFB', ink: '#141413', dot: '#FF6B1A' },
      { name: 'Aether Pulse', bg: '#F7F8FA', ink: '#18181B', dot: '#10B981' },
      { name: 'Anatomy ISO', bg: '#161618', ink: '#F2EFE6', dot: '#DF9470' },
      { name: 'Video Make', bg: '#1B1918', ink: '#FAF6F0', dot: '#C46444' },
      { name: 'StillCast', bg: '#E6ECF2', ink: '#182334', dot: '#426B9E' },
    ]
    return (
      <div className="w-full border bg-white/75 p-5 space-y-4" style={{ borderColor: rule }}>
        <div className="flex items-center justify-between font-mono-tech text-[11px]" style={{ color: muted }}>
          <span>UI VAULT × 17+ AGENT SKILLS</span>
          <span style={{ color: accent }}>31 SYSTEMS INDEXED</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {swatches.map((s) => (
            <div
              key={s.name}
              className="p-4 border flex flex-col justify-between h-[94px]"
              style={{ backgroundColor: s.bg, color: s.ink, borderColor: 'rgba(20,20,19,0.12)' }}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.dot }} />
              <span className="font-mono-tech text-[12px] font-medium">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (activeId === 'oss') {
    return (
      <div className="w-full border bg-[#19201B] text-[#EAF0E8] p-6 space-y-4" style={{ borderColor: 'rgba(25,35,28,0.22)' }}>
        <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#9EB2A1]">
          <span>GITHUB.COM/SUP-LH</span>
          <span>PUBLIC REPOS & FIELD PLAYBOOKS</span>
        </div>
        <div className="space-y-2.5 font-mono-tech text-[12.5px]">
          {[
            { repo: 'sup-lh/salesup', stack: 'React + NestJS + PG + MinIO' },
            { repo: 'sup-lh/miutenn-social-playbook', stack: 'Meta API v25.0 赛马手册' },
            { repo: 'ICP + 公安双备案实操手册', stack: '企业合规生产级指南' },
          ].map((item) => (
            <div key={item.repo} className="px-3.5 py-2.5 border border-white/10 bg-white/[0.03] flex items-center justify-between gap-3">
              <span className="text-[#E6EFE4] truncate">{item.repo}</span>
              <span className="text-[11px] text-[#8DA590] shrink-0">{item.stack}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="w-full border bg-white/75 p-5 space-y-4" style={{ borderColor: rule }}>
      <div className="flex items-center justify-between font-mono-tech text-[11px]" style={{ color: muted }}>
        <span>MULTIMODAL FUSION · YOLO × 8HZ IMU</span>
        <span style={{ color: accent }}>ODBA / VEDBA / IAS</span>
      </div>
      <svg viewBox="0 0 380 112" className="w-full h-[106px]" aria-hidden="true">
        {/* YOLO Tracking Box Left */}
        <rect x="8" y="10" width="112" height="92" fill="rgba(79,109,75,0.06)" stroke={accent} strokeWidth="1.2" />
        <rect x="26" y="26" width="54" height="58" fill="none" stroke={accent} strokeDasharray="3 3" />
        <circle cx="53" cy="52" r="10" fill="none" stroke={text} strokeWidth="1.4" />
        <text x="16" y="94" fill={accent} fontSize="9.5" fontFamily="monospace">
          ID#07 · BYTETRACK
        </text>

        {/* IMU Tri-Axial Waveform Right */}
        <rect x="132" y="10" width="240" height="92" fill="#F8FAF6" stroke={rule} />
        <motion.path
          d="M 142 56 L 160 44 L 176 68 L 192 32 L 210 74 L 228 48 L 246 62 L 264 26 L 284 78 L 302 42 L 320 66 L 340 50 L 360 56"
          fill="none"
          stroke={accent}
          strokeWidth="1.8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
        />
        <path
          d="M 142 66 L 166 60 L 190 72 L 218 58 L 246 70 L 274 52 L 304 68 L 334 58 L 360 64"
          fill="none"
          stroke={text}
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        <text x="142" y="94" fill={muted} fontSize="9.5" fontFamily="monospace">
          8Hz 3-AXIS ACCEL · 7×24H CONTINUOUS
        </text>
      </svg>
    </div>
  )
}

/* ============================================================================
   SWISS EXHIBITION POSTER SPECIMEN (Replaces ugly bitmaps on Beat 7's 6 tall cards!)
   Pure sculptural typography + hairline geometric emblem per chapter
   ============================================================================ */
export function ChapterPosterSpecimen({
  chapterId,
  accent,
  text,
  muted,
  rule,
}: {
  chapterId: string
  accent: string
  text: string
  muted: string
  rule: string
}) {
  const SPECIMENS: Record<string, { big: string; unit: string; sub: string; motif: 'bars' | 'grid' | 'bus' | 'strata' | 'wave' | 'quad' }> = {
    'fde-engine': { big: '142', unit: '家', sub: '866万 ARR · +240%', motif: 'bars' },
    'fde-reel': { big: '9:16', unit: '实拍', sub: 'FDE 工作台短片放映厅', motif: 'wave' },
    'flagship-clients': { big: '4', unit: '大标杆', sub: '内网 · RAG · Multi-Agent', motif: 'grid' },
    'smart-nib-matrix': { big: '20W+', unit: '/月', sub: '5 产品 × 5 共享中台', motif: 'bus' },
    'builder-craft': { big: '04', unit: '条', sub: '克制判断 × Swift / Skills', motif: 'quad' },
  }

  const s = SPECIMENS[chapterId] ?? SPECIMENS['fde-engine']

  return (
    <div className="w-full flex flex-col justify-between gap-5 py-2">
      {/* Minimal Crisp Hairline Architectural Glyph (1px precision, zero cartoon wobble!) */}
      <div className="h-[88px] flex items-center justify-center border-y" style={{ borderColor: rule }}>
        {s.motif === 'bars' ? (
          <div className="flex items-end gap-2 h-11">
            {[28, 44, 56, 72, 100].map((h, i) => (
              <span
                key={i}
                className="w-2.5"
                style={{ height: `${h}%`, backgroundColor: i === 4 ? accent : text, opacity: i === 4 ? 1 : 0.22 + i * 0.12 }}
              />
            ))}
          </div>
        ) : s.motif === 'grid' ? (
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="w-3.5 h-3.5 border"
                style={{
                  borderColor: i === 1 || i === 6 ? accent : rule,
                  backgroundColor: i === 1 || i === 6 ? accent : 'transparent',
                }}
              />
            ))}
          </div>
        ) : s.motif === 'bus' ? (
          <div className="w-full max-w-[120px] space-y-2">
            {[1, 0.72, 1, 0.56, 1].map((w, i) => (
              <div key={i} className="h-[2px] w-full bg-current/12">
                <div className="h-full" style={{ width: `${w * 100}%`, backgroundColor: i % 2 === 0 ? accent : text, opacity: i % 2 === 0 ? 1 : 0.35 }} />
              </div>
            ))}
          </div>
        ) : s.motif === 'strata' ? (
          <svg viewBox="0 0 120 48" className="w-[116px] h-[46px]" aria-hidden="true">
            <path d="M 4 38 L 36 18 L 76 28 L 116 8" fill="none" stroke={accent} strokeWidth="1.6" />
            <path d="M 4 44 L 40 30 L 78 36 L 116 20" fill="none" stroke={text} strokeOpacity="0.28" strokeWidth="1.2" />
            <circle cx="116" cy="8" r="3" fill={accent} />
          </svg>
        ) : s.motif === 'wave' ? (
          <div className="flex items-center gap-1.5 h-10">
            {[36, 82, 54, 100, 68, 42, 76, 30].map((h, i) => (
              <span key={i} className="w-1.5 rounded-full" style={{ height: `${h}%`, backgroundColor: i === 3 ? accent : text, opacity: i === 3 ? 1 : 0.3 }} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="w-6 h-6 border"
                style={{ borderColor: i === 1 ? accent : rule, backgroundColor: i === 1 ? accent : 'transparent' }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Monumental Editorial Display Stat */}
      <div>
        <div className="font-display-serif text-[clamp(30px,2.5vw,44px)] leading-none tracking-[-0.02em]" style={{ color: text }}>
          {s.big}
          {s.unit ? (
            <span className="font-sans text-[13px] font-medium ml-1" style={{ color: accent }}>
              {s.unit}
            </span>
          ) : null}
        </div>
        <div className="mt-2 font-mono-tech text-[11px] leading-snug" style={{ color: muted }}>
          {s.sub}
        </div>
      </div>
    </div>
  )
}
