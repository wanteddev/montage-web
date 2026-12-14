import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { name as CLI_PACKAGE } from '../package.json';

import { CLI_BIN, ancestors } from './runner';

/**
 * Where each package manager keeps what `install -g` installs. A copy of this
 * CLI under one of them was installed for the computer, not for a project.
 */
const GLOBAL_ROOTS = [
  // npm on macOS and Linux, under its prefix; nvm and volta included.
  `/lib/node_modules/${CLI_PACKAGE}/`,
  // npm on Windows.
  `/npm/node_modules/${CLI_PACKAGE}/`,
  '/pnpm/global/',
  '/yarn/global/node_modules/',
  '/.bun/install/global/',
];

const SELF = fileURLToPath(import.meta.url);

/** Whether the copy of the CLI at `file` was installed with `install -g`. */
export const isGlobalInstall = (file: string = SELF) => {
  const normalized = file.split(path.sep).join('/');

  return GLOBAL_ROOTS.some((root) => normalized.includes(root));
};

/**
 * The bin of the CLI the project at `cwd` installed for itself, if it did.
 *
 * A project that pins its own CLI gets that one, also when the command typed
 * was the global `montage`: the project's copy matches its core, and the block
 * `init` wrote names the commands of that version.
 */
export const findProjectCli = (cwd: string) => {
  for (const directory of ancestors(cwd)) {
    const root = path.join(directory, 'node_modules', CLI_PACKAGE);

    try {
      const { bin } = JSON.parse(
        fs.readFileSync(path.join(root, 'package.json'), 'utf-8'),
      ) as { bin?: Record<string, string> | string };
      const entry = typeof bin === 'string' ? bin : bin?.[CLI_BIN];

      if (entry) return path.join(root, entry);
    } catch {
      // No copy here: look in the folder above.
    }
  }

  return undefined;
};

/** The folder a run works in: `--cwd`, as written before the arguments parse, else where it started. */
export const workingFolder = (argv: Array<string>) => {
  const index = argv.indexOf('--cwd');
  const inline = argv.find((argument) => argument.startsWith('--cwd='));
  const value = index >= 0 ? argv[index + 1] : inline?.slice('--cwd='.length);

  return path.resolve(value ?? process.cwd());
};
