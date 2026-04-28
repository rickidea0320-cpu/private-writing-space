# V2 UI Handoff

## Current Status

写作页视觉已通过当前轮验收，可作为 V2 UI 母版继续迁移到阅读页和后期编辑页。

当前版本的 UI 原则仍以 `DESIGN.md` 为唯一设计规范来源：私人写作空间、内容优先、工具低侵入、写作 / 阅读 / 后期编辑分层。

## Writing Page Structure

写作页核心结构位于 `public/index.html` 的 `#writingSpace`：

- `writing-head`：写作页顶部轻状态区。当前隐藏了纸面外左侧“写作”标题，只保留背景选择和更新时间状态。
- `writingScene`：写作页主舞台，承载文章池、写作纸面、AI 入口和 AI 辅助层。
- `writingPoolLayer`：左侧文章池。默认低存在感，hover / focus 时更清晰，AI 展开后收缩为点状文章索引。
- `editorSheet`：主写作纸面。标题、正文、meta 标签共享版心规则。
- `contextToolbar`：选中文本后出现的上下文工具条。
- `writingAssist`：AI 辅助工作区。默认不展开，点击 AI 圆形按钮后出现。

## CSS Mother Blocks

写作页关键 CSS 目前集中在 `public/styles.css`：

- `Writing master: one source for paper grid, ambient controls, and AI split state.`
- `Writing final visual QA: consolidated top alignment, night contrast, and list states.`
- `Cross-space visual carryover: keep reading/editing controls in the writing-page language.`

后续继续调整写作页时，优先改这些区块，不要再在文件末尾追加零散覆盖。

## Ambient Backgrounds

写作页支持三种背景：

- `dawn`：晨曦，偏冷蓝灰和雾白。
- `dusk`：黄昏，偏米白、暖灰和淡粉灰。
- `night`：夜晚，深蓝灰背景，纸面仍保持浅色纸张。

状态来源：

- `public/index.html` 的 `.writing-ambient-switch`
- `public/app.js` 通过 `document.body.dataset.writingAmbient` 和 `document.body.dataset.writingAmbientMode` 控制
- `public/styles.css` 通过 `body[data-space='writing'][data-writing-ambient='...']` 适配

## AI Expansion Logic

AI 展开逻辑由 `public/app.js` 的 `renderWritingAssist()` 控制：

- `has-ai-workspace`：切换写作舞台进入 AI 展开态。
- `is-ai-transitioning`：辅助过渡动效。
- `has-pool-focus`：AI 展开时让文章池保持上下文存在。
- `assistEntryPanel.is-active`：显示 AI 功能中心。

当前交互目标：

- 默认态：文章是主对象，AI 只是右侧圆形入口。
- 展开态：文章与 AI 工作区并置，文章池收缩为点状索引。
- 关闭态：AI 收回，写作纸面回到主位。

## Visual QA Notes

当前已处理并通过的重点：

- 夜间模式下顶部控件、文章池、AI 面板文字可读性。
- 左侧文章池 hover / focus / 当前选中态。
- AI 面板内层浅雾面使用深色文字，避免白字压浅灰。
- 写作纸面上方背景选择左对齐、更新时间右对齐。
- 首页文章卡、阅读设置、后期编辑卡片已初步继承写作页的轻浮起与内侧线反馈。

已知限制：

- CSS 仍保留较多早期写作页历史规则，但最终生效规则已收敛到 `Writing final visual QA` 区块。
- 当前验收主要基于本地运行、代码扫描和 smoke test，未做自动化视觉截图比对。
- 阅读页和后期编辑页还只是继承了部分控件语言，尚未完成完整页面母版重构。

## Next Phase: Reading Page

下一轮建议只做阅读页，不并行改后期编辑页。

优先目标：

1. 让阅读页成为真正的阅读空间，而不是编辑器 readonly。
2. 正文排版优先，控制层退后。
3. 阅读设置浮层保留，但必须更柔和、更低侵入。

建议改动顺序：

1. 重构 `#readingSpace` 页面结构和版心。
2. 重做 `reading-sheet`、`reader-title`、`reader-view` 的排版比例。
3. 重做 `reading-settings-trigger` 和 `reading-settings-panel` 的出现关系。
4. 将晨曦 / 黄昏 / 夜晚背景机制迁移到阅读页，但不要照搬写作页纸面。
5. 最后再做阅读页视觉验收。

## Verification

最近一次验证：

- `node --check public/app.js`
- `npm run smoke`
- `rg -n "!important" public/styles.css`

结果：脚本检查通过，smoke test 通过，未发现 `!important`。
