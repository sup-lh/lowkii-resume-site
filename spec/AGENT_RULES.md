# AGENT_RULES.md — `lowkii.exonflow.com` 3D 展厅防失控铁律

本项目采用 **四区隔离契约（Single Source of Truth）** 与 **五阶段 Stage-Gate SOP**。任何 Coding Agent 在 `feat/stripe-press-3d` 分支施工时必须严格遵守以下铁律：

## 目录写权限契约
- `assets/`：**[AD 只读资产区]** — 仅在 Phase 0（或 AD 显式要求修改模型/贴图）时通过受控脚本更新；前端施工阶段严禁擅自修改 `.glb`、`manifest.json` 或贴图。
- `spec/`：**[TD 最高契约区]** — 定义坐标系、XState 状态机与性能红线；未经 TD（Lowkii）批准严禁篡改契约以绕过测试。
- `presets/`：**[人类审美锁定区]** — `*.locked.json` 与 `case-stages.json` 由 Tweakpane 导出并由人类锁定；AI 代码只读引用，**严禁在 `.tsx` 或 Shader 中硬编码覆写锁定值**。
- `src/`：**[AI 施工区]** — R3F 舞台、档案盒组件、TSL 材质节点、Tweakpane 面板与语义兜底轨道。
- `qa/`：**[验收闭环区]** — Playwright CLI 连拍脚本、Telemetry 数值断言与黄金基线帧。

## 五条防失控铁律
1. **参数零硬编码原则**：严禁在组件或 Shader 中写死光照强度、缓动时长、相机位置、合页角度或阻尼系数；任何可调视觉/物理参数必须注册到 `presets/*.json` 与 `?debug=1` 调参面板，且未经明确授权禁止修改已锁定数值。
2. **先读探针，再看截图**：排查视觉或动画问题时，必须先读取 `window.__SCENE_DEBUG__.getMetrics()` 与 `getCaseBounds(id)` 排查坐标、包围盒、裁切与层级问题，再结合 5 帧连拍图定位原因，禁止对着单张静图盲猜。
3. **禁止拆东墙补西墙式跳测试**：严禁为通过验收而放宽 `spec/perf-budget.json` 阈值、跳过断言或降低渲染分辨率；超标时必须通过共享几何体、合并材质或压缩贴图解决。
4. **单次提交单一职责**：每次只推进一个垂直切片或一个 Stage-Gate，完成后必须停在门禁等待 AD/TD 审校签核，绝不跨阶段抢跑。
5. **跨上下文交叉审查（Maker-Checker）**：每个阶段产出后，必须用独立审查视角对照 `spec/` 契约、连拍帧与资产清单做客观核验。
