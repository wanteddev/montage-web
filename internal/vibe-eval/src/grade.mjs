import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { stripVTControlCharacters } from 'node:util';

import { chromium } from 'playwright';
import { expect } from 'playwright/test';

const EXPECT_TIMEOUT = 5_000;
const RAW_ELEMENTS = [
  'button',
  'input',
  'select',
  'textarea',
  'dialog',
  'a',
  'p',
  'h1',
  'h2',
  'h3',
];

const step = (directory, script) => {
  const result = spawnSync('pnpm', ['run', script], {
    cwd: directory,
    encoding: 'utf-8',
  });

  return {
    ok: result.status === 0,
    ...(result.status !== 0 && {
      output: `${result.stdout}${result.stderr}`.slice(-2000),
    }),
  };
};

const CONTENT_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

/**
 * Serves the built `dist` in-process. A `vite preview` child would outlive
 * the run when its wrapper is killed and then lock the project against the
 * next preview.
 */
const serve = (directory) =>
  new Promise((resolve) => {
    const server = http.createServer((request, response) => {
      const pathname = new URL(request.url, 'http://localhost').pathname;
      const file = path.join(directory, pathname);
      const target =
        file.startsWith(directory) &&
        fs.existsSync(file) &&
        fs.statSync(file).isFile()
          ? file
          : path.join(directory, 'index.html');

      response.setHeader(
        'Content-Type',
        CONTENT_TYPES[path.extname(target)] ?? 'application/octet-stream',
      );
      fs.createReadStream(target).pipe(response);
    });

    server.listen(0, '127.0.0.1', () => resolve(server));
  });

const sourceFiles = (directory) =>
  fs
    .readdirSync(directory, { recursive: true })
    .filter((file) => /\.(tsx?|css)$/.test(file) && file !== 'main.tsx')
    .map((file) => path.join(directory, file));

/**
 * Evidence about how the UI was built. It is recorded, never graded: a task
 * passes on behavior alone.
 */
export const scanSource = (directory) => {
  const source = sourceFiles(path.join(directory, 'src'))
    .map((file) => fs.readFileSync(file, 'utf-8'))
    .join('\n');

  const montageImports = Array.from(
    source.matchAll(
      /import\s*\{([^}]+)\}\s*from\s*'@montage-ui\/(?:core|icon)'/g,
    ),
    (match) => match[1].split(',').map((name) => name.trim()),
  )
    .flat()
    .filter(Boolean);

  const rawElements = Object.fromEntries(
    RAW_ELEMENTS.map((tag) => [
      tag,
      (source.match(new RegExp(`<${tag}[\\s>]`, 'g')) ?? []).length,
    ]).filter(([, count]) => count > 0),
  );

  return {
    montageImports: Array.from(new Set(montageImports)).sort(),
    rawElements,
    hexColors: (source.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []).length,
    inlineStyles: (source.match(/\sstyle=\{/g) ?? []).length,
  };
};

const runProbe = async (directory, probePath, screenshotPath) => {
  const server = await serve(path.join(directory, 'dist'));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const pageErrors = [];

  try {
    const page = await browser.newPage();

    page.on('pageerror', (error) => pageErrors.push(error.message));
    await page.goto(url);

    const { default: probe } = await import(pathToFileURL(probePath).href);

    try {
      await probe({
        page,
        expect: expect.configure({ timeout: EXPECT_TIMEOUT }),
      });

      return { ok: true, pageErrors };
    } catch (error) {
      return {
        ok: false,
        error: stripVTControlCharacters(String(error.message)).slice(0, 1500),
        pageErrors,
      };
    } finally {
      await page.screenshot({ path: screenshotPath, fullPage: true });
    }
  } finally {
    await browser.close();
    server.close();
  }
};

/** Pass = it type-checks, it builds, the probe's behavior holds, nothing threw on the page. */
export const grade = async (directory, task, screenshotPath) => {
  const typecheck = step(directory, 'typecheck');
  const build = step(directory, 'build');
  const probe = build.ok
    ? await runProbe(directory, task.probePath, screenshotPath)
    : { ok: false, error: 'build failed', pageErrors: [] };

  return {
    pass: typecheck.ok && build.ok && probe.ok && probe.pageErrors.length === 0,
    typecheck,
    build,
    probe,
    source: scanSource(directory),
  };
};
