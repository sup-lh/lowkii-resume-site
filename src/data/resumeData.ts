export interface WorkLink {
  label: string
  url: string
  kind?: 'github' | 'live'
}

export interface ProofPoint {
  metric: string
  title: string
  detail: string
}

export interface ResumeProject {
  index: string
  id:
    | 'fde-delivery-engine'
    | 'enterprise-ai-systems'
    | 'aibijian'
    | 'builder-craft'
  kindTag: string
  shortTitle: string
  title: string
  roleTag: string
  oneLiner: string
  heroMetric: string
  heroMetricLabel: string
  summary: string
  proofPoints: ProofPoint[]
  bullets: string[]
  techStack: string[]
  links?: WorkLink[]
}

export interface StageProjectItem {
  name: string
  tag: string
  outcome: string
}

export interface ExperienceStage {
  title: string
  period: string
  accent: 'yellow' | 'orange'
  summary: string
  projects: StageProjectItem[]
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

export interface BuildPrinciple {
  index: string
  title: string
  judgment: string
  stackNote: string
}

export const RESUME_PROFILE = {
  name: 'Lowkii',
  handle: 'Lowkii',
  heroLines: ['Lowkii', 'builds', 'agents.'] as const,
  tagline: 'AI 应用架构师 · FDE 团队负责人 · 全栈与 Agent 工程构建者',
  thesisLead: 'AI 应用架构师，广深 FDE 团队负责人。',
  thesisSub:
    '专注企业级 AI 系统落地与商业化架构，既能写进生产，也能将单客解法沉淀为团队可复用的交付标准。',
  location: '深圳',
  email: 'suplin00001@gmail.com',
  githubUrl: 'https://github.com/sup-lh',
  githubHandle: '@sup-lh',
  detailSiteUrl: 'https://lowkii.exonflow.com',
  reelUrl: 'https://lowkii.exonflow.com/reel',
  education: {
    school: '广州商学院（黄埔）',
    degree: '本科',
    graduated: '2025.06',
  },
}

export const KEY_STATS = [
  {
    dotValue: '142',
    unit: '家',
    size: 'xl' as const,
    label: '华南老客服务盘 · 866 万 ARR · Q4 NDR 106.65%',
  },
  {
    dotValue: '20W+',
    unit: '/月',
    size: 'lg' as const,
    label: '智能笔尖主营收 · 5 站 1.5万+ 注册',
  },
  {
    dotValue: '5+1',
    unit: '套',
    size: 'md' as const,
    label: '独立架构与工具链 · 10 支实拍案例',
  },
] as const

export const HOW_I_BUILD: BuildPrinciple[] = [
  {
    index: '01',
    title: '架构取舍先算运维账',
    judgment:
      '按客户组织的真实运维能力选型。客户缺少专职 IT 时果断停掉自研服务退回零运维，遇到内网隔离与数据合规边界时下沉至本地容器，避免交付后无人接手。',
    stackNote: 'Go (Gin · gRPC · sqlc) · Java (SpringBoot) · PostgreSQL / pgvector · Docker · Nacos',
  },
  {
    index: '02',
    title: '用确定性代码守住模型边界',
    judgment:
      '涉及财务账务、ERP 权限、合规红线与线上溯源的环节全部收归代码层：以 math/big.Rat 逐数验算、Go AST 权限测试、只读网关和离线盲测控制生产风险。',
    stackNote: 'big.Rat · Go AST · OpenAPI 3.0 · Multi-Agent · MCP · Hook 溯源 · Browser RPA',
  },
  {
    index: '03',
    title: '把一线解法沉淀为团队标准',
    judgment:
      '先亲手在一线跑通内网隔离、跨生态审批与多模态财税交付，再抽离为 58 套标准套件、售前派单智能体、双轨考核 SOP 与五大共享底座 SDK，让团队直接复用。',
    stackNote: '58 套标准套件 · 派单门禁 (91.8%) · 双轨考核 SOP · 五大共享底座统一 SDK',
  },
  {
    index: '04',
    title: '从后端架构到端侧工具端到端落地',
    judgment:
      '既能独立主导分布式微服务、多租户计费状态机与跨区执行节点，也能完成交互体验与 macOS 原生蓝牙端侧工具开发，让需求直接落成长期在线的系统。',
    stackNote: 'TypeScript · React 19 / Next.js / Vue3 · Node 22 · Swift 5.10 (whisper.cpp)',
  },
]

export const RESUME_PROJECTS: ResumeProject[] = [
  {
    index: '01',
    id: 'fde-delivery-engine',
    kindTag: '团队与交付机制',
    shortTitle: '一线实践与团队复制',
    title: '从 1→9 人建队：一线打样、标准套件与数字同事协同',
    roleTag: '广深 FDE 团队负责人｜一线实践 · 跨角色协同 · 梯队带教',
    oneLiner:
      '亲自主笔 39 项一线案例抽离 58 套标准套件，以派单门禁、主副带教与数字同事带出 9 人在岗梯队（11/11 持证），统筹 142 家老客 / 866 万 ARR。',
    heroMetric: '1 → 9 人',
    heroMetricLabel: '11/11 持证 · 142 家',
    summary:
      '保持一线架构与交付实战，先摸清内网隔离、跨端审批与多模态财税的真实边界，再通过标准套件、智能派单与主副带教，将个人已验证的解法转化为 9 人梯队的稳定产能。',
    proofPoints: [
      {
        metric: '1 → 9 人',
        title: '广深梯队 · 11/11 持证',
        detail: '累计带教 11 人全部通过飞书官方 FDE 认证；编写 1.2 万字实战手册，配合主副带教与双周工作坊进实战。',
      },
      {
        metric: '137 / 58',
        title: '标准套件与案例资产',
        detail: 'FFCC 案例库扩至 137 项（一线主笔 39 项），抽离 58 套标准套件（13 演示 + 37 复刻）与 61 份对客方案。',
      },
      {
        metric: '91.8%',
        title: '跨角色派单官方留痕',
        detail: '两阶段质量审核 + 案例精排 + 三维画像 ≥50 分自动拉群 + 四级技术升级兜底，线上留痕 168/183。',
      },
      {
        metric: '+240%',
        title: '142 家老客盘商业结果',
        detail: '统筹 866 万 ARR，Q4 实际净留存 NDR 106.65%，区域 AI 日消耗由 8.8 万提至 30 万（累计 1,448 万+）。',
      },
    ],
    bullets: [
      '**一线打样与标准套件沉淀**：先亲手完成澎尼内网 Docker Dify、广联智通跨端审批与什方/柯达尔多模态财税交付，抽离「1 小时财税复刻套件」（落地 5+ 企业），并将 FFCC 案例库扩至 **137 项**（个人主笔 39 项）、**58 套标准套件**与 **61 份对客方案**。',
      '**跨角色协同与质量门禁（91.8% 官方留痕）**：围绕广联智通、莎诺 199 表迁移与目心智能等复杂项目，落地「两阶段审核 + 案例精排 + 三维画像 ≥50 分自动拉群 + 四级技术升级兜底」，将 168/183 单跨部门协同收口至线上可追踪流程。',
      '**实战手册、主副带教与数字同事分担巡检**：编写 1.2 万字《Tag 能力全景与实战》作为全员必修底稿，以主副带教和双周工作坊带进实战；同时自建 `Lowkii` / `Lulon` 数字同事承接会议纪要扫描与常规督办，带出广深 **9 人在岗梯队（11/11 官方认证）**。',
      '**双轨量化考核放大团队产能**：推行「一线交付实绩 + 案例反哺沉淀」双轨考核 SOP，推动全队由单次救火转向标准复刻，统筹 **142 家老客 / 866 万 ARR**，达成 **Q4 NDR 106.65%** 与区域日耗 **+240%**。',
    ],
    techStack: [
      '广深 1→9 人 FDE 梯队',
      '142 家 / 866 万 ARR',
      'Q4 NDR 106.65%',
      '137 案例 · 58 标准套件',
      '派单门禁 91.8%',
      'Lowkii / Lulon 数字同事',
      '双轨量化考核 SOP',
    ],
    links: [
      {
        label: '查看详情版与 10 支 FDE 实拍演示',
        url: 'https://lowkii.exonflow.com/reel',
        kind: 'live',
      },
    ],
  },
  {
    index: '02',
    id: 'enterprise-ai-systems',
    kindTag: '标杆客户架构',
    shortTitle: '标杆客户交付与架构取舍',
    title: '内网隔离、跨端只读红线、RAG 三代演进与多智能体盲审',
    roleTag: '核心架构师 · AI 方案研究院核心负责人｜12 项核心技术课题',
    oneLiner:
      '按企业真实约束做选型：澎尼沉回内网 Docker Dify，广联智通锁死 SAP 只读红线，白鹿会弃自研转零运维 + MCP，一方蔚与氦星引入硬红线与盲审校验。',
    heroMetric: '616',
    heroMetricLabel: '广联智通月活 · V1→V3',
    summary:
      '企业级交付的核心在于识别约束并做取舍：内网隔离与成本受限时沉回本地容器，客户无专职 IT 时主动弃自研转零运维，模型存在幻觉风险时用代码层硬红线与离线盲审兜底。',
    proofPoints: [
      {
        metric: '156 峰值',
        title: '澎尼内网 Docker Dify',
        detail: '重构为内网容器 Dify + OpenAPI 接豆包 + 长连接异步 PDF 审批与报关预制单；AI 月活 146，消耗率 68.43%。',
      },
      {
        metric: '616 月活',
        title: '广联智通跨端与 SAP 只读',
        detail: '500+ 人钉钉-飞书 Python 中转双向审批 + IT 自助工单 + 电商-SAP 只读对账（代码层严禁写回 ERP）。',
      },
      {
        metric: 'V1 → V3',
        title: '白鹿会 RAG 三代演进',
        detail: 'V1 自研 Go+pgvector 上线后，因客户无专职 IT 主动迁至零运维飞书空间，V3 规划单库复用 + MCP 桥接。',
      },
      {
        metric: '30→60%',
        title: '跨境 Multi-Agent 盲审',
        detail: '一方蔚盲测准确率翻倍并移交客户研发；氦星选品 2–3h→10–15m；云泽调优 2 周→2 天；研究院双审上架 12 课题。',
      },
    ],
    bullets: [
      '**澎尼科技（P0 · 内网隔离与异步审批）**：解决云端排队延迟与数据不出域约束，重构为**内网 Docker Dify + OpenAPI 接入豆包工作伙伴 + 长连接异步 PDF 审批**，仅在关键推理节点调用 AI，达成 AI 月活 146（峰值 156）与 **68.43%** 消耗率。',
      '**广联智通 GL.iNet（P1 · 500+ 人跨端审批与 SAP 只读红线）**：用双端自建应用 + Python 中转替代脆弱 iframe 嵌入，打通 500+ 人跨端审批与 IT 自助工单；电商-SAP 对账助手在代码层锁死只读红线，套件月活 **616**（AI 月活 83），零写回事故。',
      '**白鹿会 RAG（V1 → V2 → V3 务实取舍）**：V1 独立以 Go 1.25 (Gin) + pgvector + Redis + Next.js 交付 `ai.bailuclub.com`；V2 针对客户无专职 IT 主动停掉独立服务器迁回零运维飞书空间与三轨意图路由；V3 规划单库复用 + MCP/OpenAPI 轻桥接补齐原图检索与小程序边界。',
      '**跨境 Multi-Agent 盲审校验 & 研究院 12 课题**：一方蔚（v0→v4.2）前置认证/侵权硬红线与 10 组盲测，准确率 **30%→60%** 并移交客户 6–10 人研发团队；氦星将 4 万字提示词拆为五段流水线 + 四角色圆桌盲审，选品压至 **10–15 分钟**；云泽引入白底主图止损阀与 95%+ 精度 RPA；同期作为核心负责人双审上架 **12 项研究院课题**。',
    ],
    techStack: [
      'Docker 私有化 Dify',
      'Go (Gin) / pgvector',
      'Python 中转 · SAP 只读',
      'Multi-Agent 四角色盲审',
      'MCP / OpenAPI 桥接',
      'Hook 溯源 / Browser RPA',
    ],
  },
  {
    index: '03',
    id: 'aibijian',
    kindTag: '商业化 AI SaaS',
    shortTitle: '智能笔尖与五大中台',
    title: '知墨觉醒 AI｜3 人核心团队 5 站商业矩阵与五大共享底座',
    roleTag: '架构部 · AI 应用工程师（向 CTO 汇报）｜5 站矩阵 · 统一 SDK',
    oneLiner:
      '2025 年在知墨觉醒 AI 架构部，独立主导 5 站商业化 AI SaaS 分布式架构与五大共享底座（统一 SDK，含笔尖数据独立站），支撑 1.5 万+ 注册与 20W+/月 GMV。',
    heroMetric: '20W+/月',
    heroMetricLabel: '1.5 万+ 注册 · 5 站矩阵',
    summary:
      '5 站矩阵由 L3 三大前台应用（智能笔尖图文创作、超级图图 AI 作图、觉醒学院学习中心）、L2 应用商城多租户控制面与 L1 笔尖数据（独立数据站兼共享数据中台）构成；五大底座封装统一 SDK，将新站上线周期由 3–4 个月压缩至 1 个月。',
    proofPoints: [
      {
        metric: '20W+/月',
        title: '智能笔尖主营收 GMV',
        detail: 'aibijian.com 串联选题、图文创作、配图、排版与多平台分发（<1 分钟成稿），沉淀 1.5 万+ 注册与千级日活。',
      },
      {
        metric: '5 站矩阵',
        title: '三层架构清晰分工',
        detail: 'L3 三端前台应用 + L2 应用商城（businessId 多租户控制面）+ L1 笔尖数据（独立数据站兼全站数据中台）。',
      },
      {
        metric: '统一 SDK',
        title: '五大共享底座跨 5 站复用',
        detail: '用户、支付、笔尖数据、JWE 跨站 SSO 与 AI 创作网关封装统一 SDK，新站研发上线周期由 3–4 个月压至 1 个月。',
      },
      {
        metric: '幂等防超扣',
        title: '单向支付状态机与 AI 网关',
        detail: '三级计费配合回调幂等校验与原子扣减防并发超扣；中心化 AI 网关统一多模型路由降级并开放 B 端 APIKey。',
      },
    ],
    bullets: [
      '**L3 前台三端应用（域名直达或商城一键进入）**：**智能笔尖**（`aibijian.com`，单篇图文成稿 <1 分钟，1.5 万+ 注册、20W+/月 GMV）、**超级图图**（`tutu.aismrti.com`，RocketMQ 异步生图解耦与版权校验）、**觉醒学院**（`jxxy.aismrti.com`，创作者学习与留存平台）。',
      '**L2 多租户控制面（第 4 站 · 应用商城 `aiawaken.com`）**：以 `businessId` 实现单账号多店铺行级隔离，集中治理前台三端的入口分发、会员权益配置与三级分销结算，避免多站重复建设后台。',
      '**L1 五大共享底座与第 5 站「笔尖数据」**：沉淀用户中心、支付中心、**笔尖数据**（`bijiandata.com`，兼具独立数据站点与全站数据中台双重角色）、JWE 跨 5 站 SSO 与 AI 创作网关，封装统一 SDK 供 5 站接入，新站周期由 **3–4 个月压至 1 个月**。',
      '**计费状态机与分布式基建**：基于 Java (SpringBoot) + Nacos + RocketMQ + OpenResty + Docker 落地分布式架构；以「平台币 + 会员 + 积分」三级计费、单向支付状态机、幂等回调校验与原子扣减保障账务一致，并开放中心化 AI 网关 B 端 `APIKey`。',
    ],
    techStack: [
      'Java / SpringBoot',
      'Nacos / RocketMQ',
      'OpenResty / Docker',
      'Vue3 / TypeScript',
      'JWE SSO · 多租户隔离',
      '支付状态机 · AI 网关',
    ],
  },
  {
    index: '04',
    id: 'builder-craft',
    kindTag: '自研系统与工具链',
    shortTitle: '全栈工程与自研系统',
    title: '5 套独立架构系统与 1 套工程工具链（在线 · 私有 · 开源）',
    roleTag: '全栈独立架构｜Go 1.27 · Node 22 · Swift 5.10 · CDP · Skills',
    oneLiner:
      '涵盖 REEYO（Go 1.27 + big.Rat）、Miutenn（PG17 + 韩国节点）、DoudouAI 8 服务 Go DDD、TK 视频编排、飞书知识官及豆桥端侧语音键与工具链。',
    heroMetric: '5+1 套',
    heroMetricLabel: '2 套在线实时可验',
    summary:
      '汇总 5 套独立架构与主导落地的生产及分布式系统与 1 套工程工具链，覆盖防幻觉经营工作台、海外广告增长平台、Go DDD 8 服务集群、异步视频编排、飞书知识官及端侧/浏览器自动化工具。',
    proofPoints: [
      {
        metric: 'big.Rat',
        title: 'REEYO 经营决策工作台',
        detail: 'tkpanel.exonflow.com 在线运行：Go 1.27 双进程 + OpenAPI 3.0 + sqlc + Go AST 权限测试 + 有理数逐数验算。',
      },
      {
        metric: '<5ms',
        title: 'Miutenn 海外增长工作台',
        detail: 'miutenn.exonflow.com 在线运行：Node 22 + 本地 PG17 直读联动韩国节点 7 Cron + Meta API v25.0 10/10 探活。',
      },
      {
        metric: '8 服务',
        title: 'Go DDD 与异步编排集群',
        detail: 'DoudouAI 8 服务 Go DDD gRPC 集群 + TK 视频 Shot DSL / Asynq 回调幂等 + 飞书 AI 知识官多租户 SaaS。',
      },
      {
        metric: '65 测试',
        title: '豆桥开源与工程工具链',
        detail: 'Apache-2.0 Swift 5.10 纯内存 whisper.cpp 语音键「豆桥」+ CDP 社媒公开话题 VOC 聚类 + 17+ 生产 Skills。',
      },
    ],
    bullets: [
      '**REEYO 经营决策工作台（在线 `tkpanel.exonflow.com`）**：Go 1.27 双进程 (`api/worker`) + OpenAPI 3.0 契约优先（`oapi-codegen`）与 `sqlc`，Go AST 静态测试锁死行级权限；AI 归因经 `math/big.Rat` 逐数验算并支持 LMDI 降级，覆盖 M1–M7 与 23 项 OKR，完成三副本灾备演练。',
      '**Miutenn 海外增长工作台（在线 `miutenn.exonflow.com`）**：Node 22 网关直连本地 PG17（读库 `<5ms`）并联动韩国执行节点（7 条 Cron），打通 Meta Graph & Marketing API v25.0（10/10 端点探活）与飞书 6 表双向互通，开源工程手册 `miutenn-social-playbook`。',
      '**DoudouAI 8 微服务、TK 视频编排与飞书知识官（私有）**：DoudouAI 按 DDD 用 Go + gRPC Stream + Consul + RabbitMQ + OTel 拆出 8 服务；TK 视频平台编译 4–6 Shot DSL 并以 Asynq 保障回调幂等与死信追踪；飞书知识官以 Go 1.23 + Next.js 实现多租户 Wiki 质量治理与原文可追溯问答。',
      '**原生端侧与自动化工具链（开源）**：Swift 5.10 + CoreBluetooth + 纯内存 `whisper.cpp` 打造开源语音键「豆桥」（Apache-2.0，65 项自动化测试）；基于 CDP 驱动本机浏览器完成社媒公开话题 VOC 采集与聚类；沉淀 17+ Skills 与 StillCast 发布台支撑 10 支作品集短片。',
    ],
    techStack: [
      'Go 1.27 · OpenAPI 3.0 · sqlc',
      'math/big.Rat · Go AST',
      'gRPC · Consul · Asynq · OTel',
      'Node 22 · PG17 · Meta API v25',
      'Swift 5.10 · whisper.cpp',
      'CDP · 17+ Skills',
    ],
    links: [
      { label: 'REEYO 在线', url: 'https://tkpanel.exonflow.com', kind: 'live' },
      { label: 'Miutenn 在线', url: 'https://miutenn.exonflow.com', kind: 'live' },
      { label: '豆桥 BeanBridge', url: 'https://github.com/sup-lh/beanbridge', kind: 'github' },
      { label: 'Miutenn 手册', url: 'https://github.com/sup-lh/miutenn-social-playbook', kind: 'github' },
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
    position: 'AI 咨询架构师 → AI 方案研究院核心负责人 → 广深 FDE 团队负责人',
    period: '2026.02 – 至今',
    meta: '深圳 · 一线 P0 标杆交付 → 研究院 12 项课题 → 广深 9 人 FDE 负责人',
    summary:
      '从一线 P0 标杆交付起步，筹建内部 AI 方案研究院（双审上架 12 项课题），并将广深 FDE 团队从 1 人带至 9 人在岗（11/11 持证），统筹 142 家老客服务盘（866 万 ARR，Q4 NDR 106.65%，区域日耗 +240%）。',
    keyMetrics: [
      '广深 1→9 人 FDE（11/11 持证）',
      '142 家 / 866 万 ARR · NDR 106.65%',
      'AI 日消耗 +240% · 累计 1,448 万+',
      '137 案例 · 58 标准套件 · 61 方案',
    ],
    doodle: 'fde',
    stages: [
      {
        title: '阶段三 · 广深 FDE 团队负责人、标准套件与数字同事协同',
        period: '2026.08 – 至今',
        accent: 'orange',
        summary:
          '从 1 人扩编至广深 9 人在岗（累计带教 11 人全部通过飞书官方 FDE 认证）；负责招聘一面、主副带教、双轨量化考核 SOP、售前派单智能体与全公司 Tag 实战培训，统筹 142 家企业 / 866 万 ARR 服务盘与 48 家豆包付费客户。',
        projects: [
          {
            name: 'FFCC 案例中心 · 58 套标准套件 · 售前派单智能体',
            tag: '团队机制',
            outcome: '137 案例（主笔 39）+ 58 套标准套件 + 61 份方案；派单智能体三维评分 ≥50 自动拉群；官方留痕率 91.8%（168/183）',
          },
          {
            name: '飞书 Tag（数字同事）实战手册与日常督办',
            tag: '协同减负',
            outcome: '主笔 1.2 万字实战手册并面向全员主讲；自建 Lowkii / Lulon 数字同事承接会议纪要扫描、工作坊督办与带教巡检',
          },
          {
            name: '澎尼科技（P0）',
            tag: '内网私有化',
            outcome: '内网 Docker Dify + OpenAPI 接入豆包 + 异步 PDF 审批与报关预制单机器人；AI 月活 146（峰值 156），消耗率 68.43%',
          },
          {
            name: '广联智通 GL.iNet（P1）',
            tag: '跨生态集成',
            outcome: '500+ 人钉钉-飞书双向审批 + IT 自助工单 + 电商-SAP 只读对账助手（严禁写回 ERP）；套件月活 616',
          },
          {
            name: '什方智造 / 柯达尔 / 新引力 / 两三事',
            tag: '财税套件复刻',
            outcome: '原生多模态财税 1 小时复刻套件落地 5+ 企业；柯达尔 99.50%、什方 97.97%、新引力 92.27%、两三事 85.55%',
          },
          {
            name: '莎诺（199 表迁移 + A888 返图 Skill）',
            tag: '跨境服装',
            outcome: '199 张 WPS 报表零损迁移 + 62 人次培训 + A888 商品图复盘返图协同 Skill（2 分 49 秒端到端实测）',
          },
          {
            name: '翰林国际 & Miutenn 海外投流赛马',
            tag: 'Tag + 增长',
            outcome: '翰林 94 项需求收敛为 3 条 Tag 流程（消耗率 100%）；Miutenn 联动本地 PG17、韩国 7 Cron 与 Meta API v25.0 10/10 探活',
          },
          {
            name: '目心智能 / 精欧智造 / 海拓机械 / 多行业横展',
            tag: '团队批量交付',
            outcome: '精欧跨部门分级汇报、目心双空间隔离、主流 ERP MCP 30 分钟接入及智慧校园试点',
          },
        ],
      },
      {
        title: '阶段二 · AI 方案研究院筹建与工程课题底座',
        period: '2026.05 – 2026.08',
        accent: 'yellow',
        summary:
          '从 0 发起内部 AI 方案研究院与技术社区，建立「业务 + 技术双审上架」机制，将一线高难场景沉淀为团队可调用的架构课题与工程工具。',
        projects: [
          {
            name: '12 项核心技术课题核心负责人发布',
            tag: '技术底座',
            outcome: '覆盖 Skill + Browser Harness、Hook 调用溯源台账、Codex 多智能体、多智能体 CLI/群组与跨境数采自动化',
          },
          {
            name: '飞书 FDE 比武与方法论沉淀',
            tag: '方法论输出',
            outcome: '交付车企研发 ECN 知识库 1 分钟处理方案；累计 256 场主讲妙记与多场跨伙伴架构分享',
          },
        ],
      },
      {
        title: '阶段一 · AI 咨询破冰与标杆客户 0→1 交付',
        period: '2026.02 – 2026.06',
        accent: 'yellow',
        summary:
          '入职 4 周完成双线标杆交付并提前转正，沉淀「四阶段敏捷咨询 SOP」，面向复杂客户交付首批 RAG 与 Multi-Agent 生产系统。',
        projects: [
          {
            name: '白鹿会 H1 双 P0 项目',
            tag: 'RAG + BI',
            outcome: 'V1 交付 Go + pgvector 全栈站 ai.bailuclub.com，V2 主动迁回零运维飞书空间，V3 规划 MCP 桥接；配套电商学院毛利 BI',
          },
          {
            name: '一方蔚（选品 v0→v4.2 & 白盒生图）',
            tag: 'Multi-Agent',
            outcome: '认证/侵权硬红线 + 10 组离线盲测将选品准确率由 30% 提至 60%，覆盖英国站 9 品类并移交客户 6–10 人研发团队',
          },
          {
            name: '氦星科技（Multi-Agent 圆桌盲审）',
            tag: '选品决策',
            outcome: '拆解 4 万字超长 Prompt 为五段流水线 + 四角色圆桌盲审，选品决策由 2–3 小时压至 10–15 分钟（竞品分析压至 38 分钟）',
          },
          {
            name: '云泽电子 Beelink & 乔楠光烁',
            tag: '多模态 + RPA',
            outcome: '白底主图止损阀 + 物理属性约束将 Prompt 调优由 2 周缩至 2 天，配套 95%+ 精度 RPA 采数',
          },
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
    position: '架构部 · AI 应用工程师',
    period: '2025.01 – 2026.01',
    meta: '深圳 · 向 CTO 汇报 · 3 人核心团队',
    summary:
      '在架构部 3 人核心团队中独立主导 5 款商业化 AI SaaS 的分布式架构、五大共享底座（统一 SDK）与商业化上线；5 站矩阵由前台三端、应用商城与笔尖数据独立站构成，累计 1.5 万+ 注册用户与 20W+/月 GMV。',
    keyMetrics: [
      '5 站商业矩阵 0→1',
      '1.5 万+ 注册用户',
      '20W+/月主营收 GMV',
      '五大底座统一 SDK · 1 月上新',
    ],
    doodle: 'saas',
    stages: [
      {
        title: '产品矩阵 · 5 站 AI SaaS（L3 三端 + L2 商城 + L1 数据站）',
        period: '5 站上线',
        accent: 'orange',
        summary:
          '3 人核心团队独立主导架构设计与工程落地，上线 5 个独立域名站点，沉淀 1.5 万+ 注册用户、千级日活与 20W+/月 GMV。',
        projects: [
          {
            name: '智能笔尖（aibijian.com · L3）',
            tag: '图文创作 · 主营收',
            outcome:
              '选题→AI 写作→配图→排版→多平台分发（<1 分钟成稿）；落地账号管理、会员、风格商城与优惠券体系，1.5 万+ 注册 / 20W+/月 GMV',
          },
          {
            name: '超级图图（tutu.aismrti.com · L3）',
            tag: 'AI 作图',
            outcome: 'AI 图像创作 SaaS，通过 RocketMQ 异步队列解耦生图峰值，前置版权校验与渠道分享能力',
          },
          {
            name: '觉醒学院（jxxy.aismrti.com · L3）',
            tag: '学习中心',
            outcome: '创作者学习与留存平台，直接复用中台账号、会员权益与计费底座',
          },
          {
            name: '应用商城（aiawaken.com · L2 第 4 站）',
            tag: '多租户控制面',
            outcome:
              '统一承接前台三端入口分发、businessId 多店铺行级隔离、会员权限编排与三级分销结算',
          },
          {
            name: '笔尖数据（bijiandata.com · L1 第 5 站）',
            tag: '独立数据站兼中台',
            outcome: '既是独立域名数据站点，也是全站共享数据中台，沉淀跨平台爆款内容与业务流水数据',
          },
        ],
      },
      {
        title: '共享底座 · 五大中台统一 SDK 与分布式基建',
        period: '1 月上新',
        accent: 'yellow',
        summary:
          '基于 SpringBoot + Nacos + RocketMQ + OpenResty + Docker 构建分布式底座，将五大公共能力封装为统一 SDK 供 5 站接入，新站上线周期由 3–4 个月压缩至 1 个月。',
        projects: [
          {
            name: '用户中心（底座 01）',
            tag: '多租户隔离',
            outcome: '以 businessId 统一承接单账号多店铺、单店铺多应用权限模型与行级数据隔离',
          },
          {
            name: '支付中心（底座 02）',
            tag: '单向状态机 · 幂等防超扣',
            outcome: '「平台币 + 会员 + 积分」三级计费，配合单向支付状态机、回调幂等校验与原子扣减防并发超扣',
          },
          {
            name: '笔尖数据（底座 03 · 兼第 5 站）',
            tag: '跨站数据底座',
            outcome: '统一沉淀跨平台媒体文章、用户使用记录与交易流水，兼作独立数据站与全站数据服务',
          },
          {
            name: 'SSO 单点登录（底座 04）',
            tag: 'JWE 统一令牌',
            outcome: '基于 JWE 统一令牌实现 5 个独立域名站点的统一登录态与鉴权限流',
          },
          {
            name: 'AI 创作网关（底座 05）',
            tag: '中心化路由网关',
            outcome: '统一多模型路由降级、Key 管控与成本监控，并对外开放 B 端 APIKey 接入',
          },
          {
            name: '分布式运维基础设施',
            tag: 'SpringBoot · Nacos · MQ',
            outcome:
              'Nacos 服务治理 + RocketMQ 异步削峰 + OpenResty 网关 + Docker 容器化与 Webhook 告警',
          },
        ],
      },
    ],
  },
]
