export interface RecordMetric {
  value: string
  prefix?: string
  unit?: string
  label: string
}

export interface EditorialRecord {
  indexTag: string
  heading: string
  body: string
  metrics: [RecordMetric, RecordMetric, RecordMetric]
  illustration: string
  illustrationAlt: string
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
  /** Authentic engineering trace (100% factual, shown only in detail masthead) */
  traceCmd: string
  traceLines: [string, string]
  heroFigures: [RecordMetric, RecordMetric, RecordMetric]
  /** Six curated archival paper worlds */
  theme: {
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
  records: [EditorialRecord, EditorialRecord, EditorialRecord, EditorialRecord]
  specs: {
    architecture: string[]
    metrics: string[]
    deliverables: string[]
  }
}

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
    heroPlateAlt: '手绘插画：双手释放并接住穿过校验圆环的陶土圆球，象征标准交付与质量门禁',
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
        illustrationAlt: '编辑体插画：敞开的索引盒中整齐排列三枚陶土色卡片，象征标准复刻套件',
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
        illustrationAlt: '编辑体插画：上方之手释球穿过校验圆环落入下方接应之手，象征派单质量门禁',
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
        illustrationAlt: '编辑体插画：翻开的实战手册与钢笔由陶土书签连成闭环，象征数字同事协同',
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
        illustrationAlt: '编辑体插画：沉稳叠放的三枚鹅卵石旁萌出嫩芽，象征团队与老客盘复利增长',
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
    id: 'enterprise-private-ai',
    index: '02',
    roman: 'II',
    code: 'NOTE.02',
    englishTitle: 'Enterprise Systems',
    title: '企业内网与业务工作台',
    subtitle: 'Private Deployment & Workbenches',
    oneLiner:
      '面对内网隔离、跨生态审批和只读红线，交付澎尼、广联智通、财税套件，以及 Reeyo 与 Miutenn 两套确定性业务工作台。',
    longDescription:
      '生产环境从来不是空白画布，而是内网隔离、钉钉与飞书并行、以及绝不能写脏的 ERP/SAP 账本。这一章记下几类典型交付：澎尼内网 Docker Dify、广联智通 500+ 人跨生态审批与只读对账、1 小时多模态财税复刻套件，以及带 big.Rat 核算与 Meta API v25.0 赛马中控的两套业务工作台。',
    heroPlate: '/illustrations/priv-01.webp',
    heroPlateAlt: '手绘插画：静谧拱门内悬着一盏暖灯，象征安全隔离的企业内网部署',
    heroPlateCaption: 'PLATE 02',
    traceCmd: 'deploy --mode air-gapped --sap-policy read-only',
    traceLines: [
      '✓ pengni docker dify: 146 mau (peak 156) · gl.inet: 616 suite mau',
      '● reeyo big.rat workbench · miutenn meta api v25.0 10/10 pass',
    ],
    heroFigures: [
      { value: '156', label: '澎尼内网 AI 峰值月活' },
      { value: '616', label: '广联智通跨生态月活' },
      { value: '10/10', label: 'Meta API v25.0 绿灯' },
    ],
    theme: {
      isDark: true,
      bg: '#191820',
      bgSubtle: '#22202B',
      paperWash:
        'radial-gradient(circle at 76% 44%, rgba(223, 148, 112, 0.11) 0%, rgba(44, 41, 56, 0.35) 44%, transparent 72%)',
      text: '#F2EFE6',
      body: 'rgba(242, 239, 230, 0.78)',
      muted: 'rgba(242, 239, 230, 0.52)',
      rule: 'rgba(242, 239, 230, 0.13)',
      ruleStrong: 'rgba(242, 239, 230, 0.24)',
      accent: '#DF9470',
      terminalBg: 'rgba(242, 239, 230, 0.045)',
      terminalBorder: 'rgba(242, 239, 230, 0.12)',
    },
    records: [
      {
        indexTag: 'P0 · 内网隔离',
        heading: '澎尼科技内网 Dify 与异步审批',
        body: '纯云端工作流排队慢、Token 耗得快且进不去内网。重构为内网 Docker Dify + OpenAPI 接入豆包工作伙伴 + 长连接异步 PDF 审批，只在关键节点调用 AI，后续补齐报关预制单机器人。',
        metrics: [
          { value: '146', label: 'AI 月活（峰值 156）' },
          { value: '68.43', unit: '%', label: '内网场景消耗率' },
          { value: 'Docker', label: '内网部署 + 异步审批' },
        ],
        illustration: '/illustrations/priv-01.webp',
        illustrationAlt: '编辑体插画：静谧拱门内悬着暖灯，象征安全隔离的内网私域部署',
      },
      {
        indexTag: 'P1 · 跨生态协同',
        heading: '广联智通跨端审批与只读对账',
        body: '放弃不稳定的页面嵌入，改用「飞书统一入口 + 双端自建应用 + Python 中转同步」打通 500+ 人钉钉与飞书审批；配套 IT 自助工单与电商-SAP 对账助手，代码层严禁任何写回 ERP。',
        metrics: [
          { value: '616', label: '套件月活（AI 月活 83）' },
          { value: '500+', unit: '人', label: '钉钉-飞书双向审批' },
          { value: 'Read-Only', label: '代码层禁写回 ERP' },
        ],
        illustration: '/illustrations/priv-02.webp',
        illustrationAlt: '编辑体插画：单孔拱桥连通两岸与日影，象征跨生态桥接与只读对账',
      },
      {
        indexTag: '多模态复刻套件',
        heading: '1 小时财税套件与莎诺迁移',
        body: '用原生多模态 AI 加发票查重池替代高成本 OCR，做成 1 小时复刻套件落地 5+ 企业（柯达尔 99.50%、什方 97.97%）；同步完成莎诺 199 张 WPS 表零损切换与 A888 审图返图 Skill。',
        metrics: [
          { value: '99.5', unit: '%', label: '柯达尔消耗率（什方 97.97%）' },
          { value: '199', unit: '张', label: '莎诺 WPS 表零损迁移' },
          { value: '2m49s', label: 'A888 返图端到端实测' },
        ],
        illustration: '/illustrations/priv-03.webp',
        illustrationAlt: '编辑体插画：极简沙漏细沙流落底舱，象征 1 小时复刻落地的高效套件',
      },
      {
        indexTag: '自研业务工作台',
        heading: 'Reeyo 与 Miutenn 业务工作台',
        body: '沉淀两套自研生产工作台：Reeyo（Go 1.27 + React 19 + big.Rat 确定性核算 + 行级权限，对齐领星与 TikTok 经营口径）；Miutenn（Node 22 + PG 17 + 韩国执行节点 + Meta API v25.0 10/10 绿灯），并落地翰林国际 100% 消耗 Tag 闭环。',
        metrics: [
          { value: '10/10', label: 'Meta API v25.0 实测绿灯' },
          { value: 'big.Rat', label: 'Reeyo 确定性财务核算' },
          { value: '100', unit: '%', label: '翰林国际 AI 消耗率' },
        ],
        illustration: '/illustrations/priv-04.webp',
        illustrationAlt: '编辑体插画：纸折帆船乘风掠过水波，象征跨境经营与海外增长工作台',
      },
    ],
    specs: {
      architecture: [
        '内网 Docker Dify + OpenAPI + 钉钉-飞书 Python 中转网关',
        'Reeyo：Go 1.27 + React 19 + PostgreSQL + big.Rat 确定性核算',
        'Miutenn：Node 22 + PG 17 + 韩国节点 7 Cron + Meta API v25.0',
      ],
      metrics: [
        '澎尼 AI 月活 146（峰值 156）/ 广联智通 616 套件月活',
        '柯达尔 99.50% / 什方 97.97% / 翰林 100% / A888 2m49s',
        'Meta Graph & Marketing API v25.0 10/10 接口实测绿灯',
      ],
      deliverables: [
        '1 小时原生多模态财税复刻套件（落地 5+ 企业）',
        'Reeyo 经营工作台（tkpanel.exonflow.com）与 Miutenn 增长台',
        'Miutenn 海外投流赛马开源手册（miutenn-social-playbook）',
      ],
    },
  },
  {
    id: 'smart-nib-matrix',
    index: '03',
    roman: 'III',
    code: 'NOTE.03',
    englishTitle: 'SaaS Matrix',
    title: '智能笔尖与五大中台',
    subtitle: '5 Live SaaS × 5 Shared Mid-Platforms',
    oneLiner:
      '3 人小团队一年上线 5 款独立域名 AI SaaS，沉淀 1.5 万+ 注册与 20W+/月 GMV，并用五大共享中台把上新压进 1 个月。',
    longDescription:
      '2025 年在知墨觉醒 AI 的 3 人核心团队里向 CTO 汇报，独立负责产品规划、分布式全栈与商业化闭环。一年内从 0 到 1 上线智能笔尖、超级图图、觉醒学院、笔尖数据与应用商城 5 款线上产品，把公共能力抽成五大中台与统一 SDK，让新站点研发周期从 3–4 个月缩短到 1 个月。',
    heroPlate: '/illustrations/saas-01.webp',
    heroPlateAlt: '手绘插画：钢笔尖轻悬于流线墨迹上方凝结一滴墨珠，象征智能笔尖写作引擎',
    heroPlateCaption: 'PLATE 03',
    traceCmd: 'midplatform status --sdk-reuse --sites 5',
    traceLines: [
      '✓ 5 live domains · springboot + nacos + rocketmq + openresty',
      '● 1.5w+ users · 20w+/mo gmv · launch cycle 3–4 mo → 1 mo',
    ],
    heroFigures: [
      { value: '1.5', unit: '万+', label: '注册用户与千级日活' },
      { value: '20W+', unit: '/月', label: '智能笔尖主营收 GMV' },
      { value: '5×5', label: '5 款产品 × 5 大中台' },
    ],
    theme: {
      isDark: false,
      bg: '#E6ECF2',
      bgSubtle: '#DCE5EE',
      paperWash:
        'radial-gradient(circle at 76% 44%, rgba(78, 119, 172, 0.11) 0%, rgba(214, 225, 238, 0.5) 46%, transparent 74%)',
      text: '#182334',
      body: '#415067',
      muted: '#697A92',
      rule: 'rgba(24, 35, 52, 0.11)',
      ruleStrong: 'rgba(24, 35, 52, 0.20)',
      accent: '#426B9E',
      terminalBg: 'rgba(24, 35, 52, 0.04)',
      terminalBorder: 'rgba(24, 35, 52, 0.11)',
    },
    records: [
      {
        indexTag: '主营收产品',
        heading: '智能笔尖图文生产与商业闭环',
        body: '打通「选题 → 写作 → 配图 → 排版 → 多平台分发」，单篇图文成稿压进 1 分钟；独立完成多平台账号、会员订阅、风格商城、优惠券与成就体系，沉淀 1.5 万+ 注册与 20W+/月主营收。',
        metrics: [
          { value: '1.5', unit: '万+', label: 'aibijian.com 注册用户' },
          { value: '20W+', unit: '/月', label: '主营收月 GMV' },
          { prefix: '<', value: '1', unit: '分钟', label: '单篇图文全流程成稿' },
        ],
        illustration: '/illustrations/saas-01.webp',
        illustrationAlt: '编辑体插画：钢笔尖轻悬于流线墨迹上方凝结墨珠，象征智能笔尖引擎',
      },
      {
        indexTag: '多站点矩阵',
        heading: '同期 0→1 上线五款线上产品',
        body: '先后交付超级图图（异步绘图排程与版权校验）、觉醒学院（课程与留存）、笔尖数据（跨平台媒体数据中心）及应用商城（businessId 多租户多店铺平台），五站共享一套底层账务与账号。',
        metrics: [
          { value: '5', unit: '款', label: '独立域名 AI SaaS' },
          { value: '3', unit: '人', label: '核心团队全栈交付' },
          { value: 'Multi', label: 'businessId 多店铺' },
        ],
        illustration: '/illustrations/saas-02.webp',
        illustrationAlt: '编辑体插画：五座高低错落的极简屋顶沿基线排布，象征五款产品矩阵',
      },
      {
        indexTag: '中台抽离复用',
        heading: '五大共享中台与 100% SDK 复用',
        body: '把重复轮子抽成用户中心、支付中心、数据中心、SSO 单点登录（JWE 跨 5 站令牌）与创作中心五大中台，核心 SDK 跨站 100% 复用，新平台研发上线周期从 3–4 个月压至 1 个月。',
        metrics: [
          { value: '5', unit: '中台', label: '五大基础共享中台' },
          { value: '100', unit: '%', label: 'SDK 跨站复用' },
          { value: '1', unit: '个月', label: '新平台上新周期' },
        ],
        illustration: '/illustrations/saas-03.webp',
        illustrationAlt: '编辑体插画：五根立柱稳托水平横梁与底座，象征五大共享中台底座',
      },
      {
        indexTag: '账务与 AI 网关',
        heading: '三级计费状态机与中心化网关',
        body: '设计「平台币 + 会员 + 应用积分」三级计费与严格支付状态机，对齐订单与分销账务；中心化创作网关统一多模型密钥与成本监控，对外开放 B 端 APIKey，由 SpringBoot + Nacos + RocketMQ + OpenResty 支撑 3 人运维。',
        metrics: [
          { value: '3', unit: '级', label: '平台币/会员/积分' },
          { value: 'APIKey', label: '对外 B 端网关' },
          { value: 'JWE', label: '跨 5 站单点令牌' },
        ],
        illustration: '/illustrations/saas-04.webp',
        illustrationAlt: '编辑体插画：三层同心圆环与阶梯圆盘稳居一体，象征三级计费与网关',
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
    id: 'rag-multi-agent',
    index: '04',
    roman: 'IV',
    code: 'NOTE.04',
    englishTitle: 'RAG & Multi-Agent',
    title: 'RAG 演进与多智能体',
    subtitle: 'Architecture Trade-offs & Multi-Agent',
    oneLiner:
      '敢把亲手写完的 Go+pgvector 退回零运维飞书空间，也用硬红线熔断和四角色圆桌盲审把跨境选品压进 15 分钟。',
    longDescription:
      '这一章记两条技术主线的真实取舍。白鹿会缺少专职 IT，我停掉独立写完的 Go + pgvector 全栈站，迁回零运维飞书知识空间，再针对原图与小程序边界做轻量混合桥接；跨境选品与生图项目里，则用硬红线熔断、五段流水线、四角色盲审和离线盲测替代 4 万字长 Prompt。',
    heroPlate: '/illustrations/rag-01.webp',
    heroPlateAlt: '手绘插画：层叠三重山峦与蜿蜒山径迎向红日，象征 RAG 三代演进',
    heroPlateCaption: 'PLATE 04',
    traceCmd: 'eval-suite --pipeline roundtable-4role --blind-cases 10',
    traceLines: [
      '✓ bailu-rag V1(go+pgvector) → V2(zero-ops) → V3(mcp hybrid)',
      '● selection accuracy 30% → 60% · haixing 2–3h → 10–15m',
    ],
    heroFigures: [
      { value: 'V1→V3', label: '白鹿会 RAG 三代取舍' },
      { value: '30→60', unit: '%', label: '一方蔚离线盲测准确率' },
      { value: '12', unit: '项', label: '内部研究院双审课题' },
    ],
    theme: {
      isDark: false,
      bg: '#F6EDE4',
      bgSubtle: '#EDE1D5',
      paperWash:
        'radial-gradient(circle at 76% 44%, rgba(198, 102, 66, 0.10) 0%, rgba(235, 218, 200, 0.45) 45%, transparent 74%)',
      text: '#1E1916',
      body: '#51463F',
      muted: '#817369',
      rule: 'rgba(30, 25, 22, 0.11)',
      ruleStrong: 'rgba(30, 25, 22, 0.20)',
      accent: '#C66642',
      terminalBg: 'rgba(30, 25, 22, 0.04)',
      terminalBorder: 'rgba(30, 25, 22, 0.11)',
    },
    records: [
      {
        indexTag: '三代架构取舍',
        heading: '白鹿会 RAG 三代演进与毛利 BI',
        body: 'V1 用 Go 1.25 (Gin) + pgvector + Redis + Next.js 独立交付 ai.bailuclub.com，含双协程检索、Rerank 门控与 PDF 命题切片。V2 因客户无专职 IT，果断迁回零运维飞书空间 + 三轨路由；V3 规划单库复用 + MCP 桥接补齐小程序边界。',
        metrics: [
          { value: 'V1→V3', label: '自研退回零运维再桥接' },
          { value: 'Go+PG', label: 'V1 独立上线全栈站' },
          { value: '3', unit: '轨', label: '意图路由与防注入熔断' },
        ],
        illustration: '/illustrations/rag-01.webp',
        illustrationAlt: '编辑体插画：层叠三重山峦与蜿蜒山径迎向红日，象征 RAG 三代架构演进',
      },
      {
        indexTag: '硬红线与盲测',
        heading: '一方蔚选品体系与硬红线熔断',
        body: '早期直接让模型下结论误判率偏高。从 v0 迭代到 v4.2，把认证与侵权做成前置硬红线熔断，再叠加 10 组离线盲测与属性占位矩阵，判断成功率翻倍至 60%，移交客户 6–10 人研发团队。',
        metrics: [
          { value: '30→60', unit: '%', label: '10 组离线盲测准确率' },
          { value: '9', unit: '品类', label: '覆盖英国站核心类目' },
          { value: '6–10', unit: '人', label: '顺利移交客户研发' },
        ],
        illustration: '/illustrations/rag-02.webp',
        illustrationAlt: '编辑体插画：古典双盘天平稳衡托举圆球，象征硬规则校准与离线盲测',
      },
      {
        indexTag: '圆桌盲审与生图',
        heading: '氦星圆桌盲审与云泽白盒生图',
        body: '帮氦星把 4 万字 Prompt 拆成五段流水线、多维表状态中枢和四角色 AI 圆桌盲审，选品耗时从 2–3 小时压进 10–15 分钟。帮云泽 Beelink 设立白底主图止损阀，生图调优从 2 周缩至 2 天，RPA 采数精度 95%+。',
        metrics: [
          { value: '10–15', unit: 'm', label: '选品耗时（原 2–3 小时）' },
          { value: '2', unit: '天', label: '生图调优（原 2 周）' },
          { value: '95', unit: '%+', label: 'Python 浏览器 RPA 精度' },
        ],
        illustration: '/illustrations/rag-03.webp',
        illustrationAlt: '编辑体插画：俯视圆桌四椅环绕陶土焦点，象征四角色 AI 圆桌盲审',
      },
      {
        indexTag: '内部工程底座',
        heading: 'AI 方案研究院与 12 项双审课题',
        body: '从 0 发起内部 AI 方案研究院并定下「业务 + 技术双审上架」机制，作为主 R 发布 12 项课题，覆盖 Browser Harness 本机闭环、Skill 调用溯源 Hook 台账与 Codex 多智能体架构。',
        metrics: [
          { value: '12', unit: '项', label: '双审上架工程课题' },
          { value: 'CDP', label: 'Browser Harness 闭环' },
          { value: 'Hook', label: 'Skill 调用溯源台账' },
        ],
        illustration: '/illustrations/rag-04.webp',
        illustrationAlt: '编辑体插画：三脚架上的望远镜遥望新月与星辰，象征内部研究院探索',
      },
    ],
    specs: {
      architecture: [
        'Go 1.25 (Gin) + PostgreSQL (pgvector) + Redis + Next.js',
        '三轨意图路由 + 元数据防注入熔断 + MCP / OpenAPI 桥接',
        '五段流水线 + 四角色 AI 圆桌盲审 + Browser Harness / Hook 溯源',
      ],
      metrics: [
        '一方蔚选品判断成功率 30% → 60%（10 组盲测验证）',
        '氦星选品 2–3h → 10–15m / 竞品分析 3–4h → 38m',
        '云泽生图调优 2 周 → 2 天 / RPA 采数 95%+ / 研究院 12 项课题',
      ],
      deliverables: [
        '白鹿会 RAG 三代方案与电商学院毛利 BI 看板',
        '一方蔚 v4.2 选品体系（已移交 6–10 人研发）',
        '研究院 12 项已发布工程课题与 Hook 溯源台账',
      ],
    },
  },
  {
    id: 'independent-craft',
    index: '05',
    roman: 'V',
    code: 'NOTE.05',
    englishTitle: 'Independent Craft',
    title: '独立造物与开源工具',
    subtitle: 'Hardware · Agent Skills · Open Source',
    oneLiner:
      '业务之外的亲手造物：macOS 录音豆硬件桥接、17+ 个人 Agent Skills 与审美总库、开源工具和跨学科多模态科研。',
    longDescription:
      '很多真正好用的工程直觉，来自下班后的亲手实验。这一章收录四件离开客户需求清单后自己做出来的东西：把安克 AI 录音豆接进 macOS 的豆桥 BeanBridge、沉淀 31 套界面范式的 Agent Skills 体系、对外公开的工程系统与备案手册，以及一套视频加三轴加速度计的鹅群双模态科研框架。',
    heroPlate: '/illustrations/chron-01.webp',
    heroPlateAlt: '手绘插画：古典指针罗盘稳稳指向北方，象征独立探索与工程方向感',
    heroPlateCaption: 'PLATE 05',
    traceCmd: 'ls ~/Projects/{beanbridge,agent-skills,salesup,goose-multimodal}',
    traceLines: [
      '✓ beanbridge (swift 5.10 + whisper.cpp · 65 tests · apache-2.0)',
      '● 17+ agent skills · 31 ui-vault systems · salesup · goose-imu',
    ],
    heroFigures: [
      { value: '65', unit: '项', label: 'BeanBridge 端到端测试' },
      { value: '31', unit: '套', label: 'ui-vault 审美设计总库' },
      { value: '17+', label: '自研生产级 Agent Skills' },
    ],
    theme: {
      isDark: false,
      bg: '#EEF2E8',
      bgSubtle: '#E3EAE0',
      paperWash:
        'radial-gradient(circle at 76% 44%, rgba(86, 115, 75, 0.10) 0%, rgba(220, 230, 212, 0.45) 46%, transparent 74%)',
      text: '#191D17',
      body: '#434C3E',
      muted: '#6E7A67',
      rule: 'rgba(25, 29, 23, 0.11)',
      ruleStrong: 'rgba(25, 29, 23, 0.20)',
      accent: '#56734B',
      terminalBg: 'rgba(25, 29, 23, 0.04)',
      terminalBorder: 'rgba(25, 29, 23, 0.11)',
    },
    records: [
      {
        indexTag: 'macOS 硬件桥接',
        heading: '豆桥 BeanBridge 随身语音键',
        body: '把安克 AI 录音豆（soundcore Work D3200）接入 Mac，按一下说话、本地 whisper.cpp 实时预览、再按投递给 Codex、豆包或 Paseo。用 Swift 5.10 独立编写蓝牙状态机与桌面工作台，开源于 Apache-2.0。',
        metrics: [
          { value: 'Swift', label: 'macOS 14+ 原生客户端' },
          { value: '65', unit: '项', label: '49 Swift + 16 Python 测试' },
          { value: 'Local', label: 'whisper.cpp 本地实时转写' },
        ],
        illustration: '/illustrations/chron-01.webp',
        illustrationAlt: '编辑体插画：古典指针罗盘稳稳指向北方，象征顺手精准的随身硬件交互',
      },
      {
        indexTag: '审美与 Agent Skills',
        heading: '17+ Agent Skills 与 31 套界面总库',
        body: '把审美判断与交付工作流沉淀为跨客户端 Skill 体系：涵盖 aesthetic-doctrine、still、swiss-paper-editorial、video-make 与 ui-vault（索引 31 套自研与复刻 UI 系统），配套 StillCast 本地多平台视频发布中枢。',
        metrics: [
          { value: '17+', label: '渐进披露生产级 Skills' },
          { value: '31', unit: '套', label: 'ui-vault 界面范式与源码' },
          { value: '3', unit: '端', label: 'StillCast 多平台内容路由' },
        ],
        illustration: '/illustrations/chron-02.webp',
        illustrationAlt: '编辑体插画：陶盆中挺拔舒展的幼苗三叶，象征持续生长的个人工具体系',
      },
      {
        indexTag: '公开项目与手册',
        heading: 'SalesUp 与企业工程实操手册',
        body: '开源销售新人培养系统 salesup（React + NestJS + PostgreSQL + MinIO），覆盖闯关任务、课程题库与转正答辩；同时整理公开《中国企业双备案全链路手册》与《Miutenn 海外投流赛马手册》，把容易踩坑的流程写成一步步可照做的文档。',
        metrics: [
          { value: 'OSS', label: 'github.com/sup-lh/salesup' },
          { value: '7', unit: '步', label: 'ICP + 公安双备案红线手册' },
          { value: 'Full', label: '前后端契约与 Docker 编排' },
        ],
        illustration: '/illustrations/chron-03.webp',
        illustrationAlt: '编辑体插画：插着铅笔与直尺的陶器笔筒静立在手账旁，象征手工打磨开源工程',
      },
      {
        indexTag: '多模态科研工程',
        heading: '马冈鹅双模态活跃度分析框架',
        body: '把视觉与传感工程带进精准畜牧研究：融合顶部多段视频（YOLO + 双色颈环 + ByteTrack 轨迹投票）与翼下三轴加速度计（IMU / ODBA / VeDBA），解决跨天 ID 断裂与夜间遮挡，用熵权法量化 7×24h 个体活跃度。',
        metrics: [
          { value: '7×24h', label: '视频 + 翼下 IMU 互补监测' },
          { value: 'YOLO', label: '双色颈环 + ByteTrack 追踪' },
          { value: 'IAS', label: '多维熵权综合活跃度量化' },
        ],
        illustration: '/illustrations/chron-04.webp',
        illustrationAlt: '编辑体插画：折叠展开的建筑图纸扇页，象征严谨可复现的多模态科研管线',
      },
    ],
    specs: {
      architecture: [
        'BeanBridge：Swift 5.10 + macOS BLE 状态机 + whisper.cpp',
        'Agent Skills：SKILL.md 渐进式披露 + ui-vault 索引 + StillCast',
        'Research & OSS：NestJS / MinIO + YOLO / ByteTrack / IMU 同步校准',
      ],
      metrics: [
        'BeanBridge 49 Swift + 16 Python 自动化测试（Apache-2.0）',
        '17+ 自研生产级 Agent Skills · 31 套 ui-vault 界面范式',
        '2 家公司 25 项一线交付 + 4 项跨领域独立造物工程',
      ],
      deliverables: [
        'BeanBridge 随身语音工作台 & StillCast 发布中枢',
        'github.com/sup-lh/salesup & 双备案 / 海外投流开源手册',
        'goose-multimodal-activity 可复现科研仓库与组会留痕',
      ],
    },
  },
  {
    id: 'builder-manifesto',
    index: '06',
    roman: 'VI',
    code: 'NOTE.06',
    englishTitle: 'Restraint & Contact',
    title: '工程克制与联络',
    subtitle: 'Four Principles · GitHub · Contact',
    oneLiner:
      '常驻深圳，关注 AI 应用架构、Agent 工程化、企业落地负责人与 0→1 技术合伙机会，欢迎交流。',
    longDescription:
      '横跨 3 人 C 端 SaaS、142 家 B 端企业交付和个人开源造物之后，技术判断越来越简单：先看对方能不能运维，再决定写多少代码；涉及钱和账本的地方永远用确定性规则锁死；跑通一次的交付顺手抽成资产。这一章收尾这四条习惯和公开联络方式。',
    heroPlate: '/illustrations/manif-01.webp',
    heroPlateAlt: '手绘插画：园艺修枝剪静卧于留存主叶的枝条旁，象征克制减法与架构判断',
    heroPlateCaption: 'PLATE 06',
    traceCmd: 'whoami --focus ai-systems --mode production',
    traceLines: [
      '✓ stack: go · java · typescript · python · swift · multi-agent',
      '● contact: suplin00001@gmail.com · github.com/sup-lh',
    ],
    heroFigures: [
      { value: '04', unit: '条', label: '一线沉淀的工程习惯' },
      { value: '深圳', label: '常驻 · 支持现场或远程' },
      { value: '17+', label: '沉淀的工程 Agent Skills' },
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
        indexTag: '架构取舍',
        heading: '先算运维账，再写第一行代码',
        body: '不为炫技而自研。白鹿会缺少专职 IT，我就停掉亲手写完的 Go + pgvector 服务迁回零运维飞书空间；澎尼遇到内网隔离与云端延迟，就果断沉到内网 Docker Dify，让方案对齐团队真实承载力。',
        metrics: [
          { value: '零运维', label: '白鹿会主动退回生态' },
          { value: '内网', label: '澎尼下沉 Docker 容器' },
          { value: '承载力', label: '方案始终对齐组织实际' },
        ],
        illustration: '/illustrations/manif-01.webp',
        illustrationAlt: '编辑体插画：园艺修枝剪静卧于清雅枝条旁，象征克制减法与取舍',
      },
      {
        indexTag: '确定性边界',
        heading: '用确定性规则，护住模型边界',
        body: '把大模型留在最擅长的一步。广联智通 SAP 对账在网关层严禁写回，Reeyo 经营账用 big.Rat 精确核算；一方蔚前置认证与侵权硬红线，氦星用四角色盲审与 Hook 台账守住每一步输出。',
        metrics: [
          { value: '只读', label: 'SAP 网关严禁写回' },
          { value: 'big.Rat', label: '经营财务零幻觉核算' },
          { value: 'Hook', label: '调用溯源定位链路' },
        ],
        illustration: '/illustrations/manif-02.webp',
        illustrationAlt: '编辑体插画：建筑直角三角尺稳稳框住圆盘，象征确定性工程边界',
      },
      {
        indexTag: '资产复利',
        heading: '一次交付跑通，顺手抽成资产',
        body: '救一次火只帮眼前一个客户。跑通之后顺手抽成资产：58 套复刻套件、91.8% 有效率的派单智能体、知墨五大中台 SDK、以及 17+ 个人 Agent Skills，让下一次起手比上一次更稳。',
        metrics: [
          { value: '58', unit: '套', label: '高频交付标准复刻套件' },
          { value: '100', unit: '%', label: '五大中台 SDK 跨站复用' },
          { value: '17+', label: '持续复用的 Agent Skills' },
        ],
        illustration: '/illustrations/manif-03.webp',
        illustrationAlt: '编辑体插画：木柄印章旁印出工整圆印，象征把单次交付抽成可复刻资产',
      },
      {
        indexTag: '双轨可读',
        heading: '给人读的叙事，给 Agent 读的档案',
        body: '习惯把代码、交互和文档一起收口。每个生产系统从立项到交付都保留清晰的架构边界、验证基线与结构化归档，既让协作者一眼看懂，也让 AI 编程代理无缝接手继续演进。',
        metrics: [
          { value: 'Notes', label: '六章工程叙事展厅' },
          { value: 'Skills', label: '17+ 代理协作工作流' },
          { value: 'GitHub', label: '公开源码与实战手册' },
        ],
        illustration: '/illustrations/manif-04.webp',
        illustrationAlt: '编辑体插画：平摊书页与几何晶体并置地平线下，象征人机双轨阅读',
      },
    ],
    specs: {
      architecture: [
        '后端与数据：Go (Gin)、Java (SpringBoot)、PostgreSQL/pgvector、Redis、Nacos、RocketMQ',
        'AI 与自动化：Multi-Agent、Rerank、Dify、飞书 Tag、Skill/MCP、Hook 溯源、Browser RPA',
        '前端与客户端：TypeScript、React 19 / Next.js / Vue3、Motion、Swift 5.10、OpenResty、Docker',
      ],
      metrics: [
        '常驻深圳 · 支持远程或现场技术交流',
        '所有项目案例与数字均与本地源码及一线交付实录一致',
        '开源与个人工程持续更新于 github.com/sup-lh',
      ],
      deliverables: [
        '邮箱：suplin00001@gmail.com',
        'GitHub：github.com/sup-lh',
        '方向：AI 应用架构 · Agent 工程 · 企业落地 · 0→1 技术合伙',
      ],
    },
  },
] as const
