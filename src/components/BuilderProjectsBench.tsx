import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { hapticSound } from '../utils/hapticSound'

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

export interface RealBuiltProject {
  id: string
  name: string
  visibility: '开源' | '私有'
  stack: string
  tagline: string
  summary: string
  proof: string
  highlights: readonly [
    { value: string; label: string },
    { value: string; label: string },
    { value: string; label: string },
  ]
  repoUrl?: string
  repoLabel?: string
}

export const REAL_BUILT_PROJECTS: readonly RealBuiltProject[] = [
  {
    id: 'beanbridge',
    name: '豆桥 BeanBridge',
    visibility: '开源',
    stack: 'Swift 5.10 · Whisper',
    tagline: 'macOS 蓝牙录音豆本地转写工作台',
    summary:
      '把安克 D3200 蓝牙录音豆原生接入 macOS 14+，纯内存运行本地 Whisper 实时转写，通过轻敲分叉与安全路由直接投递给 Codex、豆包或 Paseo。',
    proof: 'Apache-2.0 开源 · 49 项 Swift + 16 项 Python 自动化测试 · 纯端侧零录音外泄',
    highlights: [
      { value: '65 项', label: 'Swift / Py 自动化测试' },
      { value: '纯内存', label: '本地 Whisper 实时转写' },
      { value: 'BLE', label: '安克 D3200 硬件直连' },
    ],
    repoUrl: 'https://github.com/sup-lh/beanbridge',
    repoLabel: 'github.com/sup-lh/beanbridge',
  },
  {
    id: 'airdrop-win',
    name: 'AirDrop Win',
    visibility: '开源',
    stack: 'Go 单文件 · PWA',
    tagline: 'Windows × 苹果局域网互传与剪贴板',
    summary:
      '编译为单个约 9MB 的 Go 二进制，打通 Windows 与 iPhone / iPad / Mac 局域网文件互传和双向剪贴板；苹果端免装 App，直接走快捷指令与零安装 PWA。',
    proof: '单文件 ~9MB 零依赖部署 · 跨端双向剪贴板 · 实测高频日常主力工具',
    highlights: [
      { value: '~9MB', label: '单文件 Go 零依赖部署' },
      { value: '免装 App', label: '苹果快捷指令 + PWA' },
      { value: '双向', label: '局域网文件与剪贴板' },
    ],
    repoUrl: 'https://github.com/sup-lh/airdrop-win',
    repoLabel: 'github.com/sup-lh/airdrop-win',
  },
  {
    id: 'skills-vault',
    name: 'Agent Skills & UI Vault',
    visibility: '私有',
    stack: '17+ Skills · 31 UI',
    tagline: '个人 AI 工程流、界面总库与发布中枢',
    summary:
      '沉淀 17+ 生产级渐进披露 Skills（覆盖全栈开发、飞书方案、自动部署与视频制片）、31 套界面范式总库（含开源 Visual Order Atlas / MicroCraft），配套 StillCast 本地视频发布台。',
    proof: '17+ 自研生产 Skills · 31 套索引界面体系 · 6 平台自动化归档发布闭环',
    highlights: [
      { value: '17+ 套', label: '生产级渐进披露 Skills' },
      { value: '31 套', label: '索引前端美学与交互库' },
      { value: '6 平台', label: 'StillCast 本地发布中枢' },
    ],
    repoUrl: 'https://github.com/sup-lh/douyin-visual-order-atlas',
    repoLabel: 'github.com/sup-lh/douyin-visual-order-atlas',
  },
  {
    id: 'salesup',
    name: 'SalesUp 销售培养系统',
    visibility: '开源',
    stack: 'React · NestJS · PG',
    tagline: 'B 端销售新人培养与业务赋能全栈',
    summary:
      '从数据库建模、NestJS 权限接口、MinIO 对象存储到 React 业务前台独立交付，覆盖销售演练、带教任务闭环与数据追踪，并持续演进 V2 私有版本。',
    proof: 'React + NestJS + PostgreSQL + MinIO 完整工程规范 · 开源 V1 + 私有 V2 持续演进',
    highlights: [
      { value: '全栈', label: 'React + NestJS + PG' },
      { value: 'V1→V2', label: '开源基线 + 私有演进' },
      { value: 'MinIO', label: '完整对象存储与权限闭环' },
    ],
    repoUrl: 'https://github.com/sup-lh/salesup',
    repoLabel: 'github.com/sup-lh/salesup',
  },
  {
    id: 'spatial-3d',
    name: '3D 物理与硬件展厅',
    visibility: '私有',
    stack: 'Three.js · Blender',
    tagline: 'WebGL 刚体物理与 Blender 3D 展厅',
    summary:
      '覆盖两条高门槛图形链路：基于 Three.js + Rapier WASM 物理引擎打造的斜俯视 3D 驾驶探索世界，以及 Blender Cycles 建模到 WebGL `.glb` 交互式硬件展厅（Viper V3 Pro / 独立站）。',
    proof: 'Blender → .glb PBR 渲染管线 · Rapier 3D 实时刚体物理与传送门转场',
    highlights: [
      { value: 'Rapier', label: 'WASM 实时 3D 刚体物理' },
      { value: 'Cycles', label: 'Blender 建模到 .glb 官网' },
      { value: '4 岛屿', label: '斜俯视驾驶传送门探索' },
    ],
  },
  {
    id: 'goose-research',
    name: '马冈鹅双模态科研',
    visibility: '私有',
    stack: 'YOLO · 8Hz IMU',
    tagline: 'YOLO 视觉追踪 × 8Hz 惯导行为量化',
    summary:
      '面向群养场景的 7×24h 个体活跃度监测框架：融合顶视 YOLO 检测、双色颈环 ByteTrack 轨迹与翅下 8Hz 三轴加速度计特征（ODBA / VeDBA / 熵权 IAS），完成跨模态对齐与实验评估。',
    proof: '视觉追踪 + 硬件 IMU 跨模态特征融合 · 全流程可复现清洗与评估管线',
    highlights: [
      { value: '7×24h', label: '群体个体活跃度监测' },
      { value: '8Hz', label: '翅下三轴加速度计融合' },
      { value: '多模态', label: 'YOLO + ByteTrack + IAS' },
    ],
  },
] as const

export const CAREER_TIMELINE = [
  {
    period: '2026.02 — 至今',
    org: '深圳市数智玄策科技',
    role: 'AI 咨询架构师 → 研究院主 R → 广深 9 人 FDE 负责人',
  },
  {
    period: '2025.01 — 2026.01',
    org: '深圳市知墨觉醒 AI',
    role: '产品与全栈负责人（3 人团队 · 5 站矩阵 · 20W+/月 GMV）',
  },
  {
    period: '2025.06',
    org: '广州商学院（黄埔）',
    role: '全日制本科 · 软件工程与 AI 应用实践',
  },
] as const

export const PRODUCTION_STACK = [
  { group: '后端与数据', items: 'Go (Gin · big.Rat) · Java (SpringBoot) · Node / NestJS · Python · PG / Redis' },
  { group: 'AI 与交付', items: 'Multi-Agent · RAG / Rerank · Dify 私有化 · 飞书生态 · MCP / Skills · RPA' },
  { group: '前端与图形', items: 'TypeScript · React 19 · Next.js · Vue 3 · Three.js / WebGL · Motion' },
  { group: '原生与基建', items: 'Swift 5.10 (macOS · whisper.cpp) · Docker · Nacos · RocketMQ · OpenResty' },
] as const

interface BuilderProjectsBenchProps {
  compact?: boolean
}

export function BuilderProjectsBench({ compact = false }: BuilderProjectsBenchProps) {
  const [activeId, setActiveId] = useState<string>(REAL_BUILT_PROJECTS[0].id)
  const activeProject =
    REAL_BUILT_PROJECTS.find((p) => p.id === activeId) ?? REAL_BUILT_PROJECTS[0]

  const inkText = '#F4F1EA'
  const inkBody = 'rgba(244, 241, 234, 0.80)'
  const inkMuted = 'rgba(244, 241, 234, 0.48)'
  const terracotta = '#D8724E'
  const rule = 'rgba(244, 241, 234, 0.11)'
  const ruleStrong = 'rgba(244, 241, 234, 0.20)'

  return (
    <div className="flex flex-col justify-between gap-5 h-full">
      {/* 2×3 Grounded Project Grid (Public Open-Source + Private Production/Research) */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border"
        style={{ borderColor: ruleStrong, backgroundColor: 'rgba(255, 255, 255, 0.015)' }}
      >
        {REAL_BUILT_PROJECTS.map((proj, idx) => {
          const isSelected = proj.id === activeProject.id
          const isPublic = proj.visibility === '开源'
          return (
            <button
              key={proj.id}
              type="button"
              onMouseEnter={() => {
                if (!isSelected) {
                  hapticSound.tick(520 + idx * 45)
                  setActiveId(proj.id)
                }
              }}
              onFocus={() => setActiveId(proj.id)}
              onClick={() => {
                hapticSound.tick(520 + idx * 45)
                setActiveId(proj.id)
              }}
              className={`relative cursor-pointer text-left transition-colors duration-200 flex flex-col justify-between ${
                compact ? 'p-4 gap-3' : 'p-5 gap-4'
              } ${idx % 3 !== 0 ? 'lg:border-l' : ''} ${idx >= 3 ? 'lg:border-t' : ''} ${
                idx % 2 === 1 ? 'sm:border-l lg:border-l-0' : ''
              } ${idx >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${idx >= 1 ? 'border-t sm:border-t-0' : ''}`}
              style={{
                borderColor: rule,
                backgroundColor: isSelected ? 'rgba(216, 114, 78, 0.11)' : 'transparent',
              }}
            >
              {isSelected ? (
                <motion.span
                  layoutId={compact ? 'stage05-proj-edge' : 'detail05-proj-edge'}
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-x-0 top-0 h-[2px]"
                  style={{ backgroundColor: terracotta }}
                />
              ) : null}

              <div className="flex items-center justify-between gap-2 text-[11.5px]">
                <span
                  className="font-mono-tech shrink-0 whitespace-nowrap"
                  style={{ color: isPublic ? terracotta : inkMuted }}
                >
                  {proj.visibility}
                </span>
                <span className="font-mono-tech truncate" style={{ color: inkMuted }}>
                  {proj.stack}
                </span>
              </div>

              <div>
                <div
                  className="font-serif-cn text-[17px] font-semibold leading-snug"
                  style={{ color: inkText }}
                >
                  {proj.name}
                </div>
                <div
                  className="text-[12.5px] mt-1 leading-snug line-clamp-1"
                  style={{ color: isSelected ? inkBody : inkMuted }}
                >
                  {proj.tagline}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Stationary Focal Project Detail Strip (Zero empty void, grounded honest facts!) */}
      <div
        className="border-t pt-5 flex-1 flex flex-col justify-between gap-5"
        style={{ borderColor: ruleStrong }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="flex-1 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <h3
                    className="font-serif-cn text-[clamp(22px,1.9vw,30px)] font-semibold leading-tight"
                    style={{ color: inkText }}
                  >
                    {activeProject.name}
                  </h3>
                  <span
                    className="font-mono-tech text-[12px]"
                    style={{ color: activeProject.visibility === '开源' ? terracotta : inkMuted }}
                  >
                    {activeProject.visibility} · {activeProject.stack}
                  </span>
                </div>

                {activeProject.repoUrl ? (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono-tech text-[12px] transition-opacity hover:opacity-100"
                    style={{ color: terracotta }}
                  >
                    <span>{activeProject.repoLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : null}
              </div>

              <p className="text-[14.5px] leading-[1.82]" style={{ color: inkBody }}>
                {activeProject.summary}
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-3 border-y divide-x" style={{ borderColor: rule }}>
                {activeProject.highlights.map((h) => (
                  <div key={h.label} className="py-3.5 px-4 first:pl-0 last:pr-0" style={{ borderColor: rule }}>
                    <div className="font-display-serif text-[24px] leading-none" style={{ color: inkText }}>
                      {h.value}
                    </div>
                    <div className="text-[12px] mt-1.5 leading-snug" style={{ color: inkMuted }}>
                      {h.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[12.5px] font-mono-tech" style={{ color: inkMuted }}>
                {activeProject.proof}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
