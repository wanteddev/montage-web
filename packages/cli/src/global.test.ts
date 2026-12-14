import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { findProjectCli, isGlobalInstall, workingFolder } from './global';

describe('isGlobalInstall', () => {
  it('knows the folders `install -g` installs into, per package manager', () => {
    for (const file of [
      '/Users/me/.nvm/versions/node/v24.0.0/lib/node_modules/@montage-ui/cli/dist/cli.mjs',
      '/usr/local/lib/node_modules/@montage-ui/cli/dist/cli.mjs',
      'C:\\Users\\me\\AppData\\Roaming\\npm\\node_modules\\@montage-ui\\cli\\dist\\cli.mjs'
        .split('\\')
        .join(path.sep),
      '/Users/me/Library/pnpm/global/5/.pnpm/@montage-ui+cli@4.5.0/node_modules/@montage-ui/cli/dist/cli.mjs',
      '/Users/me/.config/yarn/global/node_modules/@montage-ui/cli/dist/cli.mjs',
      '/Users/me/.bun/install/global/node_modules/@montage-ui/cli/dist/cli.mjs',
    ]) {
      expect({ file, global: isGlobalInstall(file) }).toEqual({
        file,
        global: true,
      });
    }
  });

  it('does not take a project copy, a one-off run or the source for one', () => {
    for (const file of [
      '/work/app/node_modules/@montage-ui/cli/dist/cli.mjs',
      '/work/app/node_modules/.pnpm/@montage-ui+cli@4.5.0/node_modules/@montage-ui/cli/dist/cli.mjs',
      '/Users/me/.npm/_npx/0a1b2c/node_modules/@montage-ui/cli/dist/cli.mjs',
      '/Users/me/Library/Caches/pnpm/dlx/0a1b2c/node_modules/@montage-ui/cli/dist/cli.mjs',
      '/work/montage-web/packages/cli/src/global.ts',
    ]) {
      expect({ file, global: isGlobalInstall(file) }).toEqual({
        file,
        global: false,
      });
    }
  });
});

describe('findProjectCli', () => {
  const createProject = (bin: unknown) => {
    const root = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), 'montage-global-')),
    );
    const cli = path.join(root, 'node_modules/@montage-ui/cli');

    fs.mkdirSync(path.join(root, 'apps/web'), { recursive: true });

    if (bin !== undefined) {
      fs.mkdirSync(cli, { recursive: true });
      fs.writeFileSync(path.join(cli, 'package.json'), JSON.stringify({ bin }));
    }

    return { root, cli };
  };

  it('finds the bin of the copy the project installed, from a folder below it', () => {
    const { root, cli } = createProject({ montage: 'bin/montage' });

    expect(findProjectCli(path.join(root, 'apps/web'))).toBe(
      path.join(cli, 'bin/montage'),
    );
  });

  it('answers nothing where the project installed no copy', () => {
    expect(findProjectCli(createProject(undefined).root)).toBeUndefined();
    expect(findProjectCli(createProject({ other: 'x' }).root)).toBeUndefined();
  });
});

describe('workingFolder', () => {
  it('reads --cwd in both spellings, else where the run started', () => {
    expect(workingFolder(['component', '--cwd', '/work/app'])).toBe(
      path.resolve('/work/app'),
    );
    expect(workingFolder(['--cwd=/work/app', 'token'])).toBe(
      path.resolve('/work/app'),
    );
    expect(workingFolder(['token'])).toBe(process.cwd());
  });
});
