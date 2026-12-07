import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { FIELD_PADS, type FieldPadMeta } from '../../spec/scene-contract'
import caseStages from '../../presets/case-stages.json'
import { registerDetailPaintingEl } from '../scene/detailRectStore'
import {
  getDetailTransition,
  subscribeDetailTransition,
  type DetailTransitionSnapshot,
} from '../scene/detailTransitionStore'
import { ManuscriptWidget } from './ManuscriptWidgets'

type StageCaseConfig = (typeof caseStages.cases)['fde-engine']

export interface ChapterTheme {
  isDark: boolean
  bgGradient: string
  headerBg: string
  textColor: string
  mutedColor: string
  ruleColor: string
  accentColor: string
}

export const DETAIL_CHAPTER_THEMES: Record<string, ChapterTheme> = {
  'fde-engine': {
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #F5F1E8 0%, #F4E9DC 34%, #EAEDF2 68%, #E1EEDB 100%)',
    headerBg: '#F5F1E8',
    textColor: '#191815',
    mutedColor: 'rgba(25,24,21,0.58)',
    ruleColor: 'rgba(25,24,21,0.16)',
    accentColor: '#B85630',
  },
  'enterprise-private-ai': {
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #252330 0%, #1F2230 48%, #181D27 100%)',
    headerBg: '#252330',
    textColor: '#EFECE3',
    mutedColor: 'rgba(239,236,227,0.58)',
    ruleColor: 'rgba(239,236,227,0.16)',
    accentColor: '#E2C382',
  },
  'rag-multi-agent': {
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #F7EDE4 0%, #F4E6DA 42%, #ECE8E4 76%, #E5EFE8 100%)',
    headerBg: '#F7EDE4',
    textColor: '#1E1916',
    mutedColor: 'rgba(30,25,22,0.58)',
    ruleColor: 'rgba(30,25,22,0.16)',
    accentColor: '#C25A34',
  },
  'smart-nib-matrix': {
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #1B2434 0%, #172132 50%, #141B29 100%)',
    headerBg: '#1B2434',
    textColor: '#EDF1F7',
    mutedColor: 'rgba(237,241,247,0.60)',
    ruleColor: 'rgba(237,241,247,0.16)',
    accentColor: '#8FB4E2',
  },
  'career-chronicle': {
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #EFF2E9 0%, #E9EEE2 45%, #EAECE7 78%, #E1EAE3 100%)',
    headerBg: '#EFF2E9',
    textColor: '#191D17',
    mutedColor: 'rgba(25,29,23,0.58)',
    ruleColor: 'rgba(25,29,23,0.16)',
    accentColor: '#4E6B47',
  },
  'builder-manifesto': {
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #1F1F21 0%, #1A1B1E 50%, #141518 100%)',
    headerBg: '#1F1F21',
    textColor: '#F2EEE6',
    mutedColor: 'rgba(242,238,230,0.58)',
    ruleColor: 'rgba(242,238,230,0.16)',
    accentColor: '#E4C78A',
  },
}

interface EvidenceQuote {
  heading: string
  body: string
  provenance: string
}

interface SheetThumb {
  code: string
  tag: string
  title: string
  stat: string
  summary: string
}

interface ChapterEditorialData {
  longDescription: string
  authorBio: string
  evidenceGrid: [EvidenceQuote, EvidenceQuote, EvidenceQuote, EvidenceQuote]
  specs: {
    architecture: string[]
    metrics: string[]
    deliverables: string[]
  }
  sheets: SheetThumb[]
}

const EDITORIAL_DATA: Record<string, ChapterEditorialData> = {
  'fde-engine': {
    longDescription:
      '随着公司跻身华南新晋 T0 飞书伙伴，老客盘子扩到 142 家、866 万 ARR，靠单兵做咨询很快遇到瓶颈。我从 1 人扩编起广深 9 人在岗 FDE 梯队（累计带教 11 人，以实习生为主力，11/11 通过飞书官方认证），把高频交付拆成 137 项案例和 58 套标准弹药，再用售前自动派单智能体、Lowkii / Lulon 数字同事和双轨量化考核 SOP 稳住日常运转。',
    authorBio:
      'Lowkii，数智玄策科技广深 FDE 团队负责人，负责招聘一面、任务调度、转正答辩、考核标准制定以及 142 家老客盘的 AI 落地。',
    evidenceGrid: [
      {
        heading: 'FFCC 案例中心 · 137 项与 58 套复刻弹药',
        body: '发起并主导 FFCC 案例中心扩至 137 项（个人直接署名 39 项，其余由团队按统一框架沉淀），从中抽离出 58 套标准套件——含 13 套 10 分钟演示与 37 套 1–2 天部署套件，并借助自研方案 Skill 输出 61 份对客方案。',
        provenance: 'FFCC 137 CASES · 58 REPLICATION KITS · 61 PROPOSALS',
      },
      {
        heading: '售前 FDE 派单智能体 · 91.8% 有效服务留痕',
        body: '打通「销售建单 → 两阶段质量审核（缺项一次退回）→ 全量案例库粗筛精排 → 贡献者三维画像评分 ≥50 分自动拉群派单 → 卡片留痕」，替代原本跨群口头喊人的派单方式，官方有效服务留痕达 168 / 183（91.8%）。',
        provenance: 'PRE-SALES DISPATCH AGENT · 168 / 183 VERIFIED',
      },
      {
        heading: 'Tag 数字同事管团队 · 1.2 万字必修手册',
        body: '面向全公司主讲 1.2 万字《Tag 能力全景与实战》并纳入全员必修考核；同时搭建 Lowkii（进度督办）与 Lulon（新人带教）两个数字同事，自动扫描会议纪要催办工作坊筹备，并用 Action Tag 联动本地 Codex/Claude 处理复杂任务。',
        provenance: 'FEISHU TAG · LOWKII & LULON · ACTION TAG + CODEX',
      },
      {
        heading: '142 家老客盘 · Q4 NDR 106.65% · 日消耗 +240%',
        body: '独立制定 6 个月实习与试用期双轨量化考核 SOP，同时考核一线交付和案例反哺。统筹 142 家企业 / 866 万 ARR 服务盘，Q4 实际 NDR 106.65%，45 家 AI 达标、48 家豆包付费；区域 AI 日消耗从 8.8 万升至 30 万（累计 1,448 万+）。',
        provenance: '142 ACCOUNTS · 866W ARR · 1,448W+ POINTS',
      },
    ],
    specs: {
      architecture: ['售前派单智能体（两阶段审核 + 案例精排 + 三维评分）', 'Lowkii / Lulon 飞书 Tag 数字同事日常督办', 'Action Tag + 本地 Codex/Claude 双引擎执行'],
      metrics: ['1 → 9 广深在岗（累计带教 11 人，11/11 官方认证）', '137 案例 / 58 套标准弹药 / 61 份方案 / 91.8% 派单率', '142 家 / 866 万 ARR / NDR 106.65% / 日消耗 +240%'],
      deliverables: ['FFCC 案例中心与 58 套复刻弹药库', '实习 6 个月与试用期双轨量化考核 SOP', '1.2 万字《Tag 能力全景与实战》全员教材'],
    },
    sheets: [
      { code: '01', tag: '交付资产库', stat: '137', title: '把一线方案拆成标准复刻套件', summary: '137 项案例 · 58 套复刻弹药 · 61 份对客方案' },
      { code: '02', tag: '售前自动派单', stat: '91.8%', title: '三维打分与自动拉群派单', summary: '168 / 183 官方有效留痕 · ≥50 分自动拉群' },
      { code: '03', tag: 'Tag 数字同事', stat: '1.2W', title: '用 Lowkii / Lulon 辅助日常督办', summary: '扫纪要催办 + 新人巡检 + 1.2 万字必修课' },
      { code: '04', tag: '团队与老客盘', stat: '1 → 9', title: '广深 9 人梯队与 142 家服务盘', summary: '11/11 官方认证 · 45 家 AI 达标 · 48 家豆包付费' },
      { code: '05', tag: '区域消耗数据', stat: '+240%', title: '区域 AI 日消耗与交付总览', summary: '日消耗 8.8 万 → 30 万 · 累计消耗 1,448 万+' },
    ],
  },
  'enterprise-private-ai': {
    longDescription:
      '企业生产环境里常见三类硬约束：内网隔离、老旧 ERP/SAP 的安全红线，以及钉钉和飞书多生态并存。这一册记录了在 48 家豆包付费客户和多行业标杆中的实际落地，涵盖澎尼科技内网 Dify、广联智通跨生态审批与 SAP 只读对账、1 小时多模态财税复刻套件、莎诺 199 表迁移与 A888 返图 Skill，以及翰林国际和 Miutenn 的前沿闭环。',
    authorBio:
      '面向制造、出海硬件与跨境品牌一线交付，优先按客户现有的网络隔离和权限边界设计方案，再把 AI 放进具体审批、对账和投流环节。',
    evidenceGrid: [
      {
        heading: '澎尼科技（P0）· 内网 Docker Dify 与异步审批',
        body: '针对纯云端工作流排队延迟高、Token 损耗大且进不去内网的问题，重构为内网 Docker 部署 Dify + OpenAPI 接入豆包工作伙伴 + 长连接异步 PDF 审批，仅关键节点调用 AI；后续上线报关预制单机器人。AI 月活 146（峰值 156），消耗率 68.43%。',
        provenance: 'PENGNI TECH · AI MAU 146 (PEAK 156) · 68.43%',
      },
      {
        heading: '广联智通 GL.iNet（P1）· 跨生态审批与 SAP 只读对账',
        body: '覆盖 500+ 人（套件 MAU 616 / AI 月活 83）。放弃容易失效的页面嵌入，改用「飞书统一入口 + 双端自建应用 + Python 中转同步」打通钉钉-飞书双向审批；配套 4 步 IT 自助工单与电商-SAP 只读对账助手，代码层严格禁止任何写回 ERP。',
        provenance: 'GL.INET · 500+ STAFF · SUITE MAU 616 · READ-ONLY SAP',
      },
      {
        heading: '1 小时多模态财税复刻套件 & 莎诺 A888 返图',
        body: '用原生多模态 AI 加发票查重池替代高成本外采 OCR，沉淀为 1 小时复刻套件落地 5+ 企业：柯达尔消耗率 99.50%、什方智造 97.97%、新引力 92.27%、两三事 85.55%。在莎诺完成 199 张 WPS 表零损切换与 62 人次培训，并交付 A888 审图返图 Skill（2 分 49 秒端到端实测）。',
        provenance: 'KEDAER 99.5% · SHIFANG 97.97% · SHANO 199 TABLES',
      },
      {
        heading: '翰林国际 Tag 闭环 & Miutenn 海外广告赛马',
        body: '帮翰林国际把 4 部门 94 项零散需求收敛为业财一体、详情页审批前置把关、店铺合规守夜人 3 条 Tag 闭环（AI 消耗率 100%）。为海外品牌 Miutenn 交付飞书 4 表中控台 + Meta Graph & Marketing API v25.0（10/10 实测绿灯）$10→$50 四素材赛马流程，工程手册开源于 github.com/sup-lh/miutenn-social-playbook。',
        provenance: 'HANLIN 100% · MIUTENN META API V25.0 (10/10 PASS)',
      },
    ],
    specs: {
      architecture: ['内网 Docker Dify + OpenAPI + 长连接异步审批', '钉钉-飞书双端自建应用 + Python 中转 + SAP 只读网关', '原生多模态票据解析 + 发票查重池 + Meta API v25.0'],
      metrics: ['澎尼 AI 月活 146（峰值 156，消耗率 68.43%）', '广联智通 500+ 人 / 套件 MAU 616 / AI 月活 83', '柯达尔 99.50% / 什方 97.97% / 翰林 100% / A888 2m49s'],
      deliverables: ['1 小时原生多模态财税标准复刻套件（落地 5+ 企）', '莎诺 199 张表迁移 + A888 商品图复盘 Skill', 'Miutenn 海外投流赛马开源手册（miutenn-social-playbook）'],
    },
    sheets: [
      { code: '01', tag: '澎尼科技 P0', stat: '156', title: '内网 Docker Dify 与异步审批', summary: 'AI 月活 146（峰值 156）· 消耗率 68.43%' },
      { code: '02', tag: '广联智通 P1', stat: '616', title: '钉钉飞书双向审批与 SAP 对账', summary: '500+ 人 · 套件 MAU 616 · SAP 严守只读红线' },
      { code: '03', tag: '1 小时财税套件', stat: '99.5%', title: '原生多模态财税复刻 5+ 企业', summary: '柯达尔 99.5% · 什方 97.97% · 新引力 92.27%' },
      { code: '04', tag: '莎诺与精欧', stat: '2m49s', title: '199 表零损迁移与 A888 审图', summary: '199 表迁移 + 62 人培训 · 精欧分级 Tag 周报' },
      { code: '05', tag: '翰林与 Miutenn', stat: '10/10', title: '94 项需求收敛与海外广告赛马', summary: '翰林 100% 消耗 · Meta API v25.0 10/10 绿灯' },
    ],
  },
  'rag-multi-agent': {
    longDescription:
      '这一册集中记录了两条技术主线的真实取舍：在白鹿会，客户没有专职 IT，我主动把自己独立写完上线的 Go + pgvector 全栈站迁回零运维飞书知识空间，再针对原图与小程序边界规划混合桥接；在跨境选品与生图项目里，面对 4 万字超长 Prompt 失真和误判，改用认证/侵权硬红线熔断、五段流水线、四角色 AI 圆桌盲审和离线盲测稳住输出。',
    authorBio:
      '核心架构师与内部 AI 方案研究院主 R，主导发布 12 项经过「业务 + 技术双审」的工程课题，覆盖 Browser Harness、Hook 调用溯源与多智能体执行。',
    evidenceGrid: [
      {
        heading: '白鹿会 RAG V1→V3 三代演进 + 电商学院 BI',
        body: 'V1 用 Go (Gin) + PostgreSQL (pgvector) + Redis + Next.js 独立交付 ai.bailuclub.com，包含查询改写、向量/联网双协程、Rerank 门控、PDF 语义命题切片和单设备互斥。V2 因客户无专职 IT 运维，主动迁至飞书知识空间 + 三轨意图路由并交付电商学院毛利 BI；V3 诊断原图检索与小程序边界，规划单库复用 + MCP 桥接。',
        provenance: 'BAILU CLUB RAG V1 → V3 · AI.BAILUCLUB.COM',
      },
      {
        heading: '一方蔚选品 v0→v4.2 · 准确率 30% → 60%',
        body: 'v0 阶段直接让模型输出选品结论，误判率偏高。历经 v0→v4.2 收敛为认证/侵权硬红线前置熔断 + 10 组离线盲测 + 属性占位矩阵人机协同，判断成功率由 30% 提至 60%，覆盖英国站 9 大品类并移交客户 6–10 人研发团队。',
        provenance: 'YIFANGWEI V0 → V4.2 · 9 UK CATEGORIES · HANDOVER',
      },
      {
        heading: '氦星圆桌盲审 & 云泽 Beelink 白盒生图',
        body: '氦星科技将 4 万字符超长 Prompt 拆解为五段流水线 + 多维表状态中枢 + 四角色 AI 圆桌盲审，选品从 2–3 小时压至 10–15 分钟，竞品分析从 3–4 小时压至 38 分钟。云泽电子 Beelink 引入白底主图止损阀与物理硬约束，调优周期从 2 周缩至 2 天，配套 Python 浏览器 RPA 采数准确率 95%+。',
        provenance: 'HAIXING 10–15M · BEELINK 2 WEEKS → 2 DAYS',
      },
      {
        heading: 'AI 方案研究院 · 12 项核心技术课题',
        body: '从 0 发起内部 AI 方案研究院与技术社区，制定「业务 + 技术双审上架」机制，作为核心主 R 发布 12 项课题：包含 Skill + Browser Harness（CDP 驱动本机浏览器 VOC 闭环）、Skill 调用溯源 Hook 执行台账、Codex 多智能体与双引擎执行架构。',
        provenance: 'AI SOLUTION RESEARCH INSTITUTE · 12 PUBLISHED TOPICS',
      },
    ],
    specs: {
      architecture: ['Go 1.25 (Gin) + PostgreSQL (pgvector) + Redis + Next.js', '三轨意图路由 + 元数据防注入熔断 + MCP/OpenAPI 桥接', '五段流水线 + 四角色 AI 圆桌盲审 + Browser Harness / Hook 溯源'],
      metrics: ['一方蔚选品判断成功率 30% → 60%（10 组盲测验证）', '氦星选品 2–3h → 10–15m / 竞品分析 3–4h → 38m', '云泽生图调优 2 周 → 2 天 / RPA 采数 95%+ / 研究院 12 项课题'],
      deliverables: ['白鹿会 RAG 三代方案与电商学院毛利 BI 看板', '一方蔚 v4.2 选品体系（已移交 6–10 人研发）', '研究院 12 项已发布工程课题与 Hook 溯源台账'],
    },
    sheets: [
      { code: '01', tag: '白鹿会 RAG V1', stat: 'V1', title: 'Go + pgvector 独立全栈站上线', summary: '查询改写 · 双协程检索 · Rerank · PDF 语义切片' },
      { code: '02', tag: '白鹿会 V2→V3', stat: 'V2→V3', title: '主动退回零运维与混合桥接', summary: '飞书知识空间 + 三轨路由 · 电商学院毛利 BI' },
      { code: '03', tag: '一方蔚选品', stat: '30→60%', title: '硬红线熔断与 10 组离线盲测', summary: '英国站 9 品类 · 移交 6–10 人客户研发团队' },
      { code: '04', tag: '氦星与云泽', stat: '10–15m', title: '拆 4 万字 Prompt 与生图止损阀', summary: '四角色圆桌盲审 · 云泽调优 2 周 → 2 天' },
      { code: '05', tag: 'AI 方案研究院', stat: '12 项', title: '内部研究院 12 项核心技术课题', summary: 'Browser Harness · Hook 调用溯源 · Codex 多智能体' },
    ],
  },
  'smart-nib-matrix': {
    longDescription:
      '2025 年在知墨觉醒 AI 的 3 人核心团队里，向 CTO 汇报，独立扛起产品规划、分布式全栈开发、五大共享中台与商业化收款闭环。一年内从 0 到 1 上线智能笔尖、超级图图、觉醒学院、笔尖数据、应用商城 5 款线上 AI SaaS，沉淀 1.5 万+ 注册用户、千级日活与 20W+/月 GMV，并把新平台研发上线周期从 3–4 个月压缩到 1 个月。',
    authorBio:
      '全栈与产品负责人，3 人团队独立维护 Java (SpringBoot) + Nacos + RocketMQ + OpenResty + Docker + Vue3/TS 线上集群与商业计费账务。',
    evidenceGrid: [
      {
        heading: '智能笔尖（aibijian.com）· 1.5W+ 注册 · 20W+/月 GMV',
        body: '打通「选题 → 写作 → 配图 → 排版 → 多平台分发」，单篇图文成稿压至 1 分钟内；独立落地多平台账号管理、会员订阅、风格商城、优惠券与成就体系，沉淀 1.5 万+ 注册用户与千级日活，贡献团队 20W+/月主营收。',
        provenance: 'AIBIJIAN.COM · <1 MIN ARTICLE · 20W+/MO GMV',
      },
      {
        heading: '同期 0→1 上线 4 款矩阵产品',
        body: '先后上线超级图图（tutu.aismrti.com，AI 图像创作 / 异步绘图排程 / 版权校验）、觉醒学院（jxxy.aismrti.com，创作者课程与留存）、笔尖数据（bijiandata.com，跨平台媒体文章数据中心）与应用商城/平台中心（aiawaken.com，依托 businessId 支持单账号多店铺多应用）。',
        provenance: '5 LIVE DOMAINS · MULTI-TENANT BUSINESSID',
      },
      {
        heading: '五大通用中台 100% SDK 复用 · 上线周期缩至 1 个月',
        body: '抽离沉淀用户中心（多租户隔离）、支付中心（三级计费状态机）、数据中心（文章与流水）、SSO 单点登录（JWE 跨 5 站统一令牌）与创作中心（中心化 AI 网关）五大中台，核心 SDK 复用率 100%，新业务平台研发周期从 3–4 个月压至 1 个月。',
        provenance: '5 SHARED MID-PLATFORMS · 3–4 MO → 1 MO',
      },
      {
        heading: '三级计费状态机 · 中心化 AI 网关与 3 人运维',
        body: '设计「平台币 + 会员 + 应用积分」三级计费与严格支付状态机，对齐订单、会员与分销财务账；中心化 AI 创作网关统一多模型/Key 管控与成本监控，并对外开放产品 apikey 支持 B 端接入。底层由 SpringBoot + Nacos + RocketMQ + OpenResty + Docker 配合 Webhook 告警支撑 3 人运维。',
        provenance: 'SPRINGBOOT · NACOS · ROCKETMQ · OPENRESTY',
      },
    ],
    specs: {
      architecture: ['Java (SpringBoot) + Nacos + RocketMQ + OpenResty + Docker', 'Vue3 + TypeScript + JWE 跨 5 站 SSO 统一令牌', 'businessId 多租户 + 平台币/会员/积分三级计费状态机'],
      metrics: ['3 人核心团队 0→1 上线 5 款独立域名 AI SaaS', '1.5 万+ 注册用户 / 千级日活 / 20W+/月 GMV', '五大中台 SDK 100% 复用 / 新平台上新周期 3–4 月 → 1 月'],
      deliverables: ['智能笔尖 / 超级图图 / 觉醒学院 / 笔尖数据 / 应用商城', '用户 / 支付 / 数据 / SSO / 创作五大通用中台与 SDK', '中心化 AI 创作网关（支持对外开放 B 端 apikey）'],
    },
    sheets: [
      { code: '01', tag: '主营收 SaaS', stat: '20W+', title: '智能笔尖 1 分钟图文生产闭环', summary: 'aibijian.com · 1.5 万+ 注册 · 千级日活 · 20W+/月' },
      { code: '02', tag: '5 款上线产品', stat: '5 款', title: '同期 0→1 上线 5 款矩阵产品', summary: '超级图图 · 觉醒学院 · 笔尖数据 · 多租户商城' },
      { code: '03', tag: '五大复用中台', stat: '1 个月', title: '五大通用中台 100% SDK 复用', summary: '用户 / 支付 / 数据 / SSO / 创作 · 周期 3–4 月 → 1 月' },
      { code: '04', tag: '计费与 AI 网关', stat: '3-Tier', title: '三级计费状态机与中心化网关', summary: '平台币 + 会员 + 积分 · 对外开放 B 端 apikey' },
      { code: '05', tag: '分布式与运维', stat: '3 人', title: '3 人运维的分布式微服务底座', summary: 'SpringBoot · Nacos · RocketMQ · OpenResty · Docker' },
    ],
  },
  'career-chronicle': {
    longDescription:
      '按时间顺序归档两家公司的 25 项具体交付记录：2025.01–2026.01 在知墨觉醒 AI 完成 5 款商业化 AI SaaS 与五大复用中台（11 项）；2026.02 至今在数智玄策科技历任 AI 咨询架构师、AI 方案研究院主 R 与广深 FDE 团队负责人，累计完成 14 项客户系统、课题底座与组织机制交付。',
    authorBio:
      '2025.06 毕业于广州商学院（黄埔）本科。从 3 人 C 端 SaaS 全栈起步，再到广深 9 人 B 端 FDE 交付团队负责，两段经历共沉淀 25 项可核对实录。',
    evidenceGrid: [
      {
        heading: '数智玄策 · 阶段三（2026.08–至今）· FDE 负责人与 Tag 战役',
        body: '从 1 人扩编至广深 9 人在岗（累计带教 11 人，11/11 通过官方认证），沉淀 137 案例、58 弹药、61 方案、91.8% 派单智能体与双轨考核 SOP；统筹 142 家 / 866 万 ARR 老客盘（Q4 NDR 106.65%），交付澎尼、GL.iNet、什方/柯达尔、莎诺、翰林与 Miutenn。',
        provenance: 'SHUZHI XUANCE · STAGE 03 · 8 ITEMS',
      },
      {
        heading: '数智玄策 · 阶段一二（2026.02–2026.08）· 破冰与研究院',
        body: '入职 4 周凭借白鹿会双 P0 项目（Go+pgvector RAG V1→V3 + 电商学院毛利 BI）与跨境 Multi-Agent 选品（一方蔚、氦星、云泽 Beelink）转正；05–08 月发起内部 AI 方案研究院并主 R 发布 12 项双审课题，全年累计 256 场亲自发起或主讲妙记。',
        provenance: 'SHUZHI XUANCE · STAGE 01–02 · 6 ITEMS',
      },
      {
        heading: '知墨觉醒 AI · 产品线（2025.01–2026.01）· 5 款线上 SaaS',
        body: '3 人核心团队向 CTO 汇报，从 0 到 1 上线智能笔尖（aibijian.com，1.5 万+ 注册 / 20W+/月 GMV）、超级图图、觉醒学院、笔尖数据及多租户应用商城/平台中心，独立完成前后端、会员、风格商城与分销结算。',
        provenance: 'ZHIMO JUEXING AI · 5 LIVE SAAS PRODUCTS',
      },
      {
        heading: '知墨觉醒 AI · 中台线（2025.01–2026.01）· 五大中台与底座',
        body: '以 Java (SpringBoot) + Nacos + RocketMQ + OpenResty + Docker 落地微服务底座与 Webhook 告警，抽象用户、支付、数据、SSO（JWE）、创作五大通用中台及统一 SDK（100% 复用），新平台上线周期由 3–4 个月压至 1 个月。',
        provenance: 'ZHIMO JUEXING AI · 5 MID-PLATFORMS + OPS',
      },
    ],
    specs: {
      architecture: ['数智玄策：FDE 交付机制 · 企业内网 AI · RAG V1→V3 · Multi-Agent', '知墨觉醒：SpringBoot 微服务 · 五大中台 · 多租户三级计费', '教育背景：广州商学院（黄埔）· 本科 · 2025.06'],
      metrics: ['2 家公司 · 25 项完整一线交付（14 项 ToB + 11 项 SaaS）', '142 家 / 866 万 ARR / NDR 106.65% / 日消耗 +240%', '1.5 万+ SaaS 注册 / 20W+/月 GMV / 5 款线上产品'],
      deliverables: ['14 项数智玄策客户、研究院与组织机制实录', '11 项知墨觉醒产品矩阵与中台架构实录', '公开验证入口：resume.exonflow.com · /llms.txt · GitHub'],
    },
    sheets: [
      { code: '01', tag: '数智玄策 · 阶段三', stat: '2026.08', title: '广深 FDE 负责人与 Tag 新战役', summary: '9 人梯队 · 142 家盘 · 137 案例 · 多客高消耗落地' },
      { code: '02', tag: '数智玄策 · 阶段一二', stat: '12 项', title: '4 周转正破冰与 AI 方案研究院', summary: '白鹿会 V1→V3 · 选品盲审 · 12 项双审技术课题' },
      { code: '03', tag: '知墨觉醒 · 产品线', stat: '11 项', title: '3 人团队 0→1 五款 AI SaaS', summary: '智能笔尖 1.5W+ 注册 20W+/月 · 5 款线上站点' },
      { code: '04', tag: '知墨觉醒 · 中台线', stat: '5 中台', title: '五大通用中台与微服务底座', summary: 'SpringBoot + Nacos + RocketMQ · 周期缩至 1 月' },
      { code: '05', tag: '档案总览', stat: '25 项', title: '25 项实录与教育背景索引', summary: '数智玄策 14 项 + 知墨觉醒 11 项 · 本科 2025.06' },
    ],
  },
  'builder-manifesto': {
    longDescription:
      '过去两年横跨 3 人 C 端 SaaS 和 142 家 B 端企业交付，慢慢攒下四条做系统的具体习惯：客户缺专职 IT 时及时从自研退回零运维，涉及财务和 ERP 时把只读红线写死在代码网关，跑通一次的交付顺手拆成标准套件或中台。这册汇总了这四条判断、常用技术栈和联系方式。',
    authorBio:
      'Lowkii，常驻深圳。本站使用 Blender 建模 + React Three Fiber + XState v5 构建，另提供经典单栏编辑体简历站（resume.exonflow.com）与纯文本 /llms.txt。',
    evidenceGrid: [
      {
        heading: '01 · 架构克制，先算组织运维账',
        body: '不为炫技而自研。白鹿会客户缺少专职 IT，我就停掉自己写的 Go + pgvector 服务迁回零运维飞书知识空间；澎尼遇到内网隔离与云端排队成本，就果断下沉到内网 Docker Dify。架构要和客户团队的实际承载力对齐。',
        provenance: 'GO (GIN) · JAVA (SPRINGBOOT) · PGVECTOR · DOCKER · NACOS',
      },
      {
        heading: '02 · 用确定性规则锁住模型边界',
        body: '把大模型留在最擅长的一步。广联智通 SAP 对账在网关层严禁写回；一方蔚选品前置认证/侵权硬红线并跑 10 组盲测；氦星把 4 万字 Prompt 拆成五段加四角色圆桌盲审，再用 Hook 调用溯源台账定位问题。',
        provenance: 'MULTI-AGENT · SKILL / MCP · HOOK TRACE · DIFY · RERANK',
      },
      {
        heading: '03 · 把单次交付抽成可复用系统',
        body: '一次救火只解决眼前一个客户。习惯在项目结束后顺手抽离标准资产：58 套复刻弹药库、91.8% 有效率的售前派单智能体、Lowkii / Lulon 数字同事、双轨量化考核 SOP，以及知墨觉醒的五大通用中台。',
        provenance: '58 KITS · DISPATCH AGENT · DUAL-TRACK SOP · 5 MID-PLATFORMS',
      },
      {
        heading: '04 · 人类阅读与 Agent 读取并行',
        body: '习惯把代码、交互和文字一起收口。除了眼前的 3D 便签展厅和经典单栏简历站（resume.exonflow.com），本站同步维护纯文本 /llms.txt，方便搜索引擎或 AI Agent 直接读取完整的结构化事实档案。',
        provenance: 'TYPESCRIPT · REACT / NEXT.JS / VUE3 · /LLMS.TXT',
      },
    ],
    specs: {
      architecture: ['后端与数据：Go (Gin)、Java (SpringBoot)、PostgreSQL/pgvector、Redis、Nacos、RocketMQ', 'AI 与自动化：Multi-Agent、Rerank、Dify、飞书 Tag、Skill/MCP、Hook 溯源、Browser RPA', '前端与工程：TypeScript、React 19 / Next.js / Vue3、OpenResty、Docker、Three.js / Blender'],
      metrics: ['常驻深圳 · 支持远程或现场技术交流', '所有项目案例与数字均与 /llms.txt 及纸质简历一致', '开源项目持续更新于 github.com/sup-lh'],
      deliverables: ['邮箱：suplin00001@gmail.com', 'GitHub：github.com/sup-lh', '经典简历站：resume.exonflow.com · 机器可读：/llms.txt'],
    },
    sheets: [
      { code: '01', tag: '判断 01', stat: '01', title: '架构克制，先算组织运维账', summary: '白鹿会退回零运维 · 澎尼下沉内网容器' },
      { code: '02', tag: '判断 02', stat: '02', title: '用确定性规则锁住模型边界', summary: '硬红线熔断 · 离线盲测 · SAP 只读网关' },
      { code: '03', tag: '判断 03', stat: '03', title: '把单次交付抽成可复用系统', summary: '58 套弹药 · 派单智能体 · 五大通用中台' },
      { code: '04', tag: '技术栈与双轨站', stat: 'LLMS', title: '从全栈后端到 Agent 工程实录', summary: 'Go / Java / TS / Python · 同步提供 /llms.txt' },
      { code: '05', tag: '联系方式', stat: 'PING', title: '联系 Lowkii 与公开档案入口', summary: 'suplin00001@gmail.com · github.com/sup-lh' },
    ],
  },
}

interface DetailMagazineViewProps {
  initialPadIndex: number
  activeDetailIndex: number
  onActiveDetailChange: (idx: number) => void
  onHoverTab: (tabIndex: number | null) => void
  onOpenSheet: (padIndex: number, sheetIndex: number) => void
  onOpenDeskFlip: (padIndex: number) => void
}

export function DetailMagazineView({
  initialPadIndex,
  activeDetailIndex,
  onActiveDetailChange,
  onHoverTab,
  onOpenSheet,
  onOpenDeskFlip,
}: DetailMagazineViewProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const chapterRefs = useRef<(HTMLElement | null)[]>([])
  const paintingCardRefs = useRef<(HTMLDivElement | null)[]>([])
  const rightColRefs = useRef<(HTMLDivElement | null)[]>([])
  const [selectedPreviewSheet, setSelectedPreviewSheet] = useState<Record<string, number>>({})

  // Jump straight to the clicked note's full-bleed chapter on open or top-ribbon switch!
  useEffect(() => {
    const scroller = scrollerRef.current
    const target = chapterRefs.current[initialPadIndex]
    if (scroller && target) {
      scroller.scrollTop = target.offsetTop
    }
  }, [initialPadIndex])

  // 60fps zero-rerender DOM choreography for enter & ESC reverse transitions (Images 1, 5, 6, 7!)
  useEffect(() => {
    const applyTransitionDom = (snap: DetailTransitionSnapshot) => {
      const scroller = scrollerRef.current
      const isAnim = snap.phase === 'entering' || snap.phase === 'exiting'
      const t = isAnim ? snap.progress : 1
      const anchor = snap.anchorPadIndex
      const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768

      if (scroller) {
        if (snap.phase === 'exiting' && snap.progress > 0.94) {
          const anchorEl = chapterRefs.current[anchor]
          if (anchorEl) scroller.scrollTop = anchorEl.offsetTop
        }
        // When entering/exiting from Shelf (Image 7), fade the detail backdrop smoothly over the shelf void!
        scroller.style.opacity =
          snap.source === 'shelf' && isAnim ? String(Math.max(0.01, Math.min(1, t * 1.35))) : '1'
        scroller.style.overflowY = isAnim ? 'hidden' : 'auto'
      }

      const paintEl = paintingCardRefs.current[anchor]
      const rightEl = rightColRefs.current[anchor]

      if (paintEl) {
        if (!isAnim || !isDesktop) {
          paintEl.style.width = ''
          paintEl.style.transform = ''
          paintEl.style.zIndex = ''
        } else if (snap.source === 'stage') {
          // Exact Images 1, 5, 6: oil painting smoothly shrinks 100% -> 58% on enter, expands 58% -> 100% on ESC!
          const extraPct = (1 - t) * 74.5
          paintEl.style.width = `calc(100% + ${extraPct.toFixed(2)}%)`
          paintEl.style.transform = ''
          paintEl.style.zIndex = '20'
        } else {
          // Exact Image 7: oil painting rises smoothly UP from bottom edge behind the lifting shelf pad!
          const riseVh = (1 - t) * 58
          paintEl.style.width = ''
          paintEl.style.transform = `translate3d(0, ${riseVh.toFixed(2)}vh, 0)`
          paintEl.style.zIndex = ''
        }
      }

      if (rightEl) {
        if (!isAnim) {
          rightEl.style.opacity = ''
          rightEl.style.transform = ''
        } else {
          const textT = Math.max(0, Math.min(1, (t - 0.32) / 0.68))
          rightEl.style.opacity = textT.toFixed(3)
          rightEl.style.transform = `translate3d(0, ${((1 - textT) * 26).toFixed(1)}px, 0)`
        }
      }
    }

    applyTransitionDom(getDetailTransition())
    return subscribeDetailTransition(applyTransitionDom)
  }, [initialPadIndex])

  // Clean up registered DOM refs on unmount
  useEffect(() => {
    return () => {
      for (let i = 0; i < FIELD_PADS.length; i++) {
        registerDetailPaintingEl(i, null)
      }
    }
  }, [])

  // Continuous scroll spy across all 6 full-bleed chapters -> updates active chapter + URL (/note/<slug>)!
  const handleScroll = () => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const probeY = scroller.scrollTop + scroller.clientHeight * 0.36

    let bestIdx = 0
    for (let i = 0; i < FIELD_PADS.length; i++) {
      const el = chapterRefs.current[i]
      if (!el) continue
      const top = el.offsetTop
      const bottom = top + el.offsetHeight
      if (probeY >= top && probeY < bottom) {
        bestIdx = i
        break
      }
      if (probeY >= bottom) bestIdx = i
    }

    if (bestIdx !== activeDetailIndex) {
      onActiveDetailChange(bestIdx)
    }
  }

  return (
    <div
      ref={scrollerRef}
      onScroll={handleScroll}
      className="fixed inset-0 z-[15] overflow-y-auto scroll-auto"
    >
      {FIELD_PADS.map((pad: FieldPadMeta, idx: number) => {
        const cfg = (caseStages.cases as Record<string, StageCaseConfig>)[pad.id]
        const theme = DETAIL_CHAPTER_THEMES[pad.id] ?? DETAIL_CHAPTER_THEMES['fde-engine']
        const data = EDITORIAL_DATA[pad.id] ?? EDITORIAL_DATA['fde-engine']
        const activeSheetNum = selectedPreviewSheet[pad.id] ?? 1
        const previewSheet = data.sheets[activeSheetNum - 1] ?? data.sheets[0]

        return (
          <article
            key={pad.id}
            ref={(el) => {
              chapterRefs.current[idx] = el
            }}
            style={{
              background: theme.bgGradient,
              color: theme.textColor,
            }}
            className="relative w-full pt-[114px] pb-24"
          >
            {/* ========================================================================
                BAND 1: Split Hero (Left 58% Painting tracked by 3D Pad | Right 42% Manuscript)
                Matches Stripe Press Images 1 & 2 (scrolls naturally up so 3D pad exits top!)
               ======================================================================== */}
            <div className="w-full px-3 sm:px-5 lg:px-7 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-9 items-start">
              {/* Left 58% (7 cols): Sticky within Band 1 so painting accompanies intro, then scrolls UP cleanly into Band 2! */}
              <div className="md:col-span-7 md:sticky md:top-[116px]">
                <div
                  ref={(el) => {
                    paintingCardRefs.current[idx] = el
                    registerDetailPaintingEl(idx, el)
                  }}
                  className="relative w-full h-[54vh] md:h-[74vh] rounded-[10px] overflow-hidden select-none will-change-transform"
                >
                  <img
                    src={cfg.backgroundImage}
                    alt={pad.title}
                    loading={idx <= 1 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover scale-[1.02]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: theme.isDark
                        ? 'linear-gradient(180deg, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.06) 55%, rgba(0,0,0,0.36) 100%)'
                        : 'linear-gradient(180deg, rgba(250,248,243,0.12) 0%, transparent 55%, rgba(0,0,0,0.18) 100%)',
                    }}
                  />
                </div>
              </div>

              {/* Right 42% (5 cols): Quiet Swiss Editorial Intro + Borderless Instrument + Hairline Actions */}
              <div
                ref={(el) => {
                  rightColRefs.current[idx] = el
                }}
                data-ui-interactive="true"
                className="md:col-span-5 space-y-6 md:pt-2 md:pr-2 will-change-transform"
              >
                <div
                  className="space-y-2 pb-6 border-b"
                  style={{ borderColor: theme.ruleColor }}
                >
                  <div
                    className="font-mono-tech text-[11px] tracking-[0.08em]"
                    style={{ color: theme.mutedColor }}
                  >
                    {pad.index} / 06
                  </div>
                  <h1 className="font-display-serif text-[40px] sm:text-[48px] leading-[1.03] tracking-[-0.02em]">
                    {pad.ribbonTitle}
                  </h1>
                  <div className="text-[17px] font-medium opacity-85 pt-0.5">{pad.title}</div>
                </div>

                <div className="space-y-5">
                  <p className="text-[14.5px] leading-[1.85] opacity-85">{data.longDescription}</p>
                  <ManuscriptWidget padId={pad.id} isDark={theme.isDark} />
                </div>

                {/* Hairline Action Rows (Stripe Press & Swiss Paper Editorial — zero pill soup!) */}
                <div
                  className="border-t divide-y"
                  style={{ borderColor: theme.ruleColor }}
                >
                  <button
                    type="button"
                    onClick={() => onOpenSheet(idx, 1)}
                    className="cursor-pointer w-full py-3.5 flex items-center justify-between text-[13.5px] hover:opacity-65 transition-opacity"
                    style={{ borderColor: theme.ruleColor }}
                  >
                    <span>180° 翻开实印便签</span>
                    <ArrowRight className="w-4 h-4 opacity-55" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenDeskFlip(idx)}
                    className="cursor-pointer w-full py-3.5 flex items-center justify-between text-[13.5px] hover:opacity-65 transition-opacity"
                    style={{ borderColor: theme.ruleColor }}
                  >
                    <span>360° 立架速查</span>
                    <ArrowRight className="w-4 h-4 opacity-55" />
                  </button>
                </div>
              </div>
            </div>

            {/* ========================================================================
                BAND 2: 100% Full-Width 2×2 Editorial Evidence Grid (Zero fake quotes, zero English provenance noise!)
               ======================================================================== */}
            <section
              data-ui-interactive="true"
              className="w-full px-4 sm:px-8 lg:px-12 mt-24 pt-8 border-t"
              style={{ borderColor: theme.ruleColor }}
            >
              <div
                className="text-[12px] tracking-[0.04em] mb-10"
                style={{ color: theme.mutedColor }}
              >
                关键交付记录
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
                {data.evidenceGrid.map((item, eIdx) => (
                  <div
                    key={item.heading}
                    className="pb-8 border-b space-y-3"
                    style={{ borderColor: theme.ruleColor }}
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className="font-mono-tech text-[11.5px] shrink-0"
                        style={{ color: theme.accentColor }}
                      >
                        0{eIdx + 1}
                      </span>
                      <h3 className="text-[16px] font-semibold tracking-[-0.01em] leading-snug">
                        {item.heading}
                      </h3>
                    </div>
                    <p className="text-[14.5px] leading-[1.82] opacity-82">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ========================================================================
                BAND 3: 100% Full-Width Specs (Left) + Borderless Sheet Preview & 01-05 Selector (Right)
               ======================================================================== */}
            <section
              data-ui-interactive="true"
              className="w-full px-4 sm:px-8 lg:px-12 mt-20 pt-8 border-t grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
              style={{ borderColor: theme.ruleColor }}
            >
              {/* Left 50%: Hairline Technical Spec Rows */}
              <div className="lg:col-span-6 divide-y" style={{ borderColor: theme.ruleColor }}>
                {[
                  { label: '架构', rows: data.specs.architecture },
                  { label: '结果', rows: data.specs.metrics },
                  { label: '产出', rows: data.specs.deliverables },
                ].map((block) => (
                  <div
                    key={block.label}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3"
                    style={{ borderColor: theme.ruleColor }}
                  >
                    <div
                      className="sm:col-span-3 text-[12.5px] pt-0.5"
                      style={{ color: theme.mutedColor }}
                    >
                      {block.label}
                    </div>
                    <ul className="sm:col-span-9 space-y-1.5 text-[13.5px] leading-relaxed opacity-85">
                      {block.rows.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Right 50%: Borderless Editorial Sheet Preview + 01..05 Selector */}
              <div className="lg:col-span-6 space-y-6">
                <div
                  className="py-5 border-t border-b space-y-4"
                  style={{ borderColor: theme.ruleColor }}
                >
                  <div className="flex items-center justify-between text-[12px] opacity-60">
                    <span>
                      第 {previewSheet.code} 页 · {previewSheet.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenSheet(idx, activeSheetNum)}
                      className="cursor-pointer inline-flex items-center gap-1 opacity-100 hover:opacity-65 transition-opacity"
                      style={{ color: theme.textColor }}
                    >
                      <span>翻开此页</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    <div
                      className="font-display-serif italic text-[54px] sm:text-[62px] leading-none"
                      style={{ color: theme.accentColor }}
                    >
                      {previewSheet.stat}
                    </div>
                    <h4 className="text-[19px] font-semibold pt-1">{previewSheet.title}</h4>
                    <p className="text-[13.5px] opacity-75 leading-relaxed">{previewSheet.summary}</p>
                  </div>
                </div>

                {/* 01..05 Minimal Hairline Selector Strip (no rounded card boxes) */}
                <div className="grid grid-cols-5 gap-3">
                  {data.sheets.map((sh, sIdx) => {
                    const num = sIdx + 1
                    const isPicked = num === activeSheetNum
                    return (
                      <button
                        key={sh.code}
                        type="button"
                        onMouseEnter={() => onHoverTab(num)}
                        onMouseLeave={() => onHoverTab(null)}
                        onClick={() =>
                          setSelectedPreviewSheet((prev) => ({ ...prev, [pad.id]: num }))
                        }
                        className="cursor-pointer text-left pt-2.5 border-t transition-opacity"
                        style={{
                          borderColor: isPicked ? theme.accentColor : theme.ruleColor,
                          opacity: isPicked ? 1 : 0.55,
                        }}
                      >
                        <div className="font-display-serif italic text-[20px] leading-none truncate">
                          {sh.stat}
                        </div>
                        <div className="text-[11px] leading-snug mt-1.5 line-clamp-2 opacity-80">
                          {sh.tag}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </section>
          </article>
        )
      })}

      {/* Closing Full-Bleed Editorial Colophon Footer — zero pill soup! */}
      <footer
        data-ui-interactive="true"
        className="w-full px-6 sm:px-10 lg:px-14 py-20 bg-[#141518] text-[#EFECE3] border-t border-white/12 space-y-8"
      >
        <p className="font-display-serif text-[28px] sm:text-[38px] leading-[1.32] max-w-4xl text-[#8FD4A8]">
          把模糊业务拆成确定性系统，也把组织机制、办公协同和工具做成能反复复制的作品。
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/12 text-[13px]">
          <div className="opacity-55">Lowkii · 深圳</div>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="mailto:suplin00001@gmail.com"
              className="inline-flex items-center gap-1 hover:opacity-65 transition-opacity"
            >
              <span>suplin00001@gmail.com</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a
              href="https://github.com/sup-lh"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:opacity-65 transition-opacity"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a
              href="https://resume.exonflow.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:opacity-65 transition-opacity"
            >
              <span>经典简历站</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:opacity-65 transition-opacity"
            >
              <span>/llms.txt</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
