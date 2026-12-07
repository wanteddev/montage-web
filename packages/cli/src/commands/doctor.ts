import fs from 'node:fs';
import path from 'node:path';

import { version as cliVersion } from '../../package.json';
import { readCredentials } from '../auth/credentials';
import {
  ancestors,
  bareCommand,
  binResolves,
  detectPackageManager,
  findLockfileConflict,
} from '../runner';

import type { CommandFormat } from '../runner';

export type Check = {
  id: string;
  status: 'ok' | 'warn' | 'fail';
  message: string;
  /** What to do about it; absent when the check passed. */
  fix?: string;
};

const SCOPE = '@montage-ui';
const CORE = `${SCOPE}/core`;
const CLI = `${SCOPE}/cli`;
/** Packages that share one theme context with core, so a version apart breaks styling. */
const RUNTIME = [
  'engine',
  'theme',
  'icon',
  'brand',
  'nextjs',
  'lottie',
  'dummy',
];
const AGENT_FILES = ['AGENTS.md', 'CLAUDE.md'];
const BLOCK_START = /<!-- MONTAGE:START (\S+)/;

const readVersion = (packagePath: string) => {
  try {
    return (
      JSON.parse(fs.readFileSync(packagePath, 'utf-8')) as { version?: string }
    ).version;
  } catch {
    return undefined;
  }
};

/** Looked up as the package manager links it for the project, not through core's own dependencies. */
const findInstalled = (cwd: string, name: string) => {
  for (const directory of ancestors(cwd)) {
    const packagePath = path.join(
      directory,
      'node_modules',
      name,
      'package.json',
    );

    if (fs.existsSync(packagePath)) {
      return {
        directory: path.dirname(packagePath),
        version: readVersion(packagePath),
      };
    }
  }

  return undefined;
};

/** Agents read the docs between the folder they work in and the repository root. */
const findAgentBlock = (cwd: string) => {
  for (const directory of ancestors(cwd)) {
    for (const file of AGENT_FILES) {
      const filePath = path.join(directory, file);

      if (!fs.existsSync(filePath)) continue;

      const version = fs
        .readFileSync(filePath, 'utf-8')
        .match(BLOCK_START)?.[1];

      if (version) return { file: filePath, version };
    }

    if (fs.existsSync(path.join(directory, '.git'))) return undefined;
  }

  return undefined;
};

/**
 * Checks what has to hold for lookups to answer, and to answer for the right
 * version. It needs no session and reads no manifest, so it still runs when
 * everything else refuses to.
 */
export const runDoctor = (
  cwd: string,
  command: CommandFormat = bareCommand,
): Array<Check> => {
  const checks: Array<Check> = [];
  const core = findInstalled(cwd, CORE);

  if (!core?.version) {
    return [
      {
        id: 'core',
        status: 'fail',
        message: `${CORE} is not installed in ${cwd}.`,
        fix: `Install ${CORE}, or run from the package that depends on it (--cwd <dir>).`,
      },
    ];
  }

  checks.push({
    id: 'core',
    status: 'ok',
    message: `${CORE}@${core.version}`,
  });

  const manifestVersion = readVersion(
    path.join(core.directory, 'dist/manifest/index.json'),
  );

  if (!manifestVersion) {
    checks.push({
      id: 'manifest',
      status: 'fail',
      message: `${CORE}@${core.version} ships no manifest, so nothing can be looked up.`,
      fix: `Upgrade ${CORE} to 4.5.0 or later.`,
    });
  } else if (manifestVersion !== core.version) {
    // Only a build that skipped the manifest step leaves the two apart.
    checks.push({
      id: 'manifest',
      status: 'warn',
      message: `The manifest was written for ${manifestVersion}, the package is ${core.version}.`,
      fix: `Reinstall ${CORE}, or rebuild it when it is linked from a workspace.`,
    });
  } else {
    checks.push({
      id: 'manifest',
      status: 'ok',
      message: 'core ships a manifest',
    });
  }

  // `init` stamps its block with the version the manifest names, so that is
  // what a block is compared against.
  const documentedVersion = manifestVersion ?? core.version;

  const apart = RUNTIME.flatMap((name) => {
    const installed = findInstalled(cwd, `${SCOPE}/${name}`);

    return installed?.version && installed.version !== core.version
      ? [`${SCOPE}/${name}@${installed.version}`]
      : [];
  });

  checks.push(
    apart.length === 0
      ? {
          id: 'versions',
          status: 'ok',
          message: `every ${SCOPE} package matches core`,
        }
      : {
          id: 'versions',
          status: 'fail',
          message: `Not at core's version (${core.version}): ${apart.join(', ')}. Mixed versions create a second theme context and break styles.`,
          fix: `Install every ${SCOPE} package at ${core.version}.`,
        },
  );

  const cli = findInstalled(cwd, CLI);

  if (!cli?.version || !binResolves(cwd)) {
    checks.push({
      id: 'cli',
      status: 'warn',
      message: `${CLI} is not a dependency of this project; this run used ${cliVersion}.`,
      fix: `Add ${CLI}@${core.version} as a dev dependency so every run uses the project's version.`,
    });
  } else if (cli.version !== core.version) {
    checks.push({
      id: 'cli',
      status: 'warn',
      message: `${CLI}@${cli.version} is not at core's version (${core.version}).`,
      fix: `Install ${CLI}@${core.version}.`,
    });
  } else {
    checks.push({ id: 'cli', status: 'ok', message: `${CLI}@${cli.version}` });
  }

  const conflict = findLockfileConflict(cwd);

  checks.push(
    conflict
      ? {
          id: 'package-manager',
          status: 'warn',
          message: `${conflict} has lockfiles of more than one package manager, so printed commands fall back to npx.`,
          fix: 'Delete the stray lockfile, or set `packageManager` in package.json.',
        }
      : {
          id: 'package-manager',
          status: 'ok',
          message: detectPackageManager(cwd) ?? 'none detected, using npx',
        },
  );

  const block = findAgentBlock(cwd);

  if (!block) {
    checks.push({
      id: 'agent-docs',
      status: 'warn',
      message: 'No Montage block in AGENTS.md or CLAUDE.md.',
      fix: `Run \`${command('init')}\`.`,
    });
  } else if (block.version !== documentedVersion) {
    checks.push({
      id: 'agent-docs',
      status: 'warn',
      message: `${block.file} was written for ${block.version}, core is ${documentedVersion}.`,
      fix: `Run \`${command('init')}\`.`,
    });
  } else {
    checks.push({ id: 'agent-docs', status: 'ok', message: block.file });
  }

  const credentials = readCredentials();

  checks.push(
    credentials
      ? {
          id: 'login',
          status: 'ok',
          message: `signed in as ${credentials.email ?? 'unknown'}`,
        }
      : {
          id: 'login',
          status: 'warn',
          message: 'Not signed in. Every lookup needs a session.',
          fix: `Run \`${command('login')}\`.`,
        },
  );

  return checks;
};

const MARK = { ok: '✓', warn: '!', fail: '✗' } as const;

export const renderDoctor = (checks: Array<Check>) => {
  const problems = checks.filter((check) => check.status !== 'ok').length;

  return [
    ...checks.map(
      (check) =>
        `${MARK[check.status]} ${check.id}: ${check.message}${check.fix ? `\n    → ${check.fix}` : ''}`,
    ),
    '',
    problems === 0 ? 'No problems found.' : `${problems} to look at.`,
  ].join('\n');
};
