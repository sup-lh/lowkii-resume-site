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
    | 'rag-multiagent-craft'
    | 'aibijian'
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
  thesisLead: '把模糊业务拆成确定性系统，',
  thesisSub:
    '也把组织机制、办公协同和工具做成可复制的「作品」——既能独自从代码、审美写到上线，也带过广深 9 人团队把 Agent 推进 142 家企业的日常运转。',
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

export const KEY_STATS = [
  { dotValue: '142', unit: '家', label: '服务企业盘 · 866 万 ARR · Q4 NDR 106.6%' },
  { dotValue: '+240%', unit: '', label: '区域 AI 日消耗 8.8 万 → 30 万 · 累计 1,448 万+' },
  { dotValue: '20W+', unit: '', label: '独立从 0→1 交付 AI SaaS 月均 GMV' },
] as const

export const HOW_I_BUILD: BuildPrinciple[] = [
  {
    index: '01',
    title: '架构克制，先算组织账',
    judgment:
      '不为炫技而自研。客户缺专职 IT 时果断从自研栈退回零运维，遇内网隔离时果断下沉私有化容器——好的架构永远服从组织真实承载力。',
    stackNote: 'Go (Gin) · Java (SpringBoot) · PostgreSQL / pgvector · Docker · Nacos',
  },
  {
    index: '02',
    title: '用确定性规则锁死 AI 幻觉',
    judgment:
      '让大模型只做最擅长的一步。用硬规则熔断、离线盲测、Hook 调用溯源、多角色圆桌盲审与只读红线，把 Agent 稳稳放进财务、审批和选品生产链路。',
    stackNote: 'Multi-Agent · Skill / MCP · Tag 数字同事 · Dify · Rerank · Browser RPA',
  },
  {
    index: '03',
    title: '把单次攻坚封装成复用系统',
    judgment:
      '一次救火不算本事，能反复复制才算作品。习惯把一线直觉沉淀为标准弹药库、自动派单智能体、双轨量化考核与五大通用中台，持续放大团队杠杆。',
    stackNote: '58 标准弹药库 · 派单智能体 · 双轨考核 SOP · 五大通用中台',
  },
  {
    index: '04',
    title: '从全栈代码、交互到商业化一人闭环',
    judgment:
      '边界越模糊的时代，越需要端到端交付能力。既能独立落地分布式微服务、多租户计费与内网集成，也能亲手打磨产品体验与商业闭环，把模糊需求直接做成线上系统。',
    stackNote: 'TypeScript · Next.js / React · Vue3 · Java / Go · OpenAPI · Docker',
  },
]

export const RESUME_PROJECTS: ResumeProject[] = [
  {
    index: '01',
    id: 'fde-delivery-engine',
    kindTag: '组织与交付机制',
    shortTitle: 'FDE 交付引擎与数字同事机制',
    title: '从 1→9 人建队：企业级 AI 交付工业化与数字同事治理机制',
    roleTag: 'FDE 负责人（广深双城）｜组织建设 · 资产沉淀 · 数字同事实战',
    oneLiner:
      '从 1 人扩编广深 9 人梯队，用 137 案例库、自动派单智能体与数字同事管团队，把非标交付压成可复制引擎。',
    heroMetric: '1 → 9 人',
    heroMetricLabel: '100% 认证 · 45 家',
    summary:
      '企业 AI 落地最难的不是做出第一个 Demo，而是让以实习生为主力的新团队在 140+ 家客户盘子里稳定交付。我把单兵咨询经验改造成了一套运转中的组织与 AI 协作系统——从自动派单、标准弹药库到用数字同事亲自督办团队日常。',
    proofPoints: [
      {
        metric: '1 → 9 人',
        title: '广深双城梯队 · 100% 认证',
        detail: '累计带教 11 人（实习生为主力），11/11 通过飞书官方 FDE 认证；制定实习 6 个月与试用期双轨量化 SOP。',
      },
      {
        metric: '137 / 58',
        title: '交付资产工业化沉淀',
        detail: 'FFCC 案例库扩至 137 项（署名 39 项），提炼 58 套标准弹药（13 演示 + 37 复刻）与 61 份旗舰对客方案。',
      },
      {
        metric: '91.8%',
        title: '售前 FDE 派单智能体',
        detail: '两阶段质量审核 + 案例精排 + 三维画像 ≥50 分自动拉群派单，官方有效服务留痕 168/183。',
      },
      {
        metric: '1.2 万字',
        title: '数字同事管团队与布道',
        detail: '自建 Lowkii / Lulon 扫纪要催办工作坊与带教，Action Tag 联动本地 Codex；全公司 Tag 必修教材主讲。',
      },
    ],
    bullets: [
      '**广深双城建队与 100% 认证通关**：伴随公司跃升华南新晋 T0 伙伴，从 1 人扩编至广深 9 人在岗（累计带教 11 人，以实习生梯队为主力），全员 **11/11 通过飞书官方 FDE 认证**；亲自负责招聘一面、任务调度、转正答辩拍板，并独立制定**实习生（6 个月）与试用期双轨量化考核 SOP**。',
      '**把交付资产工业化（137 案例 + 58 弹药 + 61 旗舰方案）**：发起并主导 **FFCC 案例中心**扩至 **137 项**（个人直接署名 39 项，其余由团队在统一框架下沉淀），提炼出 **58 套标准复刻弹药库**（13 套 10 分钟可演示、37 套 1–2 天可部署），并利用自研方案 Skill 批量输出 **61 篇旗舰级对客方案**，官方有效服务留痕率达 **91.8%**（168/183）。',
      '**售前 FDE 派单智能体上线全销售组织**：打通「销售建单 → 两阶段质量审核（缺项一次退回）→ 全量案例库粗筛精排 → 贡献者三维画像评分 ≥50 分自动拉群派单 → 卡片留痕」，终结跨群口头喊人派单的混乱。',
      '**用数字同事（Tag）直接管理团队与工作坊**：面向全公司主讲 1.2 万字《Tag 能力全景与实战》（纳入全员必修考核）；同时亲手搭建 `Lowkii`（进度督办）与 `Lulon`（新人带教）数字同事，实现会议纪要自动扫描、私聊催办工作坊筹备与多 Tag 无人协同，并用 **Action Tag + 本地 Codex/Claude** 跑通“飞书协同 + 本地深度执行”双引擎。',
    ],
    techStack: [
      '广深 9 人 FDE 梯队',
      '142 家 / 866 万 ARR',
      'Q4 NDR 106.65%',
      'FFCC 137 + 58 弹药库',
      '售前派单智能体',
      'Tag 数字同事',
      '双轨量化考核 SOP',
    ],
  },
  {
    index: '02',
    id: 'enterprise-ai-systems',
    kindTag: '企业协同作品',
    shortTitle: '企业级私有化与办公协同 AI',
    title: '深入内网隔离、跨生态审批、财税与海外投流的企业生产系统',
    roleTag: '核心架构与交付负责人｜制造 · 出海硬件 · 跨境品牌',
    oneLiner:
      '把 AI 嵌进内网审批、ERP/SAP 对账、服装返图与海外广告赛马等真实办公底座，推动多家客户跑至 85%–100% 满耗。',
    heroMetric: '97.9%',
    heroMetricLabel: '多客满耗 · 48 豆包',
    summary:
      '好用的企业 AI 作品从来不是浮在业务外面的聊天框，而是直面内网隔离、老旧 ERP、多生态割裂和财务红线的务实工程。在 48 家豆包付费客户与多行业标杆中，我们交付了一批真正跑在每日工作流里的协同系统。',
    proofPoints: [
      {
        metric: '156 月活',
        title: '澎尼内网私有化 Dify',
        detail: 'Docker Dify + OpenAPI 接豆包 + 异步 PDF 审批 + 报关预制单；AI 月活 146（峰值 156），消耗率 68.4%。',
      },
      {
        metric: '616 套件',
        title: '广联智通跨生态与 SAP',
        detail: '500+ 人钉钉-飞书双向审批 + IT 工单 4 步闭环 + 电商-SAP 只读零幻觉对账（AI 月活 83，严守不写回红线）。',
      },
      {
        metric: '99.5%',
        title: '1 小时财税套件与 A888',
        detail: '原生多模态财税复刻 5+ 企（柯达尔 99.5% / 什方 97.97% / 新引力 92.27%）；莎诺 199 表 + A888 返图 2m49s。',
      },
      {
        metric: '10 / 10',
        title: '翰林 Tag & Miutenn 赛马',
        detail: '翰林 94 项需求收敛 3 大 Tag 闭环（100% 消耗）；Miutenn 4 表中控 + Meta API v25.0 10/10 实测绿灯。',
      },
    ],
    bullets: [
      '**内网私有化重构与业务审批（澎尼科技 · AI 月活 146 / 峰值 156，消耗率 68.4%）**：针对云端排队延迟、Token 损耗高与内网隔离，重构为**内网 Docker Dify + OpenAPI 接入豆包工作伙伴 + 长连接异步审批**，仅关键节点调用 AI；后续团队继续上线报关预制单机器人与发备货自动化。',
      '**跨生态双向审批、IT 工单与 SAP 只读对账（广联智通 GL.iNet · 覆盖 500+ 人 / 套件 MAU 616 / AI 月活 83）**：放弃脆弱的页面嵌入，落地「飞书统一发起 + 双端自建应用 + Python 中转同步」打通钉钉-飞书审批；配套 **IT 工单自助闭环**与 **电商-SAP 零幻觉只读对账助手**（严守绝不写回 ERP/SAP 安全红线）。',
      '**1 小时财税套件复刻与 A888 返图闭环（什方 97.97% / 柯达尔 99.50% / 莎诺 / 精欧）**：用原生多模态 AI + 发票查重池替代高成本外采 OCR，抽象为 1 小时标准复刻套件，推动**什方智造消耗率升至 97.97%、柯达尔达 99.50%、新引力 92.27%、两三事 85.55%**；在**莎诺**完成 199 表零损迁移后交付 **A888 商品图复盘返图 Skill**（2 分 49 秒端到端实测），在**精欧智造**跑通跨部门新品协同与个人/部门 Tag 分级周报。',
      '**前沿闭环：翰林国际 Tag 方案 & Miutenn 海外投流赛马中控台**：为**翰林国际**（AI 消耗率 100%）从 4 部门 94 项需求收敛出业财一体、详情页审批前置把关与店铺合规守夜人 3 大 Tag 闭环；为海外品牌 **Miutenn** 交付飞书 4 表中控台 + **10/10 实测绿灯通过的 Meta Graph & Marketing API v25.0** `$10→$50` 四素材广告赛马工程。',
    ],
    techStack: [
      'Docker 私有化 Dify',
      'Python 中转 / OpenAPI',
      'SAP / 领星 / 马帮 / 赛狐 ERP',
      '多模态财税套件',
      'A888 复盘 Skill',
      'Meta API v25.0',
      '飞书 Tag 数字同事',
    ],
    links: [
      {
        label: 'Miutenn 工程手册站（开源）',
        url: 'https://github.com/sup-lh/miutenn-social-playbook',
        kind: 'github',
      },
    ],
  },
  {
    index: '03',
    id: 'rag-multiagent-craft',
    kindTag: '架构演进与决策',
    shortTitle: 'RAG 三代演进与多智能体决策',
    title: '白鹿会 RAG 三代架构权衡 & 跨境 Multi-Agent 选品盲审系统',
    roleTag: '核心架构师 & AI 方案研究院主 R｜12 项核心技术课题',
    oneLiner:
      '敢从 Go+pgvector 自研退回零运维，也用硬规则熔断与四角色 AI 圆桌盲审把选品从数小时压进 15 分钟。',
    heroMetric: '30% → 60%',
    heroMetricLabel: '选品翻倍 · V1→V3',
    summary:
      '这两条技术主线最集中体现了我做 AI 工程的判断标准：当客户没有专职 IT 时，宁可亲手推翻自己写的 Go 全栈代码切换零运维；当 4 万字 Prompt 引发上下文失真和幻觉时，果断用硬规则熔断、离线盲测与双引擎解耦锁死下限。',
    proofPoints: [
      {
        metric: 'V1 → V3',
        title: '白鹿会 RAG 架构权衡',
        detail: '从自研 Go+pgvector 站主动迁至飞书零运维 + 三轨熔断，并规划小程序 MCP/OpenAPI 多模态桥接；同步交付电商学院 BI。',
      },
      {
        metric: '30% → 60%',
        title: '一方蔚选品范式收敛',
        detail: 'v0→v4.2 收敛为认证/侵权硬红线熔断 + 10 组盲测 + 属性矩阵，覆盖英国站 9 品类并移交 6–10 人研发团队。',
      },
      {
        metric: '10–15m',
        title: '氦星圆桌盲审 & 云泽白盒',
        detail: '拆解 4 万字 Prompt 压降选品耗时（2–3h → 10–15m，竞品 38m）；云泽生图调优 2 周 → 2 天 + 95% RPA 采数。',
      },
      {
        metric: '12 项课题',
        title: 'AI 方案研究院工程底座',
        detail: '作为核心主 R 发布 12 项已验证课题：Browser Harness、Hook 调用溯源台账、Codex 多智能体与双引擎执行架构。',
      },
    ],
    bullets: [
      '**白鹿会 RAG V1→V3 三代演进 + 电商学院 BI 底座**：V1 独立以 **Go (Gin) + PostgreSQL (`pgvector`) + Redis + Next.js** 交付 `ai.bailuclub.com`（查询改写、向量/联网双协程、Rerank 门控、PDF 语义命题切片与单设备互斥风控）；V2 洞察客户无专职 IT 运维，果断迁至飞书知识空间 + 三轨意图路由释放服务器成本；V3 诊断图片检索与小程序边界，规划单库复用 + MCP 桥接；同期交付电商学院全流程多维表格与全局毛利 BI 看板。',
      '**跨境 Multi-Agent 选品引擎与四角色 AI 圆桌盲审（一方蔚 / 氦星 / 云泽）**：一方蔚历经 **v0→v4.2** 将架构从“AI 直接下结论”收敛为**认证/侵权硬红线熔断 + 10 组盲测评估 + 属性矩阵人机协同**，判断成功率由 **30% 提至 60%** 并移交 6–10 人客户研发团队；氦星以多 Skill 并行 + 多维表状态中枢拆解 **4 万字符超长 Prompt 失真**，通过五段流水线与四角色 AI 圆桌盲审将选品从 **2–3 小时压至 10–15 分钟**；云泽以“白底主图止损阀”+ 物理硬约束把 Prompt 调优从 **2 周缩至 2 天**，配套 95%+ 准确度 RPA 采数。',
      '**AI 方案研究院 12 项核心技术课题底座**：作为研究院核心主 R 落地 **12 项已发布课题**，覆盖 `Skill + Browser Harness`（CDP 驱动本机浏览器确定性 VOC 闭环）、`Skill 调用溯源 Hook 执行台账`、`Codex 多智能体`、`多智能体 CLI/群组` 与 `Tag + Codex + ego` 双引擎执行架构。',
    ],
    techStack: [
      'Go 1.25 / Gin',
      'PostgreSQL / pgvector',
      'Rerank / SSE 流式',
      'Multi-Agent / 四角色盲审',
      'Skill / MCP / Hook 溯源',
      'Browser Harness / RPA',
    ],
  },
  {
    index: '04',
    id: 'aibijian',
    kindTag: '商业化 AI SaaS',
    shortTitle: '智能笔尖 AI SaaS 矩阵',
    title: '智能笔尖 aibijian.com｜3 人 0→1 商业化 AI SaaS 与五大复用中台',
    roleTag: '产品与分布式全栈负责人｜5 款线上产品 · 商业化闭环',
    oneLiner:
      '3 人核心团队从 0→1 交付 5 款商业化 AI SaaS 与五大 100% 复用中台，单篇图文生产压进 1 分钟。',
    heroMetric: '20W+/月',
    heroMetricLabel: '1.5W+ 注册 · 5 款',
    summary:
      '在加入企业级 FDE 赛道之前，我在极小团队里完整打过商业化产品从 0 到 1 的全栈硬仗——从产品规划、分布式微服务、多租户计费状态机到中心化 AI 网关，把新产品上线周期从 3–4 个月压缩到 1 个月。',
    proofPoints: [
      {
        metric: '20W+/月',
        title: '智能笔尖主营收闭环',
        detail: 'aibijian.com 打通选题→写作→配图→排版→多平台分发（<1 分钟成稿），沉淀 1.5 万+ 注册与千级日活。',
      },
      {
        metric: '5 款上线',
        title: '3 人交付全栈产品矩阵',
        detail: '同期上线超级图图（tutu）、觉醒学院（jxxy）、笔尖数据（bijiandata）与多租户应用商城/平台中心（aiawaken）。',
      },
      {
        metric: '100% 复用',
        title: '五大通用中台与统一 SDK',
        detail: '沉淀用户、支付、数据、SSO 单点登录、创作五大中台，将新业务平台研发上线周期由 3–4 个月压缩至 1 个月。',
      },
      {
        metric: '三级计费',
        title: '支付状态机与 AI 网关',
        detail: '平台币 + 会员 + 应用积分三级计费对齐财务；中心化 AI 创作网关统一多模型/Key 管控并开放 B 端 apikey。',
      },
    ],
    bullets: [
      '**主营收产品商业化闭环（智能笔尖 `aibijian.com`）**：打通「选题 → 写作 → 配图 → 排版 → 多平台分发」，单篇产出压至 **1 分钟内**；独立落地多平台账号管理、会员订阅、风格商城、优惠券与成就体系，沉淀 **1.5 万+ 注册用户**与千级日活，贡献团队 **20W+/月 GMV** 主营收。',
      '**同期 0→1 上线 4 款矩阵产品**：**超级图图**（`tutu.aismrti.com`，AI 图像创作 / 提示工程 / 异步绘图排程 / 版权校验与渠道分享）、**觉醒学院**（`jxxy.aismrti.com`，内容学习平台与留存体系）、**笔尖数据**（`bijiandata.com`，跨平台媒体文章数据中心）与**应用商城 & 平台中心**（`aiawaken.com / platform.aismrti.com`，单账号多站点多应用店铺底座，依托 `businessId` 统一管理令牌、平台币与分销结算）。',
      '**五大通用中台 100% 复用与分布式底座**：基于 **Java（SpringBoot）+ Nacos + RocketMQ + OpenResty + Docker** 落地万级并发架构与 Webhook 监控告警（3 人独立运维），沉淀**用户中心、支付中心、数据中心、SSO 单点登录、创作中心**五大中台及统一 SDK，新平台研发上线周期由 **3–4 个月压缩至 1 个月**。',
      '**三级计费状态机与中心化 AI 创作网关**：设计「平台币 + 会员 + 应用积分」三级计费与严格**支付状态机**对齐财务账务；自建中心化 **AI 创作网关**统一多模型/Key 管控与成本监控，并对外开放产品 `apikey` 支持第三方与 B 端接入。',
    ],
    techStack: [
      'Java / SpringBoot',
      'Nacos / RocketMQ',
      'OpenResty / Docker',
      'Vue3 / TypeScript',
      '多租户 / 支付状态机',
      '中心化 AI 网关',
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
    position: 'AI 咨询架构师 → AI 方案研究院主 R → 广深 FDE 团队负责人',
    period: '2026.02 – 至今',
    meta: '深圳 · 4 周转正立标杆 → 研究院 12 项课题 → 广深 9 人 FDE 负责人',
    summary:
      '伴随公司跻身华南新晋 T0 飞书伙伴，一年内完成三级跃迁：从单兵破冰复杂 ToB AI 咨询、筹建内部 AI 方案研究院，到从 1→9 人搭建广深两地 FDE 团队并统筹 142 家老客盘子（866 万 ARR，Q4 NDR 106.65%）。',
    keyMetrics: [
      '广深 9 人 FDE · 100% 认证',
      '142 家 / 866 万 ARR · NDR 106.6%',
      'AI 日消耗 +240% · 累计 1,448 万+',
      '137 案例 + 58 弹药 + 61 方案',
    ],
    doodle: 'fde',
    stages: [
      {
        title: '阶段三 · 广深 FDE 团队负责人、交付工业化与 Tag 新战役',
        period: '2026.08 – 至今',
        accent: 'orange',
        summary:
          '从 1 人扩建至广深 9 人在岗（累计带教 11 人，实习生为主力执行，100% 通过飞书官方 FDE 认证）；负责招聘一面、转正拍板、双轨量化考核 SOP、售前派单智能体与全公司 Tag（数字同事）培训布道，统筹 142 家企业 / 866 万 ARR 服务盘与 48 家豆包付费客户。',
        projects: [
          {
            name: 'FFCC 案例中心 · 弹药库 · 售前派单智能体',
            tag: '内部机制',
            outcome: '137 案例库 + 58 标准弹药库 + 61 旗舰方案；派单智能体三维评分 ≥50 自动拉群；有效服务率 91.8%',
          },
          {
            name: '飞书 Tag（数字同事）全员布道 & 数字员工管团队',
            tag: '前沿范式',
            outcome: '主笔 1.2 万字全景手册并主讲全公司大会（纳入必修考核）；自建 Lowkii/Lulon 数字同事催办工作坊与带教',
          },
          {
            name: '澎尼科技（P0）',
            tag: '内网私有化',
            outcome: 'Docker Dify + OpenAPI 接入豆包 + 异步 PDF 审批 + 报关预制单机器人；AI 月活 146（峰值 156），消耗率 68.4%',
          },
          {
            name: '广联智通 GL.iNet（P1）',
            tag: '跨生态集成',
            outcome: '500+ 人钉钉-飞书双向审批 + IT 工单自助闭环 + 电商-SAP 只读零幻觉对账助手 + 豆包专场工作坊',
          },
          {
            name: '什方智造 / 柯达尔 / 新引力 / 两三事',
            tag: '套件满耗复刻',
            outcome: '原生多模态财税 1 小时复刻套件落地 5+ 企业；什方消耗率 97.97%、柯达尔 99.50%、新引力 92.27%、两三事 85.55%',
          },
          {
            name: '莎诺（199 表迁移 + A888 返图 Skill）',
            tag: '跨境服装',
            outcome: '199 张 WPS 报表零损切换 + 62 人次培训 + A888 商品图复盘返图协同 Skill（2 分 49 秒端到端实测）',
          },
          {
            name: '翰林国际 & Miutenn 海外投流赛马',
            tag: 'Tag + 增长',
            outcome: '翰林 94 项需求收敛 3 大 Tag 闭环（消耗率 100%）；Miutenn 4 表中控台 + Meta API v25.0 10/10 实测绿灯',
          },
          {
            name: '目心智能 / 精欧智造 / 海拓机械 / 多行业横展',
            tag: '团队批量交付',
            outcome: '精欧跨部门协同与个人/部门 Tag 分级汇报、目心双空间隔离、主流 ERP MCP 30 分钟接入及教育智慧校园试点',
          },
        ],
      },
      {
        title: '阶段二 · AI 方案研究院筹建与前沿工程底座',
        period: '2026.05 – 2026.08',
        accent: 'yellow',
        summary:
          '从 0 发起内部 AI 方案研究院与技术社区，制定「业务 + 技术双审上架」机制，把一线高难场景沉淀为团队可调用的架构课题与工程工具。',
        projects: [
          {
            name: '12 项核心技术课题主 R 发布',
            tag: '技术底座',
            outcome: '覆盖 Skill+Browser Harness、Hook 调用溯源台账、Codex 多智能体、多智能体 CLI/群组、AI 视频与跨境数采自动化',
          },
          {
            name: '飞书 FDE 比武大赛 & 咨询/FDE 方法论布道',
            tag: '方法论输出',
            outcome: '车企研发 ECN 知识库 1 分钟任务闭环 Pitch；全年累计 256 场亲自发起/主讲妙记与多场跨伙伴经验分享会',
          },
        ],
      },
      {
        title: '阶段一 · AI 咨询破冰与标杆客户 0→1 攻坚',
        period: '2026.02 – 2026.06',
        accent: 'yellow',
        summary:
          '入职 4 周凭借双线标杆战役极速转正并获公司立为咨询标杆；吃透并沉淀“四阶段敏捷咨询 SOP + 七大会议控盘”，以技术陪跑教练模式完成一批高难标杆交付。',
        projects: [
          {
            name: '白鹿会 H1 双 P0 项目',
            tag: 'RAG + BI',
            outcome: '独立交付 Go+pgvector 全栈站 ai.bailuclub.com 并主导 V1→V3 三代演进；同步交付电商学院全流程多维表与毛利 BI 看板',
          },
          {
            name: '一方蔚（选品 v0→v4.2 & 白盒生图）',
            tag: 'Multi-Agent',
            outcome: '硬红线熔断 + 10 组离线盲测将选品判断成功率由 30% 提至 60%，覆盖英国站 9 大品类并移交客户 6–10 人研发团队',
          },
          {
            name: '氦星科技（松耦合 Multi-Agent 圆桌盲审）',
            tag: '选品决策',
            outcome: '拆解 4 万字超长 Prompt 失真，以五段流水线 + 四角色 AI 圆桌盲审将选品决策从 2–3 小时压至 10–15 分钟',
          },
          {
            name: '云泽电子 Beelink & 乔楠光烁',
            tag: '多模态 + RPA',
            outcome: '白底主图止损阀 + 物理硬约束将 Prompt 调优从 2 周缩至 2 天、95%+ RPA 采数；乔楠光烁自动化 BD 与爆款视频复盘',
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
    position: 'AI 应用工程师（产品与全栈负责人）',
    period: '2025.01 – 2026.01',
    meta: '深圳 · 向 CTO 汇报 · 3 人核心团队',
    summary:
      '在 3 人极小团队里完整扛起产品规划、分布式架构、五大复用中台与商业化闭环，从 0→1 上线 5 款 AI SaaS 产品，沉淀 1.5 万+ 注册用户与 20W+/月 GMV。',
    keyMetrics: [
      '5 款 AI SaaS 0→1',
      '1.5 万+ 注册用户',
      '20W+/月 GMV',
      '五大中台 100% 复用',
    ],
    doodle: 'saas',
    stages: [
      {
        title: '线上 AI SaaS 商业化产品矩阵',
        period: '5 款上线产品',
        accent: 'orange',
        summary:
          '3 人核心团队独立负责产品规划、全栈开发与商业化闭环，从 0→1 上线 5 款线上 SaaS，沉淀 1.5 万+ 注册用户、千级日活与 20W+/月主营收。',
        projects: [
          {
            name: '智能笔尖（aibijian.com）',
            tag: '文字创作 · 主营收',
            outcome:
              '选题→写作→配图→排版→多平台分发全链路（<1 分钟成稿）；落地多平台账号、会员、风格商城、优惠券与成就体系，1.5 万+ 注册 / 20W+/月 GMV',
          },
          {
            name: '超级图图（tutu.aismrti.com）',
            tag: 'AI 图像创作',
            outcome: 'AI 图像创作 SaaS，负责提示工程编排、异步绘图任务排程、版权校验与渠道分享闭环',
          },
          {
            name: '觉醒学院（jxxy.aismrti.com）',
            tag: '内容学习平台',
            outcome: '主导系统架构、业务逻辑编写与中台服务对接，承接创作者课程学习与会员留存',
          },
          {
            name: '笔尖数据（bijiandata.com）',
            tag: '媒体数据中心',
            outcome: '沉淀各平台媒体文章与爆款数据，为矩阵产品提供热点选题与内容决策能力',
          },
          {
            name: '应用商城 & 平台中心（aiawaken.com / platform.aismrti.com）',
            tag: '多租户店铺底座',
            outcome:
              '单账号多店铺、单店铺多应用上架体系，依托 businessId 统一管理使用记录、购买记录、令牌、平台币与分销结算隔离',
          },
        ],
      },
      {
        title: '五大通用中台与分布式微服务底座',
        period: '5 大中台 · 100% 复用',
        accent: 'yellow',
        summary:
          '基于 SpringBoot + Nacos + RocketMQ + OpenResty + Docker 构建万级并发分布式底座并沉淀五大通用中台与统一 SDK，将新业务平台研发上线周期由 3–4 个月压缩至 1 个月。',
        projects: [
          {
            name: '用户中心（中台 01）',
            tag: '多租户隔离',
            outcome: '多租户数据模型，统一承接单账号多店铺、单店铺多应用权限体系与 businessId 业务隔离',
          },
          {
            name: '支付中心（中台 02）',
            tag: '三级计费 + 状态机',
            outcome: '设计「平台币 + 会员 + 应用积分」三级计费与严格支付状态机，确保订单、会员与分销结算对齐财务',
          },
          {
            name: '数据中心（中台 03）',
            tag: '资产与流水沉淀',
            outcome: '统一沉淀跨平台媒体文章、用户使用记录与购买流水，为 5 款产品提供指标分析与选题决策',
          },
          {
            name: 'SSO 单点登录（中台 04）',
            tag: 'JWE 统一令牌',
            outcome: '基于 SSO / JWE 令牌机制实现 5 个独立域名站点统一登录态、鉴权限流与无缝跳转',
          },
          {
            name: '创作中心（中台 05）',
            tag: '中心化 AI 网关',
            outcome: '中心化 AI 创作网关统一多模型调度、Key 管控与成本监控，并对外开放产品 apikey 支持 B 端/第三方接入',
          },
          {
            name: '分布式微服务与运维基础设施',
            tag: '万级并发 · 3 人运维',
            outcome:
              'Nacos 服务治理 + RocketMQ 削峰填谷 + OpenResty 网关 + Docker 容器化 + Git 规范与 Webhook 监控告警',
          },
        ],
      },
    ],
  },
]
