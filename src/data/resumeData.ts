export interface ResumeProjectCase {
  id: string
  tabLabel: string
  title: string
  subtitle: string
  flow: string[]
  metrics: { label: string; value: string }[]
  note: string
}

export interface ResumeProject {
  index: string
  id: string
  shortTitle: string
  title: string
  roleTag: string
  oneLiner: string
  heroMetric: string
  heroMetricLabel: string
  summary: string
  bullets: string[]
  subItemsTitle?: string
  subItems?: { name: string; domain: string; desc: string }[]
  techStack: string[]
  highlightMetrics: string[]
  cases: ResumeProjectCase[]
}

export interface ExperienceStage {
  title: string
  period: string
  accent: 'yellow' | 'orange'
  bullets: string[]
}

export interface ResumeExperience {
  index: string
  id: string
  badge: string
  company: string
  shortCompany: string
  position: string
  period: string
  meta: string
  summary: string
  keyMetrics: string[]
  stages: ExperienceStage[]
  doodle: 'fde' | 'saas'
}

export interface ResumeSkill {
  index: string
  id: string
  title: string
  enLabel: string
  body: string
  keywords: string[]
  doodle: 'backend' | 'ai' | 'cloud' | 'method'
}

export const RESUME_PROFILE = {
  name: 'Lowkii',
  spacedName: 'LOWKII',
  handle: 'Lowkii',
  upperHandle: 'LOWKII',
  enSignature: 'LOWKII',
  heroLines: ['Lowkii', 'builds', 'agents.'] as const,
  heroRoleLine: 'AI ARCHITECT / FDE LEAD / FULL-STACK',
  tagline: 'AI 应用架构师 & Agent 工程师｜Go / Java 全栈 · RAG & Multi-Agent · 企业级 AI 交付',
  bio: 'Lowkii，常驻深圳。Go / Java 全栈背景，深耕 RAG、Multi-Agent 与企业级 AI 落地。从 0→1 独立交付商业化 AI SaaS 矩阵，到带队 9 人飞书生态 FDE 团队规模化交付，专注把复杂 AI 系统真正做进生产闭环。',
  bioPills: [
    'Shenzhen',
    'AI Architect',
    'FDE Lead · 9人',
    'Go / Java',
    'RAG & Multi-Agent',
    '2025 本科',
  ],
  location: '深圳',
  email: 'suplin00001@gmail.com',
  githubUrl: 'https://github.com/sup-lh',
  githubHandle: '@sup-lh',
  education: {
    school: '广州商学院（黄埔）',
    degree: '本科',
    graduated: '2025.06',
  },
}

export const RESUME_PROJECTS: ResumeProject[] = [
  {
    index: '01',
    id: 'enterprise-private-integration',
    shortTitle: '企业级私有化 AI 集成交付',
    title: '企业级私有化 AI 落地与多系统集成交付',
    roleTag: 'FDE 负责人｜澎尼科技 / GL.iNet / 什方智造 / 莎诺 / 柯达尔',
    oneLiner: '攻克内网隔离与异构系统割裂，沉淀 1 小时级财务与审批复刻套件。',
    heroMetric: 'MAU 616',
    heroMetricLabel: '5+ 企业标准复刻',
    summary:
      '面向中大型制造、出海硬件与品牌企业的内网隔离、云端算力延迟与异构系统割裂痛点，以架构选型权衡与标准化复刻套件实现规模化生产落地。',
    highlightMetrics: ['澎尼 AI 月活 156', 'GL.iNet MAU 616', '1 小时级套件复用 5+ 企业'],
    bullets: [
      '**内网私有化重构与审批智能化（澎尼科技 P0，AI 月活 156）**：针对云端工作流排队延迟、Token 消耗高且无法触达内网数据的瓶颈，由纯云端方案重构为**「内网 Docker 部署 Dify + OpenAPI 接入豆包工作伙伴 + 一键部署 Skill」**，仅关键节点调用 AI 实现降本提稳；同步设计长连接机器人异步对接自研系统 PDF 审批，并以长上下文规则校验突破原生审批条件分支局限。',
      '**跨生态审批打通与工单闭环（广联智通 GL.iNet，500+ 人 / MAU 616）**：在前期页面嵌入方案因底层不兼容受阻后，统筹落地**「飞书统一发起入口 + 双端自建应用 + Python 中转同步服务」**实现 500+ 员工钉钉-飞书审批双向回写；配套 **IT 工单智能闭环**（检索直答 → 自动建单 → 一二级升级 → 结案反哺）与 **SAP 财务自动对账**智能体。',
      '**多模态财务套件复刻与 ERP 集成（什方智造 / 莎诺 / 柯达尔 / 海拓机械 / 目心智能）**：在什方智造财务选型中权衡外采 OCR 的准确率与成本短板，采用**原生多模态 AI + 发票查重池**打造财务闭环并抽象为 **1 小时级复刻套件**（复用 5+ 企业，什方消耗率达 **79%**）；统筹落地**莎诺** 199 表迁移及新品运营自动化、**柯达尔**广告/报关/供应链质检、**目心智能**双空间权限隔离知识伙伴及领星/马帮/赛狐主流 ERP **30 分钟级同步**。',
    ],
    techStack: [
      'Dify 私有化部署',
      'Python 中转服务 / OpenAPI',
      'ERP 集成 / MCP',
      '多模态 OCR',
      'FaaS 字段扩展',
      '标准化复刻套件',
    ],
    cases: [
      {
        id: 'pengni',
        tabLabel: '澎尼内网',
        title: '澎尼科技 P0 · 内网私有化 Dify 重构',
        subtitle: '突破云端排队延迟与内网数据隔离',
        flow: ['内网 Docker Dify', 'OpenAPI / 长连接机器人', '豆包工作伙伴', 'PDF 审批异步回写'],
        metrics: [
          { label: 'AI 月活', value: '156' },
          { label: '调用策略', value: '仅关键节点触发 AI' },
        ],
        note: '用长上下文规则校验突破原生审批分支上限，兼顾成本与稳定性。',
      },
      {
        id: 'glinet',
        tabLabel: 'GL.iNet',
        title: '广联智通 · 钉钉-飞书双向审批与 IT 闭环',
        subtitle: '500+ 人跨生态无感协同与 SAP 对账',
        flow: ['飞书统一发起', 'Python 中转同步', '钉钉双向回写', 'IT 工单 & SAP 对账'],
        metrics: [
          { label: '覆盖规模', value: '500+ 人' },
          { label: 'MAU', value: '616' },
        ],
        note: '替代受阻的页面嵌入方案，落地检索直答 → 自动建单 → 结案反哺闭环。',
      },
      {
        id: 'shifang',
        tabLabel: '套件复刻',
        title: '什方智造 / 莎诺 / 柯达尔 · 标准套件沉淀',
        subtitle: '原生多模态财务闭环 + 主流 ERP 极速接入',
        flow: ['原生多模态 AI', '发票查重池', '1h 标准复刻套件', 'ERP 30min 同步'],
        metrics: [
          { label: '复用客户', value: '5+ 企业' },
          { label: '什方消耗率', value: '79%' },
        ],
        note: '同步交付莎诺 199 表迁移、柯达尔质检与目心智能双空间权限隔离。',
      },
    ],
  },
  {
    index: '02',
    id: 'bailu-rag-platform',
    shortTitle: '白鹿会 RAG 三代架构演进',
    title: '白鹿会 · 企业级 RAG 知识库三代架构演进',
    roleTag: '独立架构与全栈研发｜自研 Web → 飞书智能体 → 混合扩展',
    oneLiner: '围绕真实组织运维能力，主导 Go + pgvector 自研到零运维混合架构的三代演进。',
    heroMetric: 'V1 → V3',
    heroMetricLabel: '三代生产级演进',
    summary:
      '面向 6 年跨境头部社群（原系统仅支持标题搜索、会员使用率 <10%），完整主导「自研独立站 → 零运维智能体 → 混合扩展规划」三代生产架构权衡。',
    highlightMetrics: ['Go + pgvector 自研', '三轨意图路由', '零运维迁移 & 混合架构'],
    bullets: [
      '**V1 自研全栈 RAG 平台（`ai.bailuclub.com`）**：为满足会员微信扫码零门槛访问与防共享诉求，独立以 **Go（Gin）+ PostgreSQL（`pgvector`）+ Redis + Next.js** 研发生产系统；实现「查询改写 → 向量与联网双协程并发检索 → **Rerank 相关性阈值门控** → 时间线溯源 **SSE 流式输出**」与 PDF 多模态**语义命题切片**异步状态机，落地微信白名单、四级权限与**单设备会话互斥风控**。',
      '**V2 零运维迁移「白鹿会第二大脑」**：针对客户缺乏专职 IT 运维、自研站点服务器与日常更新维护成本高的痛点，主导切换至**飞书知识空间 + Aily 智能体**，彻底释放独立服务器成本并支持运营零代码维护及对内/对外空间隔离；设计**三轨意图路由与元数据防注入熔断**机制，确保业务问答口径可控。',
      '**V3 平台边界诊断与混合扩展架构**：在持续运营中精准识别原生知识空间的两大技术边界（仅文本切片难以检索文档内图片、Web SDK 强绑定登录态无法直嵌微信小程序），规划**「单一知识空间复用 + 小程序侧 MCP/OpenAPI 桥接 + 多模态后端回传」**混合演进路径，避免双库维护并平滑扩展多端触达。',
    ],
    techStack: [
      'Go + Gin',
      'PostgreSQL / pgvector',
      'Redis',
      'Next.js + TS',
      'RAG 混合检索 / Rerank',
      'Aily / MCP / OpenAPI',
    ],
    cases: [
      {
        id: 'v1',
        tabLabel: 'V1 自研站',
        title: 'ai.bailuclub.com · Go + pgvector 全栈 RAG',
        subtitle: '微信扫码零门槛访问 + 单设备互斥风控',
        flow: ['Query 改写', '向量/联网双协程', 'Rerank 阈值门控', '时间线溯源 SSE'],
        metrics: [
          { label: '入库引擎', value: 'PDF 语义命题切片' },
          { label: '风控体系', value: '四级权限 + 会话互斥' },
        ],
        note: '独立交付 Go (Gin) + PostgreSQL(pgvector) + Redis + Next.js 生产全栈。',
      },
      {
        id: 'v2',
        tabLabel: 'V2 零运维',
        title: '白鹿会第二大脑 · 飞书知识空间 + Aily',
        subtitle: '针对客户无专职 IT 的务实架构降本迁移',
        flow: ['三轨意图路由', '内外空间隔离', '元数据防注入熔断', '运营零代码更新'],
        metrics: [
          { label: '服务器成本', value: '彻底释放' },
          { label: '口径控制', value: '防注入熔断机制' },
        ],
        note: '不为技术而自研，结合客户组织能力果断切换到零运维底座。',
      },
      {
        id: 'v3',
        tabLabel: 'V3 混合扩展',
        title: '平台边界诊断 · 单库复用 + 多端桥接',
        subtitle: '补齐图片检索与微信小程序直嵌缺口',
        flow: ['单一知识空间', 'MCP / OpenAPI 桥接', '多模态后端回传', '小程序平滑触达'],
        metrics: [
          { label: '数据维护', value: '避免双库同步' },
          { label: '能力补齐', value: '文档配图可检索' },
        ],
        note: '精准定位原生能力边界，以轻量混合架构平滑扩展触达通道。',
      },
    ],
  },
  {
    index: '03',
    id: 'crossborder-ai-system',
    shortTitle: '跨境 Multi-Agent 选品系统',
    title: '跨境电商 Multi-Agent 选品决策与多模态生产系统',
    roleTag: '核心架构师｜一方蔚 / 氦星科技 / 云泽电子（Beelink）',
    oneLiner: '以硬规则熔断与四角色 AI 圆桌盲审，把选品决策从数小时压进 15 分钟。',
    heroMetric: '30% → 60%',
    heroMetricLabel: '选品判断成功率',
    summary:
      '解决头部跨境卖家选品调研耗时长、超长提示词上下文失真及商品套图合规不可控痛点，经多轮范式收敛构建可溯源、可评估的生产级体系。',
    highlightMetrics: ['选品成功率 30% → 60%', '决策 2-3h → 10-15min', 'Prompt 调优 2 周 → 2 天'],
    bullets: [
      '**双 Skill 选品引擎与范式收敛（一方蔚 · v0→v4.2）**：基于 **Agent Skill + MCP** 接入第三方电商数据源交付「题材雷达 + 赛道分析」双引擎；历经 v0→v4.2 迭代将 5 条宽泛否决收窄为认证/侵权硬红线，把架构哲学从“AI 直接下结论”收敛为**「硬规则熔断 + 10 组盲测评估 + 属性占位矩阵人机协同」**，选品判断成功率由 **30% 提至 60%**，覆盖英国站 **9 大品类**并移交客户 6–10 人研发团队持续演进。',
      '**务实松耦合 Multi-Agent 与 AI 圆桌盲审（氦星科技）**：初期主动规避纯自主 Agent 死循环与高算力损耗，采用**「多 Skill 并行 + 多维表状态中枢 + 双 AI 博弈防错」**架构；攻克初选品单环节超 **4 万字符**提示词导致的上下文压缩失真问题，拆解为五阶段可视化分段流水线与**四角色 AI 圆桌盲审**，选品决策由 **2-3 小时压至 10-15 分钟**，并提炼为通用竞品流水线（3–4 小时 → **38 分钟**）。',
      '**白盒生图重构与采数闭环（一方蔚 / 云泽电子 Beelink）**：破除黑盒全量生图损耗并设立“白底主图止损阀门”，以**物理属性硬约束注入**控制硬件/电商商品合规幻觉，Prompt 调优由 **2 周缩至 2 天**、跨部门沟通提效 **50%**；配套 **Python + 浏览器 RPA** 采集 6 类亚马逊运营数据（准确度 **95%+**），形成数据与视觉闭环。',
    ],
    techStack: [
      'Multi-Agent / Skill / MCP',
      '双 AI 博弈 / 离线盲测',
      '防幻觉硬约束',
      'Python / 浏览器 RPA',
      '多模态生图',
    ],
    cases: [
      {
        id: 'yifangwei',
        tabLabel: '一方蔚 v4.2',
        title: '双 Skill 选品引擎 · 硬规则 + 盲测评估',
        subtitle: '英国站 9 大品类移交 6–10 人客户研发团队',
        flow: ['MCP 电商数据源', '认证/侵权硬熔断', '10 组离线盲测', '属性占位矩阵协同'],
        metrics: [
          { label: '判断成功率', value: '30% → 60%' },
          { label: '覆盖范围', value: '英国站 9 大品类' },
        ],
        note: '从“让 AI 直接下结论”收敛为可验证、可移交的人机协同决策范式。',
      },
      {
        id: 'haixing',
        tabLabel: '氦星盲审',
        title: '松耦合 Multi-Agent · 四角色 AI 圆桌盲审',
        subtitle: '拆解 4 万字超长 Prompt 上下文压缩失真',
        flow: ['多 Skill 并行', '多维表状态中枢', '五阶段分段流水线', '四角色圆桌盲审'],
        metrics: [
          { label: '选品决策', value: '2-3h → 10-15m' },
          { label: '竞品流水线', value: '3-4h → 38min' },
        ],
        note: '主动规避纯自主 Agent 死循环，兼顾可观测性与低算力损耗。',
      },
      {
        id: 'beelink',
        tabLabel: '白盒生图',
        title: '云泽电子 Beelink · 物理硬约束 + RPA 采数',
        subtitle: '破除黑盒全量生图损耗，建立止损阀门',
        flow: ['白底主图止损阀', '物理属性硬约束', '合规幻觉控制', '6 类 RPA 数据闭环'],
        metrics: [
          { label: 'Prompt 调优', value: '2 周 → 2 天' },
          { label: 'RPA 准确度', value: '95%+' },
        ],
        note: '跨部门沟通提效 50%，跑通数据洞察到商品视觉生产的完整闭环。',
      },
    ],
  },
  {
    index: '04',
    id: 'aibijian',
    shortTitle: '智能笔尖 AI SaaS 矩阵',
    title: '智能笔尖 aibijian.com｜AI 内容创作 SaaS 矩阵',
    roleTag: '独立负责人｜产品 / 分布式全栈 / 商业化',
    oneLiner: '3 人团队从 0→1 交付 5 款商业化 AI SaaS 与五大复用中台，1 分钟成稿。',
    heroMetric: '20w+/月',
    heroMetricLabel: '1.5w+ 注册用户',
    summary:
      '面向自媒体创作者与中小企业的一站式 AI 内容生产 SaaS，打通「选题 → 写作 → 配图 → 排版 → 多平台分发」全流程，单篇产出压缩至 1 分钟内。',
    highlightMetrics: ['1.5w+ 注册用户', '20w+/月 GMV', '五大中台 100% 复用'],
    bullets: [
      '**0→1 独立研发与商业化闭环**：主导产品规划、前后端研发与商业化设计，落地智能写作、配图、多平台账号管理、会员订阅、风格商城、优惠券与成就体系，沉淀 **1.5w+ 注册用户**与千级日活，贡献团队主营收（**20w+/月 GMV**）。',
    ],
    subItemsTitle: '同期独立交付的线上矩阵产品',
    subItems: [
      {
        name: '智能笔尖',
        domain: 'aibijian.com',
        desc: '一站式 AI 选题/写作/配图/排版/多平台分发 SaaS，单篇产出 <1 分钟，贡献核心营收。',
      },
      {
        name: '超级图图',
        domain: 'tutu.aismrti.com',
        desc: 'AI 图像创作 SaaS，负责提示工程编排、异步绘图调度与版权校验。',
      },
      {
        name: '觉醒学院 & 笔尖数据',
        domain: 'jxxy / bijiandata.com',
        desc: '内容学习平台与媒体文章数据中心，支撑用户留存与创作数据决策。',
      },
      {
        name: '应用中心 & 平台中心',
        domain: 'aiawaken / platform',
        desc: '多租户平台化店铺底座，统一管理多站点、多应用、平台币与分销结算。',
      },
    ],
    techStack: [
      'Java / SpringBoot',
      'Nacos / RocketMQ',
      'Vue3 + TS',
      'OpenResty + Docker',
      '多租户 / 支付状态机',
    ],
    cases: [
      {
        id: 'bijian',
        tabLabel: '智能笔尖',
        title: 'aibijian.com · 1 分钟全链路 AI 创作',
        subtitle: '主营收 SaaS · 订阅 / 商城 / 优惠券 / 成就体系',
        flow: ['热榜选题', 'AI 写作', '自动配图', '排版多平台分发'],
        metrics: [
          { label: '注册规模', value: '1.5w+ 用户' },
          { label: '月度 GMV', value: '20w+ / 月' },
        ],
        note: '3 人核心团队独立交付 5 款产品，单篇图文生产时间压至 1 分钟内。',
      },
      {
        id: 'midplatform',
        tabLabel: '五大中台',
        title: '分布式底座 · 新平台上线 3-4 月 → 1 月',
        subtitle: 'SpringBoot + Nacos + RocketMQ + OpenResty',
        flow: ['用户 / SSO 中台', '多租户隔离', '支付状态机', '中心化 AI 网关'],
        metrics: [
          { label: '模块复用率', value: '100%' },
          { label: '研发提速', value: '3-4月 → 1月' },
        ],
        note: '三级计费（平台币+会员+积分）配合中心化 AI 网关对外开放 B 端 API。',
      },
    ],
  },
]

export const RESUME_EXPERIENCES: ResumeExperience[] = [
  {
    index: '01',
    id: 'szxc',
    badge: '现在',
    company: '深圳市数智玄策科技有限公司',
    shortCompany: '数智玄策科技',
    position: 'AI 咨询架构师 & 飞书生态 FDE 负责人',
    period: '2026.02 – 至今',
    meta: '深圳 · 单兵咨询攻坚 → 研究院沉淀 → 带队 9 人 FDE 规模交付',
    summary:
      '伴随公司从单点 AI 咨询向飞书生态 FDE 规模化交付转型，历任核心咨询架构师、AI 技术研究院负责人及 9 人 FDE 团队带头人，完成从“个人硬核研发”向“架构权衡沉淀 + 带队规模赋能”的跃迁。',
    keyMetrics: [
      '带队 9 人 FDE',
      '132 家企业 / 802 万 ARR',
      '区域 AI 日消耗 8.8 万 → 30 万 (+240%)',
      'FFCC 案例中心 119 项',
    ],
    doodle: 'fde',
    stages: [
      {
        title: '阶段一 · AI 咨询破冰、生产级工程攻坚与研究院筹建',
        period: '2026.02 – 2026.07',
        accent: 'yellow',
        bullets: [
          '快速完成从 ToC 全栈到 ToB AI 架构师的思维跃迁，落地咨询全流程 SOP 与 ROI 评估体系，以“技术陪跑”主导**白鹿会、一方蔚、氦星科技、云泽电子（Beelink）**等标杆客户完成从架构重构到生产上线的闭环交付。',
          '从 0 筹建内部 **AI 技术研究院**与技术社区，制定课题“业务 + 技术双审上架”机制，主导发布 **12 项可复用课题**（覆盖多智能体协作、AI 内容生产、跨境运营自动化），把单客攻坚能力沉淀为团队底座。',
        ],
      },
      {
        title: '阶段二 · 带队 9 人 FDE 团队、老客盘子统筹与模式升级',
        period: '2026.08 – 至今',
        accent: 'orange',
        bullets: [
          '随公司战略转型率先通过飞书官方 FDE 认证并**带队 9 人 FDE 团队**，统筹团队老客盘子（覆盖 **132 家**企业 / 总 ARR **802 万**，个人直管 **72 家** / 推动 **37 家** AI 消耗达标），深度攻坚**澎尼科技（P0）、广联智通（GL.iNet，P1）、目心智能（P0）、什方智造、莎诺、柯达尔、精欧智造**等客户，助力区域 AI 日消耗由 **8.8 万拉升至 30 万（+240%）**。',
          '推动团队由“1v1 重定制代搭”升级为**“架构带教 + 双周工作坊 + 标准套件复刻”**模式，发起搭建 **FFCC 案例中心**（全库 **119 项**，主笔 37 项），建立主副带教、四级技术升级兜底、智能体统一派单与新人带教智能体体系。',
        ],
      },
    ],
  },
  {
    index: '02',
    id: 'zhimo',
    badge: '曾在',
    company: '深圳市知墨觉醒人工智能科技有限公司',
    shortCompany: '知墨觉醒 AI',
    position: 'AI 应用工程师（产品负责人）',
    period: '2025.01 – 2026.01',
    meta: '深圳 · 向 CTO 汇报 · 3 人核心团队',
    summary:
      '独立交付智能笔尖、超级图图等 5 款 AI SaaS，负责分布式架构、五大通用中台与商业化闭环，3 人团队支撑 1.5w+ 注册与 20w+/月 GMV。',
    keyMetrics: [
      '5 款 AI SaaS 0→1',
      '1.5w+ 注册用户',
      '20w+/月 GMV',
      '五大中台复用率 100%',
    ],
    doodle: 'saas',
    stages: [
      {
        title: '分布式微服务架构与五大通用中台',
        period: '核心底座',
        accent: 'yellow',
        bullets: [
          '基于 **Java（SpringBoot）+ Nacos + RocketMQ + OpenResty + Docker** 构建分布式架构与监控告警，沉淀**用户、支付、数据、单点登录（SSO）、创作**五大通用中台及统一 SDK（核心模块复用率 **100%**）。',
          '设计**多租户**数据隔离模型支持单账号多店铺、多应用与分销结算，将新业务平台研发上线周期由 **3-4 个月压缩至 1 个月**。',
        ],
      },
      {
        title: '商业化计费与中心化 AI 网关',
        period: '商业闭环',
        accent: 'orange',
        bullets: [
          '设计「平台币 + 会员 + 积分」三级计费体系与**支付状态机**保障账务一致；自建中心化 **AI 创作网关**实现多模型调度、密钥管控与成本监控，并对外开放 B 端 API 接入能力。',
        ],
      },
    ],
  },
]

export const RESUME_SKILLS: ResumeSkill[] = [
  {
    index: '01',
    id: 'backend',
    title: '后端与分布式架构',
    enLabel: 'BACKEND & DISTRIBUTED',
    body: '精通 **Go（Gin）** 与 **Java（SpringBoot）** 双栈研发；具备微服务治理（**Nacos**）、异步队列（**RocketMQ / Redis**）、高可用网关（**OpenResty**）、多租户架构、SSO 及**支付状态机**生产实战经验。',
    keywords: ['Go (Gin)', 'Java (SpringBoot)', 'Nacos', 'RocketMQ', 'OpenResty', '多租户 / 支付状态机'],
    doodle: 'backend',
  },
  {
    index: '02',
    id: 'ai-agent',
    title: 'AI 工程 · RAG 与 Agent 体系',
    enLabel: 'RAG & AGENT ENGINEERING',
    body: '具备自研生产级 **RAG**（`pgvector` 混合检索、查询改写、**Rerank**、语义命题切片、异步入库状态机）与 **Agent Engineering**（**Multi-Agent** 协作、**Skill / MCP** 编排、双 AI 博弈、离线盲测评估、**Dify 私有化部署**）全链路落地经验。',
    keywords: ['pgvector / Rerank', 'Multi-Agent', 'Skill / MCP', '双 AI 博弈', 'Dify 私有化'],
    doodle: 'ai',
  },
  {
    index: '03',
    id: 'cloud-native',
    title: '云原生运维与企业系统集成',
    enLabel: 'CLOUD NATIVE & INTEGRATION',
    body: '熟练使用 **Docker / Docker Compose** 容器化部署与 PostgreSQL / Redis / MQ 线上运维监控；具备企业 **OpenAPI / Webhook**、Python 中转同步服务、多模态 OCR、**FaaS** 扩展及 **Python + 浏览器 RPA** 经验，打通主流 ERP、SAP 与跨端审批。',
    keywords: ['Docker', 'PostgreSQL / Redis', 'OpenAPI / FaaS', '多模态 OCR', 'Python RPA / ERP'],
    doodle: 'cloud',
  },
  {
    index: '04',
    id: 'fullstack',
    title: '全栈交付与 ToB 架构方法论',
    enLabel: 'FULL-STACK & FDE LEADERSHIP',
    body: '熟练使用 **Next.js / React / Vue3 + TypeScript** 及低代码平台交付 Web 与管理后台；擅长在自研工程与生态平台间做 ROI 权衡，具备高层调研、架构重构、标准套件沉淀及 **9 人 FDE 团队**带教统筹能力。',
    keywords: ['Next.js / React / Vue3', 'TypeScript', 'ROI 架构权衡', '标准套件沉淀', '9 人团队带教'],
    doodle: 'method',
  },
]
