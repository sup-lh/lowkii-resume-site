export interface ChapterMetric {
  prefix?: string
  value: string
  unit?: string
  label: string
}

export type RecordMetric = ChapterMetric

export interface EditorialRecord {
  indexTag: string
  heading: string
  /** 问题：场景痛点与真实业务约束 */
  problem: string
  /** 决策：架构取舍、机制设计或工程实现 */
  decision: string
  /** 结果：量化结果与当前交付状态 */
  outcome: string
  /** 摘要兼容字段 */
  body: string
  metrics: readonly ChapterMetric[]
  illustration: string
  illustrationAlt: string
}

export interface EditorialTheme {
  isDark: boolean
  bg: string
  bgSubtle: string
  paperWash: string
  text: string
  body: string
  muted: string
  rule: string
  ruleStrong: string
  accent: string
  terminalBg: string
  terminalBorder: string
}

export interface EditorialChapter {
  id: string
  index: string
  roman: string
  code: string
  englishTitle: string
  title: string
  subtitle: string
  oneLiner: string
  longDescription: string
  heroPlate: string
  heroPlateAlt: string
  heroPlateCaption: string
  traceCmd: string
  traceLines: readonly string[]
  heroFigures: readonly ChapterMetric[]
  theme: EditorialTheme
  records: readonly EditorialRecord[]
  specs: {
    architecture: string[]
    metrics: string[]
    deliverables: string[]
  }
}

const MONOLITH_PAPER_THEME: EditorialTheme = {
  isDark: false,
  bg: '#EFEAE2',
  bgSubtle: '#E6DFD5',
  paperWash:
    'radial-gradient(circle at 76% 24%, rgba(200, 85, 46, 0.06) 0%, rgba(255, 252, 246, 0.35) 48%, transparent 74%)',
  text: '#141413',
  body: '#48423B',
  muted: '#756D63',
  rule: 'rgba(20, 20, 19, 0.09)',
  ruleStrong: 'rgba(20, 20, 19, 0.16)',
  accent: '#C8552E',
  terminalBg: 'rgba(20, 20, 19, 0.045)',
  terminalBorder: 'rgba(20, 20, 19, 0.11)',
}

export const EDITORIAL_CHAPTERS: readonly EditorialChapter[] = [
  {
    id: 'fde-engine',
    index: '01',
    roman: 'I',
    code: 'ARCHIVE.01',
    englishTitle: 'From Frontline to Scale',
    title: '一线实践与团队复制',
    subtitle: 'Execution-Rooted Leadership & Delivery Scale',
    oneLiner:
      '先在一线打通澎尼、广联智通与财税等 P0 交付，再通过案例库、派单门禁与主副带教将广深梯队从 1 人带至 9 人在岗，统筹 142 家老客 / 866 万 ARR。',
    longDescription:
      '保持一线架构与交付实战，先摸清内网隔离、跨端审批与多模态财税的真实边界，再通过标准套件、智能派单与主副带教，把个人已验证的解法沉淀为 9 人梯队的稳定产能。',
    heroPlate: '/illustrations/fde-02.webp',
    heroPlateAlt: '交付引擎',
    heroPlateCaption: 'PLATE 01',
    traceCmd: 'fde-scale --frontline-cases 39 --team 1->9 --arr 866w',
    traceLines: [
      '✓ frontline first: 39 authored cases · pengni / gl.inet / shifang kits',
      '● scaled team outcome: 9 active (11/11 cert) · 142 clients · ndr 106.65%',
    ],
    heroFigures: [
      { value: '1→9', unit: '人', label: '一线带教梯队（11/11 持证）' },
      { value: '142', unit: '家', label: '统筹老客盘（866 万 ARR）' },
      { value: '+240', unit: '%', label: '区域 AI 日消耗 8.8万→30万' },
    ],
    theme: MONOLITH_PAPER_THEME,
    records: [
      {
        indexTag: '一线实践 · 资产沉淀',
        heading: '先在一线打通 P0 场景，再沉淀全队标准套件',
        problem: '单客交付经验停留在个人手里，换一个客户同类需求仍需从零试错。',
        decision:
          '先亲手完成澎尼内网 Docker Dify、广联智通跨端审批与什方/柯达尔多模态财税交付，再将高频做法抽离成「1 小时财税复刻套件」与标准方案库。',
        outcome:
          '财税套件复刻落地 5+ 企业（柯达尔 99.50%、什方 97.97%），FFCC 案例库扩至 137 项（主笔 39 项）、58 套标准套件与 61 份方案。',
        body: '先在一线完成澎尼、广联智通与财税等 P0 交付，抽离 58 套标准套件与 137 项 FFCC 案例（主笔 39 项）。',
        metrics: [
          { value: '39', unit: '项', label: '一线亲自主笔署名案例' },
          { value: '58', unit: '套', label: '复盘抽离的标准复刻套件' },
          { value: '137', unit: '项', label: '全队 FFCC 案例资产沉淀' },
        ],
        illustration: '/illustrations/fde-01.webp',
        illustrationAlt: '复盘沉淀',
      },
      {
        indexTag: '跨角色协同 · 质量门禁',
        heading: '以派单门禁与升级机制收口多角色交付',
        problem: '142 家老客盘下销售、售前与 FDE 跨群口头喊人，需求缺项、责任不清且进度难追踪。',
        decision:
          '在广联智通、莎诺 199 表迁移与目心智能等复杂项目基础上，落地「两阶段质量审核 + 案例精排 + 三维画像 ≥50 分自动拉群 + 四级技术升级兜底」。',
        outcome: '跨角色协同收口至线上可追踪流程，官方有效服务留痕达 91.8%（168 / 183）。',
        body: '落地两阶段派单审核、案例精排与四级技术升级兜底，跨部门协作官方有效留痕达 91.8%（168/183）。',
        metrics: [
          { value: '91.8', unit: '%', label: '跨角色派单官方有效留痕' },
          { value: '168/183', label: '线上留痕协同交付单' },
          { value: '4', unit: '级', label: '疑难项目技术升级兜底' },
        ],
        illustration: '/illustrations/fde-02.webp',
        illustrationAlt: '统筹协同',
      },
      {
        indexTag: '梯队带教 · 工具减负',
        heading: '实战手册、主副带教与数字同事分担巡检',
        problem: '新人直接进复杂项目上手慢，而常规纪要与进度催办又持续挤占架构评审精力。',
        decision:
          '编写 1.2 万字《Tag 能力全景与实战》作为必修底稿，以主副带教、双周工作坊和架构评审带进实战，同时用 Lowkii / Lulon 数字同事承接重复督办与巡检。',
        outcome: '广深梯队由 1 人扩至 9 人在岗，累计带教 11 人全部通过飞书官方 FDE 认证。',
        body: '以 1.2 万字实战手册、主副带教与数字同事督办，带出广深 9 人在岗梯队（11/11 持证）。',
        metrics: [
          { value: '1→9', unit: '人', label: '广深在岗 FDE 梯队成长' },
          { value: '11/11', label: '累计带教 100% 官方持证' },
          { value: '1.2', unit: '万字', label: '全员必修实战手册' },
        ],
        illustration: '/illustrations/fde-03.webp',
        illustrationAlt: '梯队带教',
      },
      {
        indexTag: '考核机制 · 商业结果',
        heading: '双轨考核机制，把个人经验转为团队产能',
        problem: '仅考核单次交付工时容易诱发 1v1 救火，团队难以形成复利与客户净留存增长。',
        decision:
          '落地「一线交付实绩 + 案例反哺沉淀」双轨量化考核 SOP，引导全队在交付同时沉淀可复用套件。',
        outcome:
          '统筹 142 家老客 / 866 万 ARR，Q4 实际净留存 NDR 达 106.65%，区域日消耗由 8.8 万提升至 30 万（+240%）。',
        body: '以双轨量化考核 SOP 推动标准复刻，统筹 142 家老客 / 866 万 ARR，达成 Q4 NDR 106.65% 与日耗 +240%。',
        metrics: [
          { value: '106.65', unit: '%', label: 'Q4 老客盘实际净留存 NDR' },
          { value: '+240', unit: '%', label: '区域日消耗 8.8 万→30 万' },
          { value: '866', unit: '万', label: '统筹 142 家老客盘 ARR' },
        ],
        illustration: '/illustrations/fde-04.webp',
        illustrationAlt: '放大结果',
      },
    ],
    specs: {
      architecture: [
        '一线交付打样：主笔 39 项案例，覆盖澎尼 / 广联智通 / 什方等 P0 标杆',
        '跨角色协同：两阶段派单门禁（91.8%）+ 四级技术升级兜底',
        '梯队复制：主副带教 + 双周工作坊 + Lowkii / Lulon 数字同事 + 双轨考核 SOP',
      ],
      metrics: [
        '广深 1→9 人在岗（累计带教 11 人，11/11 飞书官方 FDE 认证）',
        '137 案例（主笔 39）/ 58 套标准套件 / 61 份方案 / 91.8% 派单留痕',
        '142 家 / 866 万 ARR / Q4 NDR 106.65% / 日消耗 8.8万→30万（+240%）',
      ],
      deliverables: [
        '1 小时多模态财税复刻套件（落地 5+ 企业）与 58 套标准套件库',
        '1.2 万字《Tag 能力全景与实战》手册与主副带教 / 双轨考核 SOP',
        '售前智能派单与 Lowkii / Lulon 飞书 Tag 数字同事协同体系',
      ],
    },
  },
  {
    id: 'flagship-clients',
    index: '02',
    roman: 'II',
    code: 'ARCHIVE.02',
    englishTitle: 'Flagship Clients',
    title: '标杆客户交付与架构取舍',
    subtitle: 'Intranet Deployment · RAG V1→V3 · Multi-Agent',
    oneLiner:
      '围绕内网隔离、跨生态审批、零运维 RAG 与多智能体防幻觉四类真实企业约束，呈现澎尼、广联智通、白鹿会与一方蔚/氦星的架构取舍。',
    longDescription:
      '企业级交付的核心在于识别约束并做取舍：内网隔离与成本受限时沉回本地容器，客户无专职 IT 时主动弃自研转零运维，模型存在幻觉风险时用代码层硬红线与盲审兜底。',
    heroPlate: '/illustrations/priv-01.webp',
    heroPlateAlt: '标杆客户交付',
    heroPlateCaption: 'PLATE 02',
    traceCmd: 'audit-clients --intranet --rag-v3 --multi-agent',
    traceLines: [
      '✓ pengni (docker dify 156 mau) · gl.inet (616 mau · sap read-only)',
      '● bailu (rag v1→v3) · yifangwei (30%→60%) · haixing (2-3h→10-15m)',
    ],
    heroFigures: [
      { value: '616', label: '广联智通跨端套件月活' },
      { value: 'V1→V3', label: '白鹿会 RAG 三代架构取舍' },
      { value: '30→60', unit: '%', label: '一方蔚离线盲测准确率翻倍' },
    ],
    theme: MONOLITH_PAPER_THEME,
    records: [
      {
        indexTag: 'P0 · 内网隔离与审批',
        heading: '澎尼科技：内网 Docker Dify 与异步审批重构',
        problem: '纯云端工作流排队慢、Token 消耗高，且无法满足企业内网数据不出域约束。',
        decision:
          '重构为「内网 Docker Dify + OpenAPI 接入豆包工作伙伴 + 长连接异步 PDF 审批」，仅在关键推理节点调用 AI，并配套报关预制单机器人。',
        outcome: '内网稳定运行，AI 月活 146（峰值 156），场景实际消耗率达 68.43%。',
        body: '重构为内网 Docker Dify + OpenAPI 异步审批，仅在关键节点调用 AI，达成 AI 月活 146（峰值 156）与 68.43% 消耗率。',
        metrics: [
          { value: '156', label: '内网 AI 峰值月活（月均 146）' },
          { value: '68.43', unit: '%', label: '内网场景实际消耗率' },
          { value: 'Docker', label: '内网容器隔离 + 异步审批' },
        ],
        illustration: '/illustrations/priv-01.webp',
        illustrationAlt: '澎尼内网架构',
      },
      {
        indexTag: 'P1 · 跨端审批与只读红线',
        heading: '广联智通：500+ 人跨生态审批与 SAP 只读对账',
        problem: '跨钉钉与飞书的 iframe 嵌入不稳定，电商与 SAP 对账存在误改写 ERP 的合规风险。',
        decision:
          '改为「飞书统一入口 + 双端自建应用 + Python 中转同步」打通 500+ 人双向审批；配套 IT 自助工单与电商-SAP 对账助手，代码层锁死 SAP 只读红线。',
        outcome:
          '套件月活 616（AI 月活 83），零写回事故；同期沉淀的财税套件与迁表方案复用于柯达尔（99.50%）、什方（97.97%）与莎诺（199 表）。',
        body: '以双端自建应用 + Python 中转打通 500+ 人跨端审批，代码层严禁写回 ERP，达成套件月活 616。',
        metrics: [
          { value: '616', label: '套件月活（AI 月活 83）' },
          { value: '500+', unit: '人', label: '钉钉-飞书双向审批覆盖' },
          { value: '只读', label: '代码层严禁写回 ERP' },
        ],
        illustration: '/illustrations/priv-02.webp',
        illustrationAlt: '广联智通跨端同步',
      },
      {
        indexTag: 'RAG · 三代架构取舍',
        heading: '白鹿会：弃自研转零运维，再以 MCP 补齐边界',
        problem: 'V1 自研 Go 1.25 (Gin) + pgvector + Next.js 虽跑通双协程检索与 Rerank 门控，但客户无专职 IT 运维独立服务。',
        decision:
          'V2 主动停掉自研服务，迁回零运维飞书知识空间并以三轨意图路由、防注入熔断和毛利 BI 守住口径；V3 针对原图检索与小程序边界规划单库复用 + MCP/OpenAPI 轻桥接。',
        outcome: '释放独立服务器运维负担，完成 V1→V3 三代务实演进并保留多端扩展路径。',
        body: 'V1 自研 Go+pgvector 上线后，因客户无专职 IT，V2 主动迁回零运维飞书空间，V3 规划 MCP 单库轻桥接。',
        metrics: [
          { value: 'V1→V3', label: '三代架构务实演进路径' },
          { value: '0', unit: '运维', label: 'V2 释放独立服务器维护' },
          { value: 'MCP', label: 'V3 单库复用多端轻桥接' },
        ],
        illustration: '/illustrations/rag-01.webp',
        illustrationAlt: '白鹿会 RAG 三代演进',
      },
      {
        indexTag: 'Multi-Agent · 防幻觉盲审',
        heading: '一方蔚、氦星与云泽：硬红线与盲审校验',
        problem: '跨境选品与主图调优高度依赖人工经验，单条超长提示词易漂移且缺乏量化评估口径。',
        decision:
          '一方蔚（v0→v4.2）前置认证/侵权硬红线与 10 组离线盲测；氦星将 4 万字提示词拆为五段流水线 + 四角色圆桌盲审；云泽引入白底主图止损阀并配套浏览器 RPA。',
        outcome:
          '一方蔚 9 大品类准确率 30%→60% 并移交客户 6–10 人研发团队；氦星选品 2–3h→10–15m（竞品 3–4h→38m）；云泽调优 2 周→2 天（RPA 精度 95%+），研究院双审上架 12 项课题。',
        body: '引入硬红线熔断、离线盲测与四角色圆桌评审：一方蔚准确率翻倍，氦星选品压至 10–15 分钟，云泽调优由 2 周缩至 2 天。',
        metrics: [
          { value: '30→60', unit: '%', label: '一方蔚盲测准确率翻倍' },
          { value: '10–15', unit: '分', label: '氦星选品 2–3h 压至分钟级' },
          { value: '12', unit: '项', label: '方案研究院双审上架课题' },
        ],
        illustration: '/illustrations/rag-02.webp',
        illustrationAlt: '多智能体盲审校验',
      },
    ],
    specs: {
      architecture: [
        '企业内网：Docker Dify + OpenAPI 长连接 + 钉钉-飞书 Python 中转 + SAP 只读网关',
        'RAG 演进：Go (Gin) + pgvector + Rerank 门控 → 飞书零运维空间 → MCP / OpenAPI 桥接',
        'Multi-Agent：认证/侵权硬红线 + 10 组盲测 + 四角色圆桌 + 白底主图止损阀 + RPA',
      ],
      metrics: [
        '澎尼 AI 月活 146（峰值 156）/ 广联智通 616 套件月活 / 柯达尔 99.5% / 莎诺 199 表',
        '白鹿会 V1→V3 零运维转型 / 一方蔚准确率 30%→60% / 氦星 2–3h→10–15m',
        '云泽 Prompt 调优 2 周→2 天 / 浏览器 RPA 95%+ / 内部研究院 12 项双审课题',
      ],
      deliverables: [
        '澎尼内网私有化架构 & 广联智通跨端同步/只读对账方案',
        '白鹿会三代 RAG 演进工程与 1 小时多模态财税复刻套件（落地 5+ 企业）',
        '一方蔚 v4.2 双引擎（已移交客户研发）、氦星圆桌流水线与 12 项研究院课题',
      ],
    },
  },
  {
    id: 'smart-nib-matrix',
    index: '03',
    roman: 'III',
    code: 'ARCHIVE.03',
    englishTitle: 'Commercial SaaS',
    title: '智能笔尖与五大中台',
    subtitle: '2025 Previous Role · 5 Live SaaS × 5 Mid-Platforms',
    oneLiner:
      '2025 年在知墨觉醒 AI 架构部，独立主导 5 款商业化 AI SaaS 的分布式架构与五大共享中台（含笔尖数据独立站），支撑 1.5 万+ 注册与 20W+/月 GMV。',
    longDescription:
      '2025 年在知墨觉醒 AI 架构部担任 AI 应用工程师（向 CTO 汇报），在 3 人核心团队中独立主导 5 款商业化 AI SaaS 的分布式架构设计、五大共享中台（含多租户、支付状态机与 AI 创作网关）落地及商业化上线。5 站矩阵由 L3 三大前台应用、L2 应用商城与 L1 笔尖数据（独立数据站兼共享数据中台）构成。',
    heroPlate: '/illustrations/saas-01.webp',
    heroPlateAlt: '智能笔尖与五大中台',
    heroPlateCaption: 'PLATE 03',
    traceCmd: 'midplatform status --sdk-reuse --sites 5',
    traceLines: [
      '✓ 3 apps (write/draw/learn) -> tenant mall -> 5 shared infra (incl. bijian data)',
      '● 1.5w+ users · 20w+/mo gmv · launch cycle 3–4 mo → 1 mo',
    ],
    heroFigures: [
      { value: '1.5', unit: '万+', label: '注册用户与千级日活' },
      { value: '20W+', unit: '/月', label: '智能笔尖主营收 GMV' },
      { value: '3–4月→1月', label: '五大中台上新周期压缩' },
    ],
    theme: MONOLITH_PAPER_THEME,
    records: [
      {
        indexTag: 'L3 · 前台三端',
        heading: '图文创作、AI 作图与学习中心三端应用',
        problem: '内容生产链路分散，且 AI 生图耗时波动大，同步阻塞易拖垮主站响应。',
        decision:
          '将前台拆分为智能笔尖（串联选题、AI 写作、配图、排版与分发）、超级图图（RocketMQ 异步队列解耦生图并前置版权校验）与觉醒学院三款独立应用，支持域名直达或由商城一键进入。',
        outcome: '单篇图文成稿压进 1 分钟，异步出图稳定承接并发峰值，学习中心实现课程与账号体系统一。',
        body: '拆分为图文创作、AI 作图与学习中心三端应用，单篇成稿压进 1 分钟并实现异步队列稳态出图。',
        metrics: [
          { prefix: '<', value: '1', unit: '分钟', label: '单篇图文全流程成稿' },
          { value: 'MQ', label: 'RocketMQ 异步解耦出图' },
          { value: '3', unit: '端', label: '独立域名与商城双入口' },
        ],
        illustration: '/illustrations/saas-01.webp',
        illustrationAlt: '前台三端应用',
      },
      {
        indexTag: 'L2 · 租户平台',
        heading: '应用商城：统一多租户与管理控制面（第 4 站）',
        problem: '多款站点若各自维护用户权限、套餐与分销后台，会出现租户口径割裂与重复开发。',
        decision:
          '以应用商城（aiawaken.com）作为中层控制面，通过 businessId 实现单账号多店铺行级隔离，集中处理入口分发、会员权益编排与三级分销结算。',
        outcome: '前台三端零重复建设管理后台，统一承接全矩阵租户开通、权限配置与分销治理。',
        body: '应用商城通过 businessId 统管多店铺行级隔离、统一入口分发、会员权益与三级分销结算。',
        metrics: [
          { value: 'Multi', label: 'businessId 多店铺行级隔离' },
          { value: '3', unit: '端', label: '前台应用统一权限收口' },
          { value: '3', unit: '级', label: '多租户权益与分销体系' },
        ],
        illustration: '/illustrations/saas-02.webp',
        illustrationAlt: '租户与管理平台',
      },
      {
        indexTag: 'L1 · 五大底座与第 5 站',
        heading: '五大共享底座统一 SDK 与「笔尖数据」独立站',
        problem: '跨站重复实现账号鉴权、数据看板与模型接入，会持续拉长新业务验证周期。',
        decision:
          '抽离用户中心、支付中心、笔尖数据（bijiandata.com，兼具独立数据站点与全站数据中台双重角色）、JWE 跨站 SSO 与 AI 创作网关五大中台，封装为统一 SDK 供 5 站直接依赖接入。',
        outcome: '五大公共能力跨 5 站统一维护升级，新站点无需重写底层基建即可快速接入上线。',
        body: '五大公共能力封装统一 SDK，其中笔尖数据兼具独立数据站（第 5 站）与全站数据中台双重角色。',
        metrics: [
          { value: '5', unit: '底座', label: '公共能力统一 SDK 接入' },
          { value: 'JWE', label: '跨 5 站无感 SSO 身份令牌' },
          { value: '双角色', label: '笔尖数据独立站兼中台' },
        ],
        illustration: '/illustrations/saas-03.webp',
        illustrationAlt: '五大基建底座',
      },
      {
        indexTag: '计费状态机与网关',
        heading: '支付幂等状态机与中心化 AI 创作网关',
        problem: '多模型密钥分散、异步支付回调存在重复通知与并发扣减导致余额超扣的风险。',
        decision:
          '设计「平台币 + 会员 + 积分」三级计费模型与单向支付状态机，以回调幂等校验与原子扣减防并发超扣；基于 SpringBoot + Nacos + RocketMQ + OpenResty 搭建中心化 AI 创作网关。',
        outcome: '保障订单、退款与分销账务一致，统一多模型路由降级与成本监控，并支持对外开放 B 端 APIKey。',
        body: '单向支付状态机配合幂等校验与防并发超扣保障账务一致，中心化 AI 网关统一模型路由并开放 B 端 APIKey。',
        metrics: [
          { value: '幂等', label: '回调去重与防并发超扣' },
          { value: '3', unit: '级', label: '平台币 / 会员 / 积分计费' },
          { value: 'APIKey', label: '对外开放 B 端创作网关' },
        ],
        illustration: '/illustrations/saas-04.webp',
        illustrationAlt: '计费状态机与网关',
      },
    ],
    specs: {
      architecture: [
        'Java (SpringBoot) + Nacos + RocketMQ + OpenResty + Docker',
        'Vue3 + TypeScript + JWE 跨 5 站 SSO 统一令牌',
        'businessId 多租户隔离 + 单向支付状态机（幂等回调 / 防并发超扣）',
      ],
      metrics: [
        '5 站矩阵：智能笔尖 / 超级图图 / 觉醒学院 / 应用商城 / 笔尖数据',
        '1.5 万+ 注册用户 / 千级日活 / 20W+/月 GMV',
        '五大共享底座统一 SDK 接入，新站上线周期压缩至 1 个月',
      ],
      deliverables: [
        '5 款独立域名商业站：L3 三端应用 + L2 应用商城 + L1 笔尖数据站',
        '用户 / 支付 / 数据 / SSO / 创作网关五大中台及统一 SDK',
        '中心化 AI 创作网关（多模型路由降级、成本监控与 B 端 APIKey）',
      ],
    },
  },
  {
    id: 'builder-craft',
    index: '04',
    roman: 'IV',
    code: 'ARCHIVE.04',
    englishTitle: 'Full-Stack Systems',
    title: '全栈工程与自研系统',
    subtitle: 'REEYO · Miutenn · Go DDD · Video Compiler · Toolchain',
    oneLiner:
      '完整履历、生产技术栈，以及 5 套独立架构系统与 1 套工程工具链（REEYO、Miutenn、DoudouAI、TK 视频编排、飞书知识官及端侧/浏览器工具链）。',
    longDescription:
      '汇总 5 套独立架构与主导落地的生产及分布式系统与 1 套工程工具链，涵盖防幻觉经营工作台、海外广告增长平台、Go DDD 8 服务集群、异步视频编排、飞书知识官及端侧自动化工具。',
    heroPlate: '/illustrations/manif-01.webp',
    heroPlateAlt: '全栈工程与自研系统',
    heroPlateCaption: 'PLATE 04',
    traceCmd: 'inspect-systems --reeyo --miutenn --go-ddd --video-dsl',
    traceLines: [
      '✓ reeyo (go 1.27 · big.rat · ast) · miutenn (pg17 <5ms · kr 7 cron)',
      '● doudouai (8 grpc ddd) · tk-video (asynq dsl) · wiki-saas · swift/cdp',
    ],
    heroFigures: [
      { value: '5+1', unit: '套', label: '独立架构系统与工程工具链' },
      { value: '8', unit: '服务', label: 'Go DDD gRPC 微服务集群' },
      { value: '2', unit: '套在线', label: 'tkpanel / miutenn 实时可验' },
    ],
    theme: MONOLITH_PAPER_THEME,
    records: [
      {
        indexTag: 'REEYO · 防幻觉 SaaS',
        heading: 'Go 1.27 + big.Rat 精确验算与 AST 权限锁死',
        problem: '多店铺经营分析涉及敏感行级权限与财务口径，外挂式 LLM 易产生数值幻觉且难以审计。',
        decision:
          '采用单仓双进程（api/worker）+ OpenAPI 3.0 契约优先（oapi-codegen 强类型生成）与 sqlc，Go AST 静态测试锁死 SQL 权限边界；所有 AI 归因经 math/big.Rat 逐数验算，不通过降级确定性 LMDI。',
        outcome:
          '在线运行于 tkpanel.exonflow.com（M1–M7 七大模块 + 23 项 OKR），实现三态数据诚实隔离与云库 + S3 age 加密 + NAS 三副本恢复演练。',
        body: '在线运行于 tkpanel.exonflow.com，以 Go AST 锁死行级权限，math/big.Rat 逐数验算防幻觉并支持 LMDI 降级。',
        metrics: [
          { value: 'big.Rat', label: '有理数精确验算防幻觉' },
          { value: 'M1–M7', label: '七大经营模块与 23 KR' },
          { value: 'Go AST', label: '静态测试锁死 SQL 权限' },
        ],
        illustration: '/illustrations/manif-01.webp',
        illustrationAlt: 'REEYO 经营工作台',
      },
      {
        indexTag: 'Miutenn · 跨境增长',
        heading: '本地毫秒库 × 韩国执行节点 × Meta API v25',
        problem: '海外投放调预算、素材赛马与社媒排期跨多平台且受网络区域限制，人工搬运效率低。',
        decision:
          'Node 22 网关直连本地 PostgreSQL 17 并联动韩国海外执行节点（systemd + 7 条 Cron），打通 Meta API v25.0 与飞书 6 表双向互通。',
        outcome:
          '在线运行于 miutenn.exonflow.com，读库延迟 <5ms，Meta 10/10 端点探活正常，支撑 41 条视频 14 天自动排期与 07:00 FB/IG 双发。',
        body: '在线运行于 miutenn.exonflow.com，本地 PG17 <5ms 直读联动韩国节点，打通 Meta API v25.0 与飞书 6 表互通。',
        metrics: [
          { prefix: '<', value: '5', unit: 'ms', label: '本地 PG17 读库延迟' },
          { value: '10/10', label: 'Meta API v25.0 实测探活' },
          { value: '7', unit: '条', label: '韩国节点全自动巡航 Cron' },
        ],
        illustration: '/illustrations/manif-02.webp',
        illustrationAlt: 'Miutenn 海外增长工作台',
      },
      {
        indexTag: 'Go DDD × 异步编排',
        heading: 'DoudouAI 8 微服务、视频 DSL 编排与飞书知识官',
        problem: 'AI 创作计费、长耗时视频生成与企业多租户 Wiki 治理在状态一致性与故障定位上复杂度高。',
        decision:
          'DoudouAI 按 DDD 用 Go + gRPC + Consul + RabbitMQ + OTel 拆出 8 大微服务；TK 视频平台通过 LLM 编译 Shot DSL + Asynq 落盘回调幂等与死信追踪；知识官用 Go 1.23 + Next.js 实现 Wiki 质量分级与可追溯问答。',
        outcome: '沉淀完整的 Go 微服务骨架、确定性异步编排管线与企业知识治理架构。',
        body: '涵盖 Go DDD 8 微服务集群、Asynq Shot DSL 视频编译管线及 Go 1.23 + Next.js 飞书知识官多租户 SaaS。',
        metrics: [
          { value: '8', unit: '服务', label: 'Go DDD gRPC 微服务集群' },
          { value: 'Asynq', label: 'Shot DSL 校验与回调幂等' },
          { value: 'OTel', label: 'Consul + Wire + 链路追踪' },
        ],
        illustration: '/illustrations/manif-03.webp',
        illustrationAlt: 'Go DDD 与多模态编排',
      },
      {
        indexTag: '端侧 × 浏览器工具链',
        heading: 'Swift 端侧转写、CDP 公开话题聚类与 17+ Skills',
        problem: '日常开发中的语音输入延迟、第三方采集接口失稳与跨平台发布步骤重复消耗精力。',
        decision:
          '用 Swift 5.10 + CoreBluetooth + 纯内存 whisper.cpp 开源 macOS 语音键「豆桥」；基于 CDP 驱动本机浏览器完成社媒公开话题 VOC 采集与语义聚类；沉淀 17+ 渐进披露 Skills 与 StillCast 6 平台发布台。',
        outcome: '豆桥开源（Apache-2.0，65 项自动化测试），CDP 工具零第三方 API 依赖，StillCast 支撑 10 部作品集短片发布。',
        body: '开源 Swift 蓝牙端侧转写「豆桥」（65 项测试）、CDP 社媒公开话题 VOC 聚类插件及 17+ 生产级 Agent Skills。',
        metrics: [
          { value: '65', unit: '项', label: '豆桥 Swift/Py 自动化测试' },
          { value: 'CDP', label: '本机浏览器公开话题聚类' },
          { value: '17+', label: '生产级渐进披露 Skills' },
        ],
        illustration: '/illustrations/manif-04.webp',
        illustrationAlt: '端侧与自动化工具链',
      },
    ],
    specs: {
      architecture: [
        'Go 生态：Go 1.27 / Gin / gRPC / pgx / sqlc / big.Rat / Asynq / Consul / Wire / OpenTelemetry',
        '全栈与跨区：Java (SpringBoot) / Node 22 / Python / React 19 / Next.js / Vue 3 / PG17 / Redis / RabbitMQ',
        'AI 与端侧：OpenAPI 强契约 / Multi-Agent / RAG / Meta API v25 / 飞书 OpenAPI / CDP / Swift 5.10 (whisper.cpp)',
      ],
      metrics: [
        '线上实时可验系统：tkpanel.exonflow.com（REEYO）· miutenn.exonflow.com（Miutenn）',
        '重架构储备：DoudouAI 8 微服务 DDD 集群 · TK AI 视频编排平台 · 飞书 AI 知识官多租户 SaaS',
        '工具链资产：豆桥 Apache-2.0（65 测试）· CDP 公开话题 VOC 聚类 · 17+ 生产级 Agent Skills',
      ],
      deliverables: [
        '邮箱：suplin00001@gmail.com · GitHub：github.com/sup-lh',
        '完整履历：数智玄策（2026.02–至今）· 知墨觉醒 AI 架构部（2025.01–2026.01）· 广州商学院本科（2025.06）',
        '合作方向：AI 应用架构师 · FDE / 企业 AI 交付负责人 · 0→1 技术合伙',
      ],
    },
  },
] as const
