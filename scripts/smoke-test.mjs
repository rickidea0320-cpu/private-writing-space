import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const port = 4322;
const host = '127.0.0.1';
const baseUrl = `http://${host}:${port}`;
const projectRoot = process.cwd();
const articleTitle = `阶段二烟雾测试 ${Date.now()}`;

async function waitForServer(child) {
  let output = '';
  child.stdout.on('data', (chunk) => {
    output += chunk.toString();
  });
  child.stderr.on('data', (chunk) => {
    output += chunk.toString();
  });

  for (let attempt = 0; attempt < 40; attempt += 1) {
    if (output.includes('Private Writing Space is running')) {
      return;
    }

    if (child.exitCode !== null) {
      break;
    }

    await delay(150);
  }

  throw new Error(`Server did not start in time.\n${output}`);
}

async function request(pathname, init) {
  const response = await fetch(`${baseUrl}${pathname}`, init);
  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new Error(`Request failed: ${pathname} ${response.status} ${JSON.stringify(payload)}`);
  }

  return payload;
}

const child = spawn(process.execPath, ['server.mjs'], {
  cwd: projectRoot,
  env: {
    ...process.env,
    PORT: `${port}`,
    HOST: host,
  },
  stdio: ['ignore', 'pipe', 'pipe'],
});

try {
  await waitForServer(child);

  const homepage = await request('/');
  if (!homepage.includes('私人写作空间')) {
    throw new Error('Homepage markup check failed.');
  }

  const styleSystem = await request('/api/style-system');
  if (!Array.isArray(styleSystem.dimensions) || styleSystem.dimensions.length < 7) {
    throw new Error('Style system endpoint did not return the required dimensions.');
  }

  const generated = await request('/api/generate-draft', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inspiration: '我想写一篇关于长期写作、慢下来观察和个人节奏的文章',
      focus: '长期写作者',
      notes: '语气克制，不要像鸡汤',
      length: 'medium',
      stylePresetId: 'private-default',
      styleProfile: {
        tone: 'restrained',
        pacing: 'slow-burn',
        emotion: 'warm',
        detail: 'observed',
        irony: 'light',
        preachGuard: 'strong',
        ending: 'open-loop',
      },
    }),
  });

  if (!generated.item?.id || generated.item.origin !== 'ai-draft' || !generated.item.styleProfile) {
    throw new Error('Generate response did not return a styled generated article.');
  }
  if (!generated.meta?.mode) {
    throw new Error('Generate response did not include execution metadata.');
  }

  const saved = await request('/api/articles', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...generated.item,
      title: articleTitle,
      content: `${generated.item.content}\n\n补一段手动写作内容，用于验证手动保存版本。`,
      persistVersion: true,
      versionLabel: 'Smoke manual save',
    }),
  });

  if (!saved.item?.id) {
    throw new Error('Manual save response did not include an article id.');
  }

  const list = await request('/api/articles');
  const found = list.items.find((item) => item.id === saved.item.id);
  if (!found) {
    throw new Error('Saved draft was missing from article list.');
  }

  const detail = await request(`/api/articles/${saved.item.id}`);
  if (detail.item.title !== articleTitle) {
    throw new Error('Detail endpoint did not return the saved draft.');
  }

  const diskPath = path.join(projectRoot, 'data', 'articles', `${saved.item.id}.json`);
  const savedDiskContents = await readFile(diskPath, 'utf8');
  if (!savedDiskContents.includes(articleTitle)) {
    throw new Error('Manual save was not written to disk.');
  }

  const versions = await request(`/api/articles/${saved.item.id}/versions`);
  if (!Array.isArray(versions.items) || versions.items.length < 2) {
    throw new Error('Version list did not include generated and manual snapshots.');
  }

  const transformed = await request('/api/style-transform', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      articleId: saved.item.id,
      mode: 'rewrite',
      stylePresetId: 'colder-judgment',
      styleProfile: {
        tone: 'sharp',
        pacing: 'direct',
        emotion: 'contained',
        detail: 'spare',
        irony: 'dry',
        preachGuard: 'balanced',
        ending: 'verdict',
      },
    }),
  });

  if (transformed.item.stylePresetId !== 'colder-judgment' || transformed.item.styleProfile.tone !== 'sharp') {
    throw new Error('Style transform did not apply the selected style profile.');
  }
  if (!transformed.meta?.mode) {
    throw new Error('Style transform response did not include execution metadata.');
  }

  const review = await request('/api/review-article', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      articleId: saved.item.id,
      styleProfile: {
        tone: 'sharp',
        pacing: 'direct',
        emotion: 'contained',
        detail: 'spare',
        irony: 'dry',
        preachGuard: 'balanced',
        ending: 'verdict',
      },
    }),
  });

  if (!Array.isArray(review.platformScores) || !Array.isArray(review.suggestions)) {
    throw new Error('Review endpoint did not return platform scores and suggestions.');
  }
  if (!review.meta?.mode) {
    throw new Error('Review response did not include execution metadata.');
  }

  const restoreTarget = versions.items[versions.items.length - 1];
  const restored = await request(`/api/articles/${saved.item.id}/restore`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      versionId: restoreTarget.versionId,
    }),
  });

  if (!restored.item?.content?.includes('#')) {
    throw new Error('Restore endpoint did not return restored article content.');
  }

  const restoredDiskContents = await readFile(diskPath, 'utf8');
  if (!restoredDiskContents.includes(restored.item.title)) {
    throw new Error('Restored draft was not written back to disk.');
  }

  console.log('Smoke test passed.');
  console.log(`Verified homepage, generate API, save API, list API, version API, restore API, and disk persistence at ${diskPath}`);
} finally {
  child.kill('SIGTERM');
  await delay(200);
}
