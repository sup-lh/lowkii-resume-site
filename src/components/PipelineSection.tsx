import type { OilMotionManifest } from '../types'

interface PipelineSectionProps {
  manifest: OilMotionManifest
}

export function PipelineSection({ manifest }: PipelineSectionProps) {
  const spin = manifest.clips.spin
  const fold = manifest.clips.fold

  const rows = [
    {
      num: '01',
      name: 'AI 同画风生图（人物 + 手绘车头头灯首尾帧）',
      spec: 'Seedream 5.5 · 1K',
      note: '全身极简插画男孩（留白眼眶透明底）+ 同笔触参考绘制的大行 P10 复古头灯左转/右转/折叠三帧',
    },
    {
      num: '02',
      name: 'AI 首尾帧绿幕视频',
      spec: `MiniMax H3 Fast · ${spin.sourceResolution}`,
      note: '生成车头带头灯左→正→右平滑转向与展开→折叠两段 5 秒绿幕视频，保持手绘线条稳定',
    },
    {
      num: '03',
      name: '光流补帧（MCI 双向运动估计）',
      spec: `${spin.sourceFps}fps → ${spin.interpolatedFps}fps`,
      note: 'ffmpeg minterpolate 补帧后等距采样精准 64 帧，彻底消除 7 帧卡顿',
    },
    {
      num: '04',
      name: 'RGB 绿差抠图 + 逐帧头灯追踪',
      spec: `${spin.chromaKeyHex} / ${fold.chromaKeyHex}`,
      note: '基于 G - max(R, B) 完整保留细墨线与暖光灯罩，自动追踪 64 帧头灯中心坐标',
    },
    {
      num: '05',
      name: 'WebP 雪碧图 + 视线与头灯双联动',
      spec: `${(spin.spriteBytes / 1024).toFixed(0)} KB / ${(fold.spriteBytes / 1024).toFixed(0)} KB`,
      note: '男孩墨点瞳孔与车头复古暖光束实时跟随光标，点击车身可开关头灯',
    },
  ]

  return (
    <section id="pipeline" className="scroll-mt-14 py-20 px-6 sm:px-10 bg-white border-t border-[#111111]/8">
      <div className="max-w-[1140px] mx-auto">
        <div className="flex items-baseline gap-4 pb-6 border-b border-[#111111]/10">
          <span className="font-mono-tech text-xs text-[#9A9A9A]">03</span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            实现流水线
          </h2>
        </div>

        <div className="divide-y divide-[#111111]/8">
          {rows.map((r) => (
            <div
              key={r.num}
              className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline text-sm"
            >
              <span className="md:col-span-1 font-mono-tech text-xs text-[#9A9A9A]">{r.num}</span>
              <span className="md:col-span-3 font-semibold text-[#111111]">{r.name}</span>
              <span className="md:col-span-3 font-mono-tech text-xs text-[#666666]">{r.spec}</span>
              <span className="md:col-span-5 text-xs text-[#666666] leading-relaxed">{r.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
