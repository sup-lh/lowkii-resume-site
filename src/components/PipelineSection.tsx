export function PipelineSection() {
  const rows = [
    {
      num: '01',
      name: '统一纯矢量简笔画语言（人 + 车）',
      spec: 'Pure SVG · ∞ DPI',
      note: '男孩与大行 P10 共用同一套等宽炭黑圆头笔触与纸面遮挡填充，任意缩放与 4K/Retina 屏均零发虚',
    },
    {
      num: '02',
      name: '2.5D 参数化骨架投影引擎',
      spec: 'Rodrigues 3D → 2D SVG',
      note: '在 3D 坐标系定义海豚主梁、橙色折叠扣、20 寸轮组、高立管与圆头灯，按真实相机深度画家算法排序',
    },
    {
      num: '03',
      name: '男孩视线微转 × 车头头灯实时转向',
      spec: '60fps Spring Kinematics',
      note: '男孩墨点瞳孔与头部轻微跟随光标，单车前叉、车把与复古头灯绕头管轴真实转向并投射暖色光锥',
    },
    {
      num: '04',
      name: '真实三段机械铰链折叠 + SVG 导出',
      spec: 'Seatpost · Stem · Hinge',
      note: '滚动连续驱动座管下沉、立管 162° 折合与主梁 172° 对折，工坊支持任意视角一键导出独立 .svg 文件',
    },
  ]

  return (
    <section id="pipeline" className="scroll-mt-14 py-20 px-6 sm:px-10 bg-white border-t border-[#111111]/8">
      <div className="max-w-[1140px] mx-auto">
        <div className="flex items-baseline gap-4 pb-6 border-b border-[#111111]/10">
          <span className="font-mono-tech text-xs text-[#9A9A9A]">03</span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            纯矢量架构说明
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
