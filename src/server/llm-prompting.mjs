import {
  STYLE_DIMENSIONS,
  describeStyleProfile,
  getOption,
  getStylePresetById,
  normalizeStyleProfile,
  profileToRuleIds,
} from '../shared/style-system.mjs';
import { plainTextFromContent } from '../shared/article-schema.mjs';

function listStyleRules(profile) {
  const normalized = normalizeStyleProfile(profile);
  return STYLE_DIMENSIONS.map((dimension) => {
    const option = getOption(dimension.id, normalized[dimension.id]);
    return `- ${dimension.label}: ${option?.label || normalized[dimension.id]} | ${option?.brief || ''}`;
  }).join('\n');
}

function buildStyleContext({ stylePresetId, styleProfile }) {
  const preset = getStylePresetById(stylePresetId);
  const profile = normalizeStyleProfile({
    ...preset.profile,
    ...styleProfile,
  });

  return {
    preset,
    profile,
    styleRuleIds: profileToRuleIds(profile),
    profileText: describeStyleProfile(profile),
    rulesText: listStyleRules(profile),
  };
}

function stringifyArticle(article) {
  return [
    `标题: ${article.title || '(empty)'}`,
    `摘要: ${article.summary || '(empty)'}`,
    `状态: ${article.status || 'draft'}`,
    `风格预设: ${article.stylePresetId || 'private-default'}`,
    '正文:',
    plainTextFromContent(article.content) || '(empty)',
  ].join('\n');
}

export const ARTICLE_OUTPUT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['title', 'summary', 'content', 'mood'],
  properties: {
    title: { type: 'string' },
    summary: { type: 'string' },
    content: { type: 'string' },
    mood: { type: 'string' },
  },
};

export const REVIEW_OUTPUT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['summary', 'styleFitScore', 'readabilityScore', 'preachingRisk', 'suggestions', 'platformScores'],
  properties: {
    summary: { type: 'string' },
    styleFitScore: { type: 'integer', minimum: 0, maximum: 100 },
    readabilityScore: { type: 'integer', minimum: 0, maximum: 100 },
    preachingRisk: { type: 'integer', minimum: 0, maximum: 100 },
    suggestions: {
      type: 'array',
      minItems: 1,
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['title', 'detail'],
        properties: {
          title: { type: 'string' },
          detail: { type: 'string' },
        },
      },
    },
    platformScores: {
      type: 'array',
      minItems: 3,
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['platform', 'score', 'verdict', 'note'],
        properties: {
          platform: { type: 'string' },
          score: { type: 'integer', minimum: 0, maximum: 100 },
          verdict: { type: 'string' },
          note: { type: 'string' },
        },
      },
    },
  },
};

export function buildGenerateDraftPrompt(input) {
  const style = buildStyleContext(input);

  return {
    schemaName: 'writing_generate_draft',
    schema: ARTICLE_OUTPUT_SCHEMA,
    systemPrompt: [
      'You are generating a complete Chinese article draft for a private writing system.',
      'You must obey the provided style system strictly.',
      'Do not explain your process.',
      'Return only JSON matching the schema.',
    ].join(' '),
    userPrompt: [
      '任务: 根据灵感生成一篇完整中文初稿。',
      `风格预设: ${style.preset.name}`,
      `风格描述: ${style.preset.description}`,
      `风格 profile: ${style.profileText}`,
      `styleRuleIds: ${style.styleRuleIds.join(', ')}`,
      '风格规则:',
      style.rulesText,
      `篇幅目标: ${input.length || 'medium'}`,
      `灵感: ${input.inspiration || ''}`,
      `写作语境: ${input.focus || ''}`,
      `补充备注: ${input.notes || ''}`,
      '输出要求:',
      '- 标题和正文必须是可直接继续编辑的成稿，不要写提示词。',
      '- 正文保持 Markdown 结构，允许 # 和 ## 标题。',
      '- 必须体现给定 styleProfile，而不是泛泛模板文风。',
      '- summary 控制在 180 字以内。',
      '- mood 用简短中文或中英混合短语概括当前成稿气质。',
    ].join('\n'),
    style,
  };
}

export function buildTransformPrompt({ article, stylePresetId, styleProfile, mode }) {
  const style = buildStyleContext({ stylePresetId, styleProfile });

  return {
    schemaName: 'writing_transform_article',
    schema: ARTICLE_OUTPUT_SCHEMA,
    systemPrompt: [
      'You transform an existing Chinese article while preserving its core intent.',
      'You must obey the provided style system strictly.',
      'Return only JSON matching the schema.',
    ].join(' '),
    userPrompt: [
      `任务: 按当前风格对文章执行${mode === 'rewrite' ? '重写' : '校准'}。`,
      `风格预设: ${style.preset.name}`,
      `风格描述: ${style.preset.description}`,
      `风格 profile: ${style.profileText}`,
      `styleRuleIds: ${style.styleRuleIds.join(', ')}`,
      '风格规则:',
      style.rulesText,
      '当前文章:',
      stringifyArticle(article),
      '输出要求:',
      mode === 'rewrite'
        ? '- rewrite 可以重组句子和段落，但不要改掉文章中心。'
        : '- calibrate 以微调为主，不要无故把文章重写成另一篇。'
      ,
      '- 正文保持 Markdown 结构。',
      '- 保留原文的私人写作感，不要变成说明文。',
      '- summary 控制在 180 字以内。',
      '- mood 用简短短语概括当前版本气质。',
    ].join('\n'),
    style,
  };
}

export function buildReviewPrompt({ article, stylePresetId, styleProfile }) {
  const style = buildStyleContext({ stylePresetId, styleProfile });

  return {
    schemaName: 'writing_review_article',
    schema: REVIEW_OUTPUT_SCHEMA,
    systemPrompt: [
      'You review a Chinese article for a private writing system.',
      'You must evaluate the article against the provided style system.',
      'Return only JSON matching the schema.',
    ].join(' '),
    userPrompt: [
      '任务: 从风格贴合度、阅读完成度、说教风险、平台适配四个层面审核文章。',
      `风格预设: ${style.preset.name}`,
      `风格描述: ${style.preset.description}`,
      `风格 profile: ${style.profileText}`,
      `styleRuleIds: ${style.styleRuleIds.join(', ')}`,
      '风格规则:',
      style.rulesText,
      '当前文章:',
      stringifyArticle(article),
      '输出要求:',
      '- styleFitScore / readabilityScore / preachingRisk 均为 0-100 整数。',
      '- suggestions 至少给 1 条，标题简短，detail 明确。',
      '- platformScores 必须包含 微信公众号、小红书、X / Twitter 三个平台。',
      '- summary 用中文简洁概括审核结论。',
    ].join('\n'),
    style,
  };
}
