import fs from 'node:fs';
import path from 'node:path';

import { createProject } from '../test/fixture';

import { renderDoctor, runDoctor } from './doctor';

const write = (cwd: string, file: string, content: unknown) => {
  fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
  fs.writeFileSync(
    path.join(cwd, file),
    typeof content === 'string' ? content : JSON.stringify(content),
  );
};

const statusOf = (cwd: string) =>
  Object.fromEntries(runDoctor(cwd).map((check) => [check.id, check.status]));

describe('doctor', () => {
  beforeEach(() => {
    vi.stubEnv('XDG_CONFIG_HOME', fs.mkdtempSync('/tmp/montage-doctor-'));
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('stops at a project without core', () => {
    const cwd = fs.mkdtempSync('/tmp/montage-doctor-');

    expect(runDoctor(cwd)).toMatchObject([{ id: 'core', status: 'fail' }]);
  });

  it('passes a project that is set up, and names what is not', () => {
    const cwd = createProject();

    expect(statusOf(cwd)).toEqual({
      core: 'ok',
      manifest: 'ok',
      versions: 'ok',
      cli: 'warn',
      'package-manager': 'ok',
      'agent-docs': 'warn',
      login: 'warn',
    });

    write(cwd, 'node_modules/@montage-ui/cli/package.json', {
      version: '4.4.0',
    });
    write(cwd, 'node_modules/.bin/montage', '');
    write(
      cwd,
      'AGENTS.md',
      '<!-- MONTAGE:START 4.4.0 — managed -->\n<!-- MONTAGE:END -->',
    );

    expect(statusOf(cwd)).toMatchObject({ cli: 'ok', 'agent-docs': 'ok' });
  });

  it('fails on a package at another version than core', () => {
    const cwd = createProject();

    write(cwd, 'node_modules/@montage-ui/icon/package.json', {
      version: '4.3.0',
    });

    const versions = runDoctor(cwd).find((check) => check.id === 'versions');

    expect(versions).toMatchObject({ status: 'fail' });
    expect(versions?.message).toContain('@montage-ui/icon@4.3.0');
  });

  it('checks every block against what init would write now', () => {
    const cwd = createProject();
    const current =
      '<!-- MONTAGE:START 4.4.0 -->\ncurrent\n<!-- MONTAGE:END -->';

    write(cwd, 'AGENTS.md', current);
    write(
      cwd,
      'CLAUDE.md',
      '<!-- MONTAGE:START 4.4.0 -->\nother commands\n<!-- MONTAGE:END -->',
    );

    const check = runDoctor(cwd, undefined, current).find(
      (item) => item.id === 'agent-docs',
    );

    expect(check).toMatchObject({ status: 'warn' });
    expect(check?.message).toContain('CLAUDE.md');
    expect(check?.message).not.toContain('AGENTS.md');
  });

  it('agrees with init --check about a CLAUDE.md that has no block yet', () => {
    const cwd = createProject();
    const current =
      '<!-- MONTAGE:START 4.4.0 -->\ncurrent\n<!-- MONTAGE:END -->';

    write(cwd, 'AGENTS.md', current);
    write(cwd, 'CLAUDE.md', '# Claude\n');

    const check = runDoctor(cwd, undefined, current).find(
      (item) => item.id === 'agent-docs',
    );

    expect(check).toMatchObject({ status: 'warn' });
    expect(check?.message).toContain('CLAUDE.md');

    write(cwd, 'CLAUDE.md', '@AGENTS.md\n');

    expect(
      runDoctor(cwd, undefined, current).find(
        (item) => item.id === 'agent-docs',
      ),
    ).toMatchObject({ status: 'ok' });
  });

  it('reports a block that lost its end marker instead of looking past it', () => {
    const root = createProject();
    const cwd = path.join(root, 'apps/web');

    fs.mkdirSync(path.join(root, '.git'));
    write(
      root,
      'AGENTS.md',
      '<!-- MONTAGE:START 4.4.0 -->\n<!-- MONTAGE:END -->',
    );
    write(root, 'apps/web/CLAUDE.md', '<!-- MONTAGE:START 4.4.0 -->\nhalf');

    const check = runDoctor(cwd).find((item) => item.id === 'agent-docs');

    expect(check).toMatchObject({ status: 'warn' });
    expect(check?.message).toContain('Incomplete');
    expect(check?.message).toContain('apps/web/CLAUDE.md');
  });

  it('fails on a manifest schema newer than this CLI reads', () => {
    const cwd = createProject();
    const indexPath = path.join(
      cwd,
      'node_modules/@montage-ui/core/dist/manifest/index.json',
    );

    write(cwd, 'node_modules/@montage-ui/core/dist/manifest/index.json', {
      ...JSON.parse(fs.readFileSync(indexPath, 'utf-8')),
      schemaVersion: 99,
    });

    expect(statusOf(cwd)).toMatchObject({ manifest: 'fail' });
  });

  it('tells a missing CLI from one whose bin is not linked', () => {
    const cwd = createProject();

    write(cwd, 'node_modules/@montage-ui/cli/package.json', {
      version: '4.4.0',
    });

    expect(runDoctor(cwd).find((item) => item.id === 'cli')?.message).toContain(
      'not linked',
    );
  });

  it('fails on a core that ships no manifest', () => {
    const cwd = fs.mkdtempSync('/tmp/montage-doctor-');

    write(cwd, 'node_modules/@montage-ui/core/package.json', {
      version: '4.4.0',
    });

    expect(statusOf(cwd)).toMatchObject({ manifest: 'fail' });
  });

  it('warns about agent docs written for another version, and stray lockfiles', () => {
    const cwd = createProject();

    write(
      cwd,
      'AGENTS.md',
      '<!-- MONTAGE:START 4.3.0 — managed -->\n<!-- MONTAGE:END -->',
    );
    write(cwd, 'pnpm-lock.yaml', '');
    write(cwd, 'yarn.lock', '');

    expect(statusOf(cwd)).toMatchObject({
      'agent-docs': 'warn',
      'package-manager': 'warn',
    });
    expect(renderDoctor(runDoctor(cwd))).toContain('to look at.');
  });
});
