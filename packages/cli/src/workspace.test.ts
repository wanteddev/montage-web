import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { loadManifest } from './manifest/load';
import { findDependents, renderDependents } from './workspace';

const CORE = '@montage-ui/core';

const createWorkspace = (packages: Record<string, Array<string>>) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'montage-workspace-'));

  for (const [directory, dependencies] of Object.entries(packages)) {
    fs.mkdirSync(path.join(root, directory), { recursive: true });
    fs.writeFileSync(
      path.join(root, directory, 'package.json'),
      JSON.stringify({
        dependencies: Object.fromEntries(
          dependencies.map((name) => [name, '1.0.0']),
        ),
      }),
    );
  }

  return root;
};

describe('findDependents', () => {
  it('finds the packages below that depend on core, and skips installed copies', () => {
    const root = createWorkspace({
      '.': [],
      'apps/web': [CORE],
      'apps/api': ['express'],
      'packages/ui/button': [CORE],
      'apps/web/node_modules/dependent': [CORE],
      '.cache/copy': [CORE],
    });

    expect(findDependents(root, CORE)).toEqual([
      path.join('apps', 'web'),
      path.join('packages', 'ui', 'button'),
    ]);
  });

  it('offers them as --cwd values where core is not installed', () => {
    const root = createWorkspace({ '.': [], 'apps/web': [CORE] });

    expect(() => loadManifest(root)).toThrow(
      `--cwd ${path.join('apps', 'web')}`,
    );
    expect(renderDependents(createWorkspace({ '.': [] }), CORE)).toBe(
      undefined,
    );
  });

  it('shows the first few of many and counts the rest', () => {
    const root = createWorkspace(
      Object.fromEntries(
        Array.from({ length: 11 }, (_, index) => [
          `packages/p${String(index).padStart(2, '0')}`,
          [CORE],
        ]),
      ),
    );

    expect(renderDependents(root, CORE)).toContain('… and 3 more');
  });
});
