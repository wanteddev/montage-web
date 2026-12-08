import fs from 'node:fs';
import path from 'node:path';

import { loadManifest } from '../manifest/load';
import { createProject } from '../test/fixture';

import { init } from './init';

const read = (cwd: string, file: string) =>
  fs.readFileSync(path.join(cwd, file), 'utf-8');

describe('init', () => {
  it('creates AGENTS.md and leaves it unchanged on a second run', () => {
    const cwd = createProject();
    const manifest = loadManifest(cwd);

    expect(init(manifest, cwd, {})).toEqual([
      { file: 'AGENTS.md', status: 'created' },
    ]);
    expect(read(cwd, 'AGENTS.md')).toContain('@montage-ui/core 4.4.0');
    expect(init(manifest, cwd, {})).toEqual([
      { file: 'AGENTS.md', status: 'unchanged' },
    ]);
  });

  it('writes commands with the invocation it is given, never the bare bin behind npx', () => {
    const cwd = createProject();
    const manifest = loadManifest(cwd);

    init(manifest, cwd, { invocation: 'pnpm exec montage' });
    expect(read(cwd, 'AGENTS.md')).toContain(
      'pnpm exec montage component --list',
    );

    init(manifest, cwd, {});
    expect(read(cwd, 'AGENTS.md')).toContain(
      'npx @montage-ui/cli component --list',
    );
    expect(read(cwd, 'AGENTS.md')).not.toMatch(/npx montage/);
    // The rules come from the installed core's guide, written for this project.
    expect(read(cwd, 'AGENTS.md')).toContain(
      '- Read `npx @montage-ui/cli component <Name>` before you use a component.',
    );
  });

  it('replaces only its own block and keeps the rest of the file', () => {
    const cwd = createProject();
    const manifest = loadManifest(cwd);

    fs.writeFileSync(
      path.join(cwd, 'AGENTS.md'),
      '# Project\n\n<!-- MONTAGE:START 3.0.0 -->\nPREVIOUS BLOCK\n<!-- MONTAGE:END -->\n\n## After\n',
    );

    expect(init(manifest, cwd, {})[0]?.status).toBe('updated');

    const content = read(cwd, 'AGENTS.md');

    expect(content.startsWith('# Project\n\n<!-- MONTAGE:START 4.4.0')).toBe(
      true,
    );
    expect(content.endsWith('<!-- MONTAGE:END -->\n\n## After\n')).toBe(true);
    expect(content).not.toContain('PREVIOUS BLOCK');
  });

  it.each([
    ['a start marker without its end', '<!-- MONTAGE:START 3.0.0 -->\nold\n'],
    ['an end marker without its start', 'old\n<!-- MONTAGE:END -->\n'],
    [
      'two blocks',
      '<!-- MONTAGE:START 3.0.0 -->\n<!-- MONTAGE:END -->\n\n<!-- MONTAGE:START 3.0.0 -->\n<!-- MONTAGE:END -->\n',
    ],
  ])('leaves a file with %s untouched', (_, markers) => {
    const cwd = createProject();
    const original = `# Project\n\n${markers}\n## After\n`;

    fs.writeFileSync(path.join(cwd, 'AGENTS.md'), original);

    expect(() => init(loadManifest(cwd), cwd, {})).toThrow(
      expect.objectContaining({ code: 'ERR_USAGE' }),
    );
    expect(read(cwd, 'AGENTS.md')).toBe(original);
  });

  it('writes no file when one of the targets cannot be updated', () => {
    const cwd = createProject();

    fs.writeFileSync(
      path.join(cwd, 'CLAUDE.md'),
      '<!-- MONTAGE:START 3.0.0 -->\nold\n',
    );

    expect(() => init(loadManifest(cwd), cwd, {})).toThrow(
      expect.objectContaining({ code: 'ERR_USAGE' }),
    );
    expect(fs.existsSync(path.join(cwd, 'AGENTS.md'))).toBe(false);
  });

  it('also writes CLAUDE.md unless it already imports AGENTS.md', () => {
    const standalone = createProject();

    fs.writeFileSync(path.join(standalone, 'CLAUDE.md'), '# Claude\n');

    expect(
      init(loadManifest(standalone), standalone, {}).map((item) => item.file),
    ).toEqual(['AGENTS.md', 'CLAUDE.md']);

    const importing = createProject();

    fs.writeFileSync(path.join(importing, 'CLAUDE.md'), '@AGENTS.md\n');

    expect(
      init(loadManifest(importing), importing, {}).map((item) => item.file),
    ).toEqual(['AGENTS.md']);
  });

  it('leaves a CLAUDE.md that points to AGENTS.md alone, with a note when it is not an import', () => {
    const cwd = createProject();
    const claude = '# Claude\n\nRead [AGENTS.md](./AGENTS.md) first.\n';

    fs.writeFileSync(path.join(cwd, 'CLAUDE.md'), claude);

    const results = init(loadManifest(cwd), cwd, {});

    expect(results.map((item) => item.file)).toEqual(['AGENTS.md']);
    expect(results[0]?.note).toContain('@AGENTS.md');
    expect(fs.readFileSync(path.join(cwd, 'CLAUDE.md'), 'utf-8')).toBe(claude);

    const importing = createProject();

    fs.writeFileSync(path.join(importing, 'CLAUDE.md'), '@AGENTS.md\n');

    expect(init(loadManifest(importing), importing, {})[0]?.note).toBe(
      undefined,
    );
  });

  it('writes once when CLAUDE.md is a link to AGENTS.md', () => {
    const cwd = createProject();

    fs.writeFileSync(path.join(cwd, 'AGENTS.md'), '# Agents\n');
    fs.symlinkSync('AGENTS.md', path.join(cwd, 'CLAUDE.md'));

    expect(init(loadManifest(cwd), cwd, {})).toEqual([
      { file: 'AGENTS.md', status: 'updated' },
    ]);
    expect(fs.lstatSync(path.join(cwd, 'CLAUDE.md')).isSymbolicLink()).toBe(
      true,
    );
    // The block is now in both names, and the next run still reports one file.
    expect(init(loadManifest(cwd), cwd, {})).toEqual([
      { file: 'AGENTS.md', status: 'unchanged' },
    ]);
  });

  it('keeps a block CLAUDE.md already holds current, even when it mentions AGENTS.md', () => {
    const cwd = createProject();

    fs.writeFileSync(path.join(cwd, 'CLAUDE.md'), '# Claude\n');
    init(loadManifest(cwd), cwd, {});
    fs.appendFileSync(path.join(cwd, 'CLAUDE.md'), '\nSee AGENTS.md.\n');

    expect(init(loadManifest(cwd), cwd, {}).map((item) => item.file)).toEqual([
      'AGENTS.md',
      'CLAUDE.md',
    ]);
  });

  it('gives CLAUDE.md a copy when one sits above, since Claude Code then skips AGENTS.md', () => {
    const root = createProject();
    const cwd = path.join(root, 'apps/web');

    fs.mkdirSync(path.join(root, '.git'));
    fs.mkdirSync(cwd, { recursive: true });
    fs.writeFileSync(path.join(root, 'CLAUDE.md'), '# Root\n');

    expect(init(loadManifest(cwd), cwd, {}).map((item) => item.file)).toEqual([
      'AGENTS.md',
      'CLAUDE.md',
    ]);
    expect(init(loadManifest(root), root, {}).map((item) => item.file)).toEqual(
      ['AGENTS.md', 'CLAUDE.md'],
    );
  });

  it('refreshes the block a folder above already has instead of adding one', () => {
    const root = createProject();
    const cwd = path.join(root, 'apps/web');

    fs.mkdirSync(path.join(root, '.git'));
    fs.mkdirSync(cwd, { recursive: true });
    init(loadManifest(root), root, {});

    expect(init(loadManifest(cwd), cwd, { check: true })).toEqual([
      { file: path.join('..', '..', 'AGENTS.md'), status: 'unchanged' },
    ]);

    fs.writeFileSync(
      path.join(root, 'AGENTS.md'),
      '<!-- MONTAGE:START 3.0.0 -->\nPREVIOUS BLOCK\n<!-- MONTAGE:END -->\n',
    );

    expect(init(loadManifest(cwd), cwd, {})).toEqual([
      { file: path.join('..', '..', 'AGENTS.md'), status: 'updated' },
    ]);
    expect(fs.existsSync(path.join(cwd, 'AGENTS.md'))).toBe(false);
    expect(read(root, 'AGENTS.md')).not.toContain('PREVIOUS BLOCK');
  });

  it('with check, fails on a stale file and writes nothing', () => {
    const cwd = createProject();

    expect(() => init(loadManifest(cwd), cwd, { check: true })).toThrow(
      expect.objectContaining({ code: 'ERR_AGENT_DOCS_STALE' }),
    );
    expect(fs.existsSync(path.join(cwd, 'AGENTS.md'))).toBe(false);
  });
});
