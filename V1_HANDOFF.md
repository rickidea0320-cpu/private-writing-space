# V1 Handoff

## V1 定义

当前版本定义为“本地可用的个人写作系统 V1 原型”。

- 它已经具备完整闭环，可以作为首版保存。
- 它不是最终成品，也不适合继续在本轮上零散加功能。
- 后续工作应以整理结构、替换内核、准备进入 V2 为主。

## 当前具备的能力

- 本地写作工作台已跑通：文章列表、搜索、状态筛选、标题与正文编辑、自动保存、手动保存版本。
- 灵感生成初稿已跑通：可输入灵感、语境、备注、篇幅，生成一篇可继续编辑的完整草稿。
- 风格系统已结构化：语气、节奏、情绪浓度、细节密度、自嘲/反讽感、说教风险控制、结尾方式，均已进入统一 `styleProfile`。
- 风格调用已统一：生成、改写、校准共用同一套风格系统，而不是三套分裂逻辑。
- 版本系统已可用：支持版本快照、版本时间线、恢复旧版本。
- 审核链路已可用：可输出风格贴合度、阅读完成度、说教风险、修改建议，以及公众号 / 小红书 / X 的适配评分。
- 阅读模式已可用：可在编辑视图和更适合长文阅读的阅读视图之间切换。
- 本地验证已具备：`npm run smoke` 可覆盖首页、生成、保存、读取、风格改写、审核、版本恢复和本地落盘。

## 当前仍是占位 / mock / 规则引擎的部分

- “AI 生成 / 改写 / 校准 / 审核”目前本质上仍是本地规则引擎，不是真实大模型输出。
- 风格系统虽然已经结构化，但“你的个人风格”仍是预置规则，不是基于你历史文章沉淀出来的个人语料模型。
- 平台评分是启发式规则，不是基于真实平台分发反馈或真实发布结果训练出来的评估器。
- 当前产品形态还是本地 Web 应用，不是原生 Mac 桌面壳。
- 版本恢复目前是整篇恢复，不是段落级 diff、合并或精修工作流。

## 后续最值得做的 3 个 V2 方向

- 接入真实模型层：把现有生成、改写、校准、审核接口替换为真实 LLM，但保留现在的风格系统和 UI 调用方式不变。
- 建立“你的风格资产库”：导入你的历史文章，抽取稳定表达特征，把现在的预置 profile 升级成可学习、可校准、可持续演化的个人风格模型。
- 做编辑级能力升级：加入段落级建议、版本 diff、局部重写、审校确认流，让它从“整篇生成器”升级成真正长期可用的写作环境。

## 项目交接说明

### 1. 项目定位

- 当前项目是 V1 原型，目标是验证“本地个人写作系统”完整链路，而不是追求成品化。
- 后续迭代原则应是：先替换能力内核，再增强编辑深度，最后再考虑桌面封装和更细体验。
- 不建议在 V1 上继续零散加功能，优先做结构稳定和可替换设计。

### 2. 关键目录

- [server.mjs](/Users/mac/Documents/Codex/2026-04-22-mac-1-2-3-4-5/server.mjs): 本地 HTTP 服务入口，所有 API 都从这里接入。
- [public/index.html](/Users/mac/Documents/Codex/2026-04-22-mac-1-2-3-4-5/public/index.html): 主界面结构。
- [public/app.js](/Users/mac/Documents/Codex/2026-04-22-mac-1-2-3-4-5/public/app.js): 前端主要状态与交互逻辑。
- [public/styles.css](/Users/mac/Documents/Codex/2026-04-22-mac-1-2-3-4-5/public/styles.css): 当前 UI 样式。
- [src/shared/article-schema.mjs](/Users/mac/Documents/Codex/2026-04-22-mac-1-2-3-4-5/src/shared/article-schema.mjs): 文章数据结构与标准化逻辑。
- [src/shared/style-system.mjs](/Users/mac/Documents/Codex/2026-04-22-mac-1-2-3-4-5/src/shared/style-system.mjs): 风格维度、选项、预设与 profile 规则的核心定义。
- [src/server/storage.mjs](/Users/mac/Documents/Codex/2026-04-22-mac-1-2-3-4-5/src/server/storage.mjs): 本地文章和版本快照存储。
- [src/server/style-engine.mjs](/Users/mac/Documents/Codex/2026-04-22-mac-1-2-3-4-5/src/server/style-engine.mjs): 当前统一风格执行引擎。
- [src/server/review-engine.mjs](/Users/mac/Documents/Codex/2026-04-22-mac-1-2-3-4-5/src/server/review-engine.mjs): 当前审核与平台评分引擎。
- [scripts/smoke-test.mjs](/Users/mac/Documents/Codex/2026-04-22-mac-1-2-3-4-5/scripts/smoke-test.mjs): 本地烟雾测试。

### 3. 当前核心数据

- 文章正文与元信息存放在 `data/articles/`
- 版本快照存放在 `data/versions/`
- 文章对象已包含 `stylePresetId`、`styleProfile`、`styleRuleIds`、`versionCount` 等字段
- V2 不应破坏这些字段语义，建议保持向后兼容

### 4. 当前 API 边界

- `GET /api/style-system`: 风格系统定义
- `POST /api/generate-draft`: 生成初稿
- `POST /api/style-transform`: 风格改写 / 校准
- `POST /api/review-article`: 风格审核与平台评分
- `GET /api/articles`: 文章列表与筛选
- `GET /api/articles/:id`: 文章详情
- `POST /api/articles`: 文章保存
- `GET /api/articles/:id/versions`: 版本列表
- `POST /api/articles/:id/restore`: 版本恢复
- V2 接真实模型时，优先替换这些接口内部实现，不要先改 UI 协议

### 5. 建议的 V2 开发顺序

- 第一步：把 `style-engine` 和 `review-engine` 从规则实现替换成“规则约束 + LLM 输出”的混合架构
- 第二步：增加文章语料导入与个人风格抽取能力
- 第三步：做段落级编辑能力，如局部改写、差异对比、建议采纳
- 第四步：如果仍然值得，再封装成真正的 Mac 桌面应用

### 6. 继续开发时的注意点

- 保持“本地优先、结构清晰、可替换”这个方向，不要把风格逻辑重新塞回散乱 prompt
- 不要把生成、改写、校准、审核重新拆成互不一致的多套风格逻辑
- 不要在没有必要的情况下重写 `public/app.js` 或 `server.mjs` 整体，优先做模块化拆分
- `smoke test` 目前会留下测试数据，后续如果要清理，建议做专门的测试数据命名和清理策略，不要直接删真实草稿
