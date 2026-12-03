import { useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Download,
  GraduationCap,
  RotateCcw,
} from 'lucide-react'
import {
  RESUME_EXPERIENCES,
  RESUME_PROFILE,
  RESUME_PROJECTS,
  RESUME_SKILLS,
} from '../data/resumeData'
import {
  buildDahonSvgScene,
  LIGHT_EDITORIAL_PALETTE,
  LIGHT_MONO_PALETTE,
  serializeDahonSvg,
} from '../lib/dahon25d'
import { DahonBikeSvg, type BikeVisualStyle } from './DahonBikeSvg'
import { ProjectInteractivePreview } from './ProjectInteractivePreview'
import { ExperienceDoodle, SkillDoodle } from './ResumeDoodles'
import { RichText } from './RichText'

export type ShowcaseTab = 'projects' | 'experience' | 'skills' | 'bike'

interface ResumeShowcaseProps {
  activeTab: ShowcaseTab
  onTabChange: (tab: ShowcaseTab) => void
}

const TABS: { id: ShowcaseTab; label: string }[] = [
  { id: 'projects', label: '项目' },
  { id: 'experience', label: '经历' },
  { id: 'skills', label: '技能' },
  { id: 'bike', label: '骑行' },
]

export function ResumeShowcase({ activeTab, onTabChange }: ResumeShowcaseProps) {
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({})
  const [expandedExp, setExpandedExp] = useState<Record<string, boolean>>({
    szxc: true,
    zhimo: false,
  })

  // Interactive Dahon P10 playground state inside the "骑行" tab
  const [yawDeg, setYawDeg] = useState(-136)
  const [steerDeg, setSteerDeg] = useState(18)
  const [foldProgress, setFoldProgress] = useState(0)
  const [visualStyle, setVisualStyle] = useState<BikeVisualStyle>('editorial')
  const [headlightOn, setHeadlightOn] = useState(true)
  const dragRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 })

  const palette = useMemo(() => {
    const base = visualStyle === 'mono' ? LIGHT_MONO_PALETTE : LIGHT_EDITORIAL_PALETTE
    return visualStyle === 'skeleton' ? { ...base, wireframe: true } : base
  }, [visualStyle])

  const liveScene = useMemo(
    () =>
      buildDahonSvgScene(
        {
          yawDeg,
          pitchDeg: 7,
          steerDeg,
          foldProgress,
        },
        palette,
      ),
    [yawDeg, steerDeg, foldProgress, palette],
  )

  const handleDownloadSvg = () => {
    const svgText = serializeDahonSvg(liveScene, {
      width: 1200,
      height: 1080,
      background: '#FFFFFF',
      showBeam: headlightOn,
    })
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `lowkii-dahon-p10-${visualStyle}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  const toggleProject = (id: string) =>
    setExpandedProjects((prev) => ({ ...prev, [id]: !prev[id] }))

  const toggleExp = (id: string) =>
    setExpandedExp((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <section
      id="showcase"
      className="relative scroll-mt-16 pt-16 pb-28 px-6 sm:px-4"
    >
      <div className="relative max-w-[780px] mx-auto">
        {/* Giant hollow outlined "01" watermark behind tab bar (signature oiloil.org detail) */}
        <span
          aria-hidden="true"
          className="oil-outline-num-lg hidden sm:block absolute -top-12 right-0 text-[152px] z-0"
        >
          01
        </span>

        {/* Big Editorial Tab Bar */}
        <div
          role="tablist"
          aria-label="简历内容导航"
          className="relative z-10 flex flex-wrap items-baseline gap-x-8 sm:gap-x-10 gap-y-3 mb-12"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`text-[30px] sm:text-[38px] font-bold tracking-tight leading-none pb-1 transition-colors cursor-pointer ${
                  active
                    ? 'oil-tab-active'
                    : 'text-[#CCCCCC] hover:text-[#777777]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* ==================== TAB 1: 项目 (PROJECTS) ==================== */}
        {activeTab === 'projects' && (
          <div className="relative z-10 space-y-6">
            {RESUME_PROJECTS.map((project, idx) => {
              const isReversed = idx % 2 === 1
              const isOpen = !!expandedProjects[project.id]

              return (
                <article
                  key={project.id}
                  className="relative overflow-hidden rounded-[24px] border border-[#141414]/9 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-[#141414]/18 transition-colors"
                >
                  {/* Top two-column editorial card layout alternating left / right */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                    <div
                      className={`md:col-span-7 ${
                        isReversed ? 'md:order-2' : 'md:order-1'
                      }`}
                    >
                      <ProjectInteractivePreview project={project} />
                    </div>

                    <div
                      className={`md:col-span-5 flex flex-col justify-between ${
                        isReversed ? 'md:order-1' : 'md:order-2'
                      }`}
                    >
                      <div>
                        <div className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#9A9A9A]">
                          {project.roleTag.split('｜')[0]}
                        </div>
                        <h3 className="mt-1.5 text-[22px] sm:text-[24px] font-bold tracking-tight text-[#141414] leading-snug">
                          {project.shortTitle}
                        </h3>
                        <p className="mt-3 text-[13.5px] leading-[1.7] text-[#666666]">
                          {project.summary}
                        </p>

                        {/* Compact key outcome chips */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.highlightMetrics.map((m) => (
                            <span
                              key={m}
                              className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F8F8F7] border border-[#141414]/8 text-[11px] font-medium text-[#333333]"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => toggleProject(project.id)}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#666666] hover:text-[#141414] transition-colors cursor-pointer"
                        >
                          <span>{isOpen ? '收起架构细节' : '展开完整架构权衡'}</span>
                          {isOpen ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {/* Hollow outlined index number tucked at corner */}
                        <span className="oil-outline-num text-[34px] leading-none">
                          {project.index}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expandable full architecture & trade-off bullets from master.json */}
                  {isOpen && (
                    <div className="mt-6 pt-6 border-t border-[#141414]/8 space-y-4">
                      <div className="text-[12px] font-mono-tech text-[#888888]">
                        {project.title} · {project.roleTag}
                      </div>

                      <ul className="space-y-3">
                        {project.bullets.map((b, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-[13.5px] leading-[1.75] text-[#444444]"
                          >
                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#FF6B1A] shrink-0" />
                            <RichText text={b} />
                          </li>
                        ))}
                      </ul>

                      {project.subItems && project.subItems.length > 0 && (
                        <div className="pt-2">
                          <div className="text-[12px] font-semibold text-[#141414] mb-2.5">
                            {project.subItemsTitle}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {project.subItems.map((sub) => (
                              <div
                                key={sub.name}
                                className="rounded-xl bg-[#FAFAFA] border border-[#141414]/8 px-3.5 py-2.5"
                              >
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-[13px] font-semibold text-[#141414]">
                                    {sub.name}
                                  </span>
                                  <span className="font-mono-tech text-[10px] text-[#999999]">
                                    {sub.domain}
                                  </span>
                                </div>
                                <p className="mt-1 text-[12px] leading-relaxed text-[#666666]">
                                  {sub.desc}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full border border-[#141414]/10 bg-white font-mono-tech text-[11px] text-[#666666]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        )}

        {/* ==================== TAB 2: 经历 (ABOUT & EXPERIENCE) ==================== */}
        {activeTab === 'experience' && (
          <div className="relative z-10">
            {/* Bio Block (mirroring oiloil.org's exact "关于我" layout) */}
            <div className="pb-10 border-b border-[#141414]/10">
              <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#9A9A9A]">
                {RESUME_PROFILE.enSignature}
              </div>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.8] text-[#444444] max-w-[660px]">
                {RESUME_PROFILE.bio}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {RESUME_PROFILE.bioPills.map((pill) => (
                  <span
                    key={pill}
                    className="px-3.5 py-1 rounded-full border border-[#141414]/10 bg-white text-[12px] text-[#666666]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience Header */}
            <div className="mt-10 mb-6 flex items-baseline justify-between gap-4">
              <div className="text-[13px] font-bold tracking-[0.06em] text-[#141414]">
                经历 <span className="text-[#9A9A9A] font-normal">/ EXPERIENCE</span>
              </div>
              <div className="text-[12px] text-[#9A9A9A]">
                从 0→1 AI SaaS 到 9 人 FDE 规模交付
              </div>
            </div>

            {/* Experience Cards with Cohesive Doodle Vignettes */}
            <div className="space-y-6">
              {RESUME_EXPERIENCES.map((exp) => {
                const isOpen = !!expandedExp[exp.id]
                return (
                  <article
                    key={exp.id}
                    className="relative overflow-hidden rounded-[24px] border border-[#141414]/9 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-7">
                        <div className="flex items-center gap-2.5 text-[12px]">
                          <span
                            className={`px-2 py-0.5 rounded-full font-medium ${
                              exp.badge === '现在'
                                ? 'bg-[#FFF5CC] text-[#141414]'
                                : 'bg-[#F4F4F3] text-[#777777]'
                            }`}
                          >
                            {exp.badge}
                          </span>
                          <span className="font-mono-tech text-[#9A9A9A]">{exp.period}</span>
                        </div>

                        <h3 className="mt-3 text-[24px] sm:text-[26px] font-bold tracking-tight text-[#141414] leading-snug">
                          {exp.shortCompany}
                        </h3>
                        <div className="mt-1 text-[13.5px] font-medium text-[#333333]">
                          {exp.position}
                        </div>
                        <p className="mt-3 text-[13.5px] leading-[1.7] text-[#666666]">
                          {exp.summary}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {exp.keyMetrics.map((m) => (
                            <span
                              key={m}
                              className="px-2.5 py-1 rounded-full bg-[#F8F8F7] border border-[#141414]/8 text-[11px] font-medium text-[#333333]"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="md:col-span-5 flex flex-col items-center md:items-end justify-between gap-4">
                        <ExperienceDoodle variant={exp.doodle} />
                      </div>
                    </div>

                    {/* Footer row of experience card */}
                    <div className="mt-5 pt-4 border-t border-[#141414]/7 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => toggleExp(exp.id)}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#666666] hover:text-[#141414] transition-colors cursor-pointer"
                      >
                        <span>{isOpen ? '收起阶段演进' : '展开阶段演进与战绩'}</span>
                        {isOpen ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <span className="oil-outline-num text-[34px] leading-none">
                        {exp.index}
                      </span>
                    </div>

                    {/* Expandable Stage Breakdown */}
                    {isOpen && (
                      <div className="mt-5 space-y-4">
                        <div className="font-mono-tech text-[11px] text-[#9A9A9A]">
                          {exp.company} · {exp.meta}
                        </div>
                        {exp.stages.map((stage) => (
                          <div
                            key={stage.title}
                            className="rounded-2xl bg-[#FAFAFA] border border-[#141414]/8 p-4 sm:p-5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-2 h-2 rounded-full ${
                                    stage.accent === 'orange'
                                      ? 'bg-[#FF6B1A]'
                                      : 'bg-[#F5C842]'
                                  }`}
                                />
                                <h4 className="text-[13.5px] font-semibold text-[#141414]">
                                  {stage.title}
                                </h4>
                              </div>
                              <span className="font-mono-tech text-[11px] text-[#9A9A9A]">
                                {stage.period}
                              </span>
                            </div>
                            <ul className="space-y-2.5">
                              {stage.bullets.map((b, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="text-[13px] leading-[1.75] text-[#444444]"
                                >
                                  <RichText text={b} />
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                )
              })}

              {/* Quiet Education Card */}
              <div className="rounded-[20px] border border-[#141414]/9 bg-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF9DB] border border-[#FFE382] flex items-center justify-center text-[#141414]">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#141414]">
                      {RESUME_PROFILE.education.school}
                    </div>
                    <div className="text-[12px] text-[#7A7A7A]">
                      教育背景 · {RESUME_PROFILE.education.degree}
                    </div>
                  </div>
                </div>
                <span className="font-mono-tech text-[12px] text-[#888888]">
                  {RESUME_PROFILE.education.graduated}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: 技能 (SKILLS) ==================== */}
        {activeTab === 'skills' && (
          <div className="relative z-10">
            <div className="mb-6 flex items-baseline justify-between border-b border-[#141414]/8 pb-3">
              <span className="font-mono-tech text-[12px] text-[#777777]">
                核心技术栈与工程能力 <span className="ml-2 text-[#AAAAAA]">04</span>
              </span>
              <span className="font-mono-tech text-[11px] text-[#9A9A9A]">
                GO / JAVA / RAG / MULTI-AGENT / FDE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {RESUME_SKILLS.map((skill) => (
                <article
                  key={skill.id}
                  className="relative overflow-hidden rounded-[24px] border border-[#141414]/9 bg-white p-6 flex flex-col justify-between gap-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-[#141414]/20 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#9A9A9A]">
                        {skill.enLabel}
                      </span>
                      <span className="oil-outline-num text-[26px] leading-none">
                        {skill.index}
                      </span>
                    </div>

                    <h3 className="mt-2 text-[20px] font-bold tracking-tight text-[#141414]">
                      {skill.title}
                    </h3>

                    <p className="mt-2.5 text-[13px] leading-[1.7] text-[#666666]">
                      <RichText text={skill.body} />
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {skill.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="px-2.5 py-0.5 rounded-full bg-[#F8F8F7] border border-[#141414]/8 font-mono-tech text-[10.5px] text-[#444444]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[#141414]/6">
                      <SkillDoodle variant={skill.doodle} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 4: 骑行 (OFF-DUTY DAHON P10 PLAYGROUND) ==================== */}
        {activeTab === 'bike' && (
          <div className="relative z-10">
            <div className="mb-6 flex items-baseline justify-between border-b border-[#141414]/8 pb-3">
              <span className="text-[13px] font-semibold text-[#141414]">
                工作之外 <span className="text-[#9A9A9A] font-normal">/ OFF-DUTY · DAHON P10</span>
              </span>
              <span className="font-mono-tech text-[11px] text-[#9A9A9A]">
                2.5D PARAMETRIC PURE SVG
              </span>
            </div>

            <div className="rounded-[24px] border border-[#141414]/9 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#141414]/8">
                <div>
                  <h3 className="text-[22px] font-bold tracking-tight text-[#141414]">
                    大行 P10 · 纯矢量简笔画实验室
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#666666] max-w-lg leading-relaxed">
                    写代码和做架构之外，喜欢骑大行 P10 折叠车穿梭深圳街头。首页那台跟着光标转头灯的小车由纯数学 3D→SVG 实时投影绘制，这里可以自由拖拽 360° 旋转、测试三段机械折叠并导出高清矢量 SVG。
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setYawDeg(-136)
                      setSteerDeg(18)
                      setFoldProgress(0)
                      setVisualStyle('editorial')
                      setHeadlightOn(true)
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#141414]/12 text-[12px] text-[#666666] hover:text-[#141414] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>重置</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSvg}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#141414] text-white text-[12px] font-medium hover:bg-[#2E2E32] transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>导出 .svg</span>
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7">
                  <div
                    onPointerDown={(e) => {
                      dragRef.current = { active: true, lastX: e.clientX }
                      ;(e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId)
                    }}
                    onPointerMove={(e) => {
                      if (!dragRef.current.active) return
                      const dx = e.clientX - dragRef.current.lastX
                      dragRef.current.lastX = e.clientX
                      setYawDeg((prev) => {
                        let next = prev + dx * 0.7
                        if (next > 180) next -= 360
                        if (next < -180) next += 360
                        return next
                      })
                    }}
                    onPointerUp={() => {
                      dragRef.current.active = false
                    }}
                    className="aspect-[400/320] w-full rounded-2xl bg-[#FCFCFB] border border-[#141414]/8 flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
                    title="左右拖拽 360° 旋转纯矢量大行 P10"
                  >
                    <DahonBikeSvg
                      pose={{
                        yawDeg,
                        pitchDeg: 7,
                        steerDeg,
                        foldProgress,
                      }}
                      theme="light"
                      visualStyle={visualStyle}
                      headlightOn={headlightOn}
                      beamPitch={0.04}
                      showGroundLine={true}
                      className="w-[90%] h-[90%]"
                    />
                  </div>
                </div>

                <div className="md:col-span-5 space-y-5">
                  <div className="grid grid-cols-3 gap-1.5 text-[11.5px]">
                    {(
                      [
                        { id: 'editorial', label: '橙色点缀' },
                        { id: 'mono', label: '纯黑白' },
                        { id: 'skeleton', label: '骨架铰链' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setVisualStyle(item.id)}
                        className={`py-1.5 rounded-full border transition-colors cursor-pointer ${
                          visualStyle === item.id
                            ? 'bg-[#141414] text-white border-[#141414]'
                            : 'bg-white text-[#666666] border-[#141414]/12 hover:text-[#141414]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <label className="block">
                      <div className="flex justify-between text-[12px] mb-1.5">
                        <span className="text-[#444444]">车身视角</span>
                        <span className="font-mono-tech text-[#9A9A9A]">{Math.round(yawDeg)}°</span>
                      </div>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        value={Math.round(yawDeg)}
                        onChange={(e) => setYawDeg(Number(e.target.value))}
                        className="w-full accent-[#141414] cursor-pointer"
                      />
                    </label>

                    <label className="block">
                      <div className="flex justify-between text-[12px] mb-1.5">
                        <span className="text-[#444444]">车头 + 头灯转向</span>
                        <span className="font-mono-tech text-[#9A9A9A]">
                          {Math.round(steerDeg)}°
                        </span>
                      </div>
                      <input
                        type="range"
                        min={-50}
                        max={50}
                        value={Math.round(steerDeg)}
                        onChange={(e) => setSteerDeg(Number(e.target.value))}
                        className="w-full accent-[#141414] cursor-pointer"
                      />
                    </label>

                    <label className="block">
                      <div className="flex justify-between text-[12px] mb-1.5">
                        <span className="text-[#444444]">三段机械折叠</span>
                        <span className="font-mono-tech text-[#9A9A9A]">
                          {Math.round(foldProgress * 100)}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={Math.round(foldProgress * 100)}
                        onChange={(e) => setFoldProgress(Number(e.target.value) / 100)}
                        className="w-full accent-[#141414] cursor-pointer"
                      />
                    </label>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-[12px]">
                    <button
                      type="button"
                      onClick={() => setHeadlightOn((v) => !v)}
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                        headlightOn
                          ? 'border-[#FFE382] bg-[#FFF9DB] text-[#141414]'
                          : 'border-[#141414]/12 bg-white text-[#777777]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          headlightOn ? 'bg-[#FF6B1A]' : 'bg-[#CCCCCC]'
                        }`}
                      />
                      <span>头灯 {headlightOn ? 'ON' : 'OFF'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFoldProgress((p) => (p > 0.5 ? 0 : 1))}
                      className="font-mono-tech text-[11px] text-[#777777] hover:text-[#141414] underline underline-offset-4 cursor-pointer"
                    >
                      {foldProgress > 0.5 ? '一键展开' : '一键折叠'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
