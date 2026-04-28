# Private Writing Space

Mac 端个人写作与阅读系统，本地优先首版。

## 运行

```bash
npm run dev
```

默认地址：

```text
http://localhost:4321
```

## 当前能力

- 灵感生成初稿
- 标题与正文编辑
- 自动保存与版本快照
- 文章列表、搜索与状态筛选
- 结构化风格系统
- 风格改写与风格校准
- 风格审核、平台适配评分
- 阅读模式
- 本地 JSON 数据结构

## 验证

```bash
npm run smoke
```

## 真实模型配置

当前版本支持通过环境变量接入真实模型；未配置或调用失败时，会自动回退到本地规则引擎。

基础变量：

```bash
export LLM_PROVIDER=openai-responses
export LLM_API_KEY=...
export LLM_MODEL=...
```

可选变量：

```bash
export LLM_BASE_URL=https://api.openai.com/v1
export LLM_TIMEOUT_MS=30000
export LLM_TEMPERATURE=0.7
export LLM_MAX_OUTPUT_TOKENS=1800
```

按能力单独覆盖：

```bash
export LLM_GENERATE_MODEL=...
export LLM_TRANSFORM_MODEL=...
export LLM_REVIEW_MODEL=...
export LLM_GENERATE_TEMPERATURE=0.8
export LLM_TRANSFORM_TEMPERATURE=0.6
export LLM_REVIEW_TEMPERATURE=0.3
```

说明：

- `LLM_PROVIDER=openai-responses` 会调用 `/responses`
- `LLM_PROVIDER=openai-chat` 会调用 `/chat/completions`
- 三个现有接口 `POST /api/generate-draft`、`POST /api/style-transform`、`POST /api/review-article` 都会优先尝试真实模型
- 服务端会输出最基本的调用日志；失败时接口会返回原有结构，并在 `meta` 中标记 fallback

## 本地数据

草稿保存在：

```text
data/articles
```

版本快照保存在：

```text
data/versions
```
