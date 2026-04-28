import { normalizeStyleProfile, profileToRuleIds } from './style-system.mjs';

export const ARTICLE_STATUSES = ['draft', 'in-review', 'ready'];

export const createEmptyArticle = () => ({
  id: '',
  title: '',
  summary: '',
  content: '',
  status: 'draft',
  tags: [],
  sourceIdea: '',
  origin: 'manual',
  stylePresetId: 'private-default',
  styleProfile: normalizeStyleProfile(),
  styleRuleIds: [],
  createdAt: '',
  updatedAt: '',
  revision: 0,
  mood: 'Quiet focus',
  readingTimeMinutes: 0,
  versionCount: 0,
});

export function plainTextFromContent(content) {
  return `${content || ''}`
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|h1|h2|h3|blockquote)>/gi, '\n\n')
    .replace(/<(p|div|blockquote)[^>]*>/gi, '')
    .replace(/<h1[^>]*>/gi, '# ')
    .replace(/<h2[^>]*>/gi, '## ')
    .replace(/<h3[^>]*>/gi, '### ')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<\/(ul|ol|li)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function normalizeIncomingArticle(article) {
  const normalizedContent = typeof article.content === 'string' ? article.content.replace(/\r\n/g, '\n') : '';
  const plainContent = plainTextFromContent(normalizedContent);
  const normalizedTitle = typeof article.title === 'string' ? article.title.trim() : '';
  const summarySource = typeof article.summary === 'string' && article.summary.trim()
    ? article.summary.trim()
    : plainContent.split('\n').map((line) => line.trim()).find(Boolean) || '';
  const readingTimeMinutes = Math.max(1, Math.ceil(plainContent.length / 450));

  return {
    ...createEmptyArticle(),
    ...article,
    title: normalizedTitle,
    summary: summarySource.slice(0, 180),
    content: normalizedContent,
    status: ARTICLE_STATUSES.includes(article.status) ? article.status : 'draft',
    tags: Array.isArray(article.tags)
      ? article.tags.map((tag) => `${tag}`.trim()).filter(Boolean).slice(0, 6)
      : [],
    sourceIdea: article.sourceIdea ? `${article.sourceIdea}`.trim().slice(0, 300) : '',
    origin: article.origin === 'ai-draft' ? 'ai-draft' : 'manual',
    stylePresetId: article.stylePresetId ? `${article.stylePresetId}`.trim() : 'private-default',
    styleProfile: normalizeStyleProfile(article.styleProfile),
    styleRuleIds: Array.isArray(article.styleRuleIds)
      ? article.styleRuleIds.map((ruleId) => `${ruleId}`.trim()).filter(Boolean)
      : profileToRuleIds(article.styleProfile),
    mood: article.mood ? `${article.mood}`.trim().slice(0, 40) : 'Quiet focus',
    readingTimeMinutes,
    versionCount: Number.isFinite(article.versionCount) ? Math.max(0, article.versionCount) : 0,
  };
}

export function buildArticleSummary(article) {
  return {
    id: article.id,
    title: article.title || 'Untitled Draft',
    summary: article.summary || 'No summary yet.',
    status: article.status,
    updatedAt: article.updatedAt,
    createdAt: article.createdAt,
    revision: article.revision,
    readingTimeMinutes: article.readingTimeMinutes,
    versionCount: article.versionCount || 0,
    origin: article.origin || 'manual',
    stylePresetId: article.stylePresetId || 'private-default',
  };
}

export const DEFAULT_ARTICLE = normalizeIncomingArticle({
  id: 'welcome-note',
  title: '私人写作空间',
  summary: '这是你的本地写作骨架。阶段 1 已经把草稿保存与读取闭环跑通。',
  content: [
    '# 欢迎',
    '',
    '这是一个为你个人使用而构建的本地写作与阅读系统起点。',
    '',
    '你现在可以：',
    '- 新建草稿',
    '- 编辑标题与正文',
    '- 自动保存与手动保存',
    '- 从左侧文章列表重新打开草稿',
    '',
    '下一阶段会接入灵感到初稿的主流程，以及更完整的版本管理。',
  ].join('\n'),
  status: 'draft',
  origin: 'manual',
  stylePresetId: 'private-default',
  styleProfile: normalizeStyleProfile(),
  styleRuleIds: profileToRuleIds(normalizeStyleProfile()),
  mood: 'Calm start',
  createdAt: '2026-04-22T00:00:00.000Z',
  updatedAt: '2026-04-22T00:00:00.000Z',
  revision: 1,
  versionCount: 1,
});
