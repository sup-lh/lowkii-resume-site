/**
 * Scene Contract — 最高空间与资产契约 (Phase 0 Freeze · B3-3 Twin-Ring Studio Memo Pad)
 * 坐标系规范：Three.js / glTF 2.0 右手 Y-up，1 unit = 1.0 meter。
 * 所有 6 册便签本共享同一套标准化 Blender B3-3 黄铜双环便签本 (.glb) 几何骨架。
 */

export const SCENE_UNITS = {
  metersPerUnit: 1.0,
  upAxis: 'Y',
  frontAxis: '+Z', // 封面面向相机 (+Z)，底部严格贴地 Y=0，双环中轴位于 x = -W/2
} as const

/** B3-3 大圆角厚棉卡 · 分段式黄铜双环便签本 毫米级物理基准尺寸（单位：米） */
export const TWINRING_PAD_SPEC = {
  width: 0.210,           // 210mm 宽
  height: 0.275,          // 275mm 高（黄金文具便签比例 1 : 1.31）
  depth: 0.030,           // 30mm 整本厚（前后厚棉壳 + 叠层棉纸块）
  cornerRadius: 0.014,    // 14mm 现代大圆角外轮廓
  coverThickness: 0.0034, // 3.4mm 再生厚棉卡封面/封底
  paperBlockDepth: 0.019, // 19mm 内页棉纸块厚度
  ringRadius: 0.0145,     // 14.5mm 黄铜双环外半径（支持 180° 平摊与 360° 折背立架）
  ringClusters: 2,        // 上下 2 组双环（每组 4 组双线环，中间露出层叠纸脊）
  vellumWidth: 0.196,     // 196mm 硫酸纸/内页宽
  vellumHeight: 0.260,    // 260mm 硫酸纸/内页高
  vellumSheetCount: 5,    // 5 张 24×16 高细分可卷曲页面（对应 5 个章节）
  indexTabCount: 5,       // 5 枚右侧阶梯彩色磨砂便利贴索引耳（支持悬停滑出与直点跳页）
} as const

/** Blender 导出的强制 Mesh / Pivot 节点命名契约 */
export const REQUIRED_GLB_NODES = [
  'TwinRingPad_Root',
  'Back_Assembly',
  'Back_Cover_Board',
  'Pages_Block',
  'TwinRing_Spine',
  'TwinRing_Upper',
  'TwinRing_Lower',
  'Front_Cover_Pivot',
  'Front_Cover_Board',
  'Front_Cover_Art_Plate',
  'Paperclip_Pivot',
  'Brass_Paperclip',
  'Sticky_Memo_Slip',
  'Sheets_Pivot_Group',
  'Vellum_Sheet_01',
  'Vellum_Sheet_02',
  'Vellum_Sheet_03',
  'Vellum_Sheet_04',
  'Vellum_Sheet_05',
  'Index_Tabs_Group',
  'Index_Tab_01',
  'Index_Tab_02',
  'Index_Tab_03',
  'Index_Tab_04',
  'Index_Tab_05',
] as const

/** Blender 导出的强制材质槽契约（运行时按册无损换色、换封面贴图与换页内容） */
export const REQUIRED_MATERIAL_SLOTS = [
  'Mat_Cotton_Cover',
  'Mat_Cover_Art',
  'Mat_Paper_Block',
  'Mat_Brushed_Brass',
  'Mat_Vellum_Sheet',
  'Mat_Memo_Slip',
  'Mat_Tab_01',
  'Mat_Tab_02',
  'Mat_Tab_03',
  'Mat_Tab_04',
  'Mat_Tab_05',
] as const

export interface FieldPadMeta {
  id: string
  index: string
  code: string
  ribbonTitle: string
  title: string
  subtitle: string
  heroMetric: string
  oneLiner: string
  cottonColor: string
  accentColor: string
  backdropWash: string
  shelfSlotIndex: number
}

/** 展厅 6 册完整编目（对齐 Stripe Press 6 件系列陈列节奏 + T0-T3 分镜色系） */
export const FIELD_PADS: readonly FieldPadMeta[] = [
  {
    id: 'fde-engine',
    index: '01',
    code: 'NOTE.01',
    ribbonTitle: 'FDE Delivery Engine',
    title: 'FDE 交付引擎与数字同事',
    subtitle: 'Organization & Delivery Mechanism',
    heroMetric: '1→9 人 · 137 案例 · 91.8% 派单',
    oneLiner: '在广深从 1 人扩编至 9 人 FDE 梯队，用 137 项案例库、58 套标准弹药、售前派单智能体和数字同事管住 142 家老客盘子的日常交付。',
    cottonColor: '#E2D8C5', // Warm Oat Sand 燕麦棉卡
    accentColor: '#D96B38',
    backdropWash: '#F4DFCC',
    shelfSlotIndex: 0,
  },
  {
    id: 'enterprise-private-ai',
    index: '02',
    code: 'NOTE.02',
    ribbonTitle: 'Enterprise Private AI',
    title: '企业内网 AI 与办公协同系统',
    subtitle: 'Private Deployment & Office Systems',
    heroMetric: '澎尼 · GL.iNet · 多客 85%–100% 消耗',
    oneLiner: '面向制造、出海硬件与跨境品牌，交付内网 Docker Dify、钉钉-飞书双向审批、SAP 只读对账、1 小时多模态财税套件与海外广告赛马中控。',
    cottonColor: '#43413E', // Warm Charcoal 暖炭棉卡
    accentColor: '#D97736',
    backdropWash: '#E6E4DE',
    shelfSlotIndex: 1,
  },
  {
    id: 'rag-multi-agent',
    index: '03',
    code: 'NOTE.03',
    ribbonTitle: 'RAG & Multi-Agent',
    title: 'RAG 三代演进与多智能体选品',
    subtitle: 'Architecture Trade-offs & Multi-Agent',
    heroMetric: '白鹿会 V1→V3 · 选品准确率 30%→60%',
    oneLiner: '从 Go+pgvector 自研退回零运维飞书知识空间，并用硬规则熔断、五段流水线与四角色 AI 圆桌盲审把跨境选品压进 10–15 分钟。',
    cottonColor: '#C46842', // Burnt Terracotta 陶土橙棉卡
    accentColor: '#C45328',
    backdropWash: '#F2DDD0',
    shelfSlotIndex: 2,
  },
  {
    id: 'smart-nib-matrix',
    index: '04',
    code: 'NOTE.04',
    ribbonTitle: 'Smart Nib SaaS Matrix',
    title: '智能笔尖 SaaS 矩阵与五大中台',
    subtitle: '5 Live SaaS × 5 Shared Mid-Platforms',
    heroMetric: '1.5W+ 注册 · 20W+/月 GMV · 5 中台',
    oneLiner: '3 人团队从 0 到 1 上线智能笔尖、超级图图、觉醒学院、笔尖数据与应用商城 5 款产品，并沉淀五大共享中台将新品上线周期从 3–4 个月压至 1 个月。',
    cottonColor: '#4B6488', // Slate Cobalt 钴蓝棉卡
    accentColor: '#3B66A3',
    backdropWash: '#DCE4EF',
    shelfSlotIndex: 3,
  },
  {
    id: 'career-chronicle',
    index: '05',
    code: 'NOTE.05',
    ribbonTitle: 'Field Archive 25',
    title: '职业轨迹年鉴（25 项交付实录）',
    subtitle: '数智玄策 × 知墨觉醒 Field Archive',
    heroMetric: '2 家公司 · 25 项可核对一线交付',
    oneLiner: '按时间顺序归档在数智玄策科技（2026.02 至今，14 项）与知墨觉醒 AI（2025.01–2026.01，11 项）的完整项目明细与指标。',
    cottonColor: '#8B9A74', // Olive Sage 鼠尾草绿棉卡
    accentColor: '#5B7448',
    backdropWash: '#E2E9DC',
    shelfSlotIndex: 4,
  },
  {
    id: 'builder-manifesto',
    index: '06',
    code: 'NOTE.06',
    ribbonTitle: 'About Lowkii',
    title: '构建原则与联系方式',
    subtitle: 'Engineering Notes · GitHub · llms.txt',
    heroMetric: '深圳 · AI 应用架构与 FDE 工程',
    oneLiner: '记录我在架构取舍、规则约束与系统复用上的四条判断，附 GitHub、经典简历站、/llms.txt 与邮箱联系入口。',
    cottonColor: '#B3B1AA', // Stone Grey 建筑石灰棉卡
    accentColor: '#2B2B2B',
    backdropWash: '#E8E7E3',
    shelfSlotIndex: 5,
  },
] as const
