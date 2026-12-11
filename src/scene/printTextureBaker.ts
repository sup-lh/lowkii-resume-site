import * as THREE from 'three'
import type { FieldPadMeta } from '../../spec/scene-contract'

export interface CoverPbrSet {
  map: THREE.CanvasTexture
  bumpMap: THREE.CanvasTexture
  roughnessMap: THREE.CanvasTexture
  metalnessMap: THREE.CanvasTexture
}

export interface ClothPbrSet {
  map: THREE.CanvasTexture
  bumpMap: THREE.CanvasTexture
  roughnessMap: THREE.CanvasTexture
}

interface SheetContentSpec {
  chLabel: string
  tag: string
  title: string
  bigStat: string
  statSub: string
  points: [string, string, string]
  before: string
  after: string
  memoQuote: string
}

const SHEET_DATA: Record<string, SheetContentSpec[]> = {
  'fde-engine': [
    {
      chLabel: 'CH.01',
      tag: '交付资产库',
      title: '把一线方案拆成标准复刻套件',
      bigStat: '137',
      statSub: 'FFCC 案例 · 58 套复刻弹药 · 61 份方案',
      points: [
        '01  主导 FFCC 案例中心扩充至 137 项（个人直接署名 39 项）',
        '02  提炼 58 套标准套件：13 套 10 分钟演示、37 套 1–2 天部署',
        '03  用自研方案 Skill 批量产出 61 份对客方案，拉齐团队基线',
      ],
      before: '每次进场从零写方案，新人和实习生交付质量波动大',
      after: '案例库 + 58 套标准弹药 + 统一方案模板，新人按图复刻',
      memoQuote: '跑通一次不算完，拆成演示和部署套件才算沉淀。',
    },
    {
      chLabel: 'CH.02',
      tag: '售前自动派单',
      title: '三维打分与自动拉群派单',
      bigStat: '91.8%',
      statSub: '官方有效服务留痕 168 / 183 · ≥50 分自动拉群',
      points: [
        '01  销售建单先走两阶段质量审核，缺少关键字段一次退回补齐',
        '02  按企业体量、AI 痛点和交付窗口对全量案例粗筛精排',
        '03  三维画像评分 ≥50 分自动拉群派给对应 FDE，并用卡片留痕',
      ],
      before: '售前在多个群里口头喊人，高潜客户响应慢、记录分散',
      after: '派单智能体接入全销售组织，有效服务留痕率达到 91.8%',
      memoQuote: '把建单缺项拦截在派单前，能省掉后面大量反复沟通。',
    },
    {
      chLabel: 'CH.03',
      tag: 'Tag 数字同事',
      title: '用 Lowkii / Lulon 辅助日常督办',
      bigStat: '1.2W',
      statSub: '《Tag 能力全景与实战》全公司必修教材与大会主讲',
      points: [
        '01  搭建 Lowkii 数字同事自动扫会议纪要，私聊催办工作坊事项',
        '02  搭建 Lulon 数字同事跟进新人认证进度和任务卡点',
        '03  用 Action Tag 联动本地 Codex/Claude，补足本地深度执行',
      ],
      before: '广深 9 人团队和多场工作坊筹备全靠主管人工逐个盯群',
      after: '日常催办和新人巡检交给数字同事，实战经验整理成全员课',
      memoQuote: '飞书里做协作调度，复杂代码和资料整理交给本地 Codex 跑。',
    },
    {
      chLabel: 'CH.04',
      tag: '团队与老客盘',
      title: '广深 9 人梯队与 142 家服务盘',
      bigStat: '1 → 9',
      statSub: '带教 11 人 11/11 认证 · 866 万 ARR · NDR 106.65%',
      points: [
        '01  以实习生为主力从 1 人扩编至广深 9 人在岗，全员通过官方认证',
        '02  独立制定 6 个月实习与试用期双轨量化考核 SOP，负责一面与答辩',
        '03  统筹 142 家老客盘，45 家 AI 达标，48 家进入豆包付费',
      ],
      before: '实习生扩编期缺少明确标准，容易变成纯人力堆砌',
      after: '双轨考核同时看一线交付和案例反哺，Q4 实际 NDR 106.65%',
      memoQuote: '实习生只要给清考核口径和标准弹药，上手速度比预想快得多。',
    },
    {
      chLabel: 'CH.05',
      tag: '区域消耗数据',
      title: '区域 AI 日消耗与交付总览',
      bigStat: '+240%',
      statSub: '区域 AI 日消耗 8.8 万 → 30 万 · 累计 1,448 万+',
      points: [
        '01  团队与考核：广深 9 人在岗（11/11 认证）+ 双轨量化考核 SOP',
        '02  资产与工具：137 案例 / 58 弹药 / 61 方案 / 91.8% 派单率',
        '03  客户盘数据：142 家 / 866 万 ARR / 45 AI 达标 / 48 豆包付费',
      ],
      before: '单兵咨询做完一个客户就换下一个，消耗难持续',
      after: '区域日消耗从 8.8 万升至 30 万，累计消耗超 1,448 万点',
      memoQuote: '下一册记录几家具体客户的内网部署、ERP 对账和财税套件。',
    },
  ],
  'enterprise-private-ai': [
    {
      chLabel: 'CH.01',
      tag: '澎尼科技 P0',
      title: '内网 Docker Dify 与异步审批',
      bigStat: '156',
      statSub: 'AI 月活 146（峰值 156）· 消耗率 68.43%',
      points: [
        '01  原云端工作流排队慢、Token 贵，且无法触达企业内网系统',
        '02  改为内网 Docker 部署 Dify，经 OpenAPI 接入豆包工作伙伴',
        '03  用长连接异步跑 PDF 审批并上线报关预制单，仅关键节点调 AI',
      ],
      before: '纯云端工作流排队延迟高，内网业务单据进不去',
      after: '内网 Dify 接管编排与审批，跑出 156 峰值 AI 月活',
      memoQuote: '把大模型只留在最需要的解析节点，既省 Token 又快。',
    },
    {
      chLabel: 'CH.02',
      tag: '广联智通 P1',
      title: '钉钉飞书双向审批与 SAP 对账',
      bigStat: '616',
      statSub: 'GL.iNet 500+ 人 · 套件 MAU 616 · AI 月活 83',
      points: [
        '01  放弃脆弱的页面嵌入，改用飞书入口 + 双端应用 + Python 中转',
        '02  打通 500+ 人钉钉-飞书双向审批，并落地 4 步 IT 自助工单',
        '03  上线电商-SAP 只读对账助手，代码层严禁任何写回 ERP 操作',
      ],
      before: '钉钉和飞书审批割裂，电商与 SAP 对账靠人工反复核表',
      after: '双生态审批打通，只读对账助手在严守红线前提下稳定运行',
      memoQuote: '财务和 SAP 对账场景，绝不能开放写权限，只在网关放行只读视图。',
    },
    {
      chLabel: 'CH.03',
      tag: '1 小时财税套件',
      title: '原生多模态财税复刻 5+ 企业',
      bigStat: '99.5%',
      statSub: '柯达尔 99.50% · 什方 97.97% · 新引力 92.27%',
      points: [
        '01  权衡外采 OCR 成本和字段准确率，改用原生多模态 AI 解析票据',
        '02  配套发票查重池并封装为 1 小时标准复刻套件，落地 5+ 企业',
        '03  推动柯达尔 99.50%、什方智造 97.97%、两三事 85.55% 消耗率',
      ],
      before: '外采 OCR 采购成本高，各家企业票据版式差异大难复用',
      after: '原生多模态加查重池 1 小时即可复刻，多家客户跑至高消耗',
      memoQuote: '算清外采 OCR 账之后，原生多模态加查重池反而又准又便宜。',
    },
    {
      chLabel: 'CH.04',
      tag: '莎诺与精欧',
      title: '199 表零损迁移与 A888 审图',
      bigStat: '2m49s',
      statSub: '莎诺 199 表切换 + 62 人培训 · A888 返图实测耗时',
      points: [
        '01  在莎诺完成 199 张 WPS 报表零损迁移，并组织 62 人次上手培训',
        '02  交付 A888 商品图复盘返图协同 Skill，端到端实测 2 分 49 秒',
        '03  在精欧智造跑通跨部门新品协同与个人/部门 Tag 分级周报',
      ],
      before: '跨境服装返图审稿靠人工拉群核对，WPS 表分散难汇总',
      after: '199 表统一切换到飞书底座，审图返图缩进 3 分钟内',
      memoQuote: '先把 199 张底表无损迁稳，再上 AI 审图 Skill 业务才会真用。',
    },
    {
      chLabel: 'CH.05',
      tag: '翰林与 Miutenn',
      title: '94 项需求收敛与海外广告赛马',
      bigStat: '10/10',
      statSub: '翰林 100% 消耗 · Meta API v25.0 10/10 实测绿灯',
      points: [
        '01  翰林国际 4 部门 94 项需求收敛为业财、详情页预审、合规 3 条闭环',
        '02  为海外品牌 Miutenn 搭 4 表飞书控制面，连 Meta API v25.0',
        '03  落地 $10→$50 四素材赛马流程，手册开源于 github.com/sup-lh',
      ],
      before: '跨部门需求散乱难排期，海外投流素材测款靠手工盯后台',
      after: '翰林跑满 100% AI 消耗，Miutenn 接口 10/10 绿灯通过实测',
      memoQuote: '94 个零散想法不能照单全收，收敛成 3 条主链路才能真跑满消耗。',
    },
  ],
  'rag-multi-agent': [
    {
      chLabel: 'CH.01',
      tag: '白鹿会 RAG V1',
      title: 'Go + pgvector 独立全栈站上线',
      bigStat: 'V1',
      statSub: 'ai.bailuclub.com · Go (Gin) + pgvector + Next.js',
      points: [
        '01  独立完成 Go 后端与 Next.js 前端，落地查询改写与双协程检索',
        '02  结合 Rerank 阈值门控和 PDF 语义命题切片，降低乱答概率',
        '03  内置微信白名单和单设备互斥风控，直接服务社群付费会员',
      ],
      before: '社群海量历史资料散落各处，会员搜索找不到具体出处',
      after: '独立上线全栈 RAG 站，支持向量加联网检索与会员风控',
      memoQuote: 'PDF 切片先按语义命题切，再过 Rerank 门控，比定长硬切稳很多。',
    },
    {
      chLabel: 'CH.02',
      tag: '白鹿会 V2→V3',
      title: '主动退回零运维与混合桥接',
      bigStat: 'V2→V3',
      statSub: '飞书知识空间 + 三轨路由 · 电商学院全局毛利 BI',
      points: [
        '01  V2 看到客户没有专职 IT 运维，主动迁至飞书知识空间 + Aily',
        '02  设计三轨意图路由和元数据防注入熔断，同期交付电商学院 BI',
        '03  V3 定位原图检索与小程序登录态边界，规划单库 + MCP 桥接',
      ],
      before: '自研服务器对没有 IT 团队的客户来说，长期运维成本太高',
      after: '退回零运维底座释放服务器负担，并用混合桥接补齐图片和端侧边界',
      memoQuote: '客户缺专职 IT 时，停掉自己写的 Go 服务迁到零运维反而更负责。',
    },
    {
      chLabel: 'CH.03',
      tag: '一方蔚选品',
      title: '硬红线熔断与 10 组离线盲测',
      bigStat: '30→60%',
      statSub: 'v0→v4.2 迭代 · 覆盖英国站 9 品类 · 移交 6–10 人研发',
      points: [
        '01  v0 阶段让 AI 直接下选品结论，容易漏掉认证和侵权致命风险',
        '02  v4.2 收敛为认证/侵权硬红线熔断 + 10 组盲测 + 属性占位矩阵',
        '03  判断成功率从 30% 提到 60%，完成向 6–10 人客户研发团队移交',
      ],
      before: '让模型自由判断能否上架，误判率高且难以定位出错环节',
      after: '红线规则前置熔断，辅以离线盲测验收，选品准确率翻倍至 60%',
      memoQuote: '认证和侵权这种硬红线必须用规则先拦死，不让大模型自己猜。',
    },
    {
      chLabel: 'CH.04',
      tag: '氦星与云泽',
      title: '拆 4 万字 Prompt 与生图止损阀',
      bigStat: '10–15m',
      statSub: '氦星选品 2–3h→10–15m · 竞品 38m · 云泽 2 周→2 天',
      points: [
        '01  氦星把 4 万字巨型 Prompt 拆成五段流水线 + 多维表状态中枢',
        '02  引入四角色 AI 圆桌盲审，选品压到 10–15 分钟，竞品分析 38 分钟',
        '03  云泽 Beelink 加白底主图止损阀，调优从 2 周缩至 2 天，RPA 95%+',
      ],
      before: '4 万字提示词全塞给单模型严重失真，生图调优反复返工两周',
      after: '拆阶段加圆桌盲审稳住选品，物理硬约束把主图调优压进 2 天',
      memoQuote: '4 万字提示词硬塞必然丢指令，拆成五段再让四个角色互审才稳。',
    },
    {
      chLabel: 'CH.05',
      tag: 'AI 方案研究院',
      title: '内部研究院 12 项核心技术课题',
      bigStat: '12 项',
      statSub: '业务 + 技术双审上架 · 沉淀团队公共工程工具',
      points: [
        '01  作为核心主 R 发布 12 项已验证课题，形成内部技术社区',
        '02  涵盖 Skill + Browser Harness（CDP 驱动本机浏览器 VOC 闭环）',
        '03  沉淀 Hook 调用溯源台账、Codex 多智能体与双引擎执行方案',
      ],
      before: '高难技术踩坑分散在个人聊天记录里，团队换个项目重新踩一遍',
      after: '12 项经过双审验证的工程课题上架复用，直接支撑一线交付',
      memoQuote: 'Hook 调用溯源台账做出来后，Skill 哪一步调歪了一查就能定位。',
    },
  ],
  'smart-nib-matrix': [
    {
      chLabel: 'CH.01',
      tag: '主营收 SaaS',
      title: '智能笔尖 1 分钟图文生产闭环',
      bigStat: '20W+',
      statSub: '月均 GMV · 1.5 万+ 注册用户 · 千级日活',
      points: [
        '01  aibijian.com 打通选题、写作、配图、排版到多平台分发（<1 分钟）',
        '02  独立落地多平台账号管理、会员订阅、风格商城、优惠券与成就体系',
        '03  3 人核心团队扛起产品规划与全栈研发，跑出 20W+/月主营收',
      ],
      before: '创作者跨平台写稿配图排版耗时久，单点工具缺少付费留存',
      after: '单篇成稿压进 1 分钟，配合会员与风格商城稳定贡献月均 20W+ GMV',
      memoQuote: '3 个人做商业 SaaS，产品规划、前后端和运维都得自己把账算清楚。',
    },
    {
      chLabel: 'CH.02',
      tag: '5 款上线产品',
      title: '同期 0→1 上线 5 款矩阵产品',
      bigStat: '5 款',
      statSub: '智能笔尖 · 超级图图 · 觉醒学院 · 笔尖数据 · 应用商城',
      points: [
        '01  超级图图（tutu.aismrti.com）：提示编排、异步绘图与版权校验',
        '02  觉醒学院（jxxy.aismrti.com）& 笔尖数据（bijiandata.com）',
        '03  应用商城与平台中心（aiawaken.com）：单账号多店铺多应用上架',
      ],
      before: '单款工具受众有限，获客、数据选题与图像需求难以互相承接',
      after: '5 款独立域名产品共享账号与中台能力，形成内容与工具协同',
      memoQuote: '应用商城用 businessId 做了多租户隔离，单账号能挂多个店铺。',
    },
    {
      chLabel: 'CH.03',
      tag: '五大复用中台',
      title: '五大通用中台 100% SDK 复用',
      bigStat: '1 个月',
      statSub: '新业务平台上线周期从 3–4 个月压缩至 1 个月',
      points: [
        '01  用户中心 & SSO：businessId 多租户隔离 + JWE 跨 5 站统一令牌',
        '02  支付中心 & 数据中心：三级计费账务对齐 + 媒体与交易流水沉淀',
        '03  创作中心：统一多模型调度、Key 管控与成本监控',
      ],
      before: '每新开一个独立域名站点都要重写登录、支付和模型接口',
      after: '五大中台配合统一 SDK 100% 复用，新平台冷启动缩到 1 个月',
      memoQuote: '中台不用贪大，把登录、计费、数据和 AI 网关抽干净就够省三个月。',
    },
    {
      chLabel: 'CH.04',
      tag: '计费与 AI 网关',
      title: '三级计费状态机与中心化网关',
      bigStat: '3-Tier',
      statSub: '平台币 + 会员 + 应用积分 · 对外开放 B 端 apikey',
      points: [
        '01  设计平台币、会员、应用积分三级计费，用严格支付状态机对账',
        '02  覆盖订单、会员续费与分销结算，减少并发下的扣费偏差',
        '03  创作中心对外开放产品 apikey，支持 B 端和第三方系统直接调用',
      ],
      before: '多站点权益和分销结算混在一起，财务核对订单非常困难',
      after: '严格支付状态机锁死扣款流转，中心化网关兼顾内部与 B 端调用',
      memoQuote: '涉及真金白银的订单和分销，支付状态机必须按财务口径写死。',
    },
    {
      chLabel: 'CH.05',
      tag: '分布式与运维',
      title: '3 人运维的分布式微服务底座',
      bigStat: '3 人',
      statSub: 'SpringBoot · Nacos · RocketMQ · OpenResty · Docker',
      points: [
        '01  Java (SpringBoot) + Nacos 服务治理 + RocketMQ 异步削峰填谷',
        '02  OpenResty 网关配合 Docker 容器化，前端采用 Vue3 + TypeScript',
        '03  建立 Git 规范与 Webhook 告警，支撑 3 人团队独立维护 5 条线',
      ],
      before: '生图与长文请求集中打过来容易拖垮同步接口，小团队排障慢',
      after: 'MQ 削峰配 Webhook 告警，3 人团队稳定承接日常线上流量',
      memoQuote: '小团队运维靠不了人盯屏幕，MQ 削峰和告警规范先搭好最省心。',
    },
  ],
  'career-chronicle': [
    {
      chLabel: 'CH.01',
      tag: '数智玄策 · 阶段三',
      title: '广深 FDE 负责人与 Tag 新战役',
      bigStat: '2026.08',
      statSub: '2026.08 – 至今 · 9 人团队 · 142 家老客盘',
      points: [
        '01  从 1 人扩编至广深 9 人（带教 11 人 11/11 认证），定双轨考核 SOP',
        '02  沉淀 137 案例、58 弹药、61 方案与 91.8% 有效率售前派单智能体',
        '03  统筹 866 万 ARR（NDR 106.65%），推进澎尼、GL.iNet、翰林等落地',
      ],
      before: '公司跃升华南 T0 伙伴，老客盘激增急需标准化 FDE 梯队',
      after: '区域 AI 日消耗 8.8 万→30 万（+240%），48 家进入豆包付费',
      memoQuote: '这一年从单兵做项目走到带 9 个人管 142 家盘子，节奏完全不同。',
    },
    {
      chLabel: 'CH.02',
      tag: '数智玄策 · 阶段一二',
      title: '4 周转正破冰与 AI 方案研究院',
      bigStat: '12 项',
      statSub: '2026.02 – 2026.08 · 咨询破冰 + 研究院 12 课题',
      points: [
        '01  2026.02 入职，4 周凭双线标杆交付转正，跑通白鹿会 RAG 三代演进',
        '02  交付一方蔚选品（30%→60%）、氦星圆桌盲审、云泽生图与 RPA',
        '03  05–08 月发起内部 AI 方案研究院，主 R 发布 12 项双审技术课题',
      ],
      before: 'ToB 咨询初期多靠单点摸索，复杂方案缺少技术复盘沉淀',
      after: '累计 256 场亲自发起或主讲妙记，并带出车企 ECN 比武方案',
      memoQuote: '256 场妙记攒下来，其实已经把大部分常见企业场景摸了一遍。',
    },
    {
      chLabel: 'CH.03',
      tag: '知墨觉醒 · 产品线',
      title: '3 人团队 0→1 五款 AI SaaS',
      bigStat: '11 项',
      statSub: '2025.01 – 2026.01 · 架构部 AI 应用工程师 · 向 CTO 汇报',
      points: [
        '01  上线智能笔尖（aibijian.com），单篇 <1 分钟，1.5W+ 注册、20W+/月 GMV',
        '02  同期上线超级图图、觉醒学院、笔尖数据与多租户应用商城/平台中心',
        '03  独立承接会员订阅、风格商城、优惠券、成就体系与分销结算',
      ],
      before: '早期 3 人小团队需要从零做出能收钱的线上产品',
      after: '一年内上线 5 款独立域名商业产品，跑通完整付费营收',
      memoQuote: '向 CTO 汇报的一年把产品、全栈和商业化完整走了一圈。',
    },
    {
      chLabel: 'CH.04',
      tag: '知墨觉醒 · 中台线',
      title: '五大通用中台与微服务底座',
      bigStat: '5 中台',
      statSub: '100% SDK 复用 · 新平台周期 3–4 个月 → 1 个月',
      points: [
        '01  搭建用户、支付、数据、SSO（JWE）、创作五大通用业务中台',
        '02  设计平台币 + 会员 + 应用积分三级计费与严格支付状态机',
        '03  以 SpringBoot + Nacos + RocketMQ + OpenResty + Docker 支撑运维',
      ],
      before: '多站并行迭代时，重复写鉴权、计费和模型调用非常耗时间',
      after: '抽离五大中台与统一 SDK 后，新站点冷启动压进 1 个月',
      memoQuote: '在知墨攒下的微服务和网关习惯，后面做企业私有化直接派上用场。',
    },
    {
      chLabel: 'CH.05',
      tag: '档案总览',
      title: '25 项实录与教育背景索引',
      bigStat: '25 项',
      statSub: '数智玄策 14 项 + 知墨觉醒 11 项 · 本科 2025.06',
      points: [
        '01  数智玄策科技（2026.02 至今）：咨询架构 → 研究院主 R → FDE 负责人',
        '02  知墨觉醒 AI（2025.01–2026.01）：AI 应用工程师（产品与全栈）',
        '03  教育背景：广州商学院（黄埔）· 本科 · 2025.06 毕业',
      ],
      before: '两段经历跨度从 C 端商业 SaaS 到 B 端企业级交付',
      after: '25 项具体客户、产品和系统指标全部按阶段归档可核对',
      memoQuote: '最后一册汇总了四条平时做架构的判断，以及全部联系入口。',
    },
  ],
  'builder-manifesto': [
    {
      chLabel: 'CH.01',
      tag: '判断 01',
      title: '架构克制，先算组织运维账',
      bigStat: '01',
      statSub: '白鹿会退回零运维 · 澎尼下沉内网容器',
      points: [
        '01  不为炫技自研：客户没专职 IT 时，主动把自研 Go 站迁回飞书零运维',
        '02  遇到内网隔离与 Token 成本瓶颈时，果断改用内网 Docker Dify',
        '03  架构复杂度必须和客户团队的实际维护能力匹配',
      ],
      before: '只按技术偏好选型，交付完没人维护很快荒废',
      after: '先看客户有没有 IT 团队和网络边界，再决定自研还是托管',
      memoQuote: '能把亲手写的 Go 服务停掉换零运维，比多加几个组件更难得。',
    },
    {
      chLabel: 'CH.02',
      tag: '判断 02',
      title: '用确定性规则锁住模型边界',
      bigStat: '02',
      statSub: '硬红线熔断 · 离线盲测 · SAP 只读网关',
      points: [
        '01  财务和 ERP 场景绝不开放写回，在代码网关层锁死只读白名单',
        '02  选品前置认证/侵权硬红线，4 万字提示词拆成五段再加圆桌盲审',
        '03  用 Hook 调用溯源台账和 10 组盲测验证改动，不靠拍脑袋调优',
      ],
      before: '把所有业务规则塞进一个长 Prompt，线上随时可能跑偏',
      after: '确定的事交给代码与状态机，模型只处理最擅长的那一步',
      memoQuote: '上线前跑完盲测和红线拦截，进财务和选品链路才踏实。',
    },
    {
      chLabel: 'CH.03',
      tag: '判断 03',
      title: '把单次交付抽成可复用系统',
      bigStat: '03',
      statSub: '58 套弹药 · 派单智能体 · 五大通用中台',
      points: [
        '01  做完头部客户就顺手抽离成 10 分钟演示或 1–2 天复刻套件',
        '02  把售前派单、会议催办和新人巡检做成派单智能体与数字同事',
        '03  商业 SaaS 沉淀五大中台与统一 SDK，新品上线从 3–4 月压到 1 月',
      ],
      before: '每次靠个人加班救火，项目结束经验留在脑子里带不走',
      after: '把重复动作写成套件、中台或 SOP，团队新人也能接住标准活',
      memoQuote: '一次救火只能解当下，抽成套件和中台后面才省力。',
    },
    {
      chLabel: 'CH.04',
      tag: '技术栈与双轨站',
      title: '从全栈后端到 Agent 工程实录',
      bigStat: 'LLMS',
      statSub: 'Go / Java / TS / Python · 同步提供 /llms.txt',
      points: [
        '01  后端与架构：Go (Gin)、Java (SpringBoot)、PostgreSQL/pgvector、Nacos、RocketMQ',
        '02  AI 与协同：Multi-Agent、Rerank、Dify、飞书 Tag、Skill/MCP、Browser RPA',
        '03  前端与双轨阅读：React / Next.js / Vue3，同步维护 /llms.txt 供 Agent 读取',
      ],
      before: '简历页只给人类看，Agent 或脚本抓取不到完整结构化信息',
      after: '同时提供 3D 便签展厅、经典编辑体站与纯文本 /llms.txt',
      memoQuote: '需要快速核对完整数据或喂给 Agent，直接打开 /llms.txt 即可。',
    },
    {
      chLabel: 'CH.05',
      tag: '联系方式',
      title: '联系 Lowkii 与公开档案入口',
      bigStat: 'PING',
      statSub: '深圳 · suplin00001@gmail.com · github.com/sup-lh',
      points: [
        '01  邮箱：suplin00001@gmail.com',
        '02  GitHub：github.com/sup-lh（含 Miutenn 工程手册等开源仓）',
        '03  经典简历站：resume.exonflow.com · 机器可读：/llms.txt',
      ],
      before: '信息分散在不同平台的文档和代码仓库里',
      after: '所有项目明细、开源链接与联系邮箱集中放在这 6 册档案中',
      memoQuote: '如果对其中某套架构或交付细节感兴趣，直接发邮件聊就行。',
    },
  ],
}

const clothCache = new Map<string, ClothPbrSet>()
const coverCache = new Map<string, CoverPbrSet>()
const pageCache = new Map<string, THREE.CanvasTexture>()
const memoCache = new Map<string, THREE.CanvasTexture>()
let cachedPaperEdge: THREE.CanvasTexture | null = null

function parseHex(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ]
}

function isDarkHex(hex: string): boolean {
  const [r, g, b] = parseHex(hex)
  return (r * 0.299 + g * 0.587 + b * 0.114) < 145
}

/**
 * Generates high-contrast woven linen/cotton cloth PBR maps (Color + Bump + Roughness)
 * to completely eliminate flat plastic reflections!
 */
export function getWovenClothPbr(baseHex: string): ClothPbrSet {
  const cached = clothCache.get(baseHex)
  if (cached) return cached

  const size = 512
  const [br, bg, bb] = parseHex(baseHex)

  const colC = document.createElement('canvas')
  const bmpC = document.createElement('canvas')
  const rghC = document.createElement('canvas')
  colC.width = bmpC.width = rghC.width = size
  colC.height = bmpC.height = rghC.height = size

  const colCtx = colC.getContext('2d')!
  const bmpCtx = bmpC.getContext('2d')!
  const rghCtx = rghC.getContext('2d')!

  const colImg = colCtx.createImageData(size, size)
  const bmpImg = bmpCtx.createImageData(size, size)
  const rghImg = rghCtx.createImageData(size, size)

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Authentic Japanese bookcloth warp & weft basket weave!
      const cellX = x % 6
      const cellY = y % 6
      const over = ((Math.floor(x / 6) + Math.floor(y / 6)) & 1) === 0
      const threadProfile = over
        ? Math.sin((cellX / 6) * Math.PI) * 0.85 + Math.sin((cellY / 6) * Math.PI) * 0.15
        : Math.sin((cellY / 6) * Math.PI) * 0.85 + Math.sin((cellX / 6) * Math.PI) * 0.15

      // Deterministic organic cotton pulp flecks
      const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
      const frac = hash - Math.floor(hash)
      const fleck = frac > 0.988 ? -22 : frac < 0.01 ? 14 : (frac - 0.5) * 11

      // Color weave variation
      const shade = (threadProfile - 0.52) * 20 + fleck
      const idx = (y * size + x) * 4
      colImg.data[idx] = Math.max(0, Math.min(255, Math.round(br + shade)))
      colImg.data[idx + 1] = Math.max(0, Math.min(255, Math.round(bg + shade * 0.96)))
      colImg.data[idx + 2] = Math.max(0, Math.min(255, Math.round(bb + shade * 0.90)))
      colImg.data[idx + 3] = 255

      // High-contrast thread height bump
      const bv = Math.max(0, Math.min(255, Math.round(65 + threadProfile * 155 + fleck * 1.4)))
      bmpImg.data[idx] = bmpImg.data[idx + 1] = bmpImg.data[idx + 2] = bv
      bmpImg.data[idx + 3] = 255

      // Dead-matte woven cloth roughness (0.86..0.98 -> 220..250) — ZERO plastic shine!
      const rv = Math.max(218, Math.min(252, Math.round(234 + (0.5 - threadProfile) * 24)))
      rghImg.data[idx] = rghImg.data[idx + 1] = rghImg.data[idx + 2] = rv
      rghImg.data[idx + 3] = 255
    }
  }

  colCtx.putImageData(colImg, 0, 0)
  bmpCtx.putImageData(bmpImg, 0, 0)
  rghCtx.putImageData(rghImg, 0, 0)

  const makeTex = (canvas: HTMLCanvasElement, isColor: boolean) => {
    const t = new THREE.CanvasTexture(canvas)
    t.wrapS = THREE.RepeatWrapping
    t.wrapT = THREE.RepeatWrapping
    t.repeat.set(3.2, 4.2)
    t.anisotropy = 8
    if (isColor) t.colorSpace = THREE.SRGBColorSpace
    return t
  }

  const result: ClothPbrSet = {
    map: makeTex(colC, true),
    bumpMap: makeTex(bmpC, false),
    roughnessMap: makeTex(rghC, false),
  }
  clothCache.set(baseHex, result)
  return result
}

/**
 * Draw unique fine-line architectural engraving motif per pad (runs on BOTH color & foil/bump masks!)
 */
function drawPadEngravingMotif(
  ctx: CanvasRenderingContext2D,
  padId: string,
  w: number,
  h: number,
  primaryStroke: string,
  accentStroke: string,
  isMaskMode: boolean,
) {
  const cx = w * 0.5
  const cy = h * 0.57
  ctx.save()
  ctx.strokeStyle = primaryStroke
  ctx.fillStyle = primaryStroke

  if (padId === 'fde-engine') {
    // 142-Dot Service Portfolio Constellation + Precision Framing Compass
    const cols = 14
    const rows = 10
    const gx0 = w * 0.14
    const gy0 = h * 0.43
    const dx = (w * 0.72) / (cols - 1)
    const dy = (h * 0.28) / (rows - 1)
    let count = 0
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        count++
        const x = gx0 + c * dx
        const y = gy0 + r * dy
        const isLit = count <= 45
        ctx.beginPath()
        ctx.arc(x, y, isLit ? 6.2 : 3.2, 0, Math.PI * 2)
        ctx.fillStyle = isLit ? accentStroke : primaryStroke
        ctx.globalAlpha = isMaskMode ? (isLit ? 1.0 : 0.45) : isLit ? 0.95 : 0.34
        ctx.fill()
      }
    }
    ctx.globalAlpha = isMaskMode ? 0.85 : 0.65
    ctx.lineWidth = 2.2
    ctx.strokeStyle = accentStroke
    ctx.beginPath()
    ctx.arc(cx, cy, w * 0.34, -Math.PI * 0.2, Math.PI * 0.85)
    ctx.stroke()
    // Architectural corner crosshairs
    for (const [px, py] of [
      [w * 0.14, h * 0.39],
      [w * 0.86, h * 0.39],
      [w * 0.14, h * 0.75],
      [w * 0.86, h * 0.75],
    ]) {
      ctx.beginPath()
      ctx.moveTo(px - 12, py)
      ctx.lineTo(px + 12, py)
      ctx.moveTo(px, py - 12)
      ctx.lineTo(px, py + 12)
      ctx.stroke()
    }
  } else if (padId === 'enterprise-private-ai') {
    // Air-Gapped Gateway Bridge & Concentric Shield Vault Engraving
    ctx.lineWidth = 2.4
    ctx.globalAlpha = isMaskMode ? 0.95 : 0.85
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath()
      ctx.arc(cx, cy, w * (0.08 * i), 0, Math.PI * 2)
      ctx.strokeStyle = i === 3 ? accentStroke : primaryStroke
      ctx.stroke()
    }
    // Bridge suspension arches & read-only redline meridian
    ctx.lineWidth = 3.2
    ctx.strokeStyle = accentStroke
    ctx.beginPath()
    ctx.moveTo(w * 0.12, cy)
    ctx.lineTo(w * 0.88, cy)
    ctx.stroke()
    ctx.lineWidth = 1.8
    for (let k = -3; k <= 3; k++) {
      const px = cx + k * w * 0.11
      ctx.beginPath()
      ctx.moveTo(px, cy - 110)
      ctx.lineTo(px, cy + 110)
      ctx.strokeStyle = primaryStroke
      ctx.stroke()
    }
  } else if (padId === 'rag-multi-agent') {
    // Multi-Agent Convergence & Retrieval Prism — 11 streams converging cleanly to 1 focal node
    const leftX = w * 0.12
    const rightX = w * 0.88
    ctx.lineWidth = 2.2
    for (let i = -5; i <= 5; i++) {
      const y0 = cy + i * 26
      ctx.beginPath()
      ctx.moveTo(leftX, y0)
      ctx.bezierCurveTo(w * 0.42, y0, w * 0.56, cy + i * 4, rightX, cy)
      ctx.strokeStyle = i === 0 ? accentStroke : primaryStroke
      ctx.globalAlpha = isMaskMode ? 0.9 : i === 0 ? 1.0 : 0.58
      ctx.stroke()
    }
    // Prism diamond
    ctx.globalAlpha = 1
    ctx.lineWidth = 3
    ctx.strokeStyle = accentStroke
    ctx.beginPath()
    ctx.moveTo(cx, cy - 150)
    ctx.lineTo(cx + 110, cy)
    ctx.lineTo(cx, cy + 150)
    ctx.lineTo(cx - 110, cy)
    ctx.closePath()
    ctx.stroke()
  } else if (padId === 'smart-nib-matrix') {
    // 5 Products x 5 Shared Mid-Platforms Orbital Astrolabe
    ctx.lineWidth = 2.2
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath()
      ctx.arc(cx, cy, 42 + i * 38, 0, Math.PI * 2)
      ctx.strokeStyle = i === 5 ? accentStroke : primaryStroke
      ctx.globalAlpha = isMaskMode ? 0.85 : 0.35 + i * 0.12
      ctx.stroke()
    }
    // 5 outer product nodes connected by pentagon chords
    const pts: [number, number][] = []
    for (let i = 0; i < 5; i++) {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5
      pts.push([cx + Math.cos(ang) * 232, cy + Math.sin(ang) * 232])
    }
    ctx.globalAlpha = 1
    ctx.strokeStyle = accentStroke
    ctx.lineWidth = 2.6
    ctx.beginPath()
    pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
    ctx.closePath()
    ctx.stroke()
    for (const [x, y] of pts) {
      ctx.beginPath()
      ctx.arc(x, y, 11, 0, Math.PI * 2)
      ctx.fillStyle = accentStroke
      ctx.fill()
    }
  } else if (padId === 'career-chronicle') {
    // Topographic Field Elevation Contours with 25 Delivery Pins
    ctx.lineWidth = 2.0
    for (let i = 0; i < 9; i++) {
      ctx.beginPath()
      const baseY = h * 0.42 + i * 36
      for (let x = w * 0.10; x <= w * 0.90; x += 12) {
        const t = (x - w * 0.10) / (w * 0.80)
        const wave = Math.sin(t * Math.PI * 2.4 + i * 0.55) * 26 + Math.cos(t * Math.PI * 4.5 - i * 0.3) * 10
        if (x === w * 0.10) ctx.moveTo(x, baseY + wave)
        else ctx.lineTo(x, baseY + wave)
      }
      ctx.strokeStyle = i === 4 ? accentStroke : primaryStroke
      ctx.globalAlpha = isMaskMode ? 0.85 : i === 4 ? 0.95 : 0.52
      ctx.stroke()
    }
    // 25 tiny elevation waypoints
    ctx.globalAlpha = 1
    ctx.fillStyle = accentStroke
    for (let k = 0; k < 25; k++) {
      const t = k / 24
      const x = w * 0.14 + t * w * 0.72
      const y = h * 0.58 + Math.sin(t * Math.PI * 2.4 + 2.2) * 52
      ctx.beginPath()
      ctx.arc(x, y, 4.5, 0, Math.PI * 2)
      ctx.fill()
    }
  } else {
    // NOTE.06 About Lowkii — Golden Ratio Swiss Drafting Arc & Monogram
    ctx.lineWidth = 2.2
    ctx.strokeStyle = primaryStroke
    ctx.globalAlpha = isMaskMode ? 0.85 : 0.65
    ctx.strokeRect(w * 0.16, h * 0.40, w * 0.68, h * 0.35)
    ctx.beginPath()
    ctx.moveTo(w * 0.16, h * 0.40)
    ctx.lineTo(w * 0.84, h * 0.75)
    ctx.moveTo(w * 0.84, h * 0.40)
    ctx.lineTo(w * 0.16, h * 0.75)
    ctx.stroke()
    ctx.lineWidth = 3.2
    ctx.strokeStyle = accentStroke
    ctx.globalAlpha = 1
    ctx.beginPath()
    ctx.arc(cx, cy, w * 0.24, 0, Math.PI * 2)
    ctx.stroke()
    ctx.font = 'italic 400 120px "Instrument Serif", Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = accentStroke
    ctx.fillText('L', cx, cy + 6)
  }

  ctx.restore()
}

/**
 * Generates synchronized 2K Dual-Material PBR textures (Albedo + Bump + Roughness + Metalness)
 * for each pad's Front_Cover_Art_Plate: dead-matte woven cotton + gleaming foil-stamped graphics!
 */
export function getCoverArtPbr(pad: FieldPadMeta): CoverPbrSet {
  const cached = coverCache.get(pad.id)
  if (cached) return cached

  const w = 1024
  const h = 1360
  const dark = isDarkHex(pad.cottonColor)

  // Foil & ink palette tailored per cotton cover color
  const inkPrimary = dark ? '#F7EFE1' : '#26221E'
  const foilColor = dark ? '#EED08E' : pad.id === 'fde-engine' ? '#B85630' : '#8C6A36'
  const inkMuted = dark ? 'rgba(247, 239, 225, 0.74)' : 'rgba(38, 34, 30, 0.58)'

  const cloth = getWovenClothPbr(pad.cottonColor)

  const colC = document.createElement('canvas')
  const bmpC = document.createElement('canvas')
  const rghC = document.createElement('canvas')
  const metC = document.createElement('canvas')
  colC.width = bmpC.width = rghC.width = metC.width = w
  colC.height = bmpC.height = rghC.height = metC.height = h

  const colCtx = colC.getContext('2d')!
  const bmpCtx = bmpC.getContext('2d')!
  const rghCtx = rghC.getContext('2d')!
  const metCtx = metC.getContext('2d')!

  // 1. Tile woven linen cloth base onto all 4 maps!
  const tileBase = (
    ctx: CanvasRenderingContext2D,
    src: HTMLCanvasElement,
    tilesX = 3,
    tilesY = 4,
  ) => {
    const tw = w / tilesX
    const th = h / tilesY
    for (let ty = 0; ty < tilesY; ty++) {
      for (let tx = 0; tx < tilesX; tx++) {
        ctx.drawImage(src, tx * tw, ty * th, tw, th)
      }
    }
  }
  tileBase(colCtx, cloth.map.image as HTMLCanvasElement)
  tileBase(bmpCtx, cloth.bumpMap.image as HTMLCanvasElement)
  tileBase(rghCtx, cloth.roughnessMap.image as HTMLCanvasElement)

  // Base metalness = 0 (cloth is non-metallic!)
  metCtx.fillStyle = '#000000'
  metCtx.fillRect(0, 0, w, h)

  // Subtle recessed inner vignette AO around cover art plate edges (real letterpress depth!)
  const vig = colCtx.createRadialGradient(w * 0.5, h * 0.48, w * 0.22, w * 0.5, h * 0.5, w * 0.78)
  vig.addColorStop(0, 'rgba(255,255,255,0.03)')
  vig.addColorStop(1, 'rgba(0,0,0,0.14)')
  colCtx.fillStyle = vig
  colCtx.fillRect(0, 0, w, h)

  // Helper to stamp typography & foil onto ALL 4 PBR channels simultaneously!
  const stampLayer = (
    drawFn: (ctx: CanvasRenderingContext2D, color: string, accent: string, isMask: boolean) => void,
  ) => {
    // Albedo color
    drawFn(colCtx, inkPrimary, foilColor, false)
    // Debossed bump (slightly pressed inward -> darker gray in heightmap!)
    drawFn(bmpCtx, '#353535', '#222222', true)
    // Specular foil roughness (glossy/satin 0.24 = rgb(62) vs dead-matte cloth 0.94 = rgb(240)!)
    drawFn(rghCtx, '#6A6A6A', '#3C3C3C', true)
    // Metallic foil channel (metalness 0.78 = rgb(200) on foil accents!)
    drawFn(metCtx, '#7A7A7A', '#D6D6D6', true)
  }

  stampLayer((ctx, primary, accent, isMask) => {
    ctx.save()

    // Top fine editorial rule & quiet maker mark
    ctx.fillStyle = isMask ? primary : inkMuted
    ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace'
    ctx.textAlign = 'left'
    ctx.fillText('LOWKII', 72, 92)

    ctx.strokeStyle = isMask ? primary : inkMuted
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(72, 114)
    ctx.lineTo(w - 72, 114)
    ctx.stroke()

    // Monumental Stripe-Press Serif Title
    ctx.textAlign = 'left'
    ctx.fillStyle = primary
    ctx.font = '400 84px "Instrument Serif", Georgia, serif'
    const words = pad.ribbonTitle.split(' ')
    if (words.length >= 3) {
      ctx.fillText(words.slice(0, 2).join(' '), 72, 224)
      ctx.fillText(words.slice(2).join(' '), 72, 308)
    } else {
      ctx.fillText(pad.ribbonTitle, 72, 236)
    }

    // Crisp Chinese subtitle
    ctx.fillStyle = accent
    ctx.font = '600 32px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif'
    ctx.fillText(pad.title, 72, 372)

    // Bespoke Architectural Centerpiece Engraving!
    drawPadEngravingMotif(ctx, pad.id, w, h, primary, accent, isMask)

    // Minimal Bottom Rule & Sculptural Volume Index (zero crowded micro-print!)
    ctx.strokeStyle = isMask ? primary : inkMuted
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(72, h - 186)
    ctx.lineTo(w - 72, h - 186)
    ctx.stroke()

    ctx.textAlign = 'right'
    ctx.fillStyle = accent
    ctx.font = 'italic 400 108px "Instrument Serif", Georgia, serif'
    ctx.fillText(pad.index, w - 68, h - 76)

    ctx.restore()
  })

  const buildTex = (canvas: HTMLCanvasElement, isColor: boolean) => {
    const t = new THREE.CanvasTexture(canvas)
    t.flipY = false
    t.anisotropy = 8
    if (isColor) t.colorSpace = THREE.SRGBColorSpace
    return t
  }

  const set: CoverPbrSet = {
    map: buildTex(colC, true),
    bumpMap: buildTex(bmpC, false),
    roughnessMap: buildTex(rghC, false),
    metalnessMap: buildTex(metC, false),
  }
  coverCache.set(pad.id, set)
  return set
}

/**
 * Generates realistic multi-sheet stacked paper-edge striations for Pages_Block
 * (eliminates the smooth soap-bar look along the right/top/bottom paper thickness!).
 */
export function getPaperBlockEdgeTexture(): THREE.CanvasTexture {
  if (cachedPaperEdge) return cachedPaperEdge
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#F3ECE0'
  ctx.fillRect(0, 0, size, size)

  // Layered micro-sheet lines along both axes so stacked cotton paper reads genuinely multi-sheet
  for (let i = 0; i < size; i += 3) {
    const shade = Math.sin(i * 0.73) * 10 + (i % 9 === 0 ? -14 : 0)
    const r = Math.max(0, Math.min(255, Math.round(236 + shade)))
    const g = Math.max(0, Math.min(255, Math.round(227 + shade)))
    const b = Math.max(0, Math.min(255, Math.round(211 + shade)))
    ctx.fillStyle = `rgb(${r},${g},${b})`
    ctx.fillRect(i, 0, 2, size)
    ctx.fillStyle = `rgba(120, 104, 82, ${i % 6 === 0 ? 0.14 : 0.05})`
    ctx.fillRect(0, i, size, 1)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(4, 4)
  tex.anisotropy = 8
  tex.colorSpace = THREE.SRGBColorSpace
  cachedPaperEdge = tex
  return tex
}

/**
 * Generates crisp 2K printed architectural-grid pages mapped directly onto the 3D curving Vellum_Sheet_01..05!
 */
export function getSheetPageTexture(pad: FieldPadMeta, sheetIndex1Based: number): THREE.CanvasTexture {
  const key = `${pad.id}-sheet-${sheetIndex1Based}`
  const cached = pageCache.get(key)
  if (cached) return cached

  const list = SHEET_DATA[pad.id] ?? SHEET_DATA['fde-engine']
  const item = list[Math.max(0, Math.min(list.length - 1, sheetIndex1Based - 1))]

  const w = 1024
  const h = 1356
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!

  // 1. Warm archival cotton rag paper base + subtle grain
  ctx.fillStyle = '#FCF9F1'
  ctx.fillRect(0, 0, w, h)

  // Left binding spine gutter shadow (gives immediate physical 3D ring-bound realism!)
  const gutter = ctx.createLinearGradient(0, 0, 96, 0)
  gutter.addColorStop(0, 'rgba(72, 60, 44, 0.14)')
  gutter.addColorStop(0.45, 'rgba(72, 60, 44, 0.04)')
  gutter.addColorStop(1, 'rgba(72, 60, 44, 0)')
  ctx.fillStyle = gutter
  ctx.fillRect(0, 0, 96, h)

  // 2. Swiss Architectural Drafting Grid (crisp hairline 36px rhythm)
  ctx.strokeStyle = 'rgba(130, 118, 98, 0.13)'
  ctx.lineWidth = 1
  for (let x = 84; x <= w - 56; x += 36) {
    ctx.beginPath()
    ctx.moveTo(x, 84)
    ctx.lineTo(x, h - 84)
    ctx.stroke()
  }
  for (let y = 84; y <= h - 84; y += 36) {
    ctx.beginPath()
    ctx.moveTo(84, y)
    ctx.lineTo(w - 56, y)
    ctx.stroke()
  }

  // 3. Top Header Rule (quiet, zero bracket spam)
  ctx.fillStyle = '#B85A34'
  ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.textAlign = 'left'
  ctx.fillText(`${item.chLabel} · ${item.tag}`, 92, 128)

  ctx.fillStyle = 'rgba(38, 34, 30, 0.42)'
  ctx.textAlign = 'right'
  ctx.fillText(`0${sheetIndex1Based} / 05`, w - 68, 128)

  ctx.strokeStyle = 'rgba(38, 34, 30, 0.16)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(92, 148)
  ctx.lineTo(w - 68, 148)
  ctx.stroke()

  // 4. Headline & Monumental Hero Metric
  ctx.textAlign = 'left'
  ctx.fillStyle = '#1E1B18'
  ctx.font = '700 44px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif'
  ctx.fillText(item.title, 92, 232)

  ctx.fillStyle = '#1E1B18'
  ctx.font = 'italic 400 142px "Instrument Serif", Georgia, serif'
  ctx.fillText(item.bigStat, 88, 392)

  ctx.fillStyle = '#736B60'
  ctx.font = '500 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif'
  ctx.fillText(item.statSub, 92, 446)

  // Accent rule
  ctx.fillStyle = pad.accentColor
  ctx.fillRect(92, 480, 72, 4)

  // 5. Three Verified Mechanism Lines (no redundant section label!)
  let py = 576
  for (const pt of item.points) {
    ctx.strokeStyle = 'rgba(38, 34, 30, 0.10)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(92, py - 40)
    ctx.lineTo(w - 68, py - 40)
    ctx.stroke()

    const code = pt.slice(0, 2)
    const body = pt.slice(2).trim()
    ctx.fillStyle = '#C45B32'
    ctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, monospace'
    ctx.fillText(code, 92, py)

    ctx.fillStyle = '#24201C'
    ctx.font = '500 26px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif'
    wrapCanvasText(ctx, body, 148, py, w - 220, 38)
    py += 116
  }

  // 6. Before vs After Hairline Comparison (clean top/center rule, no heavy outer box or bottom boilerplate)
  const boxY = 954
  ctx.strokeStyle = 'rgba(38, 34, 30, 0.16)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(92, boxY)
  ctx.lineTo(w - 68, boxY)
  ctx.moveTo(92 + (w - 160) / 2, boxY + 18)
  ctx.lineTo(92 + (w - 160) / 2, boxY + 230)
  ctx.stroke()

  ctx.fillStyle = '#857C70'
  ctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillText('改造前', 92, boxY + 48)
  ctx.fillStyle = '#5D564E'
  ctx.font = '400 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif'
  wrapCanvasText(ctx, item.before, 92, boxY + 96, (w - 160) / 2 - 28, 38)

  const rightX = 92 + (w - 160) / 2 + 28
  ctx.fillStyle = '#C45B32'
  ctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillText('落地后', rightX, boxY + 48)
  ctx.fillStyle = '#1E1B18'
  ctx.font = '600 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif'
  wrapCanvasText(ctx, item.after, rightX, boxY + 96, (w - 160) / 2 - 32, 38)

  const tex = new THREE.CanvasTexture(canvas)
  tex.flipY = false
  tex.anisotropy = 8
  tex.colorSpace = THREE.SRGBColorSpace
  pageCache.set(key, tex)
  return tex
}

/**
 * Generates the warm-butter Sticky_Memo_Slip texture tucked under the brushed brass paperclip!
 */
export function getMemoSlipTexture(padId: string, sheetIndex1Based: number): THREE.CanvasTexture {
  const key = `${padId}-memo-${sheetIndex1Based}`
  const cached = memoCache.get(key)
  if (cached) return cached

  const list = SHEET_DATA[padId] ?? SHEET_DATA['fde-engine']
  const item = list[Math.max(0, Math.min(list.length - 1, sheetIndex1Based - 1))]

  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  // Warm-butter tactile sticky paper gradient
  const grad = ctx.createLinearGradient(0, 0, 0, size)
  grad.addColorStop(0, '#F5DB8F')
  grad.addColorStop(0.18, '#F8E3A3')
  grad.addColorStop(1, '#F3D88C')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)

  // Clean real sticky note — start below the brass paperclip loop (y=224) so clip never touches text!
  ctx.fillStyle = '#33281A'
  ctx.font = '500 32px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif'
  wrapCanvasText(ctx, item.memoQuote, 42, 224, size - 84, 50)

  ctx.fillStyle = 'rgba(51, 40, 26, 0.58)'
  ctx.font = 'italic 400 32px "Instrument Serif", Georgia, serif'
  ctx.textAlign = 'right'
  ctx.fillText('— Lowkii', size - 42, size - 44)

  const tex = new THREE.CanvasTexture(canvas)
  tex.flipY = false
  tex.anisotropy = 8
  tex.colorSpace = THREE.SRGBColorSpace
  memoCache.set(key, tex)
  return tex
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const noLineStart = /^[。，、；：！？》）】.,;:!?]$/
  let line = ''
  let currY = y
  for (const ch of text) {
    const test = line + ch
    if (ctx.measureText(test).width > maxWidth && line.length > 0 && !noLineStart.test(ch)) {
      ctx.fillText(line, x, currY)
      line = ch
      currY += lineHeight
    } else {
      line = test
    }
  }
  if (line) ctx.fillText(line, x, currY)
}
