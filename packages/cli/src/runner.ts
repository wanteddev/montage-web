import fs from 'node:fs';
import path from 'node:path';

import { name as CLI_PACKAGE, version as cliVersion } from '../package.json';

/**
 * How a command this CLI prints should start.
 *
 * The bin is called `montage`, and so is an unrelated package on the npm
 * registry. A package runner asked for the bare name fetches that package
 * whenever this CLI is not installed in the project, so a printed command is
 * the bare name only behind a runner that runs installed bins and nothing
 * else. Everywhere else it is the scoped package name, which always resolves
 * to this CLI.
 */
export const CLI_BIN = 'montage';

type PackageManager = 'pnpm' | 'yarn' | 'npm' | 'bun';

const LOCKFILES: Record<PackageManager, Array<string>> = {
  pnpm: ['pnpm-lock.yaml'],
  yarn: ['yarn.lock'],
  npm: ['package-lock.json', 'npm-shrinkwrap.json'],
  bun: ['bun.lock', 'bun.lockb'],
};

/** Files a stray `install` does not leave behind, used to break a lockfile tie. */
const CONFIG_FILES: Partial<Record<PackageManager, Array<string>>> = {
  pnpm: ['pnpm-workspace.yaml'],
  yarn: ['.yarnrc.yml'],
  bun: ['bunfig.toml'],
};

const MANAGERS = Object.keys(LOCKFILES) as Array<PackageManager>;

export const ancestors = (start: string) => {
  const directories: Array<string> = [];

  for (let directory = path.resolve(start); ;) {
    directories.push(directory);

    const parent = path.dirname(directory);

    if (parent === directory) return directories;

    directory = parent;
  }
};

const hasAny = (directory: string, files: Array<string> = []) =>
  files.some((file) => fs.existsSync(path.join(directory, file)));

const declaredManager = (directory: string) => {
  try {
    const { packageManager } = JSON.parse(
      fs.readFileSync(path.join(directory, 'package.json'), 'utf-8'),
    ) as { packageManager?: unknown };
    const declared = String(packageManager ?? '').split('@')[0];

    return MANAGERS.find((manager) => manager === declared);
  } catch {
    return undefined;
  }
};

/**
 * What one directory says about the package manager: the manager, `ambiguous`
 * when its lockfiles disagree and nothing settles it, or nothing at all.
 * The `packageManager` field is the one signal written on purpose, so it wins
 * over whatever lockfiles sit beside it.
 */
const decideIn = (
  directory: string,
): PackageManager | 'ambiguous' | undefined => {
  const declared = declaredManager(directory);

  if (declared) return declared;

  const locked = MANAGERS.filter((manager) =>
    hasAny(directory, LOCKFILES[manager]),
  );

  if (locked.length <= 1) return locked[0];

  const configured = locked.filter((manager) =>
    hasAny(directory, CONFIG_FILES[manager]),
  );

  return configured.length === 1 ? configured[0] : 'ambiguous';
};

/** Whether `directory` is the root of a workspace: packages below it install from here. */
const isWorkspaceRoot = (directory: string) => {
  if (hasAny(directory, ['pnpm-workspace.yaml'])) return true;

  try {
    return Boolean(
      (
        JSON.parse(
          fs.readFileSync(path.join(directory, 'package.json'), 'utf-8'),
        ) as { workspaces?: unknown }
      ).workspaces,
    );
  } catch {
    return false;
  }
};

/**
 * The directory that decides the package manager for `cwd`, and what it says.
 *
 * The nearest directory with an answer decides, unless that answer is only a
 * lockfile and a workspace root above has one too. A stray `install` in a
 * workspace package leaves a lockfile there, and it must not outvote the root
 * the package installs from. A nested project with no workspace root above
 * keeps its own answer.
 */
const findDecision = (cwd: string) => {
  const directories = ancestors(cwd);
  const nearest = directories.find(
    (directory) => decideIn(directory) !== undefined,
  );

  if (!nearest) return undefined;

  const root = declaredManager(nearest)
    ? undefined
    : directories
        .slice(directories.indexOf(nearest) + 1)
        .find(
          (directory) =>
            isWorkspaceRoot(directory) && decideIn(directory) !== undefined,
        );
  const directory = root ?? nearest;

  return { directory, decision: decideIn(directory)! };
};

/** The package manager of the project `cwd` belongs to. */
export const detectPackageManager = (
  cwd: string,
): PackageManager | undefined => {
  const found = findDecision(cwd);

  return !found || found.decision === 'ambiguous' ? undefined : found.decision;
};

/** The directory whose lockfiles name more than one package manager with nothing to settle it. */
export const findLockfileConflict = (cwd: string) => {
  const found = findDecision(cwd);

  return found?.decision === 'ambiguous' ? found.directory : undefined;
};

/** Whether a runner started in `cwd` finds this CLI's bin, there or in a workspace root above. */
export const binResolves = (cwd: string) =>
  ancestors(cwd).some((directory) =>
    hasAny(path.join(directory, 'node_modules', '.bin'), [
      CLI_BIN,
      `${CLI_BIN}.cmd`,
    ]),
  );

/**
 * The start of a command that, run from `cwd`, reaches this CLI.
 *
 * Installed in the project: the project's own runner. `pnpm exec` and `yarn`
 * only run installed bins, so they take the short name; `npx` and `bunx` can
 * fetch, so they take the scoped package, which still runs the installed copy.
 * Not installed, and this run came from a copy installed for the computer: the
 * bare name, which is what was typed to get here.
 * Otherwise: a one-off run of this exact version.
 */
export const resolveInvocation = (cwd: string, global = false) => {
  const manager = detectPackageManager(cwd);

  if (binResolves(cwd)) {
    if (manager === 'pnpm') return `pnpm exec ${CLI_BIN}`;
    if (manager === 'yarn') return `yarn ${CLI_BIN}`;

    return `${manager === 'bun' ? 'bunx' : 'npx'} ${CLI_PACKAGE}`;
  }

  if (global) return CLI_BIN;

  const pinned = `${CLI_PACKAGE}@${cliVersion}`;

  if (manager === 'pnpm') return `pnpm dlx ${pinned}`;

  return `${manager === 'bun' ? 'bunx' : 'npx'} ${pinned}`;
};

/** Turns the arguments of a command into the line the reader should type. */
export type CommandFormat = (rest: string) => string;

/** A command as typed from inside a project, e.g. `pnpm exec montage login`. */
export const commandFormat =
  (invocation: string): CommandFormat =>
  (rest) =>
    `${invocation} ${rest}`;

/**
 * The bare bin. What a function prints when its caller names no format: the
 * caller is then not running commands in a project, so no runner applies.
 */
export const bareCommand = commandFormat(CLI_BIN);

/**
 * Text written with the bare bin, rewritten for its reader. The guides under
 * `docs/data/agent-guides` name commands as \`montage …\`; whoever shows them
 * says how the command is really given.
 */
export const withCommandFormat = (text: string, command: CommandFormat) =>
  text.replace(
    new RegExp(`\`${CLI_BIN} ([^\`]*)\``, 'g'),
    (_, rest: string) => `\`${command(rest)}\``,
  );
