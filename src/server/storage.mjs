import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

import {
  DEFAULT_ARTICLE,
  buildArticleSummary,
  createEmptyArticle,
  normalizeIncomingArticle,
} from '../shared/article-schema.mjs';

export function createStorage(projectRoot) {
  const dataDir = path.join(projectRoot, 'data');
  const articlesDir = path.join(dataDir, 'articles');
  const versionsDir = path.join(dataDir, 'versions');

  async function ensureStorage() {
    await mkdir(articlesDir, { recursive: true });
    await mkdir(versionsDir, { recursive: true });

    const files = await readdir(articlesDir);
    const hasSeed = files.includes(`${DEFAULT_ARTICLE.id}.json`);
    if (!hasSeed) {
      await saveArticle(DEFAULT_ARTICLE);
      await createVersionSnapshot(DEFAULT_ARTICLE, {
        label: 'Initial seed',
        source: 'system',
      });
    }
  }

  async function listArticles() {
    const files = await readdir(articlesDir);
    const records = await Promise.all(
      files
        .filter((file) => file.endsWith('.json'))
        .map(async (file) => {
          const raw = await readFile(path.join(articlesDir, file), 'utf8');
          return JSON.parse(raw);
        }),
    );

    const enriched = await Promise.all(
      records.map(async (article) => {
        const versions = await listVersions(article.id);
        return normalizeIncomingArticle({
          ...article,
          versionCount: versions.length || article.versionCount || 0,
        });
      }),
    );

    return enriched.sort((left, right) => {
      return new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime();
    });
  }

  async function getArticleById(id) {
    const raw = await readFile(path.join(articlesDir, `${id}.json`), 'utf8');
    const article = JSON.parse(raw);
    const versions = await listVersions(id);
    return normalizeIncomingArticle({
      ...article,
      versionCount: versions.length || article.versionCount || 0,
    });
  }

  async function saveArticle(article) {
    const normalized = normalizeIncomingArticle(article);
    const filePath = path.join(articlesDir, `${normalized.id}.json`);
    await writeFile(filePath, `${JSON.stringify(normalized, null, 2)}\n`, 'utf8');
    return normalized;
  }

  async function deleteArticle(articleId) {
    await rm(path.join(articlesDir, `${articleId}.json`));
    await rm(path.join(versionsDir, articleId), { recursive: true, force: true });
    return { id: articleId };
  }

  async function listVersions(articleId) {
    const articleVersionsDir = path.join(versionsDir, articleId);
    await mkdir(articleVersionsDir, { recursive: true });
    const files = await readdir(articleVersionsDir);
    const versions = await Promise.all(
      files
        .filter((file) => file.endsWith('.json'))
        .map(async (file) => {
          const raw = await readFile(path.join(articleVersionsDir, file), 'utf8');
          return JSON.parse(raw);
        }),
    );

    return versions.sort((left, right) => {
      return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
    });
  }

  async function createVersionSnapshot(article, { label = 'Manual save', source = 'manual' } = {}) {
    const createdAt = new Date().toISOString();
    const versionId = `${createdAt.replace(/[:.]/g, '-')}-${randomUUID().slice(0, 8)}`;
    const articleVersionsDir = path.join(versionsDir, article.id);
    await mkdir(articleVersionsDir, { recursive: true });

    const snapshot = {
      versionId,
      articleId: article.id,
      label,
      source,
      createdAt,
      articleSnapshot: normalizeIncomingArticle(article),
    };

    await writeFile(
      path.join(articleVersionsDir, `${versionId}.json`),
      `${JSON.stringify(snapshot, null, 2)}\n`,
      'utf8',
    );

    return snapshot;
  }

  async function getVersion(articleId, versionId) {
    const raw = await readFile(path.join(versionsDir, articleId, `${versionId}.json`), 'utf8');
    return JSON.parse(raw);
  }

  async function restoreVersion(articleId, versionId) {
    const currentArticle = await getArticleById(articleId);
    const snapshot = await getVersion(articleId, versionId);
    const restoredArticle = normalizeIncomingArticle({
      ...createEmptyArticle(),
      ...snapshot.articleSnapshot,
      id: articleId,
      createdAt: currentArticle.createdAt,
      updatedAt: new Date().toISOString(),
      revision: (currentArticle.revision || 0) + 1,
    });

    await saveArticle(restoredArticle);
    const restoreSnapshot = await createVersionSnapshot(restoredArticle, {
      label: `Restored from ${snapshot.label}`,
      source: 'restore',
    });

    return {
      article: normalizeIncomingArticle({
        ...restoredArticle,
        versionCount: (await listVersions(articleId)).length,
      }),
      restoreSnapshot,
      sourceSnapshot: snapshot,
    };
  }

  function summarizeArticles(articles) {
    return articles.map(buildArticleSummary);
  }

  return {
    articlesDir,
    ensureStorage,
    getArticleById,
    listArticles,
    listVersions,
    createVersionSnapshot,
    getVersion,
    restoreVersion,
    saveArticle,
    deleteArticle,
    summarizeArticles,
  };
}
