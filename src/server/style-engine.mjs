import {
  describeStyleProfile,
  getOption,
  getStylePresetById,
  normalizeStyleProfile,
  profileToRuleIds,
} from '../shared/style-system.mjs';
import { plainTextFromContent } from '../shared/article-schema.mjs';

function splitIdeas(inspiration) {
  return `${inspiration}`
    .split(/[\n，。,；;！？!?]/)
    .map((piece) => piece.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

function buildStyleGuide({ stylePresetId, styleProfile }) {
  const preset = getStylePresetById(stylePresetId);
  const profile = normalizeStyleProfile({
    ...preset.profile,
    ...styleProfile,
  });

  const guide = {
    preset,
    profile,
    tone: getOption('tone', profile.tone),
    pacing: getOption('pacing', profile.pacing),
    emotion: getOption('emotion', profile.emotion),
    detail: getOption('detail', profile.detail),
    irony: getOption('irony', profile.irony),
    preachGuard: getOption('preachGuard', profile.preachGuard),
    ending: getOption('ending', profile.ending),
  };

  return guide;
}

function buildLead(primaryIdea, focus, notes, guide) {
  const toneMap = {
    restrained: `最近我反复想到一件事：${primaryIdea}。`,
    plainspoken: `我想把这件事老老实实写下来：${primaryIdea}。`,
    sharp: `我的判断先放在这里：${primaryIdea}。`,
  };

  const pacingMap = {
    'slow-burn': focus ? `我想先不急着下结论，而是把它放进“${focus}”这个具体语境里慢慢展开。` : '这次我想从一个细节慢慢写进去，而不是直接把话说满。',
    balanced: focus ? `我会把它放进“${focus}”这个具体语境里，让判断和感受一起往前走。` : '这次我想让观察和判断保持差不多的重量。',
    direct: focus ? `它最值得讨论的部分，就出现在“${focus}”这个语境里。` : '这次我会更快进入要点，不绕远。',
  };

  const emotionMap = {
    contained: '情绪先收住，只留下必要的温度。',
    warm: '我希望它读起来有温度，但不过分满。',
    charged: '我不打算把情绪藏起来，但仍然会让它待在可控范围里。',
  };

  const notesLine = notes ? `写作备注也很明确：${notes.trim()}。` : '';

  return [toneMap[guide.profile.tone], pacingMap[guide.profile.pacing], emotionMap[guide.profile.emotion], notesLine]
    .filter(Boolean)
    .join('');
}

function buildDetailSentence(primaryIdea, guide) {
  if (guide.profile.detail === 'immersive') {
    return `我想把与“${primaryIdea}”有关的细节写得更近一点，比如当时的迟疑、周围的空气、以及那个很容易被略过去的小停顿。`;
  }

  if (guide.profile.detail === 'spare') {
    return `我只保留足够支撑判断的细节，不让画面喧宾夺主。`;
  }

  return `我会保留一些能托住判断的细节，让文章不是空着落地。`;
}

function buildIronySentence(guide) {
  if (guide.profile.irony === 'dry') {
    return '当然，像我这样总想把一切都想明白的人，最后往往只是先把事情想复杂了。';
  }

  if (guide.profile.irony === 'light') {
    return '如果非要说一点自嘲，大概就是我总在想慢一点，却还是会下意识想把句子写快。';
  }

  return '';
}

function buildClosing(guide) {
  if (guide.profile.ending === 'verdict') {
    return '如果必须留下一个更明确的判断，那就是：真正值得写下来的，不是最响的声音，而是那个持续影响你选择的东西。';
  }

  if (guide.profile.ending === 'echo') {
    return '最后留下来的，还是最初那个让我停住的细节。它没有变成答案，却变成了整篇文章里最安静的回声。';
  }

  return '写到这里，我更愿意把这篇文章停在这里。不是因为它已经说完，而是因为真正重要的部分，往往会在停顿里慢慢显出来。';
}

function applyPreachGuard(content, guide) {
  if (guide.profile.preachGuard === 'strong') {
    return content
      .replace(/你应该/g, '也许更值得')
      .replace(/我们必须/g, '我们也许得先承认')
      .replace(/一定要/g, '未必需要先急着');
  }

  if (guide.profile.preachGuard === 'balanced') {
    return content.replace(/一定要/g, '最好先');
  }

  return content;
}

function trimParagraphs(content, guide) {
  if (guide.profile.pacing !== 'direct') return content;
  return content
    .replace(/。/g, '。\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function generateStyledDraft({
  inspiration,
  focus = '',
  length = 'medium',
  notes = '',
  stylePresetId,
  styleProfile,
}) {
  const guide = buildStyleGuide({ stylePresetId, styleProfile });
  const ideaList = splitIdeas(inspiration);
  const primaryIdea = ideaList[0] || '我想把脑海里的感受写清楚';
  const secondaryIdea = ideaList[1] || '我想解释事情为什么会让我停下来思考';
  const thirdIdea = ideaList[2] || '我想给出一个更私人、更慢一点的结尾';
  const title = `${primaryIdea}${focus ? `：写给${focus}` : ''}`.slice(0, 36);

  const intro = buildLead(primaryIdea, focus, notes, guide);
  const detailSentence = buildDetailSentence(primaryIdea, guide);
  const ironySentence = buildIronySentence(guide);

  const sections = [
    `## 起点\n\n${primaryIdea}。我更想追问的不是表面结果，而是它如何改变了我的注意力分配，以及我为什么会在这个地方停下来。${detailSentence}`,
    `## 展开\n\n${secondaryIdea}。很多时候，问题并不是完全没有答案，而是太快想要一个整齐答案，于是忽略了过程里更细小、更诚实的部分。${ironySentence}`,
    `## 收束\n\n${thirdIdea}。所以这篇文章真正想留下来的，不是一个姿态，而是一种更稳的尺度：在复杂和喧闹里，还是给自己保留一块可以慢下来确认真实感受的地方。`,
  ];

  if (length === 'long' || guide.profile.pacing === 'slow-burn') {
    sections.splice(
      2,
      0,
      `## 转折\n\n如果只看效率，这件事很容易被略过去；但从长期写作的角度看，它提醒我，真正值得记录的，往往是那些还没有被彻底说顺、却已经开始影响判断的细节。`,
    );
  }

  const rawContent = [
    `# ${title}`,
    '',
    intro,
    '',
    ...sections,
    '',
    '## 结尾',
    '',
    buildClosing(guide),
  ].join('\n');

  const content = trimParagraphs(applyPreachGuard(rawContent, guide), guide);

  return {
    title,
    summary: `${guide.preset.name} · ${describeStyleProfile(guide.profile)}`.slice(0, 180),
    content,
    mood: `${guide.preset.name} · generated`,
    sourceIdea: inspiration.trim().slice(0, 300),
    origin: 'ai-draft',
    stylePresetId: guide.preset.id,
    styleProfile: guide.profile,
    styleRuleIds: profileToRuleIds(guide.profile),
    status: 'draft',
  };
}

function splitParagraphs(content) {
  return `${content}`
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
}

export function styleTransformArticle(article, { stylePresetId, styleProfile, mode = 'calibrate' }) {
  const guide = buildStyleGuide({ stylePresetId, styleProfile });
  const blocks = splitParagraphs(plainTextFromContent(article.content));
  const headline = blocks[0]?.startsWith('# ') ? blocks.shift() : `# ${article.title || 'Untitled Draft'}`;
  let body = blocks.join('\n\n');

  if (guide.profile.tone === 'restrained') {
    body = body.replace(/必须/g, '更值得').replace(/绝对/g, '似乎更');
  }
  if (guide.profile.tone === 'sharp') {
    body = `我先把判断说在前面：\n\n${body}`;
  }
  if (guide.profile.detail === 'immersive' && !body.includes('细节')) {
    body = `${body}\n\n再补一个细节：真正让我停下来的，不是事情本身，而是它在我心里留下的那一点迟疑。`;
  }
  if (guide.profile.irony !== 'none' && !body.includes('自嘲')) {
    const ironyLine = guide.profile.irony === 'dry'
      ? '说起来也有点好笑，我越想把话说准，就越容易把它说得过满。'
      : '也许这也是一种小小的自嘲：我总说要慢下来，却常常还是先想把句子写快。';
    body = `${body}\n\n${ironyLine}`;
  }

  body = applyPreachGuard(body, guide);
  body = trimParagraphs(body, guide);

  if (mode === 'rewrite') {
    const lead = buildLead(article.title || article.summary || '这篇文章', article.sourceIdea, '', guide);
    body = `${lead}\n\n${body}`;
  }

  if (!body.includes('## 结尾')) {
    body = `${body}\n\n## 结尾\n\n${buildClosing(guide)}`;
  }

  return {
    ...article,
    content: `${headline}\n\n${body}`.trim(),
    summary: `${guide.preset.name} · ${mode === 'rewrite' ? '已按当前风格重写' : '已按当前风格校准'}`.slice(0, 180),
    mood: `${guide.preset.name} · ${mode}`,
    stylePresetId: guide.preset.id,
    styleProfile: guide.profile,
    styleRuleIds: profileToRuleIds(guide.profile),
  };
}
