export const STYLE_DIMENSIONS = [
  {
    id: 'tone',
    label: '语气',
    defaultOptionId: 'restrained',
    options: [
      { id: 'restrained', label: '克制', brief: '不先喊结论，先让观察落地。', intensity: 1 },
      { id: 'plainspoken', label: '坦白', brief: '更像面对自己说话，少修饰。', intensity: 2 },
      { id: 'sharp', label: '锋利', brief: '判断更前置，但不失分寸。', intensity: 3 },
    ],
  },
  {
    id: 'pacing',
    label: '节奏',
    defaultOptionId: 'slow-burn',
    options: [
      { id: 'slow-burn', label: '慢进入', brief: '先铺垫再展开，适合长文。', intensity: 1 },
      { id: 'balanced', label: '均衡', brief: '开头、中段、收束比较平衡。', intensity: 2 },
      { id: 'direct', label: '直接', brief: '更快进入判断与主线。', intensity: 3 },
    ],
  },
  {
    id: 'emotion',
    label: '情绪浓度',
    defaultOptionId: 'contained',
    options: [
      { id: 'contained', label: '低', brief: '情绪不外放，只留余温。', intensity: 1 },
      { id: 'warm', label: '中', brief: '有情感，但不过饱和。', intensity: 2 },
      { id: 'charged', label: '高', brief: '情绪更明显，但仍可控。', intensity: 3 },
    ],
  },
  {
    id: 'detail',
    label: '细节密度',
    defaultOptionId: 'observed',
    options: [
      { id: 'spare', label: '轻', brief: '只放必要细节。', intensity: 1 },
      { id: 'observed', label: '中', brief: '有足够画面感支撑判断。', intensity: 2 },
      { id: 'immersive', label: '高', brief: '细节更密，像慢镜头。', intensity: 3 },
    ],
  },
  {
    id: 'irony',
    label: '自嘲 / 反讽感',
    defaultOptionId: 'light',
    options: [
      { id: 'none', label: '无', brief: '完全直写，不做侧身。', intensity: 0 },
      { id: 'light', label: '轻微', brief: '偶尔自嘲，削弱说教感。', intensity: 1 },
      { id: 'dry', label: '冷一点', brief: '更干燥的反讽，适合判断型文章。', intensity: 2 },
    ],
  },
  {
    id: 'preachGuard',
    label: '说教风险控制',
    defaultOptionId: 'strong',
    options: [
      { id: 'strong', label: '强', brief: '避免命令句，少替别人下定义。', intensity: 3 },
      { id: 'balanced', label: '中', brief: '允许给建议，但仍收着。', intensity: 2 },
      { id: 'loose', label: '弱', brief: '判断可以更直接。', intensity: 1 },
    ],
  },
  {
    id: 'ending',
    label: '结尾方式',
    defaultOptionId: 'open-loop',
    options: [
      { id: 'open-loop', label: '留白', brief: '停在一个未完全封口的位置。', intensity: 1 },
      { id: 'echo', label: '回声', brief: '回扣前文意象或细节。', intensity: 2 },
      { id: 'verdict', label: '判断', brief: '更明确地给出最后一句。', intensity: 3 },
    ],
  },
];

export const STYLE_PRESETS = [
  {
    id: 'private-default',
    name: '我的默认',
    description: '安静、克制、细节中高、轻微自嘲、强说教控制。',
    profile: {
      tone: 'restrained',
      pacing: 'slow-burn',
      emotion: 'warm',
      detail: 'observed',
      irony: 'light',
      preachGuard: 'strong',
      ending: 'open-loop',
    },
  },
  {
    id: 'colder-judgment',
    name: '更冷的判断',
    description: '观点更靠前，句子更短，反讽感更干，结尾更利落。',
    profile: {
      tone: 'sharp',
      pacing: 'direct',
      emotion: 'contained',
      detail: 'spare',
      irony: 'dry',
      preachGuard: 'balanced',
      ending: 'verdict',
    },
  },
  {
    id: 'soft-reading',
    name: '偏阅读感',
    description: '更慢、更细、更像私人阅读笔记，结尾带回声。',
    profile: {
      tone: 'plainspoken',
      pacing: 'balanced',
      emotion: 'warm',
      detail: 'immersive',
      irony: 'none',
      preachGuard: 'strong',
      ending: 'echo',
    },
  },
];

export const DEFAULT_STYLE_PRESET_ID = 'private-default';

export function normalizeStyleProfile(input = {}) {
  const normalized = {};

  for (const dimension of STYLE_DIMENSIONS) {
    const allowed = new Set(dimension.options.map((option) => option.id));
    normalized[dimension.id] = allowed.has(input[dimension.id]) ? input[dimension.id] : dimension.defaultOptionId;
  }

  return normalized;
}

export function getStylePresetById(stylePresetId = DEFAULT_STYLE_PRESET_ID) {
  return STYLE_PRESETS.find((preset) => preset.id === stylePresetId) || STYLE_PRESETS[0];
}

export function findDimension(dimensionId) {
  return STYLE_DIMENSIONS.find((dimension) => dimension.id === dimensionId);
}

export function getOption(dimensionId, optionId) {
  return findDimension(dimensionId)?.options.find((option) => option.id === optionId) || null;
}

export function profileToRuleIds(profile) {
  const normalized = normalizeStyleProfile(profile);
  return STYLE_DIMENSIONS.map((dimension) => `${dimension.id}:${normalized[dimension.id]}`);
}

export function describeStyleProfile(profile) {
  const normalized = normalizeStyleProfile(profile);
  return STYLE_DIMENSIONS.map((dimension) => {
    const option = getOption(dimension.id, normalized[dimension.id]);
    return `${dimension.label}=${option?.label || normalized[dimension.id]}`;
  }).join(' / ');
}
