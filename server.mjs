import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { ARTICLE_STATUSES, createEmptyArticle, normalizeIncomingArticle } from './src/shared/article-schema.mjs';
import {
  DEFAULT_STYLE_PRESET_ID,
  STYLE_DIMENSIONS,
  STYLE_PRESETS,
  normalizeStyleProfile,
  profileToRuleIds,
} from './src/shared/style-system.mjs';
import { generateDraftFromInspiration } from './src/server/generator.mjs';
import {
  buildGenerateDraftPrompt,
  buildReviewPrompt,
  buildTransformPrompt,
} from './src/server/llm-prompting.mjs';
import { createModelClient } from './src/server/model-client.mjs';
import { reviewArticle } from './src/server/review-engine.mjs';
import { createStorage } from './src/server/storage.mjs';
import { styleTransformArticle } from './src/server/style-engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, 'public');
const storage = createStorage(__dirname);
const modelClient = createModelClient();

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
};

async function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 2_000_000) {
        reject(new Error('Payload too large.'));
        req.destroy();
      }
    });

    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON payload.'));
      }
    });

    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(`${JSON.stringify(payload)}\n`);
}

function sendError(res, statusCode, message) {
  sendJson(res, statusCode, { error: message });
}

function filterArticles(items, requestUrl) {
  const query = requestUrl.searchParams.get('q')?.trim().toLowerCase() || '';
  const status = requestUrl.searchParams.get('status')?.trim() || '';

  return items.filter((item) => {
    const matchesStatus = !status || item.status === status;
    const haystack = [item.title, item.summary, item.origin].join(' ').toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    return matchesStatus && matchesQuery;
  });
}

async function saveAndMaybeSnapshot(articlePayload, { persistVersion = false, versionLabel, source = 'manual' } = {}) {
  const now = new Date().toISOString();
  const existingArticle = articlePayload.id
    ? await storage.getArticleById(articlePayload.id).catch(() => null)
    : null;

  const savedArticle = await storage.saveArticle(
    normalizeIncomingArticle({
      ...createEmptyArticle(),
      ...existingArticle,
      ...articlePayload,
      id: articlePayload.id || existingArticle?.id || randomUUID(),
      createdAt: existingArticle?.createdAt || articlePayload.createdAt || now,
      updatedAt: now,
      revision: (existingArticle?.revision || 0) + 1,
      versionCount: existingArticle?.versionCount || 0,
      stylePresetId: articlePayload.stylePresetId || existingArticle?.stylePresetId || DEFAULT_STYLE_PRESET_ID,
      styleProfile: normalizeStyleProfile({
        ...(existingArticle?.styleProfile || {}),
        ...(articlePayload.styleProfile || {}),
      }),
      styleRuleIds: profileToRuleIds({
        ...(existingArticle?.styleProfile || {}),
        ...(articlePayload.styleProfile || {}),
      }),
    }),
  );

  let snapshot = null;
  if (persistVersion) {
    snapshot = await storage.createVersionSnapshot(savedArticle, {
      label: versionLabel || 'Manual save',
      source,
    });
  }

  const versionCount = (await storage.listVersions(savedArticle.id)).length;
  const finalArticle = await storage.saveArticle({
    ...savedArticle,
    versionCount,
  });

  return {
    article: finalArticle,
    snapshot,
    existed: Boolean(existingArticle),
  };
}

function buildExecutionMeta({ llmResult, fallbackMode }) {
  if (llmResult?.ok) {
    return {
      mode: llmResult.mode,
      fallback: false,
      provider: llmResult.provider,
      model: llmResult.model,
    };
  }

  return {
    mode: fallbackMode,
    fallback: true,
    warning: llmResult?.errorMessage || 'Fell back to the local engine.',
  };
}

function normalizeModelArticleOutput(output, defaults = {}) {
  if (!output || typeof output !== 'object') {
    throw new Error('Model output was not a JSON object.');
  }

  const normalized = normalizeIncomingArticle({
    ...createEmptyArticle(),
    title: output.title || defaults.title || '',
    summary: output.summary || defaults.summary || '',
    content: output.content || defaults.content || '',
    mood: output.mood || defaults.mood || 'Quiet focus',
  });

  if (!normalized.content.trim()) {
    throw new Error('Model output did not include article content.');
  }

  return normalized;
}

function clampScore(value, fallback = 0) {
  const parsed = Number.parseInt(`${value}`, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(0, Math.min(100, parsed));
}

function normalizeReviewOutput(output, fallbackReview) {
  if (!output || typeof output !== 'object') {
    throw new Error('Model output was not a JSON object.');
  }

  const suggestions = Array.isArray(output.suggestions)
    ? output.suggestions
      .map((suggestion) => ({
        title: `${suggestion?.title || ''}`.trim(),
        detail: `${suggestion?.detail || ''}`.trim(),
      }))
      .filter((suggestion) => suggestion.title && suggestion.detail)
    : [];

  const platformScores = Array.isArray(output.platformScores)
    ? output.platformScores
      .map((platform) => ({
        platform: `${platform?.platform || ''}`.trim(),
        score: clampScore(platform?.score, 0),
        verdict: `${platform?.verdict || ''}`.trim(),
        note: `${platform?.note || ''}`.trim(),
      }))
      .filter((platform) => platform.platform && platform.verdict && platform.note)
    : [];

  if (!suggestions.length || platformScores.length < 3) {
    throw new Error('Model review output was missing suggestions or platform scores.');
  }

  return {
    ...fallbackReview,
    summary: `${output.summary || fallbackReview.summary}`.trim(),
    styleFitScore: clampScore(output.styleFitScore, fallbackReview.styleFitScore),
    readabilityScore: clampScore(output.readabilityScore, fallbackReview.readabilityScore),
    preachingRisk: clampScore(output.preachingRisk, fallbackReview.preachingRisk),
    suggestions,
    platformScores,
  };
}

async function handleApi(req, res) {
  const requestUrl = new URL(req.url, 'http://localhost');
  const pathname = requestUrl.pathname;

  if (req.method === 'GET' && pathname === '/api/meta') {
    sendJson(res, 200, {
      appName: 'Private Writing Space',
      statuses: ARTICLE_STATUSES,
      generationLengths: ['short', 'medium', 'long'],
      defaultStylePresetId: DEFAULT_STYLE_PRESET_ID,
    });
    return true;
  }

  if (req.method === 'GET' && pathname === '/api/style-system') {
    sendJson(res, 200, {
      dimensions: STYLE_DIMENSIONS,
      presets: STYLE_PRESETS,
      defaultStylePresetId: DEFAULT_STYLE_PRESET_ID,
    });
    return true;
  }

  if (req.method === 'GET' && pathname === '/api/articles') {
    const articles = await storage.listArticles();
    sendJson(res, 200, {
      items: storage.summarizeArticles(filterArticles(articles, requestUrl)),
    });
    return true;
  }

  if (req.method === 'GET' && pathname.match(/^\/api\/articles\/[^/]+\/versions$/)) {
    const articleId = pathname.split('/')[3];
    const versions = await storage.listVersions(articleId);
    sendJson(res, 200, {
      items: versions.map((version) => ({
        versionId: version.versionId,
        label: version.label,
        source: version.source,
        createdAt: version.createdAt,
        title: version.articleSnapshot.title || 'Untitled Draft',
        summary: version.articleSnapshot.summary || 'No summary yet.',
      })),
    });
    return true;
  }

  if (req.method === 'POST' && pathname.match(/^\/api\/articles\/[^/]+\/restore$/)) {
    const articleId = pathname.split('/')[3];
    const payload = await readJsonBody(req);

    if (!payload.versionId) {
      sendError(res, 400, 'versionId is required.');
      return true;
    }

    const restored = await storage.restoreVersion(articleId, payload.versionId);
    sendJson(res, 200, {
      item: restored.article,
      restoredFrom: restored.sourceSnapshot.versionId,
    });
    return true;
  }

  if (req.method === 'GET' && pathname.startsWith('/api/articles/')) {
    const id = pathname.split('/').pop();

    try {
      const article = await storage.getArticleById(id);
      sendJson(res, 200, { item: article });
    } catch {
      sendError(res, 404, 'Article not found.');
    }

    return true;
  }

  if (req.method === 'DELETE' && pathname.startsWith('/api/articles/')) {
    const id = pathname.split('/').pop();

    try {
      await storage.deleteArticle(id);
      sendJson(res, 200, { ok: true, id });
    } catch {
      sendError(res, 404, 'Article not found.');
    }

    return true;
  }

  if (req.method === 'POST' && pathname === '/api/articles') {
    try {
      const payload = await readJsonBody(req);
      const result = await saveAndMaybeSnapshot(payload, {
        persistVersion: Boolean(payload.persistVersion),
        versionLabel: payload.versionLabel,
        source: payload.persistVersion ? 'manual-save' : 'autosave',
      });

      sendJson(res, result.existed ? 200 : 201, {
        item: result.article,
        snapshot: result.snapshot,
      });
    } catch (error) {
      sendError(res, 400, error.message || 'Unable to save article.');
    }

    return true;
  }

  if (req.method === 'POST' && pathname === '/api/generate-draft') {
    try {
      const payload = await readJsonBody(req);
      if (!payload.inspiration?.trim()) {
        sendError(res, 400, 'inspiration is required.');
        return true;
      }

      const llmPrompt = buildGenerateDraftPrompt(payload);
      const llmResult = await modelClient.requestJson({
        feature: 'generate',
        systemPrompt: llmPrompt.systemPrompt,
        userPrompt: llmPrompt.userPrompt,
        schemaName: llmPrompt.schemaName,
        schema: llmPrompt.schema,
      });

      const generated = llmResult.ok
        ? {
          ...normalizeModelArticleOutput(llmResult.output, {
            mood: `${llmPrompt.style.preset.name} · generated`,
          }),
          sourceIdea: payload.inspiration.trim().slice(0, 300),
          origin: 'ai-draft',
          stylePresetId: llmPrompt.style.preset.id,
          styleProfile: llmPrompt.style.profile,
          styleRuleIds: llmPrompt.style.styleRuleIds,
          status: 'draft',
        }
        : generateDraftFromInspiration(payload);

      const result = await saveAndMaybeSnapshot(
        {
          ...generated,
          id: payload.articleId || '',
        },
        {
          persistVersion: true,
          versionLabel: 'Generated draft',
          source: 'ai-generate',
        },
      );

      sendJson(res, 200, {
        item: result.article,
        snapshot: result.snapshot,
        meta: buildExecutionMeta({
          llmResult,
          fallbackMode: 'local-style-engine',
        }),
      });
    } catch (error) {
      sendError(res, 400, error.message || 'Unable to generate draft.');
    }

    return true;
  }

  if (req.method === 'POST' && pathname === '/api/style-transform') {
    try {
      const payload = await readJsonBody(req);
      if (!payload.articleId) {
        sendError(res, 400, 'articleId is required.');
        return true;
      }

      const article = await storage.getArticleById(payload.articleId);
      const effectiveStyleProfile = normalizeStyleProfile({
        ...(article.styleProfile || {}),
        ...(payload.styleProfile || {}),
      });
      const mode = payload.mode === 'rewrite' ? 'rewrite' : 'calibrate';
      const llmPrompt = buildTransformPrompt({
        article,
        stylePresetId: payload.stylePresetId || article.stylePresetId,
        styleProfile: effectiveStyleProfile,
        mode,
      });
      const llmResult = await modelClient.requestJson({
        feature: 'transform',
        systemPrompt: llmPrompt.systemPrompt,
        userPrompt: llmPrompt.userPrompt,
        schemaName: llmPrompt.schemaName,
        schema: llmPrompt.schema,
      });

      const transformed = llmResult.ok
        ? {
          ...article,
          ...normalizeModelArticleOutput(llmResult.output, article),
          stylePresetId: llmPrompt.style.preset.id,
          styleProfile: llmPrompt.style.profile,
          styleRuleIds: llmPrompt.style.styleRuleIds,
        }
        : styleTransformArticle(article, {
          stylePresetId: payload.stylePresetId || article.stylePresetId,
          styleProfile: effectiveStyleProfile,
          mode,
        });

      const result = await saveAndMaybeSnapshot(transformed, {
        persistVersion: true,
        versionLabel: mode === 'rewrite' ? 'Style rewrite' : 'Style calibrate',
        source: mode === 'rewrite' ? 'style-rewrite' : 'style-calibrate',
      });

      sendJson(res, 200, {
        item: result.article,
        snapshot: result.snapshot,
        meta: buildExecutionMeta({
          llmResult,
          fallbackMode: 'local-style-engine',
        }),
      });
    } catch (error) {
      sendError(res, 400, error.message || 'Unable to transform article by style.');
    }

    return true;
  }

  if (req.method === 'POST' && pathname === '/api/review-article') {
    try {
      const payload = await readJsonBody(req);
      const baseArticle = payload.articleId
        ? await storage.getArticleById(payload.articleId)
        : normalizeIncomingArticle(payload.article || {});
      const article = normalizeIncomingArticle({
        ...baseArticle,
        ...(payload.article || {}),
      });

      const effectiveStyleProfile = normalizeStyleProfile({
        ...(article.styleProfile || {}),
        ...(payload.styleProfile || {}),
      });
      const baselineReview = reviewArticle({
        article,
        styleProfile: effectiveStyleProfile,
      });
      const llmPrompt = buildReviewPrompt({
        article,
        stylePresetId: article.stylePresetId,
        styleProfile: effectiveStyleProfile,
      });
      const llmResult = await modelClient.requestJson({
        feature: 'review',
        systemPrompt: llmPrompt.systemPrompt,
        userPrompt: llmPrompt.userPrompt,
        schemaName: llmPrompt.schemaName,
        schema: llmPrompt.schema,
      });

      const review = llmResult.ok
        ? normalizeReviewOutput(llmResult.output, baselineReview)
        : baselineReview;

      sendJson(res, 200, {
        ...review,
        meta: buildExecutionMeta({
          llmResult,
          fallbackMode: 'local-review-engine',
        }),
      });
    } catch (error) {
      sendError(res, 400, error.message || 'Unable to review article.');
    }

    return true;
  }

  return false;
}

async function serveStatic(req, res) {
  const requestUrl = new URL(req.url, 'http://localhost');
  const pathname = requestUrl.pathname === '/' ? '/index.html' : requestUrl.pathname;
  const normalizedPath = path.normalize(path.join(publicDir, pathname));

  if (!normalizedPath.startsWith(publicDir)) {
    sendError(res, 403, 'Forbidden.');
    return;
  }

  try {
    const file = await readFile(normalizedPath);
    const extension = path.extname(normalizedPath);
    res.writeHead(200, {
      'Content-Type': mimeTypes[extension] || 'application/octet-stream',
    });
    res.end(file);
  } catch {
    sendError(res, 404, 'Resource not found.');
  }
}

await storage.ensureStorage();

const server = createServer(async (req, res) => {
  try {
    const handled = await handleApi(req, res);
    if (!handled) {
      await serveStatic(req, res);
    }
  } catch (error) {
    sendError(res, 500, error.message || 'Unexpected server error.');
  }
});

const port = Number.parseInt(process.env.PORT || '4321', 10);
const host = process.env.HOST || '127.0.0.1';
server.listen(port, host, () => {
  console.log(`Private Writing Space is running at http://${host}:${port}`);
});
