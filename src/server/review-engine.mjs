import { plainTextFromContent } from '../shared/article-schema.mjs';

function countMatches(content, patterns) {
  return patterns.reduce((sum, pattern) => sum + ((content.match(pattern) || []).length), 0);
}

function getParagraphs(content) {
  return `${content}`
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function clampScore(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function buildSuggestion(title, detail) {
  return { title, detail };
}

export function reviewArticle({ article, styleProfile }) {
  const content = plainTextFromContent(article.content);
  const paragraphs = getParagraphs(content);
  const wordCount = content.replace(/\s+/g, '').length;
  const headingCount = countMatches(content, [/^##\s/mg, /^#\s/mg]);
  const exclamationCount = countMatches(content, [/！/g, /!/g]);
  const imperativeCount = countMatches(content, [/你应该/g, /我们必须/g, /一定要/g, /必须/g]);
  const ironyCount = countMatches(content, [/自嘲/g, /好笑/g, /讽刺/g, /说来也/g]);
  const emotionalCount = countMatches(content, [/难过/g, /激动/g, /愤怒/g, /温柔/g, /害怕/g, /喜欢/g]);
  const detailCount = countMatches(content, [/细节/g, /空气/g, /停顿/g, /瞬间/g, /动作/g, /声音/g, /光线/g]);
  const lastParagraph = paragraphs[paragraphs.length - 1] || '';

  let styleFitScore = 76;
  const suggestions = [];

  if (styleProfile.tone === 'restrained' && exclamationCount > 0) {
    styleFitScore -= 8;
    suggestions.push(buildSuggestion('收住语气', '当前文稿里有较明显的感叹痕迹，和“克制”语气不完全一致。'));
  }
  if (styleProfile.pacing === 'slow-burn' && paragraphs.length < 5) {
    styleFitScore -= 10;
    suggestions.push(buildSuggestion('放慢进入节奏', '如果想保留慢进入感，建议在开头和中段之间多留一个转折层。'));
  }
  if (styleProfile.emotion === 'contained' && emotionalCount > 5) {
    styleFitScore -= 7;
    suggestions.push(buildSuggestion('降低情绪浓度', '目前情绪词偏多，和低情绪浓度风格有些冲突。'));
  }
  if (styleProfile.detail === 'immersive' && detailCount < 3) {
    styleFitScore -= 9;
    suggestions.push(buildSuggestion('补一处可感知细节', '细节密度想要更高，最好再补一个具体动作、场景或感官线索。'));
  }
  if (styleProfile.irony === 'none' && ironyCount > 0) {
    styleFitScore -= 5;
    suggestions.push(buildSuggestion('收掉自嘲或反讽', '当前文字里已有轻微自嘲痕迹，如果想更平直，可以减掉。'));
  }
  if (styleProfile.irony !== 'none' && ironyCount === 0) {
    styleFitScore -= 4;
    suggestions.push(buildSuggestion('补一点侧身感', '你的当前风格希望有一点自嘲 / 反讽，但文稿里还比较直。'));
  }
  if (styleProfile.preachGuard === 'strong' && imperativeCount > 0) {
    styleFitScore -= 12;
    suggestions.push(buildSuggestion('降低说教风险', '当前有命令式表达，建议改成“我自己的经验是”或“也许更值得”。'));
  }
  if (styleProfile.ending === 'open-loop' && /一定|结论|答案/.test(lastParagraph)) {
    styleFitScore -= 6;
    suggestions.push(buildSuggestion('结尾再留一点空隙', '现在的结尾有点过满，可以停在观察而不是盖棺定论。'));
  }
  if (styleProfile.ending === 'echo' && !/最初|回声|细节/.test(lastParagraph)) {
    styleFitScore -= 5;
    suggestions.push(buildSuggestion('让结尾回扣前文', '如果目标是“回声式结尾”，可以把前文某个细节带回来。'));
  }

  const preachingRisk = clampScore(20 + imperativeCount * 18 - (styleProfile.preachGuard === 'strong' ? 12 : 0));
  const readabilityScore = clampScore(68 + headingCount * 4 + (wordCount > 800 ? 8 : 0) - exclamationCount * 3);

  const platformScores = [
    {
      platform: '微信公众号',
      score: clampScore(62 + headingCount * 5 + (wordCount > 1200 ? 12 : 4) + detailCount * 2),
      verdict: '长文阅读兼容度较高',
      note: '结构和篇幅对公众号更友好，适合继续强化段落层级和阅读节奏。',
    },
    {
      platform: '小红书',
      score: clampScore(58 + emotionalCount * 3 + detailCount * 3 - (wordCount > 1400 ? 12 : 0)),
      verdict: '需要更强开头钩子',
      note: '如果要适配小红书，建议再增加一句更抓人的开头和更可见的个人感受。',
    },
    {
      platform: 'X / Twitter',
      score: clampScore(44 + (styleProfile.tone === 'sharp' ? 16 : 4) + (wordCount < 900 ? 10 : -12)),
      verdict: '适合拆成线程而非整篇直发',
      note: '当前内容偏长，更适合拆分成多条串联观点与细节。',
    },
  ];

  if (!suggestions.length) {
    suggestions.push(buildSuggestion('整体风格基本贴合', '这篇文章和当前风格 profile 的偏差不大，可以直接进入发布前的微调。'));
  }

  return {
    summary: `当前文稿的风格贴合度约为 ${clampScore(styleFitScore)} 分，阅读完成度 ${readabilityScore} 分。`,
    styleFitScore: clampScore(styleFitScore),
    readabilityScore,
    preachingRisk,
    suggestions,
    platformScores,
    diagnostics: {
      wordCount,
      headingCount,
      exclamationCount,
      imperativeCount,
      ironyCount,
      detailCount,
    },
  };
}
