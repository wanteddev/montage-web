import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { version } from '../package.json';

import { detectPackageManager, resolveInvocation } from './runner';

const createTree = (files: Record<string, string>) => {
  const root = fs.realpathSync(
    fs.mkdtempSync(path.join(os.tmpdir(), 'montage-runner-')),
  );

  for (const [file, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), content);
  }

  return root;
};

const BIN = 'node_modules/.bin/montage';

describe('detectPackageManager', () => {
  it('follows the packageManager field over a stray lockfile', () => {
    const root = createTree({
      'package.json': JSON.stringify({ packageManager: 'pnpm@10.0.0' }),
      'yarn.lock': '',
    });

    expect(detectPackageManager(root)).toBe('pnpm');
  });

  it('breaks a lockfile tie with a committed config, else stays undecided', () => {
    const lockfiles = { 'pnpm-lock.yaml': '', 'package-lock.json': '' };

    expect(
      detectPackageManager(
        createTree({ ...lockfiles, 'pnpm-workspace.yaml': '' }),
      ),
    ).toBe('pnpm');
    expect(detectPackageManager(createTree(lockfiles))).toBeUndefined();
  });
});

describe('detectPackageManager in a workspace', () => {
  it('follows the workspace root over a stray lockfile in a package', () => {
    const root = createTree({
      'package.json': JSON.stringify({ packageManager: 'pnpm@10.0.0' }),
      'pnpm-workspace.yaml': '',
      'apps/web/yarn.lock': '',
    });

    expect(detectPackageManager(path.join(root, 'apps/web'))).toBe('pnpm');
  });

  it('keeps the answer of a nested project that is in no workspace', () => {
    const root = createTree({
      'pnpm-lock.yaml': '',
      'examples/app/yarn.lock': '',
    });

    expect(detectPackageManager(path.join(root, 'examples/app'))).toBe('yarn');
  });
});

describe('resolveInvocation', () => {
  it('prints the bare name for a run of the global copy, unless the project installed its own', () => {
    expect(resolveInvocation(createTree({ 'pnpm-lock.yaml': '' }), true)).toBe(
      'montage',
    );
    expect(resolveInvocation(createTree({}), true)).toBe('montage');
    expect(
      resolveInvocation(createTree({ 'pnpm-lock.yaml': '', [BIN]: '' }), true),
    ).toBe('pnpm exec montage');
  });

  it('uses the project runner with the short name when the CLI is installed', () => {
    expect(
      resolveInvocation(createTree({ 'pnpm-lock.yaml': '', [BIN]: '' })),
    ).toBe('pnpm exec montage');
    expect(resolveInvocation(createTree({ 'yarn.lock': '', [BIN]: '' }))).toBe(
      'yarn montage',
    );
  });

  it('never hands the bare name to a runner that can fetch', () => {
    expect(
      resolveInvocation(createTree({ 'package-lock.json': '', [BIN]: '' })),
    ).toBe('npx @montage-ui/cli');
    expect(resolveInvocation(createTree({ [BIN]: '' }))).toBe(
      'npx @montage-ui/cli',
    );
  });

  it('answers a workspace package from its workspace root', () => {
    const root = createTree({
      'pnpm-lock.yaml': '',
      [BIN]: '',
      'apps/web/package.json': '{}',
    });

    expect(resolveInvocation(path.join(root, 'apps/web'))).toBe(
      'pnpm exec montage',
    );
  });

  it('pins a one-off run to this version when the CLI is not installed', () => {
    expect(resolveInvocation(createTree({ 'pnpm-lock.yaml': '' }))).toBe(
      `pnpm dlx @montage-ui/cli@${version}`,
    );
    expect(resolveInvocation(createTree({ 'package.json': '{}' }))).toBe(
      `npx @montage-ui/cli@${version}`,
    );
  });
});
