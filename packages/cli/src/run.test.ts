import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { execute } from './run';
import { createProject } from './test/fixture';

const signIn = () => {
  const config = fs.mkdtempSync(path.join(os.tmpdir(), 'montage-run-'));

  fs.mkdirSync(path.join(config, 'montage'));
  fs.writeFileSync(
    path.join(config, 'montage/credentials.json'),
    JSON.stringify({
      authUrl: 'https://montage.wanted.co.kr',
      clientId: 'test',
      accessToken: 'token',
      expiresAt: Date.now() + 3_600_000,
      email: 'dev@wantedlab.com',
    }),
  );
  vi.stubEnv('XDG_CONFIG_HOME', config);
};

const run = (cwd: string, ...argv: Array<string>) =>
  execute([...argv, '--cwd', cwd]);

const json = async (cwd: string, ...argv: Array<string>) => {
  const result = await run(cwd, ...argv, '--json');

  return { ...result, body: JSON.parse(result.stdout) };
};

describe('execute', () => {
  beforeEach(() => {
    vi.stubEnv('MONTAGE_TELEMETRY', '0');
    vi.stubEnv('MONTAGE_AUTH_URL', 'https://montage.wanted.co.kr');
    vi.stubEnv(
      'XDG_CONFIG_HOME',
      fs.mkdtempSync(path.join(os.tmpdir(), 'montage-run-')),
    );
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('blocks a lookup without a session, but not a check that CI runs', async () => {
    const cwd = createProject();

    await expect(json(cwd, 'component', 'Button')).resolves.toMatchObject({
      exitCode: 1,
      body: { error: { code: 'ERR_LOGIN_REQUIRED' } },
    });
    await expect(json(cwd, 'init', '--check')).resolves.toMatchObject({
      exitCode: 1,
      body: { error: { code: 'ERR_AGENT_DOCS_STALE' } },
    });
    await expect(json(cwd, 'init')).resolves.toMatchObject({
      body: { error: { code: 'ERR_LOGIN_REQUIRED' } },
    });
  });

  it('gives structured output what the text shows for --detail and --section', async () => {
    signIn();

    const cwd = createProject();
    const sections = async (...options: Array<string>) =>
      (
        await json(cwd, 'component', 'Button', ...options)
      ).body.data.components[0].component.guides[0].sections.map(
        (section: { title: string; text: string }) =>
          `${section.title}:${section.text}`,
      );

    expect(await sections()).toEqual(['Loading:', 'Sizes:', 'Large:', 'API:']);
    expect(await sections('--detail', 'full')).toContain(
      'Loading:Shows a spinner.',
    );
    expect(await sections('--section', 'sizes')).toEqual([
      'Sizes:Four sizes.',
      'Large:For primary actions.',
    ]);
  });

  it('refuses an option or argument the command does not take', async () => {
    signIn();

    const cwd = createProject();

    for (const argv of [
      ['component', 'Button', '--check'],
      ['component', '--list', 'Button'],
      ['token', '--section', 'x'],
      ['doctor', 'extra'],
      ['docs', 'a', 'b'],
      ['component', '--unknown'],
    ]) {
      await expect(json(cwd, ...argv)).resolves.toMatchObject({
        exitCode: 1,
        body: { error: { code: 'ERR_USAGE' } },
      });
    }
  });

  it('answers once for names that resolve to the same guide', async () => {
    signIn();

    const { body } = await json(
      createProject(),
      'utility',
      'respondTo',
      'Media',
    );

    expect(body.data.utilities).toHaveLength(1);
  });

  it('reads --json as an option only, not as a search word', async () => {
    signIn();

    const result = await execute([
      'search',
      '--cwd',
      createProject(),
      '--',
      '--json',
    ]);

    expect(() => JSON.parse(result.stdout)).toThrow();
    expect(result.stdout).toContain('No match for "--json"');
    expect(result.stdout).toContain('component --list --category <name>');
  });

  it('says once per project that init has not run, beside the answer and never in it', async () => {
    signIn();

    const cwd = createProject();
    const first = await json(cwd, 'component', 'Button');

    expect(first.stderr).toContain('init` once');
    expect(first.body.type).toBe('component');
    await expect(run(cwd, 'component', 'Button')).resolves.toMatchObject({
      stderr: '',
    });

    const custom = createProject();

    await expect(
      run(custom, 'init', '--file', 'TEAM.md'),
    ).resolves.toMatchObject({ stderr: '' });
    expect((await run(custom, 'component', 'Button')).stderr).toContain(
      'init` once',
    );

    const other = createProject();

    await run(other, 'init');
    await expect(run(other, 'component', 'Button')).resolves.toMatchObject({
      stderr: '',
    });
  });

  it('points a component or a hook asked for as a doc to its own command', async () => {
    signIn();

    const cwd = createProject();
    const error = async (topic: string) =>
      (await json(cwd, 'docs', topic)).body.error;

    await expect(error('bottomnavigation')).resolves.toMatchObject({
      code: 'ERR_UNKNOWN_DOC',
      message: expect.stringContaining(' component BottomNavigation.'),
      suggestions: [],
    });
    await expect(error('useThemeControl')).resolves.toMatchObject({
      message: expect.stringContaining(' utility useThemeControl.'),
    });
    await expect(error('nothing')).resolves.toMatchObject({
      suggestions: expect.arrayContaining(['layout']),
    });
  });

  it('finds a guide by keyword, section title and text', async () => {
    signIn();

    const cwd = createProject();
    const found = async (query: string) =>
      (await json(cwd, 'search', query)).body.data.results.find(
        (result: { kind: string }) => result.kind === 'doc',
      );

    expect(await found('반응형')).toMatchObject({
      name: 'layout',
      command: 'montage docs layout',
      matched: 'keyword 반응형',
    });
    expect((await found('skeleton')).matched).toBe('section "Page skeleton"');
    expect((await found('rem')).matched).toBe('section "Spacing"');
  });

  it('reports a broken manifest as a fault of its own, not of the usage', async () => {
    signIn();

    const cwd = createProject();

    fs.writeFileSync(
      path.join(
        cwd,
        'node_modules/@montage-ui/core/dist/manifest/components/button.json',
      ),
      '{',
    );

    await expect(json(cwd, 'component', 'Button')).resolves.toMatchObject({
      exitCode: 1,
      body: { error: { code: 'ERR_INTERNAL' } },
    });
  });

  it('prints help from the command table, and names the commands on a typo', async () => {
    const help = await execute(['--help']);

    expect(help.stdout).toContain('montage doctor');
    expect(help.stdout).toContain('montage icon <words> | --list');

    const typo = await execute(['compnent', '--json']);

    expect(JSON.parse(typo.stdout).error).toMatchObject({
      code: 'ERR_UNKNOWN_COMMAND',
      suggestions: expect.arrayContaining(['component', 'doctor']),
    });
  });
});
