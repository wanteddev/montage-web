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
    write(cwd, 'AGENTS.md', '<!-- MONTAGE:START 4.4.0 — managed -->');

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

  it('fails on a core that ships no manifest', () => {
    const cwd = fs.mkdtempSync('/tmp/montage-doctor-');

    write(cwd, 'node_modules/@montage-ui/core/package.json', {
      version: '4.4.0',
    });

    expect(statusOf(cwd)).toMatchObject({ manifest: 'fail' });
  });

  it('warns about agent docs written for another version, and stray lockfiles', () => {
    const cwd = createProject();

    write(cwd, 'AGENTS.md', '<!-- MONTAGE:START 4.3.0 — managed -->');
    write(cwd, 'pnpm-lock.yaml', '');
    write(cwd, 'yarn.lock', '');

    expect(statusOf(cwd)).toMatchObject({
      'agent-docs': 'warn',
      'package-manager': 'warn',
    });
    expect(renderDoctor(runDoctor(cwd))).toContain('to look at.');
  });
});
