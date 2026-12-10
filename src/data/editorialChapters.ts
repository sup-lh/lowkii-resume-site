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

/* ============================================================================
   FIVE-PILLAR GOLDEN EXHIBITION ARCHITECTURE:
     01 · fde-engine        (Beat 1 · 团队 Leader 经验 · 从一线攻坚到带队放大)
     02 · [FDE Screening]   (Beat 2 · FDE 产物放映厅 · StillCast -> DogeCloud CDN)
     03 · flagship-clients  (Beat 3 · 突出客户案例 · 复杂交付与架构取舍)
     04 · smart-nib-matrix  (Beat 4 · 上一份工作 · 智能笔尖与五大中台)
     05 · builder-craft     (Beat 5 · 做事风格与构建底色 · 工程克制 × 独立造物)
   ============================================================================ */
export const EDITORIAL_CHAPTERS: readonly EditorialChapter[] = [
  {
    id: 'fde-engine',
    index: '01',
    roman: 'I',
    code: 'NOTE.01',
    englishTitle: 'From Frontline to Scale',
    title: '从一线攻坚到带队放大',
    subtitle: 'Execution-Rooted Leadership & Delivery Scale',
    oneLiner:
      '先亲手啃下澎尼、广联智通与财税等 P0 一线项目，再把打透的解法复盘沉淀、带出广深 9 人 FDE 梯队——带队不是逃避执行，而是把一人产能放大成 142 家老客的业务结果。',
    longDescription:
      '我始终在一线写架构、啃硬骨头，因为只有自己趟过内网隔离、跨端审批和多模态财税的真坑，定出来的交付标准与质量门禁才站得住脚。从个人主笔 39 项实战案例起步，我以「主副带教 + 案例复盘 + 智能派单 + 数字同事」把广深梯队从 1 人带到 9 人在岗（11/11 持证）——管理对我而言不是脱离执行，而是放大工程价值、带团队一起拿业务结果。',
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
    theme: {
      isDark: false,
      bg: '#FAF9F5',
      bgSubtle: '#F2EFE6',
      paperWash:
        'radial-gradient(circle at 76% 44%, rgba(204, 120, 92, 0.085) 0%, rgba(242, 236, 224, 0.45) 44%, transparent 74%)',
      text: '#141413',
      body: '#484743',
      muted: '#78756E',
      rule: 'rgba(20, 20, 19, 0.10)',
      ruleStrong: 'rgba(20, 20, 19, 0.18)',
      accent: '#C46444',
      terminalBg: 'rgba(20, 20, 19, 0.035)',
      terminalBorder: 'rgba(20, 20, 19, 0.10)',
    },
    records: [
      {
        indexTag: '一线深耕 · 复盘沉淀',
        heading: '先啃 P0 硬骨头，再抽成全队标准弹药',
        body: '不靠空谈定标准——先亲手打透澎尼内网 Docker Dify、广联智通跨端审批与什方/柯达尔多模态财税，把单客踩坑复盘抽离成「1 小时财税复刻套件」（复用 5+ 企业，柯达尔 99.50%、什方 97.97%），再牵头将 FFCC 案例库扩至 137 项（个人主笔 39 项）、沉淀 58 套标准套件与 61 份方案。',
        metrics: [
          { value: '39', unit: '项', label: '一线亲自主笔署名案例' },
          { value: '58', unit: '套', label: '复盘抽离的标准复刻套件' },
          { value: '137', unit: '项', label: '全队 FFCC 案例资产沉淀' },
        ],
        illustration: '/illustrations/fde-01.webp',
        illustrationAlt: '复盘沉淀',
      },
      {
        indexTag: '统筹协调 · 跨角色闭环',
        heading: '以多客实战统筹销售、售前与 FDE 协同',
        body: '面对广联智通 500+ 人跨生态审批、莎诺 199 表零损迁移、目心智能双空间隔离等复杂跨部门交付，以及 142 家老客口头喊人失控的痛点，建立「两阶段质量门禁 + 案例精排 + 三维画像 ≥50 分自动拉群 + 四级技术升级兜底」，让跨角色协作有口径、有留痕，官方有效闭环达 91.8%（168/183）。',
        metrics: [
          { value: '91.8', unit: '%', label: '跨角色派单官方有效留痕' },
          { value: '168/183', label: '线上闭环协同交付单' },
          { value: '4', unit: '级', label: '疑难项目技术升级兜底' },
        ],
        illustration: '/illustrations/fde-02.webp',
        illustrationAlt: '统筹协同',
      },
      {
        indexTag: '带人成长 · 体系赋能',
        heading: '主副带教、实战教材与数字同事减负',
        body: '带新人成长不靠丢需求自生自灭：亲手写下 1.2 万字《Tag 能力全景与实战》作为必修底稿，配合「主副带教 + 双周实战工作坊 + 架构评审」手把手带新人进项目实战；再把重复的纪要催办与巡检交给 Lowkii（督办）/ Lulon（带教）数字同事，广深梯队从 1 人长到 9 人在岗，累计带教 11 人全部通过官方 FDE 认证。',
        metrics: [
          { value: '1→9', unit: '人', label: '广深在岗 FDE 梯队成长' },
          { value: '11/11', label: '累计带教 100% 官方持证' },
          { value: '1.2', unit: '万字', label: '亲写全员必修实战手册' },
        ],
        illustration: '/illustrations/fde-03.webp',
        illustrationAlt: '梯队带教',
      },
      {
        indexTag: '放大价值 · 团队结果',
        heading: '不是逃避执行，是把一人解法放大成团队结果',
        body: '选择带队的出发点很明确：一人再能打也有带宽上限，管理是为了把验证过的工程解法放大给更多人、带团队一起拿更大的业务结果。落地「一线交付实绩 + 案例反哺沉淀」双轨量化考核 SOP，推动团队从 1v1 救火转向标准复刻——统筹 142 家老客 / 866 万 ARR，跑出 Q4 实际 NDR 106.65%，区域日消耗从 8.8 万拉升至 30 万（+240%）。',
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
        '一线深耕打样：亲自主笔 39 项案例，先啃澎尼 / 广联智通 / 什方等 P0 标杆',
        '统筹协调闭环：两阶段派单门禁（91.8%）+ 四级技术升级兜底机制',
        '带教与放大：主副带教 + 双周工作坊 + Lowkii / Lulon 数字同事 + 双轨考核 SOP',
      ],
      metrics: [
        '广深 1→9 人在岗（累计带教 11 人，11/11 飞书官方 FDE 认证）',
        '137 案例（主笔 39）/ 58 套标准套件 / 61 份方案 / 91.8% 派单留痕',
        '142 家 / 866 万 ARR / Q4 NDR 106.65% / 日消耗 8.8万→30万（+240%）',
      ],
      deliverables: [
        '1 小时多模态财税复刻套件（落地 5+ 企业）与 58 套标准弹药库',
        '1.2 万字《Tag 能力全景与实战》教材与主副带教 / 双轨量化考核 SOP',
        '售前智能派单与 Lowkii / Lulon 飞书 Tag 数字同事协同体系',
      ],
    },
  },
  {
    id: 'flagship-clients',
    index: '03',
    roman: 'III',
    code: 'NOTE.03',
    englishTitle: 'Flagship Clients',
    title: '标杆客户攻坚与架构取舍',
    subtitle: 'Intranet Deployment · RAG V1→V3 · Multi-Agent',
    oneLiner:
      '横跨内网私有化、跨生态审批、三代 RAG 取舍与跨境多智能体盲审，用澎尼、广联智通、白鹿会与一方蔚/氦星四类硬仗，呈现真实业务约束下的架构判断力。',
    longDescription:
      '真实企业交付从来不是套模板。这一章把最具代表性的四类一线标杆客户收拢在一处：面对内网隔离与云端排队把澎尼沉回内网 Docker Dify；面对 500+ 人异构协同用 Python 中转打通钉钉-飞书并在代码层锁死 SAP 只读红线；面对白鹿会无专职 IT 的现实主动弃掉自研 Go+pgvector 迁回零运维生态再做 MCP 桥接；面对一方蔚与氦星的选品幻觉引入硬红线熔断与四角色圆桌盲审。',
    heroPlate: '/illustrations/priv-01.webp',
    heroPlateAlt: '标杆客户攻坚',
    heroPlateCaption: 'PLATE 03',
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
    theme: {
      isDark: true,
      bg: '#17161E',
      bgSubtle: '#201F2A',
      paperWash:
        'radial-gradient(circle at 75% 42%, rgba(223, 148, 112, 0.13) 0%, rgba(45, 42, 62, 0.35) 44%, transparent 74%)',
      text: '#F2EFE6',
      body: 'rgba(242, 239, 230, 0.78)',
      muted: 'rgba(242, 239, 230, 0.50)',
      rule: 'rgba(242, 239, 230, 0.12)',
      ruleStrong: 'rgba(242, 239, 230, 0.22)',
      accent: '#DF9470',
      terminalBg: 'rgba(242, 239, 230, 0.045)',
      terminalBorder: 'rgba(242, 239, 230, 0.12)',
    },
    records: [
      {
        indexTag: 'P0 · 内网隔离与审批',
        heading: '澎尼科技内网 Docker Dify 重构',
        body: '纯云端工作流排队慢、Token 耗得快且进不去内网。重构为「内网 Docker Dify + OpenAPI 接入豆包工作伙伴 + 长连接异步 PDF 审批」，只在关键节点调用 AI 降本提稳，并补齐报关预制单机器人，实现 AI 月活 146（峰值 156）与 68.43% 消耗率。',
        metrics: [
          { value: '156', label: '内网 AI 峰值月活（月均 146）' },
          { value: '68.43', unit: '%', label: '内网场景实际消耗率' },
          { value: 'Docker', label: '内网容器隔离 + 异步审批' },
        ],
        illustration: '/illustrations/priv-01.webp',
        illustrationAlt: '澎尼内网架构',
      },
      {
        indexTag: 'P1 · 跨端审批与只读',
        heading: '广联智通 500+ 人跨端审批与 SAP 对账',
        body: '放弃不稳定的 iframe 页面嵌入，改用「飞书统一入口 + 双端自建应用 + Python 中转同步」打通 500+ 人钉钉与飞书双向审批；配套 IT 自助工单闭环与电商-SAP 自动对账助手，代码层严禁任何写回 ERP；同期沉淀 1 小时多模态财税套件落地柯达尔（99.50%）与什方（97.97%）及莎诺 199 表零损迁移。',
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
        heading: '白鹿会：主动停掉自研迁回零运维，再做 MCP 桥接',
        body: 'V1 用 Go 1.25 (Gin) + pgvector + Redis + Next.js 独立交付 ai.bailuclub.com，跑通双协程检索、Rerank 阈值门控、PDF 语义命题切片与微信单设备互斥。V2 因客户无专职 IT，果断停掉自研服务迁回零运维飞书知识空间，并用三轨意图路由 + 防注入熔断 + 电商学院毛利 BI 守住口径；V3 诊断原图检索与小程序边界，规划单库复用 + MCP/OpenAPI 轻桥接。',
        metrics: [
          { value: 'V1→V3', label: '三代架构务实演进路径' },
          { value: '0', unit: '运维', label: 'V2 释放独立服务器维护' },
          { value: 'MCP', label: 'V3 单库复用多端轻桥接' },
        ],
        illustration: '/illustrations/rag-01.webp',
        illustrationAlt: '白鹿会 RAG 三代演进',
      },
      {
        indexTag: 'Agent · 硬红线盲审',
        heading: '一方蔚、氦星与云泽：多智能体防幻觉闭环',
        body: '一方蔚（v0→v4.2）前置认证/侵权硬红线与 10 组离线盲测，英国站 9 大品类选品准确率从 30% 提至 60% 并移交客户 6–10 人研发团队；氦星拆解 4 万字长提示词为五段流水线 + 四角色 AI 圆桌盲审，选品从 2–3 小时压至 10–15 分钟（竞品分析 3–4h → 38m）；云泽引入白底主图止损阀与物理约束将调优从 2 周缩至 2 天，配套浏览器 RPA 95%+ 精度；并筹建内部 AI 方案研究院双审发布 12 项工程课题。',
        metrics: [
          { value: '30→60', unit: '%', label: '一方蔚盲测准确率翻倍' },
          { value: '10–15', unit: '分', label: '氦星选品 2–3h 压至分钟级' },
          { value: '12', unit: '项', label: '方案研究院双审上架课题' },
        ],
        illustration: '/illustrations/rag-02.webp',
        illustrationAlt: '多智能体盲审闭环',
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
    index: '04',
    roman: 'IV',
    code: 'NOTE.04',
    englishTitle: 'Commercial SaaS',
    title: '智能笔尖与五大中台',
    subtitle: '2025 Previous Role · 5 Live SaaS × 5 Mid-Platforms',
    oneLiner:
      '上一份工作（知墨觉醒 AI，2025.01–2026.01）：3 人核心团队以五大基建底座托底（含笔尖数据中台），中层由应用商城统一承接多租户与管理，上层落地作文、作图与学习中心，沉淀 1.5 万+ 注册与 20W+/月 GMV。',
    longDescription:
      '2025 年在知墨觉醒 AI 的 3 人核心团队向 CTO 汇报，独立负责产品规划、分布式全栈与商业化闭环。架构按三层承重沉淀：底层由用户、支付、笔尖数据（数据中台）、SSO 与创作网关五大共享底座统一托底；中层由应用商城作为所有用户的多租户中心承担入口分发与后台管理；上层支撑智能笔尖（作文）、超级图图（作图）与觉醒学院（学习中心）三大应用，直达域名或由商城进入皆可，将新站研发周期从 3–4 个月压至 1 个月。',
    heroPlate: '/illustrations/saas-01.webp',
    heroPlateAlt: '智能笔尖与五大中台',
    heroPlateCaption: 'PLATE 04',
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
    theme: {
      isDark: false,
      bg: '#F3F6FA',
      bgSubtle: '#E9EFF7',
      paperWash:
        'radial-gradient(circle at 76% 44%, rgba(30, 77, 140, 0.08) 0%, rgba(233, 239, 247, 0.5) 46%, transparent 74%)',
      text: '#142238',
      body: '#3E506B',
      muted: '#6E8099',
      rule: 'rgba(20, 34, 56, 0.11)',
      ruleStrong: 'rgba(20, 34, 56, 0.21)',
      accent: '#1E4D8C',
      terminalBg: 'rgba(30, 77, 140, 0.045)',
      terminalBorder: 'rgba(20, 34, 56, 0.12)',
    },
    records: [
      {
        indexTag: '前台三端',
        heading: '作文、作图与学习中心三大创作应用',
        body: '上层围绕创作者核心场景交付三大独立应用，既可直接输入域名访问，也可从应用商城统一进入：智能笔尖（作文主站）打通选题、写作、配图、排版与分发，单篇压进 1 分钟并贡献 20W+/月主营收；超级图图（作图）基于 RocketMQ 异步排程与版权校验稳定出图；觉醒学院（学习中心）承接课程交付与留存。',
        metrics: [
          { value: '20W+', unit: '/月', label: '智能笔尖主营收 GMV' },
          { value: '1.5', unit: '万+', label: '矩阵累计注册用户' },
          { prefix: '<', value: '1', unit: '分钟', label: '单篇图文全流程成稿' },
        ],
        illustration: '/illustrations/saas-01.webp',
        illustrationAlt: '前台三端应用',
      },
      {
        indexTag: '租户平台',
        heading: '应用商城：所有用户的多租户与管理中心',
        body: '中层由应用商城（aiawaken.com）统一承接全矩阵的租户治理与运营管理：以 businessId 实现单账号多店铺隔离，集中处理三大前台应用的统一入口、租户开通、会员权益编排与三级分销结算，前台业务无需各自重复造管理后台。',
        metrics: [
          { value: 'Multi', label: 'businessId 多店铺隔离' },
          { value: '3', unit: '端', label: '作文 / 作图 / 学习统一治理' },
          { value: '3', unit: '级', label: '多租户权益与分销体系' },
        ],
        illustration: '/illustrations/saas-02.webp',
        illustrationAlt: '租户与管理平台',
      },
      {
        indexTag: '五大底座',
        heading: '五大共享基建中台（含笔尖数据）与 100% SDK 复用',
        body: '底层将公共能力抽离为用户中心、支付中心、笔尖数据（跨平台爆款文章与财务流水数据中台）、SSO 单点登录（JWE 跨五站令牌）与 AI 创作网关五大共享底座；全站共用同一套核心 SDK（复用率 100%），3 人撑起 5 站运维并将新站研发周期从 3–4 个月压缩至 1 个月。',
        metrics: [
          { value: '100', unit: '%', label: '五大底座 SDK 跨站复用' },
          { value: '1', unit: '个月', label: '新业务上新周期压缩' },
          { value: '3', unit: '人', label: '全栈团队支撑 5 站运维' },
        ],
        illustration: '/illustrations/saas-03.webp',
        illustrationAlt: '五大基建底座',
      },
      {
        indexTag: '计费与网关',
        heading: '三级计费状态机与中心化 AI 创作网关',
        body: '设计「平台币 + 会员 + 应用积分」三级计费体系与严格支付状态机，严丝合缝对齐订单回调与分销账务；自建中心化 AI 创作网关统一多模型密钥、路由与成本监控，并对外开放 B 端 APIKey 接入能力，由 SpringBoot + Nacos + RocketMQ + OpenResty 稳定托底。',
        metrics: [
          { value: '3', unit: '级', label: '平台币 / 会员 / 积分计费' },
          { value: 'APIKey', label: '对外开放 B 端创作网关' },
          { value: 'JWE', label: '跨五站无感 SSO 令牌' },
        ],
        illustration: '/illustrations/saas-04.webp',
        illustrationAlt: '计费状态机与网关',
      },
    ],
    specs: {
      architecture: [
        'Java (SpringBoot) + Nacos + RocketMQ + OpenResty + Docker',
        'Vue3 + TypeScript + JWE 跨 5 站 SSO 统一令牌',
        'businessId 多租户 + 平台币/会员/积分三级计费状态机',
      ],
      metrics: [
        '3 人核心团队 0→1 上线 5 款独立域名 AI SaaS',
        '1.5 万+ 注册用户 / 千级日活 / 20W+/月 GMV',
        '五大中台 SDK 100% 复用 / 上新周期 3–4 月 → 1 月',
      ],
      deliverables: [
        '智能笔尖 / 超级图图 / 觉醒学院 / 笔尖数据 / 应用商城',
        '用户 / 支付 / 数据 / SSO / 创作五大中台与统一 SDK',
        '中心化 AI 创作网关（支持 B 端 APIKey 接入）',
      ],
    },
  },
  {
    id: 'builder-craft',
    index: '05',
    roman: 'V',
    code: 'NOTE.05',
    englishTitle: 'Full-Stack Systems',
    title: '全栈工程与自研系统',
    subtitle: 'REEYO · Miutenn · Go DDD · Video Compiler · Toolchain',
    oneLiner:
      '完整履历、生产级技术盘子，以及独立从零架构的 6 套硬核系统：REEYO 防幻觉经营 SaaS、Miutenn 跨境增长平台、DoudouAI Go DDD 8 微服务集群、AI 视频编排管线、飞书知识官与端侧工具链。',
    longDescription:
      '不喊抽象口号，直接看真实架构与代码深度：这里收拢 6 套独立主导或从零搭建的生产级与重架构系统——覆盖 Go 1.27 + big.Rat 防幻觉验算与 AST 权限锁死的 REEYO 经营工作台、本地 PG17 毫秒直读联动韩国执行节点的 Miutenn 广告赛马平台、Go + gRPC + Consul 8 服务 DDD 集群、Asynq 幂等视频编译管线、多租户飞书 AI 知识官 SaaS 以及端侧 Swift / CDP 工具链。',
    heroPlate: '/illustrations/manif-01.webp',
    heroPlateAlt: '全栈工程与自研系统',
    heroPlateCaption: 'PLATE 05',
    traceCmd: 'inspect-systems --reeyo --miutenn --go-ddd --video-dsl',
    traceLines: [
      '✓ reeyo (go 1.27 · big.rat · ast) · miutenn (pg17 <5ms · kr 7 cron)',
      '● doudouai (8 grpc ddd) · tk-video (asynq dsl) · wiki-saas · swift/cdp',
    ],
    heroFigures: [
      { value: '6', unit: '套', label: '独立从零架构的重型系统' },
      { value: '8', unit: '服务', label: 'Go DDD gRPC 微服务集群' },
      { value: '2', unit: '套在线', label: 'tkpanel / miutenn 实时可验' },
    ],
    theme: {
      isDark: true,
      bg: '#111113',
      bgSubtle: '#19191D',
      paperWash:
        'radial-gradient(circle at 76% 44%, rgba(216, 114, 78, 0.11) 0%, rgba(28, 28, 34, 0.35) 44%, transparent 72%)',
      text: '#F4F1EA',
      body: 'rgba(244, 241, 234, 0.78)',
      muted: 'rgba(244, 241, 234, 0.50)',
      rule: 'rgba(244, 241, 234, 0.12)',
      ruleStrong: 'rgba(244, 241, 234, 0.22)',
      accent: '#D8724E',
      terminalBg: 'rgba(244, 241, 234, 0.04)',
      terminalBorder: 'rgba(244, 241, 234, 0.12)',
    },
    records: [
      {
        indexTag: 'REEYO · 防幻觉 SaaS',
        heading: 'Go 1.27 + big.Rat 精确验算与 AST 权限锁死',
        body: '在线运行于 tkpanel.exonflow.com 的多店铺经营 SaaS（M1–M7 七大模块 + 23 项 OKR 自动核算）：单仓库双进程（cmd/api + cmd/worker）配合 OpenAPI 0.33 + sqlc 强契约；飞书 OAuth 与 permission.Scope 贯穿 SQL 并以 Go AST 静态测试锁死特权边界；所有 LLM 归因经 math/big.Rat 逐数验算，校验失败无缝降级确定性 LMDI 拆解，数据严格区分真实 0 / 缺失 / 未接入三态，配套云库 + S3 age 加密 + NAS 三副本灾备恢复演练。',
        metrics: [
          { value: 'big.Rat', label: '有理数逐数验算防编数' },
          { value: 'M1–M7', label: '七大经营模块与 23 KR' },
          { value: 'Go AST', label: '静态测试锁死 SQL 权限' },
        ],
        illustration: '/illustrations/manif-01.webp',
        illustrationAlt: 'REEYO 经营工作台',
      },
      {
        indexTag: 'Miutenn · 跨境增长',
        heading: '本地毫秒库 × 韩国执行节点 × Meta API v25',
        body: '在线运行于 miutenn.exonflow.com 的海外增长与广告赛马工作台：Node 22 边缘网关直连本地 PostgreSQL 17（<5ms 直读）并调度韩国海外执行节点（systemd + 7 条巡航 Cron），全面打通 Meta Graph & Marketing API v25.0（10/10 端点探活）与飞书 6 张多维表格双向互通；支持 $10–$100 广告组直连调预算赛马、4 素材并排裁决以及 41 条 Google Drive 视频自动顺延 14 天排期与 07:00 FB/IG 双发。',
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
        heading: 'DoudouAI 8 微服务集群、AI 视频编译与飞书知识官',
        body: '后端重架构三连发：DoudouAI 以 Go + Gin + gRPC-Gateway + Consul + RabbitMQ + Wire + OpenTelemetry 按 DDD 拆分 Gateway、Auth、User、Entitlement、Billing、Creation、Flow 与 gRPC Stream EventBus 8 大微服务；TK AI 视频平台（Go + Asynq + S3 + Kling）由 LLM 编译 4–6 Shot DSL 强校验并落盘回调幂等、死信定位与成本看板；飞书 AI 知识官（Go 1.23 + Next.js）提供多租户 Wiki 质量体检与可追溯问答。',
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
        heading: 'Swift 蓝牙端侧转写、CDP 真实浏览器 VOC 与 17+ Skills',
        body: '把一线高频工程摩擦打磨成可持续复用的生产力底座：用 Swift 5.10 + CoreBluetooth + 纯内存 whisper.cpp 开源 macOS 硬件语音键「豆桥 BeanBridge」（Apache-2.0，49 Swift + 16 Python 自动化测试），直连 Codex / 豆包；以 CDP 驱动本机真实 Chrome 打造小红书话题 VOC 采集→清洗→语义聚类插件（xhs-ai-harness），无第三方 API 依赖；沉淀 17+ 渐进披露生产 Skills 与 StillCast 6 平台视频发布中枢。',
        metrics: [
          { value: '65', unit: '项', label: '豆桥 Swift/Py 自动化测试' },
          { value: 'CDP', label: '本机真实 Chrome VOC 聚类' },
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
        '工具链资产：豆桥 Apache-2.0（65 测试）· xhs-ai-harness CDP VOC · 17+ 生产级 Agent Skills',
      ],
      deliverables: [
        '邮箱：suplin00001@gmail.com · GitHub：github.com/sup-lh',
        '完整履历：数智玄策（2026.02–至今）· 知墨觉醒 AI（2025.01–2026.01）· 广州商学院本科（2025.06）',
        '合作方向：AI 应用架构师 · FDE / 企业 AI 交付负责人 · 0→1 技术合伙',
      ],
    },
  },
] as const
