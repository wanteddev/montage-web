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

describe('resolveInvocation', () => {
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
