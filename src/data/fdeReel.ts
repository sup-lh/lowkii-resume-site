import manifest from './fdeReelManifest.json'

export interface ReelChapterMark {
  timeSec: number
  label: string
}

export interface FdeReelFilm {
  id: string
  index: string
  title: string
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
  subtitle: string
  category: string
  summary: string
  highlights: readonly string[]
  linkedChapterSlug: string
  liveUrl?: string
  liveLabel?: string
  chapters: readonly ReelChapterMark[]
}

const CURATED_FILMS: Record<string, CuratedFilmMeta> = {
  'decision-workbench': {
    title: '经营决策工作台 · 防幻觉嵌入式 AI',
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
      { timeSec: 36.18, label: '收口落版' },
    ],
  },
  'overseas-growth-workbench': {
    title: '海外增长工作台 · 内容与投放双轨闭环',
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
      { timeSec: 33.0, label: '收口落版' },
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
  const aspectLabel = item.height > item.width ? '9:16 竖屏' : '16:9 横屏'
  return {
    id: item.id,
    index: String(idx + 1).padStart(2, '0'),
    title: curated?.title ?? inferTitleFromDir(item.sourceDir),
    subtitle: curated?.subtitle ?? 'FDE Production Artifact · Screening Film',
    category: curated?.category ?? 'FDE 实录',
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
