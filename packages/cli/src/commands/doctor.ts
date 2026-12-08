import fs from 'node:fs';
import path from 'node:path';

import { version as cliVersion } from '../../package.json';
import { readCredentials } from '../auth/credentials';
import { MANIFEST_SCHEMA_VERSION } from '../manifest/types';
import {
  ancestors,
  bareCommand,
  binResolves,
  detectPackageManager,
  findLockfileConflict,
} from '../runner';

import { findAgentDocsBlock, hasBrokenMarkers } from './init';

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

const readJson = <T>(filePath: string): T | undefined => {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
  } catch {
    return undefined;
  }
};

const readVersion = (packagePath: string) =>
  readJson<{ version?: string }>(packagePath)?.version;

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

/**
 * The Montage blocks an agent working in `cwd` reads: those of the nearest
 * folder that has any, no further up than the repository root. A folder can
 * hold one in AGENTS.md and another in CLAUDE.md, and both have to be current.
 */
type AgentBlock = {
  file: string;
  /** A marker without its pair, or more than one block. */
  broken: boolean;
  text?: string;
  version?: string;
};

const findAgentBlocks = (cwd: string): Array<AgentBlock> => {
  for (const directory of ancestors(cwd)) {
    const seen = new Set<string>();
    const blocks = AGENT_FILES.flatMap((file): Array<AgentBlock> => {
      const filePath = path.join(directory, file);

      if (!fs.existsSync(filePath)) return [];

      // CLAUDE.md linked to AGENTS.md is one file, reported once.
      const realPath = fs.realpathSync(filePath);

      if (seen.has(realPath)) return [];
      seen.add(realPath);

      const content = fs.readFileSync(filePath, 'utf-8');

      // A marker without its pair is still read by an agent, and `init`
      // refuses to touch it, so it is reported rather than passed over.
      if (hasBrokenMarkers(content)) {
        return [{ file: filePath, broken: true }];
      }

      const text = findAgentDocsBlock(content);

      return text
        ? [
            {
              file: filePath,
              broken: false,
              text,
              version: text.match(BLOCK_START)?.[1],
            },
          ]
        : [];
    });

    if (blocks.length > 0) return blocks;
    if (fs.existsSync(path.join(directory, '.git'))) return [];
  }

  return [];
};

/**
 * Checks what has to hold for lookups to answer, and to answer for the right
 * version. It needs no session and reads no manifest, so it still runs when
 * everything else refuses to.
 */
export const runDoctor = (
  cwd: string,
  command: CommandFormat = bareCommand,
  /** The block `init` would write here now; absent when it cannot be worked out. */
  expectedBlock?: string,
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

  const manifestIndex = readJson<{ version?: string; schemaVersion?: number }>(
    path.join(core.directory, 'dist/manifest/index.json'),
  );
  const manifestVersion = manifestIndex?.version;

  if (!manifestVersion) {
    checks.push({
      id: 'manifest',
      status: 'fail',
      message: `${CORE}@${core.version} ships no manifest, so nothing can be looked up.`,
      fix: `Upgrade ${CORE} to 4.5.0 or later.`,
    });
  } else if ((manifestIndex.schemaVersion ?? 0) > MANIFEST_SCHEMA_VERSION) {
    checks.push({
      id: 'manifest',
      status: 'fail',
      message: `${CORE}@${core.version} ships manifest schema ${manifestIndex.schemaVersion}, newer than this CLI (${cliVersion}) reads.`,
      fix: `Upgrade ${CLI} to ${core.version}.`,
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

    if (!installed || installed.version === core.version) return [];

    // Installed with a package.json that cannot be read is not a match.
    return [`${SCOPE}/${name}@${installed.version ?? 'unreadable version'}`];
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

  if (!cli) {
    checks.push({
      id: 'cli',
      status: 'warn',
      message: `${CLI} is not a dependency of this project; this run used ${cliVersion}.`,
      fix: `Add ${CLI}@${core.version} as a dev dependency so every run uses the project's version.`,
    });
  } else if (!binResolves(cwd)) {
    checks.push({
      id: 'cli',
      status: 'warn',
      message: `${CLI} is installed but its \`montage\` bin is not linked in node_modules/.bin.`,
      fix: 'Reinstall the dependencies of the project.',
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

  const blocks = findAgentBlocks(cwd);
  // With the block `init` would write, a block is current only when it is
  // that text: the same test as `init --check`. Without it, the version the
  // block was stamped with is all there is to compare.
  const broken = blocks.filter((block) => block.broken);
  const stale = blocks.filter(
    (block) =>
      !block.broken &&
      (expectedBlock
        ? block.text !== expectedBlock
        : block.version !== documentedVersion),
  );

  if (blocks.length === 0) {
    checks.push({
      id: 'agent-docs',
      status: 'warn',
      message: 'No Montage block in AGENTS.md or CLAUDE.md.',
      fix: `Run \`${command('init')}\`.`,
    });
  } else if (broken.length > 0) {
    checks.push({
      id: 'agent-docs',
      status: 'warn',
      message: `Incomplete or repeated Montage block: ${broken.map((block) => block.file).join(', ')}.`,
      fix: `Keep exactly one \`<!-- MONTAGE:START … -->\` … \`<!-- MONTAGE:END -->\` pair, or remove the markers, then run \`${command('init')}\`.`,
    });
  } else if (stale.length > 0) {
    checks.push({
      id: 'agent-docs',
      status: 'warn',
      message: `Out of date for ${CORE}@${documentedVersion}: ${stale.map((block) => block.file).join(', ')}.`,
      fix: `Run \`${command('init')}\`.`,
    });
  } else {
    checks.push({
      id: 'agent-docs',
      status: 'ok',
      message: blocks.map((block) => block.file).join(', '),
    });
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
