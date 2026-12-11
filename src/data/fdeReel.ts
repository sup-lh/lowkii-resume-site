import manifest from './fdeReelManifest.json'

export interface ReelChapterMark {
  timeSec: number
  label: string
}

export interface FdeReelFilm {
  id: string
  index: string
  title: string
  shortTitle: string
  subtitle: string
  category: string
  date: string
  durationSec: number
  aspectLabel: string
  summary: string
  highlights: readonly string[]
  linkedChapterSlug: string
  liveUrl?: string
  liveLabel?: string
  videoUrl: string
  coverUrl: string
  landscapeCoverUrl: string
  chapters: readonly ReelChapterMark[]
}

interface CuratedFilmMeta {
  title: string
  shortTitle: string
  subtitle: string
  category: '业务工作台' | '跨境增长' | '企业交付'
  summary: string
  highlights: readonly string[]
  linkedChapterSlug: string
  liveUrl?: string
  liveLabel?: string
  chapters: readonly ReelChapterMark[]
}

const CURATED_FILMS: Record<string, CuratedFilmMeta> = {
  'creator-sampling-loop': {
    title: '达人寄样履约与爆款拆解闭环',
    shortTitle: '达人寄样与爆款拆解',
    subtitle: 'Creator Sampling Fulfillment & Viral Teardown Loop',
    category: '跨境增长',
    summary:
      '寄样履约与爆款拆解接在同一条线：三天成交自动分档放行，签收自动催拍，高转化视频拆成双脚本复用。',
    highlights: ['三天成交自动分档', '三站物流接力催拍', '35mm 双脚本爆款拆解'],
    linkedChapterSlug: 'flagship-clients',
    chapters: [
      { timeSec: 0, label: '寄样失联痛点' },
      { timeSec: 7.2, label: '双线合流' },
      { timeSec: 13.5, label: '成交分档封箱' },
      { timeSec: 19.6, label: '三站接力催拍' },
      { timeSec: 24.4, label: '双脚本拆解' },
      { timeSec: 30.3, label: '人工接管护栏' },
    ],
  },
  'competitor-analysis-pipeline': {
    title: '自动竞品分析流水线',
    shortTitle: '自动竞品分析流水线',
    subtitle: 'Automated Competitor Teardown & Price-Gap Gallery',
    category: '跨境增长',
    summary:
      '入口压到单品名后台深跑，按统一口径拆差评痛点与价格带空档，九项质检入库，非公开数诚实标「公开估算」。',
    highlights: ['单品名定锚深跑', '价格带空档与九项体检', '非公开指标诚实标估算'],
    linkedChapterSlug: 'flagship-clients',
    chapters: [
      { timeSec: 0, label: '调研口径撕裂' },
      { timeSec: 7.36, label: '单品名定锚' },
      { timeSec: 11.4, label: '价格带与差评' },
      { timeSec: 19.3, label: '九项质检入库' },
      { timeSec: 22.96, label: '诚实估算底线' },
      { timeSec: 31.96, label: '参谋不越权' },
    ],
  },
  'it-ticket-knowledge-tower': {
    title: 'IT 工单自助闭环与知识塔',
    shortTitle: 'IT 工单自助与知识塔',
    subtitle: 'Self-Service IT Ticketing & Compounding Knowledge Tower',
    category: '企业交付',
    summary:
      '历史库 7×24 秒答高频报障，未命中自动建单入独立话题轨无缝升级 @L2，结案即结晶入知识塔持续减负。',
    highlights: ['未关工单去重秒答', '独立话题轨 @L2 升级', '结案结晶入知识塔'],
    linkedChapterSlug: 'flagship-clients',
    chapters: [
      { timeSec: 0, label: '高频报障轰炸' },
      { timeSec: 5.7, label: '私聊转派断链' },
      { timeSec: 10.2, label: '知识塔去重秒答' },
      { timeSec: 17.5, label: '独立话题轨建单' },
      { timeSec: 24.8, label: '@L2 同轨升级' },
      { timeSec: 29.0, label: '结案结晶入塔' },
    ],
  },
  'crossborder-email-archiver': {
    title: '跨境电商邮箱自动归档成册',
    shortTitle: '跨境邮箱自动归档成册',
    subtitle: 'Cross-Border Order Email Threading & Archival Folio',
    category: '企业交付',
    summary:
      '云端自动归拢订单往来邮件与结款凭证，唯一编号静默去重、拒绝堆砌半成品，终态结款一键装订成册。',
    highlights: ['多封往来磁吸归拢', '唯一编号静默去重', '终态完结一册装订'],
    linkedChapterSlug: 'fde-engine',
    chapters: [
      { timeSec: 0, label: '收发散落掩埋' },
      { timeSec: 10.3, label: '丝线磁吸归拢' },
      { timeSec: 14.1, label: '唯一编号去重' },
      { timeSec: 18.2, label: '横穿七阶凭证' },
      { timeSec: 25.1, label: '拒堆半成品' },
      { timeSec: 29.4, label: '终态火漆成册' },
    ],
  },
  'benchmark-video-teardown': {
    title: '对标视频防串品拆解流水线',
    shortTitle: '对标视频防串品拆解',
    subtitle: 'Anti-Category-Drift Benchmark Video Teardown Pipeline',
    category: '跨境增长',
    summary:
      '拉回无水印原片先抽帧验真拦截假片，硬锁自家产品防写串品类；缺数宁可留白绝不编造，遇验证稳交人工。',
    highlights: ['抽帧验真拦假片', '硬锁自有产品防串品', '缺数留白与人工接管'],
    linkedChapterSlug: 'flagship-clients',
    chapters: [
      { timeSec: 0, label: '借壳串品痛点' },
      { timeSec: 3.81, label: '抽帧验真拦截' },
      { timeSec: 12.17, label: '拆钩锁死自家货' },
      { timeSec: 22.37, label: '缺数留白不编' },
      { timeSec: 27.81, label: '倒查与人工接管' },
      { timeSec: 34.39, label: '收束落版' },
    ],
  },
  'global-feedback-loop': {
    title: '全球用户反馈闭环',
    shortTitle: '全球用户反馈闭环',
    subtitle: 'Global Hardware VOC Clustering & Release Follow-Up Loop',
    category: '企业交付',
    summary:
      '多国客诉自动归并分流，敏感红线锁死绝不代发；固件发版按机型/市场/批次捞旧账逐条回访，过审再沉淀知识库。',
    highlights: ['多国客诉自动归并', '赔偿退款红线硬锁', '发版捞旧账闭环回访'],
    linkedChapterSlug: 'fde-engine',
    chapters: [
      { timeSec: 0, label: '改完却烂尾' },
      { timeSec: 6.38, label: '归并分流与红线' },
      { timeSec: 16.38, label: '缺陷评审回写' },
      { timeSec: 23.22, label: '发版三轴捞旧账' },
      { timeSec: 33.86, label: '回访过审入库' },
      { timeSec: 41.78, label: '人机责任边界' },
    ],
  },
  'product-selection-pipeline': {
    title: '跨境选品决策流水线',
    shortTitle: '跨境选品决策流水线',
    subtitle: 'Five-Layer Evidence & Four-Role Blind Review Selection',
    category: '跨境增长',
    summary:
      '先过成本/尺寸/专利硬红线，缺证据直标「待补」绝不硬猜；四视角背靠背盲审把分歧摊桌拍板，否决坑回流经验库。',
    highlights: ['硬红线前置拦截', '缺证据诚实标待补', '四视角盲审经验回流'],
    linkedChapterSlug: 'flagship-clients',
    chapters: [
      { timeSec: 0, label: '三小时选品拉扯' },
      { timeSec: 6.36, label: '五层证据架构' },
      { timeSec: 9.35, label: '硬红线准入闸门' },
      { timeSec: 16.12, label: '差评与待补透明' },
      { timeSec: 24.55, label: '四视角圆桌盲审' },
      { timeSec: 34.48, label: '否决回流经验库' },
    ],
  },
  'invoice-reimbursement-loop': {
    title: '发票报销自动闭环',
    shortTitle: '发票报销自动闭环',
    subtitle: 'Zero-OCR Multimodal Invoice Deduplication & Ledger Loop',
    category: '企业交付',
    summary:
      '发票入群自动拆解归类与全库查重拦截重复报销，主单/明细/原件齐备解锁审批，零外采 OCR 跑通多模态成账。',
    highlights: ['原生多模态拆解归类', '双主键全库防重报', '时序锁三齐放行审批'],
    linkedChapterSlug: 'fde-engine',
    chapters: [
      { timeSec: 0, label: '发票入群出发' },
      { timeSec: 4.88, label: '拆解归类校准' },
      { timeSec: 12.88, label: '全库查重闸门' },
      { timeSec: 19.64, label: '三齐时序锁审批' },
      { timeSec: 29.85, label: '零 OCR 成账回写' },
      { timeSec: 35.35, label: '收束落版' },
    ],
  },
  'decision-workbench': {
    title: '经营决策工作台 · 防幻觉嵌入式 AI',
    shortTitle: '经营决策工作台',
    subtitle: 'Decision Workbench · Embedded Anti-Hallucination AI',
    category: '业务工作台',
    summary:
      '多店铺经营防幻觉 AI 工作台：三态数据严格隔离，行级权限锁死，AI 嵌在现场逐数精确验算。',
    highlights: ['数据三态诚实隔离', 'AI 原位嵌在业务现场', '确定性精确验算防编数'],
    linkedChapterSlug: 'builder-craft',
    liveUrl: 'https://tkpanel.exonflow.com',
    liveLabel: 'tkpanel.exonflow.com',
    chapters: [
      { timeSec: 0, label: '账本校准台' },
      { timeSec: 5.05, label: '数据三态' },
      { timeSec: 10.95, label: '权限锁死' },
      { timeSec: 16.38, label: 'AI 长在现场' },
      { timeSec: 23.06, label: '精确验算' },
      { timeSec: 30.72, label: '晨报底座' },
    ],
  },
  'overseas-growth-workbench': {
    title: '海外增长工作台 · 内容与投放双轨闭环',
    shortTitle: '海外增长工作台',
    subtitle: 'Overseas Growth Workbench · Dual-Track Publishing & Ads',
    category: '业务工作台',
    summary:
      '日常发布与付费投流双轨隔离，过审自动顺延排期，测试组默认暂停把预算开关留给人。',
    highlights: ['日常与投流分轨运转', '测试组默认暂停护栏', '全链路漏斗与素材复用'],
    linkedChapterSlug: 'builder-craft',
    liveUrl: 'https://miutenn.exonflow.com',
    liveLabel: 'miutenn.exonflow.com',
    chapters: [
      { timeSec: 0, label: '秩序转化机' },
      { timeSec: 4.5, label: '分轨运转' },
      { timeSec: 8.9, label: '审核顺延' },
      { timeSec: 14.7, label: '暂停护栏' },
      { timeSec: 22.1, label: '素材复用' },
      { timeSec: 27.1, label: '双端底座' },
    ],
  },
}

function inferTitleFromDir(sourceDir: string): string {
  return sourceDir
    .replace(/^\d{4}-\d{2}-\d{2}_/, '')
    .replace(/_作品集短片$/, '')
    .replace(/_/g, ' · ')
}

export const FDE_REEL_FILMS: readonly FdeReelFilm[] = manifest.items.map((item, idx) => {
  const curated = CURATED_FILMS[item.id]
  const fallbackTitle = inferTitleFromDir(item.sourceDir)
  const aspectLabel = item.height > item.width ? '9:16 竖屏' : '16:9 横屏'
  return {
    id: item.id,
    index: String(idx + 1).padStart(2, '0'),
    title: curated?.title ?? fallbackTitle,
    shortTitle: curated?.shortTitle ?? fallbackTitle,
    subtitle: curated?.subtitle ?? 'FDE Production Artifact · Demo Film',
    category: curated?.category ?? '企业交付',
    date: item.date.replace(/-/g, '.'),
    durationSec: item.durationSec,
    aspectLabel,
    summary:
      curated?.summary ??
      '一线 FDE 真实交付抽象沉淀的产品短片，聚焦真实业务架构、工程边界与可复刻工作流。',
    highlights: curated?.highlights ?? ['一线真实交付沉淀', '脱敏架构实录', 'StillCast 同步归档'],
    linkedChapterSlug: curated?.linkedChapterSlug ?? 'builder-craft',
    liveUrl: curated?.liveUrl,
    liveLabel: curated?.liveLabel,
    videoUrl: item.videoUrl,
    coverUrl: item.coverUrl,
    landscapeCoverUrl: item.landscapeCoverUrl,
    chapters: curated?.chapters ?? [{ timeSec: 0, label: '完整实录' }],
  }
})

export const FDE_REEL_CATEGORIES: readonly string[] = [
  '全部',
  ...Array.from(new Set(FDE_REEL_FILMS.map((f) => f.category))),
]
