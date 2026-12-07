import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

interface ManuscriptWidgetProps {
  padId: string
  isDark: boolean
}

const MID_PLATFORMS = [
  { name: '用户中心', role: '多租户数据模型，依托 businessId 隔离单账号多店铺、多应用权限。' },
  { name: '支付中心', role: '平台币 + 会员 + 应用积分三级计费与支付状态机，对齐订单与分销财务账。' },
  { name: '数据中心', role: '统一沉淀跨平台媒体文章、用户使用记录与购买流水，支撑选题和转化分析。' },
  { name: 'SSO', role: '基于 JWE 统一令牌打通 5 个独立域名站点的登录态、鉴权与限流。' },
  { name: '创作中心', role: '中心化 AI 网关负责多模型与 Key 管控、成本监控，并对外提供产品 apikey。' },
]

const REAL_PRODUCTS = [
  { name: '智能笔尖', domain: 'aibijian.com' },
  { name: '超级图图', domain: 'tutu.aismrti.com' },
  { name: '觉醒学院', domain: 'jxxy.aismrti.com' },
  { name: '笔尖数据', domain: 'bijiandata.com' },
  { name: '应用商城 / 平台中心', domain: 'aiawaken.com' },
]

const BAILU_VERSIONS = [
  {
    ver: 'V1 自研站',
    stack: 'Go (Gin) · pgvector · Redis · Next.js',
    note: '独立上线 ai.bailuclub.com，含查询改写、向量与联网双协程检索、Rerank 门控、PDF 语义命题切片与微信单设备互斥。',
  },
  {
    ver: 'V2 零运维',
    stack: '飞书知识空间 · Aily · 电商学院毛利 BI',
    note: '客户没有专职 IT 运维，主动停掉自研服务器负担，迁至飞书知识空间配合三轨意图路由与元数据防注入熔断。',
  },
  {
    ver: 'V3 混合桥接',
    stack: '单库复用 · MCP / OpenAPI',
    note: '针对原图检索与小程序登录态边界，规划单一知识库复用与 MCP/OpenAPI 混合调用路径。',
  },
] as const

export function ManuscriptWidget({ padId, isDark }: ManuscriptWidgetProps) {
  const [lampFilter, setLampFilter] = useState<'ai' | 'doubao' | 'all'>('ai')
  const [scoreScale, setScoreScale] = useState(22)
  const [scorePain, setScorePain] = useState(18)
  const [scoreWindow, setScoreWindow] = useState(16)
  const [sapCmd, setSapCmd] = useState<'select' | 'update' | 'salary'>('select')
  const [bailuVer, setBailuVer] = useState(0)
  const [activeMid, setActiveMid] = useState(0)

  const rule = isDark ? 'border-white/14' : 'border-[#181715]/12'
  const muted = isDark ? 'text-white/52' : 'text-[#6A645B]'
  const tabClass = (active: boolean) =>
    `cursor-pointer pb-1 border-b transition-colors ${
      active
        ? 'border-[#C46842] font-semibold opacity-100'
        : 'border-transparent opacity-50 hover:opacity-85'
    }`

  if (padId === 'fde-engine') {
    const litCount = lampFilter === 'ai' ? 45 : lampFilter === 'doubao' ? 48 : 142
    const totalScore = scoreScale + scorePain + scoreWindow
    return (
      <div className="space-y-6 pt-2">
        <div className={`border-t pt-4 space-y-3 ${rule}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <span className={muted}>142 家老客服务盘</span>
            <div className="flex gap-4 font-mono-tech text-[11px]">
              {([
                ['ai', 'AI 达标 45'],
                ['doubao', '豆包 48'],
                ['all', '全盘 142'],
              ] as const).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setLampFilter(k)}
                  className={tabClass(lampFilter === k)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1.5">
            {Array.from({ length: 142 }).map((_, i) => (
              <span
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                  i < litCount
                    ? 'bg-[#C46842]'
                    : isDark
                      ? 'bg-white/14'
                      : 'bg-[#181715]/12'
                }`}
              />
            ))}
          </div>
        </div>

        <div className={`border-t pt-4 space-y-3 ${rule}`}>
          <div className="flex items-center justify-between text-[12px]">
            <span className={muted}>售前派单打分规则（≥50 自动拉群）</span>
            <span className="font-mono-tech font-semibold text-[#C46842] tabular-nums">
              {totalScore} / 100
            </span>
          </div>
          {[
            ['企业体量', scoreScale, setScoreScale, 40],
            ['AI 痛点明确度', scorePain, setScorePain, 35],
            ['交付时间窗口', scoreWindow, setScoreWindow, 25],
          ].map(([label, val, setter, max]) => (
            <label key={label as string} className="block space-y-1">
              <div className="flex justify-between text-[12px]">
                <span className={muted}>{label as string}</span>
                <span className="font-mono-tech tabular-nums opacity-75">{val as number}</span>
              </div>
              <input
                type="range"
                min={0}
                max={max as number}
                value={val as number}
                onChange={(e) => (setter as (n: number) => void)(Number(e.target.value))}
                className="w-full accent-[#C46842] cursor-pointer"
              />
            </label>
          ))}
          <div className="text-[12px] opacity-75">
            {totalScore >= 50
              ? '达到 50 分：自动拉群派给对应 FDE，并用卡片留痕。'
              : '低于 50 分：先发标准演示套件，不占用一线拉群人力。'}
          </div>
        </div>
      </div>
    )
  }

  if (padId === 'enterprise-private-ai') {
    const verdict =
      sapCmd === 'select'
        ? { ok: true, text: '放行：命中授权只读对账视图，返回核对结果与来源字段。' }
        : sapCmd === 'update'
          ? { ok: false, text: '拦截：广联智通 SAP 对账助手严守只读红线，禁止任何写回操作。' }
          : { ok: false, text: '拦截：不在对账白名单内的敏感字段直接拒绝查询。' }
    return (
      <div className={`border-t pt-4 space-y-3.5 ${rule}`}>
        <div className={`text-[12px] ${muted}`}>广联智通 · 电商-SAP 只读对账红线</div>
        <div className="flex flex-wrap gap-5 font-mono-tech text-[11.5px]">
          {([
            ['select', 'SELECT 对账视图'],
            ['update', 'UPDATE 写回凭证'],
            ['salary', 'SELECT 薪酬表'],
          ] as const).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setSapCmd(k)}
              className={tabClass(sapCmd === k)}
            >
              {lbl}
            </button>
          ))}
        </div>
        <p
          className={`text-[12.5px] leading-relaxed ${
            verdict.ok ? 'text-[#5A8249]' : 'text-[#C45328]'
          }`}
        >
          {verdict.text}
        </p>
      </div>
    )
  }

  if (padId === 'rag-multi-agent') {
    const activeV = BAILU_VERSIONS[bailuVer]
    return (
      <div className="space-y-6 pt-2">
        <div className={`border-t pt-4 space-y-3 ${rule}`}>
          <div className={`text-[12px] ${muted}`}>白鹿会 RAG 三代演进</div>
          <div className="flex flex-wrap gap-5 font-mono-tech text-[11.5px]">
            {BAILU_VERSIONS.map((item, idx) => (
              <button
                key={item.ver}
                type="button"
                onClick={() => setBailuVer(idx)}
                className={tabClass(bailuVer === idx)}
              >
                {item.ver}
              </button>
            ))}
          </div>
          <div className="font-mono-tech text-[11px] text-[#C46842]">{activeV.stack}</div>
          <p className="text-[13px] leading-relaxed opacity-80">{activeV.note}</p>
        </div>

        <div className={`border-t pt-4 space-y-2 text-[12.5px] ${rule}`}>
          <div className="flex justify-between py-1">
            <span className={muted}>一方蔚选品准确率</span>
            <span className="font-mono-tech font-semibold text-[#C46842]">30% → 60%</span>
          </div>
          <div className="flex justify-between py-1">
            <span className={muted}>氦星选品决策耗时</span>
            <span className="font-mono-tech">2–3h → 10–15m</span>
          </div>
          <div className="flex justify-between py-1">
            <span className={muted}>云泽主图调优周期</span>
            <span className="font-mono-tech">2 周 → 2 天</span>
          </div>
        </div>
      </div>
    )
  }

  if (padId === 'smart-nib-matrix') {
    return (
      <div className={`border-t pt-4 space-y-4 ${rule}`}>
        <div className="flex flex-wrap gap-4 font-mono-tech text-[11.5px]">
          {MID_PLATFORMS.map((m, idx) => (
            <button
              key={m.name}
              type="button"
              onClick={() => setActiveMid(idx)}
              className={tabClass(activeMid === idx)}
            >
              {m.name}
            </button>
          ))}
        </div>
        <p className="text-[13px] leading-relaxed opacity-80">{MID_PLATFORMS[activeMid].role}</p>
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-3 border-t text-[12px] ${rule}`}>
          {REAL_PRODUCTS.map((prod) => (
            <div key={prod.domain} className="flex items-center justify-between py-0.5">
              <span>{prod.name}</span>
              <span className={`font-mono-tech text-[10.5px] ${muted}`}>{prod.domain}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (padId === 'career-chronicle') {
    return (
      <div className={`border-t pt-4 divide-y text-[12.5px] ${rule}`}>
        <div className="flex items-center justify-between py-2">
          <span>数智玄策科技 · 2026.02 至今</span>
          <span className="font-mono-tech text-[#C46842]">14 项</span>
        </div>
        <div className={`flex items-center justify-between py-2 ${rule}`}>
          <span>知墨觉醒 AI · 2025.01–2026.01</span>
          <span className="font-mono-tech opacity-75">11 项</span>
        </div>
        <div className={`flex items-center justify-between py-2 ${rule} ${muted}`}>
          <span>广州商学院（黄埔）· 本科</span>
          <span className="font-mono-tech">2025.06</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`border-t pt-2 divide-y text-[13px] ${rule}`}>
      {[
        ['suplin00001@gmail.com', 'mailto:suplin00001@gmail.com'],
        ['GitHub · github.com/sup-lh', 'https://github.com/sup-lh'],
        ['经典简历站 · resume.exonflow.com', 'https://resume.exonflow.com'],
        ['机器可读履历 · /llms.txt', '/llms.txt'],
      ].map(([label, href]) => (
        <a
          key={href}
          href={href}
          target={href.startsWith('mailto:') ? undefined : '_blank'}
          rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
          className={`flex items-center justify-between py-2.5 hover:opacity-65 transition-opacity ${rule}`}
        >
          <span>{label}</span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
        </a>
      ))}
    </div>
  )
}
