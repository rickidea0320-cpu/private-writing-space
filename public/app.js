const SPACE_CONFIG = {
  home: {
    title: '入口',
  },
  writing: {
    title: '写作',
  },
  reading: {
    title: '阅读',
  },
  editing: {
    title: '后期编辑',
  },
};

const state = {
  articles: [],
  activeArticleId: null,
  activeSpace: 'home',
  draft: null,
  versions: [],
  review: null,
  saveTimer: null,
  hasLoadedInitialDraft: false,
  filters: {
    q: '',
    status: '',
  },
  meta: {
    generatorMode: 'local-style-engine',
  },
  styleSystem: {
    dimensions: [],
    presets: [],
    activePresetId: '',
    activeProfile: {},
  },
  ui: {
    searchOpen: false,
    searchPreviewId: '',
    aiWorkspaceOpen: false,
    aiTransitioning: false,
    writingPanel: '',
    writingPoolFocused: false,
    editingLayer: 'review',
    readingSettingsOpen: false,
    contextToolbarVisible: false,
    contextPanel: '',
    deleteArmed: false,
    isSelectingText: false,
    ambientMode: localStorage.getItem('writingAmbientMode') || 'auto',
    resolvedAmbient: 'dawn',
    toolbarX: 0,
    toolbarY: 0,
    toolbarLeft: 0,
    toolbarTop: 0,
    savedSelectionRange: null,
    selectedVersionId: '',
    readingPrefs: {
      font: 'serif',
      size: 'md',
      weight: 'regular',
      align: 'left',
      tone: 'paper',
    },
  },
};

const dom = {
  activeArticleHint: document.querySelector('#activeArticleHint'),
  activePresetLabel: document.querySelector('#activePresetLabel'),
  aiSeedButton: document.querySelector('#aiSeedButton'),
  articleContent: document.querySelector('#articleContent'),
  articleCount: document.querySelector('#articleCount'),
  articleList: document.querySelector('#articleList'),
  articleMood: document.querySelector('#articleMood'),
  articleOriginBadge: document.querySelector('#articleOriginBadge'),
  articleStatus: document.querySelector('#articleStatus'),
  articleStatusBadge: document.querySelector('#articleStatusBadge'),
  articleSummary: document.querySelector('#articleSummary'),
  articleTitle: document.querySelector('#articleTitle'),
  applyLinkButton: document.querySelector('#applyLinkButton'),
  assistOriginTitle: document.querySelector('#assistOriginTitle'),
  assistCenterActions: document.querySelectorAll('.assist-center-action'),
  assistMenuButtons: document.querySelectorAll('.assist-menu-button'),
  assistPanels: document.querySelectorAll('.assist-panel'),
  assistEntryPanel: document.querySelector('#assistEntryPanel'),
  calibrateByStyleButton: document.querySelector('#calibrateByStyleButton'),
  closeAssistButton: document.querySelector('#closeAssistButton'),
  closeSearchButton: document.querySelector('#closeSearchButton'),
  compareVersionExcerpt: document.querySelector('#compareVersionExcerpt'),
  compareVersionLabel: document.querySelector('#compareVersionLabel'),
  contextAiActions: document.querySelectorAll('.context-ai-action'),
  contextLinkInput: document.querySelector('#contextLinkInput'),
  contextMenu: document.querySelector('#contextMenu'),
  contextPanels: document.querySelectorAll('.context-panel'),
  contextToolbar: document.querySelector('#contextToolbar'),
  dimensionTemplate: document.querySelector('#dimensionItemTemplate'),
  deleteArticleButton: document.querySelector('#deleteArticleButton'),
  editorSheet: document.querySelector('#editorSheet'),
  editingLayerButtons: document.querySelectorAll('.editing-layer-button'),
  editingLayers: document.querySelectorAll('.editing-layer'),
  editingSourceTitle: document.querySelector('#editingSourceTitle'),
  editingSourceView: document.querySelector('#editingSourceView'),
  editingSpace: document.querySelector('#editingSpace'),
  editingSpaceButton: document.querySelector('#editingSpaceButton'),
  editingStatusSummary: document.querySelector('#editingStatusSummary'),
  editingStyleSummary: document.querySelector('#editingStyleSummary'),
  filterButtons: document.querySelectorAll('.filter-pill'),
  focusInput: document.querySelector('#focusInput'),
  focusMood: document.querySelector('#focusMood'),
  generatorModeBadge: document.querySelector('#generatorModeBadge'),
  generateDraftButton: document.querySelector('#generateDraftButton'),
  globalSearchButton: document.querySelector('#globalSearchButton'),
  homeEditingEntry: document.querySelector('#homeEditingEntry'),
  homeReadingEntry: document.querySelector('#homeReadingEntry'),
  homeSearchButton: document.querySelector('#homeSearchButton'),
  homeSpace: document.querySelector('#homeSpace'),
  homeSpaceButton: document.querySelector('#homeSpaceButton'),
  homeWritingEntry: document.querySelector('#homeWritingEntry'),
  inspirationInput: document.querySelector('#inspirationInput'),
  lengthSelect: document.querySelector('#lengthSelect'),
  newArticleButton: document.querySelector('#newArticleButton'),
  notesInput: document.querySelector('#notesInput'),
  platformItemTemplate: document.querySelector('#platformItemTemplate'),
  platformScoreList: document.querySelector('#platformScoreList'),
  preachingRisk: document.querySelector('#preachingRisk'),
  presetList: document.querySelector('#presetList'),
  presetTemplate: document.querySelector('#presetItemTemplate'),
  quickStyleActions: document.querySelectorAll('.quick-style-action'),
  readerTitle: document.querySelector('#readerTitle'),
  readerView: document.querySelector('#readerView'),
  readingMeta: document.querySelector('#readingMeta'),
  readingSettingsButton: document.querySelector('#readingSettingsButton'),
  readingSettingsPanel: document.querySelector('#readingSettingsPanel'),
  readingSettingButtons: document.querySelectorAll('[data-reading-font], [data-reading-size], [data-reading-weight], [data-reading-align], [data-reading-tone]'),
  readingSpace: document.querySelector('#readingSpace'),
  readingSpaceButton: document.querySelector('#readingSpaceButton'),
  readingStatus: document.querySelector('#readingStatus'),
  readingSummary: document.querySelector('#readingSummary'),
  readabilityScore: document.querySelector('#readabilityScore'),
  reviewSummary: document.querySelector('#reviewSummary'),
  rewriteByStyleButton: document.querySelector('#rewriteByStyleButton'),
  runReviewButton: document.querySelector('#runReviewButton'),
  saveArticleButton: document.querySelector('#saveArticleButton'),
  saveStatus: document.querySelector('#saveStatus'),
  searchOverlay: document.querySelector('#searchOverlay'),
  searchInput: document.querySelector('#searchInput'),
  searchPreviewMeta: document.querySelector('#searchPreviewMeta'),
  searchPreviewSummary: document.querySelector('#searchPreviewSummary'),
  searchPreviewTitle: document.querySelector('#searchPreviewTitle'),
  searchResultList: document.querySelector('#searchResultList'),
  searchResultTemplate: document.querySelector('#searchResultTemplate'),
  sourceIdea: document.querySelector('#sourceIdea'),
  styleDescription: document.querySelector('#styleDescription'),
  styleDimensionList: document.querySelector('#styleDimensionList'),
  styleFitScore: document.querySelector('#styleFitScore'),
  suggestionItemTemplate: document.querySelector('#suggestionItemTemplate'),
  suggestionList: document.querySelector('#suggestionList'),
  template: document.querySelector('#articleListItemTemplate'),
  toolbarAiButton: document.querySelector('#toolbarAiButton'),
  toolbarBoldButton: document.querySelector('#toolbarBoldButton'),
  toolbarClearButton: document.querySelector('#toolbarClearButton'),
  toolbarItalicButton: document.querySelector('#toolbarItalicButton'),
  toolbarListButton: document.querySelector('#toolbarListButton'),
  toolbarOrderedListButton: document.querySelector('#toolbarOrderedListButton'),
  toolbarQuoteButton: document.querySelector('#toolbarQuoteButton'),
  toolbarUnderlineButton: document.querySelector('#toolbarUnderlineButton'),
  toolbarStrikeButton: document.querySelector('#toolbarStrikeButton'),
  toolbarHighlightButton: document.querySelector('#toolbarHighlightButton'),
  toolbarPanelTriggers: document.querySelectorAll('.toolbar-panel-trigger'),
  updatedAtLabel: document.querySelector('#updatedAtLabel'),
  versionCompareCard: document.querySelector('#versionCompareCard'),
  versionCountLabel: document.querySelector('#versionCountLabel'),
  versionList: document.querySelector('#versionList'),
  versionTemplate: document.querySelector('#versionItemTemplate'),
  voiceButton: document.querySelector('#voiceButton'),
  writingCalibrateButton: document.querySelector('#writingCalibrateButton'),
  writingCompareVersionExcerpt: document.querySelector('#writingCompareVersionExcerpt'),
  writingCompareVersionLabel: document.querySelector('#writingCompareVersionLabel'),
  writingPlatformScoreList: document.querySelector('#writingPlatformScoreList'),
  writingPanelTriggers: document.querySelectorAll('.writing-panel-trigger'),
  writingPoolCount: document.querySelector('#writingPoolCount'),
  writingPoolLayer: document.querySelector('#writingPoolLayer'),
  writingPoolList: document.querySelector('#writingPoolList'),
  writingRewriteButton: document.querySelector('#writingRewriteButton'),
  writingReviewSummary: document.querySelector('#writingReviewSummary'),
  writingRunReviewButton: document.querySelector('#writingRunReviewButton'),
  writingScene: document.querySelector('#writingScene'),
  writingSuggestionList: document.querySelector('#writingSuggestionList'),
  writingSpace: document.querySelector('#writingSpace'),
  writingSpaceButton: document.querySelector('#writingSpaceButton'),
  writingAssist: document.querySelector('#writingAssist'),
  writingAmbientButtons: document.querySelectorAll('[data-ambient-mode]'),
  writingPoolSurface: document.querySelector('.writing-pool-surface'),
  assistShell: document.querySelector('.assist-shell'),
  writingVersionCountLabel: document.querySelector('#writingVersionCountLabel'),
  writingVersionList: document.querySelector('#writingVersionList'),
};

function mountFloatingContextTools() {
  // Keep text tools outside transformed writing columns, otherwise fixed
  // positioning is calculated against the editor card and can be clipped.
  if (dom.contextToolbar.parentElement !== document.body) {
    document.body.append(dom.contextToolbar);
  }
  if (dom.contextMenu.parentElement !== document.body) {
    document.body.append(dom.contextMenu);
  }
}

mountFloatingContextTools();

const SAVE_DEBOUNCE_MS = 850;
const DEFAULT_MOOD = '安静写作';
const AMBIENT_MODES = new Set(['auto', 'dawn', 'dusk', 'night']);

const STATUS_LABELS = {
  draft: '草稿',
  'in-review': '审核中',
  ready: '完成',
};

const ORIGIN_LABELS = {
  manual: '手写',
  generated: '生成',
  inspiration: '灵感',
};

function displayMood(value) {
  return value === 'Quiet focus' ? DEFAULT_MOOD : (value || DEFAULT_MOOD);
}

function displayStatus(value) {
  return STATUS_LABELS[value] || value || '草稿';
}

function displayOrigin(value) {
  return ORIGIN_LABELS[value] || value || '手写';
}

function formatDate(value) {
  if (!value) return '未保存';
  return new Intl.DateTimeFormat('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

function getAmbientBySystemTime(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 6 && hour < 16) return 'dawn';
  if (hour >= 16 && hour < 20) return 'dusk';
  return 'night';
}

function resolveAmbientMode() {
  const mode = AMBIENT_MODES.has(state.ui.ambientMode) ? state.ui.ambientMode : 'auto';
  return mode === 'auto' ? getAmbientBySystemTime() : mode;
}

function renderWritingAmbient() {
  const mode = AMBIENT_MODES.has(state.ui.ambientMode) ? state.ui.ambientMode : 'auto';
  const resolvedAmbient = resolveAmbientMode();
  state.ui.ambientMode = mode;
  state.ui.resolvedAmbient = resolvedAmbient;
  document.body.dataset.writingAmbient = resolvedAmbient;
  document.body.dataset.writingAmbientMode = mode;

  for (const button of dom.writingAmbientButtons) {
    button.classList.toggle('is-active', button.dataset.ambientMode === mode);
    button.classList.toggle('is-resolved', mode === 'auto' && button.dataset.ambientMode === resolvedAmbient);
  }
}

function countWords(content) {
  const cleaned = contentToPlainText(content).replace(/\s+/g, '');
  if (!cleaned) return 0;
  return cleaned.length;
}

function computeReadingTime(content) {
  return Math.max(1, Math.ceil(countWords(content) / 300));
}

function buildSummary(content) {
  return contentToPlainText(content)
    .split('\n')
    .map((line) => line.trim())
    .find(Boolean)
    ?.slice(0, 180) || '保存后将自动生成摘要。';
}

function escapeHtml(value) {
  return `${value}`
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

const ALLOWED_EDITOR_TAGS = new Set(['p', 'h1', 'h2', 'h3', 'strong', 'em', 'u', 's', 'mark', 'span', 'blockquote', 'ul', 'ol', 'li', 'a', 'br']);

function decodeHtmlEntities(value) {
  return `${value}`
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'");
}

function contentToPlainText(content) {
  const raw = `${content || ''}`;
  if (!raw.trim()) return '';

  return decodeHtmlEntities(
    raw
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|h1|h2|h3|blockquote)>/gi, '\n\n')
      .replace(/<(p|div|blockquote)[^>]*>/gi, '')
      .replace(/<h1[^>]*>/gi, '# ')
      .replace(/<h2[^>]*>/gi, '## ')
      .replace(/<h3[^>]*>/gi, '### ')
      .replace(/<li[^>]*>/gi, '- ')
      .replace(/<\/(ul|ol|li)>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\n{3,}/g, '\n\n'),
  ).trim();
}

function convertLegacyTextToHtml(content) {
  const lines = `${content || ''}`.split('\n');
  const html = [];
  let paragraphBuffer = [];
  let listBuffer = null;

  const flushParagraph = () => {
    if (!paragraphBuffer.length) return;
    html.push(`<p>${escapeHtml(paragraphBuffer.join(' '))}</p>`);
    paragraphBuffer = [];
  };

  const flushList = () => {
    if (!listBuffer?.items?.length) return;
    const listTag = listBuffer.type === 'ordered' ? 'ol' : 'ul';
    html.push(`<${listTag}>${listBuffer.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</${listTag}>`);
    listBuffer = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith('# ')) {
      flushParagraph();
      flushList();
      html.push(`<h1>${escapeHtml(line.replace(/^#\s*/, ''))}</h1>`);
      continue;
    }

    if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      html.push(`<h2>${escapeHtml(line.replace(/^##\s*/, ''))}</h2>`);
      continue;
    }

    if (line.startsWith('### ')) {
      flushParagraph();
      flushList();
      html.push(`<h3>${escapeHtml(line.replace(/^###\s*/, ''))}</h3>`);
      continue;
    }

    if (line.startsWith('> ')) {
      flushParagraph();
      flushList();
      html.push(`<blockquote><p>${escapeHtml(line.replace(/^>\s*/, ''))}</p></blockquote>`);
      continue;
    }

    if (/^-\s+/.test(line)) {
      flushParagraph();
      if (!listBuffer || listBuffer.type !== 'unordered') {
        flushList();
        listBuffer = { type: 'unordered', items: [] };
      }
      listBuffer.items.push(line.replace(/^-\s+/, ''));
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      flushParagraph();
      if (!listBuffer || listBuffer.type !== 'ordered') {
        flushList();
        listBuffer = { type: 'ordered', items: [] };
      }
      listBuffer.items.push(line.replace(/^\d+\.\s+/, ''));
      continue;
    }

    flushList();
    paragraphBuffer.push(line);
  }

  flushParagraph();
  flushList();

  return html.join('') || '<p><br></p>';
}

function sanitizeRichHtml(content) {
  const raw = `${content || ''}`.trim();
  if (!raw) return '<p><br></p>';
  if (!/[<>]/.test(raw)) return convertLegacyTextToHtml(raw);

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<div>${raw}</div>`, 'text/html');
  const root = doc.body.firstElementChild;

  const sanitizeStyle = (node) => {
    const styles = [];
    const textAlign = node.style?.textAlign;
    if (['left', 'center', 'right', 'justify'].includes(textAlign)) {
      styles.push(`text-align:${textAlign}`);
    }
    const color = node.style?.color;
    if (color) {
      styles.push(`color:${color}`);
    }
    const backgroundColor = node.style?.backgroundColor;
    if (backgroundColor) {
      styles.push(`background-color:${backgroundColor}`);
    }
    return styles.join(';');
  };

  const sanitizeNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return escapeHtml(node.textContent || '');
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return '';

    const tag = node.tagName.toLowerCase();
    const children = Array.from(node.childNodes).map(sanitizeNode).join('');

    if (!ALLOWED_EDITOR_TAGS.has(tag)) {
      return children;
    }

    const attrs = [];
    const style = sanitizeStyle(node);
    if (style) attrs.push(`style="${escapeHtml(style)}"`);

    if (tag === 'a') {
      const href = node.getAttribute('href') || '';
      if (/^(https?:|mailto:|\/)/i.test(href)) {
        attrs.push(`href="${escapeHtml(href)}"`);
        attrs.push('target="_blank"');
        attrs.push('rel="noreferrer"');
      }
    }

    if (tag === 'br') return '<br>';

    if (['p', 'h1', 'h2', 'h3', 'blockquote', 'li'].includes(tag) && !children.trim()) {
      return `<${tag}${attrs.length ? ` ${attrs.join(' ')}` : ''}><br></${tag}>`;
    }

    return `<${tag}${attrs.length ? ` ${attrs.join(' ')}` : ''}>${children}</${tag}>`;
  };

  const html = Array.from(root.childNodes).map(sanitizeNode).join('');
  return html || '<p><br></p>';
}

function renderArticleHtml(content) {
  return sanitizeRichHtml(content);
}

function getEditorContentHtml() {
  const html = sanitizeRichHtml(dom.articleContent.innerHTML);
  return contentToPlainText(html) ? html : '';
}

function setEditorContent(content) {
  dom.articleContent.innerHTML = `${content || ''}`.trim() ? sanitizeRichHtml(content) : '';
}

function setSaveStatus(text) {
  dom.saveStatus.textContent = text;
}

function renderSpace() {
  document.body.dataset.space = state.activeSpace;
  renderWritingAmbient();
  dom.homeSpace.classList.toggle('is-active', state.activeSpace === 'home');
  dom.writingSpace.classList.toggle('is-active', state.activeSpace === 'writing');
  dom.readingSpace.classList.toggle('is-active', state.activeSpace === 'reading');
  dom.editingSpace.classList.toggle('is-active', state.activeSpace === 'editing');

  dom.homeSpaceButton.classList.toggle('is-active', state.activeSpace === 'home');
  dom.writingSpaceButton.classList.toggle('is-active', state.activeSpace === 'writing');
  dom.readingSpaceButton.classList.toggle('is-active', state.activeSpace === 'reading');
  dom.editingSpaceButton.classList.toggle('is-active', state.activeSpace === 'editing');
}

function renderFilterButtons() {
  for (const button of dom.filterButtons) {
    button.classList.toggle('is-active', button.dataset.status === state.filters.status);
  }
}

function renderHomeState() {
  dom.articleCount.textContent = `${state.articles.length} 篇文稿`;
  const activeArticle = state.articles.find((item) => item.id === state.activeArticleId);
  dom.activeArticleHint.textContent = activeArticle
    ? `当前焦点：${activeArticle.title || '未命名草稿'}`
    : '当前未进入任何作品';
  renderFilterButtons();
}

function renderSearchPreview() {
  const article = state.articles.find((item) => item.id === state.ui.searchPreviewId) || state.articles[0];
  if (!article) {
    dom.searchPreviewTitle.textContent = '未选中文稿';
    dom.searchPreviewSummary.textContent = '搜索结果会在这里显示摘要和轻量上下文。';
    dom.searchPreviewMeta.textContent = '标题优先，辅助信息保持轻量。';
    return;
  }

  dom.searchPreviewTitle.textContent = article.title || '未命名草稿';
  dom.searchPreviewSummary.textContent = article.summary || '暂无摘要。';
  dom.searchPreviewMeta.textContent = `${formatDate(article.updatedAt)} · ${displayStatus(article.status)} · ${displayOrigin(article.origin)}`;
}

function renderSearchOverlay() {
  dom.searchOverlay.classList.toggle('is-open', state.ui.searchOpen);
  renderSearchPreview();
}

function renderWritingAssist() {
  const hasAiWorkspace = state.ui.aiWorkspaceOpen;
  const activePanel = '';
  const hasPoolFocus = state.ui.writingPoolFocused || hasAiWorkspace;

  dom.writingScene.classList.toggle('has-ai-workspace', hasAiWorkspace);
  dom.writingScene.classList.toggle('is-ai-transitioning', state.ui.aiTransitioning);
  dom.writingScene.classList.toggle('has-panel-active', Boolean(activePanel));
  dom.writingScene.classList.toggle('has-pool-focus', hasPoolFocus);
  dom.writingScene.dataset.panel = activePanel || (hasAiWorkspace ? 'entry' : '');
  dom.writingAssist.classList.toggle('is-open', hasAiWorkspace);
  dom.writingPoolLayer.classList.toggle('is-focused', hasPoolFocus);
  dom.aiSeedButton.classList.toggle('is-active', hasAiWorkspace);
  dom.assistEntryPanel.classList.toggle('is-active', hasAiWorkspace);
  dom.deleteArticleButton.classList.toggle('is-armed', state.ui.deleteArmed);
  dom.deleteArticleButton.querySelector('strong').textContent = state.ui.deleteArmed ? '确认删除' : '删除';
  dom.deleteArticleButton.querySelector('span').textContent = state.ui.deleteArmed ? '再次点击后移除当前文稿' : '先确认，再移除当前文稿';

  for (const trigger of dom.writingPanelTriggers) {
    trigger.classList.toggle('is-active', false);
  }

  for (const button of dom.assistMenuButtons) {
    button.classList.toggle('is-active', false);
  }

  for (const panel of dom.assistPanels) {
    panel.classList.toggle('is-active', false);
  }

  window.requestAnimationFrame(resizeTitleInput);
}

function resizeTitleInput() {
  if (!dom.articleTitle) return;
  dom.articleTitle.style.height = 'auto';
  dom.articleTitle.style.height = `${dom.articleTitle.scrollHeight}px`;
  dom.articleTitle.scrollTop = 0;
}

function captureAiTransitionLayout(opening) {
  const seedRect = dom.aiSeedButton.getBoundingClientRect();
  const assistRect = opening ? seedRect : dom.assistShell.getBoundingClientRect();
  return new Map([
    [dom.editorSheet, dom.editorSheet.getBoundingClientRect()],
    [dom.writingPoolSurface, dom.writingPoolSurface.getBoundingClientRect()],
    [dom.assistShell, assistRect],
  ]);
}

function animateFromRects(element, firstRect, lastRect, options = {}) {
  if (!element || !firstRect || !lastRect || !element.animate) return;

  const deltaX = firstRect.left - lastRect.left;
  const deltaY = firstRect.top - lastRect.top;
  const scaleX = options.allowScale && firstRect.width && lastRect.width ? firstRect.width / lastRect.width : 1;
  const scaleY = options.allowScale && firstRect.height && lastRect.height ? firstRect.height / lastRect.height : 1;
  const isStill = Math.abs(deltaX) < 0.5 && Math.abs(deltaY) < 0.5 && Math.abs(scaleX - 1) < 0.01 && Math.abs(scaleY - 1) < 0.01;
  if (isStill && !options.fade) return;

  element.animate(
    [
      {
        opacity: options.fromOpacity ?? 1,
        transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`,
        transformOrigin: options.transformOrigin || 'top left',
      },
      {
        opacity: 1,
        transform: 'translate(0, 0) scale(1, 1)',
        transformOrigin: options.transformOrigin || 'top left',
      },
    ],
    {
      duration: options.duration || 560,
      easing: 'cubic-bezier(0.2, 0.72, 0.24, 1)',
      fill: 'both',
    },
  );
}

function transitionAiWorkspace(open, { poolFocused = open } = {}) {
  if (state.ui.aiWorkspaceOpen === open && !state.ui.aiTransitioning) return;

  const firstRects = captureAiTransitionLayout(open);
  state.ui.aiTransitioning = true;
  state.ui.aiWorkspaceOpen = open;
  state.ui.writingPanel = '';
  state.ui.writingPoolFocused = poolFocused;
  renderWritingAssist();

  window.requestAnimationFrame(() => {
    const lastRects = new Map([
      [dom.editorSheet, dom.editorSheet.getBoundingClientRect()],
      [dom.writingPoolSurface, dom.writingPoolSurface.getBoundingClientRect()],
      [dom.assistShell, dom.assistShell.getBoundingClientRect()],
    ]);

    animateFromRects(dom.editorSheet, firstRects.get(dom.editorSheet), lastRects.get(dom.editorSheet), {
      duration: 620,
    });
    animateFromRects(dom.writingPoolSurface, firstRects.get(dom.writingPoolSurface), lastRects.get(dom.writingPoolSurface), {
      fromOpacity: open ? 0.55 : 1,
      duration: 560,
    });
    animateFromRects(dom.assistShell, firstRects.get(dom.assistShell), lastRects.get(dom.assistShell), {
      fromOpacity: open ? 0 : 1,
      transformOrigin: 'top right',
      duration: 600,
      fade: true,
    });

    window.setTimeout(() => {
      state.ui.aiTransitioning = false;
      renderWritingAssist();
    }, 600);
  });
}

function renderEditingLayer() {
  for (const button of dom.editingLayerButtons) {
    button.classList.toggle('is-active', button.dataset.layer === state.ui.editingLayer);
  }

  for (const layer of dom.editingLayers) {
    layer.classList.toggle('is-active', layer.dataset.layer === state.ui.editingLayer);
  }
}

function renderReadingSettings() {
  dom.readingSettingsPanel.classList.toggle('is-open', state.ui.readingSettingsOpen);

  const fontMap = {
    serif: '"Source Han Serif SC", "Noto Serif SC", serif',
    song: '"Songti SC", "Source Han Serif SC", serif',
    sans: '"Inter", "PingFang SC", sans-serif',
  };

  const sizeMap = {
    sm: '1.04rem',
    md: '1.16rem',
    lg: '1.28rem',
  };

  const weightMap = {
    regular: '400',
    medium: '500',
  };

  dom.readerView.style.setProperty('--reader-font-family', fontMap[state.ui.readingPrefs.font]);
  dom.readerView.style.setProperty('--reader-font-size', sizeMap[state.ui.readingPrefs.size]);
  dom.readerView.style.setProperty('--reader-font-weight', weightMap[state.ui.readingPrefs.weight]);
  dom.readerView.style.setProperty('--reader-text-align', state.ui.readingPrefs.align);

  const toneMap = {
    paper: 'var(--reading-surface-paper)',
    mist: 'var(--reading-surface-mist)',
    cool: 'var(--reading-surface-cool)',
  };

  dom.readerView.closest('.reading-sheet').style.setProperty('--reader-surface-active', toneMap[state.ui.readingPrefs.tone]);

  for (const button of dom.readingSettingButtons) {
    const [key] = Object.keys(button.dataset).filter((name) => name.startsWith('reading'));
    const settingKey = key.replace('reading', '').toLowerCase();
    const map = {
      font: state.ui.readingPrefs.font,
      size: state.ui.readingPrefs.size,
      weight: state.ui.readingPrefs.weight,
      align: state.ui.readingPrefs.align,
      tone: state.ui.readingPrefs.tone,
    };

    button.classList.toggle('is-active', button.dataset[key] === map[settingKey]);
  }
}

function getDefaultProfile() {
  const profile = {};
  for (const dimension of state.styleSystem.dimensions) {
    profile[dimension.id] = dimension.defaultOptionId;
  }
  return profile;
}

function normalizeProfile(input = {}) {
  const normalized = {};
  for (const dimension of state.styleSystem.dimensions) {
    const allowed = new Set(dimension.options.map((option) => option.id));
    normalized[dimension.id] = allowed.has(input[dimension.id]) ? input[dimension.id] : dimension.defaultOptionId;
  }
  return normalized;
}

function profilesEqual(left, right) {
  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);
  if (leftKeys.length !== rightKeys.length) return false;
  return leftKeys.every((key) => left[key] === right[key]);
}

function findMatchingPreset(profile) {
  return state.styleSystem.presets.find((preset) => profilesEqual(normalizeProfile(preset.profile), normalizeProfile(profile))) || null;
}

function getActivePreset() {
  return state.styleSystem.presets.find((preset) => preset.id === state.styleSystem.activePresetId) || findMatchingPreset(state.styleSystem.activeProfile);
}

function createNewDraft() {
  return {
    id: '',
    title: '',
    content: '',
    summary: '',
    status: 'draft',
    mood: DEFAULT_MOOD,
    origin: 'manual',
    sourceIdea: '',
    stylePresetId: state.styleSystem.activePresetId || 'private-default',
    styleProfile: normalizeProfile(state.styleSystem.activeProfile),
    styleRuleIds: [],
    revision: 0,
    createdAt: '',
    updatedAt: '',
    versionCount: 0,
  };
}

function applyStyleToDraft() {
  if (!state.draft) return;
  const activePreset = getActivePreset();
  state.draft = {
    ...state.draft,
    stylePresetId: activePreset?.id || state.styleSystem.activePresetId || 'private-default',
    styleProfile: normalizeProfile(state.styleSystem.activeProfile),
  };
}

function syncStyleFromArticle(article) {
  const normalizedProfile = normalizeProfile(article?.styleProfile || getDefaultProfile());
  const matchingPreset = findMatchingPreset(normalizedProfile);
  state.styleSystem.activeProfile = normalizedProfile;
  state.styleSystem.activePresetId = article?.stylePresetId || matchingPreset?.id || state.styleSystem.presets[0]?.id || '';
}

function renderArticleList() {
  dom.articleList.innerHTML = '';
  dom.writingPoolList.innerHTML = '';
  dom.searchResultList.innerHTML = '';
  dom.writingPoolCount.textContent = `${state.articles.length} 篇`;

  if (!state.articles.length) {
    dom.articleList.innerHTML = '<p class="section-copy">当前没有符合筛选条件的文稿。</p>';
    dom.writingPoolList.innerHTML = '<p class="section-copy">当前还没有作品。</p>';
    dom.searchResultList.innerHTML = '<p class="section-copy">没有匹配结果。</p>';
    renderHomeState();
    renderSearchPreview();
    return;
  }

  for (const article of state.articles) {
    const fragment = dom.template.content.cloneNode(true);
    const button = fragment.querySelector('.article-entry-card');
    button.dataset.id = article.id;
    if (article.id === state.activeArticleId) {
      button.classList.add('is-active');
    }

    fragment.querySelector('.article-entry-title').textContent = article.title || '未命名草稿';
    fragment.querySelector('.article-entry-badge').textContent = article.id === state.activeArticleId ? '当前' : displayStatus(article.status);
    fragment.querySelector('.article-entry-summary').textContent = article.summary || '暂无摘要。';
    fragment.querySelector('.article-entry-date').textContent = formatDate(article.updatedAt);
    fragment.querySelector('.article-entry-reading').textContent = `${article.readingTimeMinutes || computeReadingTime(article.content || '')} 分钟 · v${article.versionCount || 0}`;

    button.addEventListener('click', async () => {
      await selectArticle(article.id, 'writing');
    });

    dom.articleList.appendChild(fragment);

    const poolFragment = dom.template.content.cloneNode(true);
    const poolButton = poolFragment.querySelector('.article-entry-card');
    poolButton.dataset.id = article.id;
    poolButton.classList.add('writing-pool-card');
    if (article.id === state.activeArticleId) {
      poolButton.classList.add('is-active');
    }

    poolFragment.querySelector('.article-entry-title').textContent = article.title || '未命名草稿';
    poolFragment.querySelector('.article-entry-badge').textContent = article.id === state.activeArticleId ? '当前' : displayStatus(article.status);
    poolFragment.querySelector('.article-entry-summary').textContent = article.summary || '暂无摘要。';
    poolFragment.querySelector('.article-entry-date').textContent = formatDate(article.updatedAt);
    poolFragment.querySelector('.article-entry-reading').textContent = `${article.readingTimeMinutes || computeReadingTime(article.content || '')} 分钟 · v${article.versionCount || 0}`;

    poolButton.addEventListener('click', async () => {
      await selectArticle(article.id, 'writing');
      if (!state.ui.aiWorkspaceOpen) {
        state.ui.writingPoolFocused = false;
        renderWritingAssist();
      }
    });

    dom.writingPoolList.appendChild(poolFragment);

    const searchFragment = dom.searchResultTemplate.content.cloneNode(true);
    const searchButton = searchFragment.querySelector('.search-result-card');
    searchButton.dataset.id = article.id;
    if (article.id === state.ui.searchPreviewId) {
      searchButton.classList.add('is-active');
    }

    searchFragment.querySelector('.search-result-title').textContent = article.title || '未命名草稿';
    searchFragment.querySelector('.search-result-summary').textContent = article.summary || '暂无摘要。';
    searchFragment.querySelector('.search-result-date').textContent = formatDate(article.updatedAt);
    searchFragment.querySelector('.search-result-status').textContent = displayStatus(article.status);

    searchButton.addEventListener('mouseenter', () => {
      state.ui.searchPreviewId = article.id;
      renderSearchPreview();
      renderArticleList();
    });

    searchButton.addEventListener('click', async () => {
      state.ui.searchOpen = false;
      renderSearchOverlay();
      await selectArticle(article.id, state.activeSpace === 'home' ? 'writing' : null);
    });

    dom.searchResultList.appendChild(searchFragment);
  }

  renderHomeState();
  renderSearchPreview();
}

function renderVersions() {
  dom.versionList.innerHTML = '';
  dom.writingVersionList.innerHTML = '';
  dom.versionCountLabel.textContent = `${state.versions.length}`;
  dom.writingVersionCountLabel.textContent = `${state.versions.length}`;

  if (!state.versions.length) {
    dom.versionList.innerHTML = '<p class="section-copy">当前还没有版本快照。</p>';
    dom.writingVersionList.innerHTML = '<p class="section-copy">当前还没有版本快照。</p>';
    dom.compareVersionLabel.textContent = '尚未选择对照版本';
    dom.compareVersionExcerpt.textContent = '选择一个版本后，这里会显示它与当前稿的语义对照。';
    dom.writingCompareVersionLabel.textContent = '尚未选择对照版本';
    dom.writingCompareVersionExcerpt.textContent = '选择一个版本后，这里会显示它与当前稿的语义对照。';
    return;
  }

  const selectedVersion = state.versions.find((item) => item.versionId === state.ui.selectedVersionId) || null;

  if (selectedVersion) {
    const snapshot = selectedVersion.articleSnapshot || {};
    dom.compareVersionLabel.textContent = `${selectedVersion.label} · ${formatDate(selectedVersion.createdAt)}`;
    dom.compareVersionExcerpt.textContent = snapshot.summary || buildSummary(snapshot.content || '');
    dom.writingCompareVersionLabel.textContent = `${selectedVersion.label} · ${formatDate(selectedVersion.createdAt)}`;
    dom.writingCompareVersionExcerpt.textContent = snapshot.summary || buildSummary(snapshot.content || '');
  } else {
    dom.compareVersionLabel.textContent = '尚未选择对照版本';
    dom.compareVersionExcerpt.textContent = '选择一个版本后，这里会显示它与当前稿的语义对照。';
    dom.writingCompareVersionLabel.textContent = '尚未选择对照版本';
    dom.writingCompareVersionExcerpt.textContent = '选择一个版本后，这里会显示它与当前稿的语义对照。';
  }

  for (const version of state.versions) {
    const fragment = dom.versionTemplate.content.cloneNode(true);
    const card = fragment.querySelector('.version-card');
    if (version.versionId === state.ui.selectedVersionId) {
      card.classList.add('is-selected');
    }

    fragment.querySelector('.version-title').textContent = version.label;
    fragment.querySelector('.version-meta').textContent = `${version.source} · ${formatDate(version.createdAt)}`;
    fragment.querySelector('.version-summary').textContent = version.articleSnapshot?.summary || buildSummary(version.articleSnapshot?.content || '');

    fragment.querySelector('.version-compare-button').addEventListener('click', () => {
      state.ui.selectedVersionId = state.ui.selectedVersionId === version.versionId ? '' : version.versionId;
      renderVersions();
    });

    fragment.querySelector('.version-restore-button').addEventListener('click', async () => {
      await restoreVersion(version.versionId);
    });

    dom.versionList.appendChild(fragment);

    const writingFragment = dom.versionTemplate.content.cloneNode(true);
    const writingCard = writingFragment.querySelector('.version-card');
    if (version.versionId === state.ui.selectedVersionId) {
      writingCard.classList.add('is-selected');
    }

    writingFragment.querySelector('.version-title').textContent = version.label;
    writingFragment.querySelector('.version-meta').textContent = `${version.source} · ${formatDate(version.createdAt)}`;
    writingFragment.querySelector('.version-summary').textContent = version.articleSnapshot?.summary || buildSummary(version.articleSnapshot?.content || '');

    writingFragment.querySelector('.version-compare-button').addEventListener('click', () => {
      state.ui.selectedVersionId = state.ui.selectedVersionId === version.versionId ? '' : version.versionId;
      renderVersions();
    });

    writingFragment.querySelector('.version-restore-button').addEventListener('click', async () => {
      await restoreVersion(version.versionId);
    });

    dom.writingVersionList.appendChild(writingFragment);
  }
}

function renderReview() {
  const review = state.review;
  dom.styleFitScore.textContent = `${review?.styleFitScore || 0}`;
  dom.readabilityScore.textContent = `${review?.readabilityScore || 0}`;
  dom.preachingRisk.textContent = `${review?.preachingRisk || 0}`;
  dom.reviewSummary.textContent = review?.summary || '运行审核后，这里会显示当前文稿的风格判断。';
  dom.writingReviewSummary.textContent = review?.summary || '运行审核后，这里会显示当前文稿的风格判断。';

  dom.suggestionList.innerHTML = '';
  dom.platformScoreList.innerHTML = '';
  dom.writingSuggestionList.innerHTML = '';
  dom.writingPlatformScoreList.innerHTML = '';

  if (!review) {
    dom.suggestionList.innerHTML = '<p class="section-copy">审核建议会围绕原文出现，而不是把原文挤掉。</p>';
    dom.platformScoreList.innerHTML = '<p class="section-copy">平台适配建议会在这里轻量呈现。</p>';
    dom.writingSuggestionList.innerHTML = '<p class="section-copy">审核建议会围绕原文出现，而不是把原文挤掉。</p>';
    dom.writingPlatformScoreList.innerHTML = '<p class="section-copy">平台适配建议会在这里轻量呈现。</p>';
    return;
  }

  for (const suggestion of review.suggestions || []) {
    const fragment = dom.suggestionItemTemplate.content.cloneNode(true);
    fragment.querySelector('.suggestion-title').textContent = suggestion.title;
    fragment.querySelector('.suggestion-detail').textContent = suggestion.detail;
    dom.suggestionList.appendChild(fragment);

    const writingFragment = dom.suggestionItemTemplate.content.cloneNode(true);
    writingFragment.querySelector('.suggestion-title').textContent = suggestion.title;
    writingFragment.querySelector('.suggestion-detail').textContent = suggestion.detail;
    dom.writingSuggestionList.appendChild(writingFragment);
  }

  for (const platform of review.platformScores || []) {
    const fragment = dom.platformItemTemplate.content.cloneNode(true);
    fragment.querySelector('.platform-name').textContent = platform.platform;
    fragment.querySelector('.platform-score').textContent = `${platform.score} 分`;
    fragment.querySelector('.platform-verdict').textContent = platform.verdict;
    fragment.querySelector('.platform-note').textContent = platform.note;
    dom.platformScoreList.appendChild(fragment);

    const writingFragment = dom.platformItemTemplate.content.cloneNode(true);
    writingFragment.querySelector('.platform-name').textContent = platform.platform;
    writingFragment.querySelector('.platform-score').textContent = `${platform.score} 分`;
    writingFragment.querySelector('.platform-verdict').textContent = platform.verdict;
    writingFragment.querySelector('.platform-note').textContent = platform.note;
    dom.writingPlatformScoreList.appendChild(writingFragment);
  }
}

function renderStyleSystem() {
  dom.presetList.innerHTML = '';
  dom.styleDimensionList.innerHTML = '';

  const activePreset = getActivePreset();
  dom.activePresetLabel.textContent = activePreset?.name || '自定义组合';
  dom.styleDescription.textContent = activePreset?.description || '当前风格组合已偏离预设，正在使用自定义规则。';

  for (const preset of state.styleSystem.presets) {
    const fragment = dom.presetTemplate.content.cloneNode(true);
    const button = fragment.querySelector('.preset-button');
    button.textContent = preset.name;
    if (preset.id === activePreset?.id) {
      button.classList.add('is-active');
    }
    button.addEventListener('click', () => {
      state.styleSystem.activePresetId = preset.id;
      state.styleSystem.activeProfile = normalizeProfile(preset.profile);
      applyStyleToDraft();
      renderStyleSystem();
      renderDraft();
    });
    dom.presetList.appendChild(fragment);
  }

  for (const dimension of state.styleSystem.dimensions) {
    const fragment = dom.dimensionTemplate.content.cloneNode(true);
    fragment.querySelector('.dimension-title').textContent = dimension.label;
    const currentOption = dimension.options.find((option) => option.id === state.styleSystem.activeProfile[dimension.id]);
    fragment.querySelector('.dimension-current').textContent = currentOption?.label || '';

    const optionsContainer = fragment.querySelector('.dimension-options');
    for (const option of dimension.options) {
      const button = document.createElement('button');
      button.className = 'ghost-button dimension-option';
      button.type = 'button';
      button.textContent = option.label;
      button.title = option.brief;
      if (state.styleSystem.activeProfile[dimension.id] === option.id) {
        button.classList.add('is-active');
      }

      button.addEventListener('click', () => {
        state.styleSystem.activeProfile = normalizeProfile({
          ...state.styleSystem.activeProfile,
          [dimension.id]: option.id,
        });
        const matchingPreset = findMatchingPreset(state.styleSystem.activeProfile);
        state.styleSystem.activePresetId = matchingPreset?.id || '';
        applyStyleToDraft();
        renderStyleSystem();
        renderDraft();
      });

      optionsContainer.appendChild(button);
    }

    dom.styleDimensionList.appendChild(fragment);
  }
}

function renderDraft({ preserveEditor = false } = {}) {
  const draft = state.draft || createNewDraft();
  const activePreset = getActivePreset();
  const plainContent = contentToPlainText(draft.content);

  if (!preserveEditor) {
    dom.articleTitle.value = draft.title;
    setEditorContent(draft.content);
  }
  resizeTitleInput();
  dom.articleStatus.value = draft.status;
  dom.articleMood.value = displayMood(draft.mood);
  dom.articleStatusBadge.textContent = displayStatus(draft.status);
  dom.articleOriginBadge.textContent = displayOrigin(draft.origin);
  dom.updatedAtLabel.textContent = draft.updatedAt ? `更新于 ${formatDate(draft.updatedAt)}` : '未保存';
  dom.focusMood.textContent = displayMood(draft.mood);
  dom.articleSummary.textContent = draft.summary || buildSummary(plainContent);
  dom.sourceIdea.textContent = draft.sourceIdea || '生成草稿后，这里会显示原始灵感。';
  dom.assistOriginTitle.textContent = draft.title || '未命名草稿';

  const readingSummary = (draft.summary || '').trim();
  dom.readerTitle.textContent = draft.title || '当前文章';
  dom.readingSummary.textContent = readingSummary;
  dom.readingSummary.hidden = !readingSummary;
  dom.readingStatus.textContent = displayStatus(draft.status);
  dom.readingMeta.textContent = draft.updatedAt ? formatDate(draft.updatedAt) : displayOrigin(draft.origin);

  dom.editingSourceTitle.textContent = draft.title || '当前文章';
  dom.editingStyleSummary.textContent = `${activePreset?.name || '当前风格'} · 统一驱动生成、改写、审核与校准`;
  dom.editingStatusSummary.textContent = `${displayStatus(draft.status)} · ${countWords(plainContent)} 字 · v${draft.versionCount || 0}`;

  dom.readerView.innerHTML = renderArticleHtml(draft.content);
  dom.editingSourceView.innerHTML = renderArticleHtml(draft.content);
}

function hideContextTools() {
  state.ui.contextToolbarVisible = false;
  state.ui.contextPanel = '';
  state.ui.savedSelectionRange = null;
  dom.contextToolbar.classList.remove('is-visible');
  dom.contextMenu.classList.remove('is-visible');
  dom.contextToolbar.setAttribute('aria-hidden', 'true');
  dom.contextMenu.setAttribute('aria-hidden', 'true');
}

function clampNumber(value, min, max) {
  if (max < min) return min;
  return Math.min(Math.max(value, min), max);
}

function getViewportBounds() {
  const visualViewport = window.visualViewport;
  return {
    left: visualViewport?.offsetLeft || 0,
    top: visualViewport?.offsetTop || 0,
    width: visualViewport?.width || window.innerWidth,
    height: visualViewport?.height || window.innerHeight,
  };
}

function getFloatingSize(element, fallbackWidth, fallbackHeight) {
  const rect = element.getBoundingClientRect();
  return {
    width: Math.ceil(Math.max(element.scrollWidth || 0, rect.width || 0, fallbackWidth)),
    height: Math.ceil(Math.max(element.scrollHeight || 0, rect.height || 0, fallbackHeight)),
  };
}

function renderContextTools() {
  const visible = state.ui.contextToolbarVisible && state.activeSpace === 'writing';

  for (const panel of dom.contextPanels) {
    panel.classList.toggle('is-active', panel.dataset.panel === state.ui.contextPanel);
  }

  for (const trigger of dom.toolbarPanelTriggers) {
    trigger.classList.toggle('is-active', trigger.dataset.toolbarPanel === state.ui.contextPanel);
  }

  const bounds = getViewportBounds();
  const gutter = 16;
  const maxFloatingWidth = Math.max(240, bounds.width - gutter * 2);
  const toolbarSize = getFloatingSize(dom.contextToolbar, 388, 52);
  const toolbarWidth = Math.min(toolbarSize.width, maxFloatingWidth);
  const toolbarHeight = toolbarSize.height;
  const toolbarLeft = clampNumber(
    state.ui.toolbarX - toolbarWidth / 2,
    bounds.left + gutter,
    bounds.left + bounds.width - toolbarWidth - gutter,
  );
  const toolbarTop = clampNumber(
    state.ui.toolbarY,
    bounds.top + gutter,
    bounds.top + bounds.height - toolbarHeight - gutter,
  );
  state.ui.toolbarLeft = toolbarLeft;
  state.ui.toolbarTop = toolbarTop;

  dom.contextToolbar.style.setProperty('--toolbar-left', `${toolbarLeft}px`);
  dom.contextToolbar.style.setProperty('--toolbar-top', `${toolbarTop}px`);

  const menuVisible = visible && Boolean(state.ui.contextPanel);
  const menuSize = getFloatingSize(dom.contextMenu, 260, 220);
  const menuWidth = Math.min(menuSize.width, maxFloatingWidth);
  const menuHeight = Math.min(menuSize.height, Math.max(160, bounds.height - gutter * 2));
  const menuLeft = clampNumber(
    toolbarLeft,
    bounds.left + gutter,
    bounds.left + bounds.width - menuWidth - gutter,
  );
  const menuTop = clampNumber(
    toolbarTop + toolbarHeight + 10,
    bounds.top + gutter,
    bounds.top + bounds.height - menuHeight - gutter,
  );

  dom.contextMenu.style.setProperty('--menu-left', `${menuLeft}px`);
  dom.contextMenu.style.setProperty('--menu-top', `${menuTop}px`);
  dom.contextMenu.style.setProperty('--menu-max-height', `${Math.max(160, bounds.top + bounds.height - menuTop - gutter)}px`);

  dom.contextToolbar.classList.toggle('is-visible', visible);
  dom.contextToolbar.setAttribute('aria-hidden', `${!visible}`);
  dom.contextMenu.classList.toggle('is-visible', menuVisible);
  dom.contextMenu.setAttribute('aria-hidden', `${!menuVisible}`);
}

function syncDraftFromInputs() {
  applyStyleToDraft();
  state.draft = {
    ...state.draft,
    title: dom.articleTitle.value,
    content: getEditorContentHtml(),
    status: dom.articleStatus.value,
    mood: dom.articleMood.value.trim() || DEFAULT_MOOD,
  };
  renderDraft({ preserveEditor: true });
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || 'Request failed.');
  }

  return response.json();
}

async function loadStyleSystem() {
  const data = await fetchJson('/api/style-system');
  state.styleSystem.dimensions = data.dimensions;
  state.styleSystem.presets = data.presets;
  const defaultPreset = data.presets.find((preset) => preset.id === data.defaultStylePresetId) || data.presets[0];
  state.styleSystem.activePresetId = defaultPreset?.id || '';
  state.styleSystem.activeProfile = normalizeProfile(defaultPreset?.profile || {});
  renderStyleSystem();
}

async function loadArticles() {
  const params = new URLSearchParams();
  if (state.filters.q) params.set('q', state.filters.q);
  if (state.filters.status) params.set('status', state.filters.status);
  const query = params.toString();
  const data = await fetchJson(`/api/articles${query ? `?${query}` : ''}`);
  state.articles = data.items;
  if (!state.ui.searchPreviewId || !state.articles.some((item) => item.id === state.ui.searchPreviewId)) {
    state.ui.searchPreviewId = state.activeArticleId && state.articles.some((item) => item.id === state.activeArticleId)
      ? state.activeArticleId
      : state.articles[0]?.id || '';
  }
  renderArticleList();
}

async function loadVersions(articleId) {
  if (!articleId) {
    state.versions = [];
    renderVersions();
    return;
  }

  const data = await fetchJson(`/api/articles/${articleId}/versions`);
  state.versions = data.items;
  if (!state.versions.some((item) => item.versionId === state.ui.selectedVersionId)) {
    state.ui.selectedVersionId = '';
  }
  renderVersions();
}

async function loadArticle(id) {
  setSaveStatus('正在读取草稿…');
  const data = await fetchJson(`/api/articles/${id}`);
  state.draft = data.item;
  state.activeArticleId = data.item.id;
  state.review = null;
  state.ui.searchPreviewId = data.item.id;
  syncStyleFromArticle(data.item);
  renderStyleSystem();
  renderDraft();
  renderReview();
  await loadVersions(id);
  await loadArticles();
  setSaveStatus('草稿已载入');
}

async function selectArticle(id, nextSpace = null) {
  if (state.draft && state.activeArticleId && state.activeArticleId !== id) {
    await queueSave({ immediate: true });
  }
  await loadArticle(id);
  if (nextSpace) {
    switchSpace(nextSpace);
  }
}

async function saveDraft({ persistVersion = false, versionLabel = 'Manual save' } = {}) {
  if (!state.draft) return;

  syncDraftFromInputs();
  setSaveStatus(persistVersion ? '正在保存版本…' : '正在自动保存…');

  const data = await fetchJson('/api/articles', {
    method: 'POST',
    body: JSON.stringify({
      ...state.draft,
      stylePresetId: getActivePreset()?.id || state.styleSystem.activePresetId || 'private-default',
      styleProfile: normalizeProfile(state.styleSystem.activeProfile),
      persistVersion,
      versionLabel,
    }),
  });

  state.draft = data.item;
  state.activeArticleId = data.item.id;
  state.ui.searchPreviewId = data.item.id;
  syncStyleFromArticle(data.item);
  await loadArticles();
  await loadVersions(data.item.id);
  renderStyleSystem();
  renderDraft();
  setSaveStatus(persistVersion ? '已保存为版本' : '已自动保存');
}

function queueSave({ immediate = false } = {}) {
  clearTimeout(state.saveTimer);

  if (immediate) {
    return saveDraft({ persistVersion: false });
  }

  setSaveStatus('等待自动保存…');
  state.saveTimer = window.setTimeout(() => {
    void saveDraft({ persistVersion: false });
  }, SAVE_DEBOUNCE_MS);
  return Promise.resolve();
}

function handleDraftInput() {
  resizeTitleInput();
  syncDraftFromInputs();
  void queueSave();
}

function isCurrentDraftBusy() {
  return Boolean(state.draft?.title?.trim() || contentToPlainText(state.draft?.content).trim());
}

async function generateDraft() {
  const currentContext = [
    dom.articleTitle.value.trim(),
    contentToPlainText(getEditorContentHtml()).slice(0, 220),
  ].filter(Boolean).join('\n\n');
  const inspiration = dom.inspirationInput.value.trim() || currentContext || '围绕当前写作上下文生成一版初稿。';
  if (!inspiration) {
    setSaveStatus('请先输入灵感');
    dom.inspirationInput.focus();
    return;
  }

  setSaveStatus('正在生成初稿…');
  const shouldReuseCurrent = state.activeArticleId && !isCurrentDraftBusy();

  const data = await fetchJson('/api/generate-draft', {
    method: 'POST',
    body: JSON.stringify({
      inspiration,
      focus: dom.focusInput.value.trim(),
      notes: dom.notesInput.value.trim(),
      length: dom.lengthSelect.value,
      articleId: shouldReuseCurrent ? state.activeArticleId : '',
      stylePresetId: getActivePreset()?.id || state.styleSystem.activePresetId || 'private-default',
      styleProfile: normalizeProfile(state.styleSystem.activeProfile),
    }),
  });

  state.meta.generatorMode = data.meta?.mode || 'local-style-engine';
  dom.generatorModeBadge.textContent = state.meta.generatorMode;
  state.draft = data.item;
  state.activeArticleId = data.item.id;
  state.ui.searchPreviewId = data.item.id;
  state.review = null;
  syncStyleFromArticle(data.item);
  await loadArticles();
  await loadVersions(data.item.id);
  renderStyleSystem();
  renderDraft();
  renderReview();
  state.activeSpace = 'writing';
  renderSpace();
  setSaveStatus('初稿已生成');
}

async function transformByStyle(mode) {
  if (!state.activeArticleId) {
    setSaveStatus('请先保存一篇文章再进行风格处理');
    return;
  }

  setSaveStatus(mode === 'rewrite' ? '正在按风格改写…' : '正在按风格校准…');
  const data = await fetchJson('/api/style-transform', {
    method: 'POST',
    body: JSON.stringify({
      articleId: state.activeArticleId,
      mode,
      stylePresetId: getActivePreset()?.id || state.styleSystem.activePresetId || 'private-default',
      styleProfile: normalizeProfile(state.styleSystem.activeProfile),
    }),
  });

  state.draft = data.item;
  state.ui.searchPreviewId = data.item.id;
  state.review = null;
  syncStyleFromArticle(data.item);
  await loadArticles();
  await loadVersions(data.item.id);
  renderStyleSystem();
  renderDraft();
  renderReview();
  setSaveStatus(mode === 'rewrite' ? '已按当前风格改写' : '已按当前风格校准');
}

async function restoreVersion(versionId) {
  if (!state.activeArticleId) return;

  setSaveStatus('正在恢复版本…');
  const data = await fetchJson(`/api/articles/${state.activeArticleId}/restore`, {
    method: 'POST',
    body: JSON.stringify({ versionId }),
  });

  state.draft = data.item;
  state.ui.searchPreviewId = data.item.id;
  state.review = null;
  state.ui.selectedVersionId = '';
  syncStyleFromArticle(data.item);
  await loadArticles();
  await loadVersions(data.item.id);
  renderStyleSystem();
  renderDraft();
  renderReview();
  setSaveStatus('版本已恢复');
}

async function deleteCurrentArticle() {
  if (!state.activeArticleId) {
    setSaveStatus('当前没有可删除的文稿');
    return;
  }

  setSaveStatus('正在移除文稿…');
  await fetchJson(`/api/articles/${state.activeArticleId}`, {
    method: 'DELETE',
  });

  state.activeArticleId = null;
  state.draft = createNewDraft();
  state.review = null;
  state.versions = [];
  state.ui.selectedVersionId = '';
  state.ui.searchPreviewId = '';
  state.ui.deleteArmed = false;
  state.ui.aiWorkspaceOpen = false;
  state.ui.writingPanel = '';
  state.ui.writingPoolFocused = false;

  await loadArticles();
  if (state.articles[0]) {
    await loadArticle(state.articles[0].id);
  } else {
    renderDraft();
    renderReview();
    renderVersions();
  }
  renderWritingAssist();
  setSaveStatus('文稿已移除');
}

async function runReview() {
  syncDraftFromInputs();
  setSaveStatus('正在生成审核…');
  const review = await fetchJson('/api/review-article', {
    method: 'POST',
    body: JSON.stringify({
      articleId: state.activeArticleId || '',
      article: state.draft,
      styleProfile: normalizeProfile(state.styleSystem.activeProfile),
    }),
  });
  state.review = review;
  renderReview();
  setSaveStatus('审核已更新');
}

function switchSpace(space) {
  state.activeSpace = space;
  if (space !== 'writing') {
    hideContextTools();
    state.ui.aiWorkspaceOpen = false;
    state.ui.writingPanel = '';
    state.ui.writingPoolFocused = false;
  }
  renderSpace();
  renderWritingAssist();
}

function applyQuickStyleAction(action) {
  const current = normalizeProfile(state.styleSystem.activeProfile);
  let nextProfile = current;

  if (action === 'closer') {
    const preset = state.styleSystem.presets.find((item) => item.id === 'private-default') || state.styleSystem.presets[0];
    nextProfile = normalizeProfile(preset?.profile || current);
  }

  if (action === 'restrained') {
    nextProfile = normalizeProfile({
      ...current,
      tone: 'restrained',
      preachGuard: 'strong',
      emotion: 'contained',
    });
  }

  if (action === 'detail') {
    nextProfile = normalizeProfile({
      ...current,
      detail: 'observed',
    });
  }

  if (action === 'open-ended') {
    nextProfile = normalizeProfile({
      ...current,
      ending: 'open-loop',
    });
  }

  state.styleSystem.activeProfile = nextProfile;
  const matchingPreset = findMatchingPreset(nextProfile);
  state.styleSystem.activePresetId = matchingPreset?.id || '';
  applyStyleToDraft();
  renderStyleSystem();
  renderDraft();
  setSaveStatus('已更新当前写作动作');
}

function getSelectionRange() {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return null;

  const range = selection.getRangeAt(0);
  const container = range.commonAncestorContainer;
  const insideEditor = container === dom.articleContent || dom.articleContent.contains(container.nodeType === Node.TEXT_NODE ? container.parentNode : container);
  return insideEditor ? range : null;
}

function saveSelectionRange(range = getSelectionRange()) {
  if (!range) return;
  state.ui.savedSelectionRange = range.cloneRange();
}

function restoreSelectionRange() {
  if (!state.ui.savedSelectionRange) return false;
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(state.ui.savedSelectionRange);
  return true;
}

function focusEditorSelection() {
  dom.articleContent.focus();
  restoreSelectionRange();
}

function execEditorCommand(command, value = null) {
  focusEditorSelection();
  document.execCommand(command, false, value);
  syncDraftFromInputs();
  updateSelectionUI();
}

function transformSelectedRichText(transformer, statusText) {
  const range = state.ui.savedSelectionRange || getSelectionRange();
  if (!range || range.collapsed) return;

  focusEditorSelection();
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);

  const selectedText = range.toString().trim();
  const wrapper = document.createElement('span');
  wrapper.innerHTML = transformer(selectedText);
  const fragment = document.createDocumentFragment();

  while (wrapper.firstChild) {
    fragment.appendChild(wrapper.firstChild);
  }

  range.deleteContents();
  range.insertNode(fragment);
  selection.removeAllRanges();
  hideContextTools();
  syncDraftFromInputs();
  setSaveStatus(statusText);
}

function updateSelectionUI() {
  if (state.activeSpace !== 'writing' || state.ui.isSelectingText) {
    hideContextTools();
    return;
  }

  const range = getSelectionRange();
  if (!range || range.collapsed) {
    hideContextTools();
    return;
  }

  saveSelectionRange(range);
  const rect = range.getBoundingClientRect();
  const preferredToolbarTop = rect.top - 68;
  state.ui.toolbarX = rect.left + rect.width / 2;
  state.ui.toolbarY = preferredToolbarTop > 80 ? preferredToolbarTop : rect.bottom + 14;
  state.ui.contextToolbarVisible = true;
  renderContextTools();
}

async function boot() {
  await loadStyleSystem();
  await loadArticles();

  if (state.articles[0]) {
    await loadArticle(state.articles[0].id);
  } else {
    state.draft = createNewDraft();
    renderDraft();
    renderVersions();
  }

  renderSpace();
  renderHomeState();
  renderWritingAssist();
  renderEditingLayer();
  renderReadingSettings();
  renderReview();
  state.hasLoadedInitialDraft = true;
}

dom.homeSpaceButton.addEventListener('click', () => switchSpace('home'));
dom.writingSpaceButton.addEventListener('click', () => switchSpace('writing'));
dom.readingSpaceButton.addEventListener('click', () => switchSpace('reading'));
dom.editingSpaceButton.addEventListener('click', () => switchSpace('editing'));

dom.homeWritingEntry.addEventListener('click', () => switchSpace('writing'));
dom.homeReadingEntry.addEventListener('click', () => switchSpace('reading'));
dom.homeEditingEntry.addEventListener('click', () => switchSpace('editing'));

dom.globalSearchButton.addEventListener('click', () => {
  state.ui.searchOpen = true;
  renderSearchOverlay();
  dom.searchInput.focus();
});

dom.homeSearchButton.addEventListener('click', () => {
  state.ui.searchOpen = true;
  renderSearchOverlay();
  dom.searchInput.focus();
});

dom.closeSearchButton.addEventListener('click', () => {
  state.ui.searchOpen = false;
  renderSearchOverlay();
});

dom.searchOverlay.addEventListener('click', (event) => {
  if (event.target === dom.searchOverlay || event.target.classList.contains('search-backdrop')) {
    state.ui.searchOpen = false;
    renderSearchOverlay();
  }
});

dom.searchInput.addEventListener('input', async () => {
  state.filters.q = dom.searchInput.value.trim();
  await loadArticles();
});

for (const button of dom.filterButtons) {
  button.addEventListener('click', async () => {
    state.filters.status = button.dataset.status;
    await loadArticles();
  });
}

for (const button of dom.writingAmbientButtons) {
  button.addEventListener('click', () => {
    const nextMode = AMBIENT_MODES.has(button.dataset.ambientMode) ? button.dataset.ambientMode : 'auto';
    state.ui.ambientMode = nextMode;
    localStorage.setItem('writingAmbientMode', nextMode);
    renderWritingAmbient();
    setSaveStatus(nextMode === 'auto' ? '背景随时间变化' : `背景已切换为${button.textContent}`);
  });
}

dom.newArticleButton.addEventListener('click', () => {
  clearTimeout(state.saveTimer);
  state.activeArticleId = null;
  state.draft = createNewDraft();
  state.review = null;
  state.versions = [];
  state.ui.selectedVersionId = '';
  state.ui.aiWorkspaceOpen = false;
  state.ui.writingPanel = '';
  state.ui.writingPoolFocused = false;
  renderDraft();
  renderReview();
  renderVersions();
  renderWritingAssist();
  setSaveStatus('新草稿已创建');
  switchSpace('writing');
  dom.articleTitle.focus();
});

dom.saveArticleButton.addEventListener('click', () => {
  clearTimeout(state.saveTimer);
  void saveDraft({ persistVersion: true, versionLabel: 'Manual save' });
});

dom.generateDraftButton.addEventListener('click', () => {
  void generateDraft();
});

dom.rewriteByStyleButton.addEventListener('click', () => {
  void transformByStyle('rewrite');
});

dom.calibrateByStyleButton.addEventListener('click', () => {
  void transformByStyle('calibrate');
});

dom.runReviewButton.addEventListener('click', () => {
  void runReview();
});

dom.writingRewriteButton.addEventListener('click', () => {
  void transformByStyle('rewrite');
});

dom.writingCalibrateButton.addEventListener('click', () => {
  void transformByStyle('calibrate');
});

dom.writingRunReviewButton.addEventListener('click', () => {
  void runReview();
});

for (const trigger of dom.writingPanelTriggers) {
  trigger.addEventListener('click', () => {
    state.ui.aiWorkspaceOpen = true;
    state.ui.writingPanel = '';
    state.ui.writingPoolFocused = true;
    renderWritingAssist();
  });
}

for (const action of dom.assistCenterActions) {
  action.addEventListener('click', () => {
    const actionName = action.dataset.centerAction;

    if (actionName === 'compose') {
      void generateDraft();
      return;
    }

    if (actionName === 'style') {
      applyQuickStyleAction('closer');
      setSaveStatus('已套用当前写作风格');
      return;
    }

    if (actionName === 'document') {
      setSaveStatus('结构状态已同步');
      renderDraft();
      return;
    }

    if (actionName === 'transform') {
      void transformByStyle('calibrate');
      return;
    }

    if (actionName === 'versions') {
      clearTimeout(state.saveTimer);
      void saveDraft({ persistVersion: true, versionLabel: 'Manual save' });
      return;
    }

    if (actionName === 'delete') {
      if (!state.ui.deleteArmed) {
        state.ui.deleteArmed = true;
        renderWritingAssist();
        setSaveStatus('再次点击确认删除');
        window.setTimeout(() => {
          if (state.ui.deleteArmed) {
            state.ui.deleteArmed = false;
            renderWritingAssist();
          }
        }, 4200);
        return;
      }

      void deleteCurrentArticle();
    }
  });
}

dom.aiSeedButton.addEventListener('click', () => {
  const shouldOpen = !state.ui.aiWorkspaceOpen;
  transitionAiWorkspace(shouldOpen, { poolFocused: shouldOpen });
});

dom.closeAssistButton.addEventListener('click', () => {
  transitionAiWorkspace(false, { poolFocused: false });
});

dom.writingPoolLayer.addEventListener('click', (event) => {
  if (!state.ui.aiWorkspaceOpen) return;
  event.preventDefault();
  event.stopPropagation();
  transitionAiWorkspace(false, { poolFocused: true });
}, true);

dom.writingPoolLayer.addEventListener('mouseenter', () => {
  if (!state.ui.writingPoolFocused && !state.ui.aiWorkspaceOpen) {
    state.ui.writingPoolFocused = true;
    renderWritingAssist();
  }
});

dom.writingPoolLayer.addEventListener('mouseleave', () => {
  if (state.ui.writingPoolFocused && !state.ui.aiWorkspaceOpen) {
    state.ui.writingPoolFocused = false;
    renderWritingAssist();
  }
});

for (const action of dom.quickStyleActions) {
  action.addEventListener('click', () => {
    applyQuickStyleAction(action.dataset.action);
  });
}

dom.articleTitle.addEventListener('input', handleDraftInput);
dom.articleContent.addEventListener('input', handleDraftInput);
dom.articleStatus.addEventListener('change', handleDraftInput);
dom.articleMood.addEventListener('input', handleDraftInput);

dom.articleContent.addEventListener('focus', () => {
  dom.writingScene.classList.add('is-writing-active');
});

dom.articleTitle.addEventListener('focus', () => {
  dom.writingScene.classList.add('is-writing-active');
});

dom.articleContent.addEventListener('blur', () => {
  dom.writingScene.classList.remove('is-writing-active');
});

dom.articleTitle.addEventListener('blur', () => {
  dom.writingScene.classList.remove('is-writing-active');
});

dom.articleContent.addEventListener('mouseup', () => {
  state.ui.isSelectingText = false;
  window.setTimeout(updateSelectionUI, 0);
});

dom.articleContent.addEventListener('mousedown', () => {
  state.ui.isSelectingText = true;
  hideContextTools();
});

dom.articleContent.addEventListener('keyup', () => {
  state.ui.isSelectingText = false;
  window.setTimeout(updateSelectionUI, 0);
});

document.addEventListener('mouseup', () => {
  if (state.ui.isSelectingText) {
    state.ui.isSelectingText = false;
    window.setTimeout(updateSelectionUI, 0);
  }
});

document.addEventListener('selectionchange', () => {
  if (state.ui.isSelectingText) return;
  const selection = window.getSelection();
  const anchorNode = selection?.anchorNode;
  const insideEditor = anchorNode && (anchorNode === dom.articleContent || dom.articleContent.contains(anchorNode.nodeType === Node.TEXT_NODE ? anchorNode.parentNode : anchorNode));

  if (insideEditor) {
    updateSelectionUI();
    return;
  }

  if (!dom.contextToolbar.matches(':hover') && !dom.contextMenu.matches(':hover')) {
    hideContextTools();
  }
});

dom.contextToolbar.addEventListener('mousedown', (event) => {
  event.preventDefault();
});

dom.contextMenu.addEventListener('mousedown', (event) => {
  if (event.target === dom.contextLinkInput) return;
  event.preventDefault();
});

dom.toolbarBoldButton.addEventListener('click', () => execEditorCommand('bold'));
dom.toolbarItalicButton.addEventListener('click', () => execEditorCommand('italic'));
dom.toolbarUnderlineButton.addEventListener('click', () => execEditorCommand('underline'));
dom.toolbarStrikeButton.addEventListener('click', () => execEditorCommand('strikeThrough'));
dom.toolbarHighlightButton.addEventListener('click', () => execEditorCommand('hiliteColor', '#F7E8A6'));
dom.toolbarListButton.addEventListener('click', () => execEditorCommand('insertUnorderedList'));
dom.toolbarOrderedListButton.addEventListener('click', () => execEditorCommand('insertOrderedList'));
dom.toolbarQuoteButton.addEventListener('click', () => execEditorCommand('formatBlock', 'blockquote'));
dom.toolbarClearButton.addEventListener('click', () => execEditorCommand('removeFormat'));

for (const trigger of dom.toolbarPanelTriggers) {
  trigger.addEventListener('click', () => {
    state.ui.contextPanel = state.ui.contextPanel === trigger.dataset.toolbarPanel ? '' : trigger.dataset.toolbarPanel;
    renderContextTools();
    if (state.ui.contextPanel === 'link') {
      dom.contextLinkInput.focus();
    }
  });
}

dom.contextMenu.addEventListener('click', (event) => {
  const formatButton = event.target.closest('[data-format-block]');
  if (formatButton) {
    execEditorCommand('formatBlock', formatButton.dataset.formatBlock);
    state.ui.contextPanel = '';
    renderContextTools();
    return;
  }

  const textColorButton = event.target.closest('[data-text-color]');
  if (textColorButton) {
    execEditorCommand('foreColor', textColorButton.dataset.textColor);
    return;
  }

  const highlightButton = event.target.closest('[data-highlight-color]');
  if (highlightButton) {
    execEditorCommand('hiliteColor', highlightButton.dataset.highlightColor);
    return;
  }

  const alignButton = event.target.closest('[data-text-align]');
  if (alignButton) {
    const alignCommandMap = {
      left: 'justifyLeft',
      center: 'justifyCenter',
      right: 'justifyRight',
      justify: 'justifyFull',
    };
    execEditorCommand(alignCommandMap[alignButton.dataset.textAlign] || 'justifyLeft');
    state.ui.contextPanel = '';
    renderContextTools();
  }
});

dom.applyLinkButton.addEventListener('click', () => {
  const href = dom.contextLinkInput.value.trim();
  if (!href) {
    setSaveStatus('请输入链接地址');
    return;
  }
  execEditorCommand('createLink', href);
  dom.contextLinkInput.value = '';
  state.ui.contextPanel = '';
  renderContextTools();
});

for (const action of dom.contextAiActions) {
  action.addEventListener('click', () => {
    const handlers = {
      rewrite: (text) => `也许可以换一种更贴近你的方式说：${text}`,
      refine: (text) => text.replace(/，/g, '，').replace(/\s+/g, ' ').replace(/一定要/g, '更值得'),
      expand: (text) => `${text} 进一步说，这里真正值得补上的，是那个让判断成立的细节和停顿。`,
      summarize: (text) => `这一段的核心意思是：${text.slice(0, Math.max(18, Math.ceil(text.length * 0.55)))}`,
    };
    transformSelectedRichText(
      (selected) => `<span>${escapeHtml((handlers[action.dataset.aiAction] || ((value) => value))(selected))}</span>`,
      `${action.textContent}已应用到选区`,
    );
    state.ui.contextPanel = '';
    renderContextTools();
  });
}

document.addEventListener('click', (event) => {
  const clickedInsideContext = dom.contextToolbar.contains(event.target) || dom.contextMenu.contains(event.target);
  const clickedEditor = event.target === dom.articleContent || dom.articleContent.contains(event.target);
  if (!clickedInsideContext && !clickedEditor) {
    hideContextTools();
  }
});

dom.readingSettingsButton.addEventListener('click', () => {
  state.ui.readingSettingsOpen = !state.ui.readingSettingsOpen;
  renderReadingSettings();
});

for (const button of dom.readingSettingButtons) {
  button.addEventListener('click', () => {
    if (button.dataset.readingFont) state.ui.readingPrefs.font = button.dataset.readingFont;
    if (button.dataset.readingSize) state.ui.readingPrefs.size = button.dataset.readingSize;
    if (button.dataset.readingWeight) state.ui.readingPrefs.weight = button.dataset.readingWeight;
    if (button.dataset.readingAlign) state.ui.readingPrefs.align = button.dataset.readingAlign;
    if (button.dataset.readingTone) state.ui.readingPrefs.tone = button.dataset.readingTone;
    renderReadingSettings();
  });
}

dom.voiceButton.addEventListener('click', () => {
  setSaveStatus('语音入口暂作为阅读设置预留位');
});

for (const button of dom.editingLayerButtons) {
  button.addEventListener('click', () => {
    state.ui.editingLayer = button.dataset.layer;
    renderEditingLayer();
  });
}

window.addEventListener('beforeunload', () => {
  if (state.hasLoadedInitialDraft && state.draft) {
    syncDraftFromInputs();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    state.ui.searchOpen = false;
    state.ui.readingSettingsOpen = false;
    state.ui.contextPanel = '';
    renderSearchOverlay();
    renderReadingSettings();
    renderContextTools();
  }
});

window.setInterval(() => {
  if (state.ui.ambientMode === 'auto') {
    renderWritingAmbient();
  }
}, 60_000);

boot().catch((error) => {
  setSaveStatus(error.message);
});
