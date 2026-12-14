import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { name as CLI_PACKAGE } from '../../package.json';
import {
  RULES_DOC,
  renderAgentCommands,
  renderAgentRules,
} from '../agent-text';
import { CliError } from '../errors';
import { ancestors, commandFormat } from '../runner';
import { declaredDependencies } from '../workspace';

import type { Manifest } from '../manifest/load';
import type { CommandFormat } from '../runner';

/** Runs this CLI whether or not it is installed, and never the unrelated `montage` package. */
const DEFAULT_INVOCATION = `npx ${CLI_PACKAGE}`;

const START = /<!-- MONTAGE:START[^>]*-->/;
const END = '<!-- MONTAGE:END -->';
const BLOCK = new RegExp(`${START.source}[\\s\\S]*?${END}`);

/** The managed block of an agent file, as it stands in the file. */
export const findAgentDocsBlock = (content: string) =>
  content.match(BLOCK)?.[0];

/**
 * The guidance block `montage init` keeps in a project's agent files. It is
 * regenerated from the installed core, so re-running init after an upgrade
 * refreshes it.
 */
export const renderAgentDocs = (
  manifest: Manifest,
  invocation = DEFAULT_INVOCATION,
) => {
  const { version, components } = manifest.index;
  const command = commandFormat(invocation);
  // A core from before the rules guide shipped has none to quote.
  const rulesDoc = manifest.readDoc(RULES_DOC);
  const rules = rulesDoc && renderAgentRules(rulesDoc, command);

  return `<!-- MONTAGE:START ${version} — managed by \`montage init\`, edits inside are overwritten -->

## Montage (@montage-ui/core ${version})

UI in this project is built with Montage, ${components.length} components. Look a component up with the CLI before you use it. Never guess a prop.

\`\`\`bash
${renderAgentCommands(command, manifest.docs)}
\`\`\`

Add \`--json\` to any command for structured output. When a command fails in a way its message does not explain, run \`${invocation} doctor\`.

The CLI needs a signed-in company account. If a command fails with \`ERR_LOGIN_REQUIRED\`, stop and ask the user to run \`${invocation} login\`, then continue once they have.

${rules ? `Rules\n\n${rules}\n\n` : ''}${END}`;
};

export type InitResult = {
  file: string;
  status: 'created' | 'updated' | 'unchanged' | 'stale';
  /** Something the user should know about a file `init` chose not to write. */
  note?: string;
};

/**
 * A file may hold one complete block or none. Anything else (a marker without
 * its pair, a second block, END before START) would make the replacement span
 * text the project wrote, so the file is left alone.
 */
export const hasBrokenMarkers = (current: string) => {
  const starts = [...current.matchAll(new RegExp(START.source, 'g'))];
  const ends = current.split(END).length - 1;

  if (starts.length === 0 && ends === 0) return false;

  return (
    starts.length !== 1 ||
    ends !== 1 ||
    (starts[0]?.index ?? 0) > current.indexOf(END)
  );
};

const eolOf = (content: string) => (content.includes('\r\n') ? '\r\n' : '\n');
const withEol = (content: string, eol: string) =>
  content.replace(/\r?\n/g, eol);

const assertMarkers = (
  file: string,
  current: string,
  command: CommandFormat,
) => {
  if (!hasBrokenMarkers(current)) return;

  throw new CliError(
    'ERR_USAGE',
    `${file} has an incomplete or repeated Montage block. Keep exactly one \`<!-- MONTAGE:START … -->\` … \`${END}\` pair, or remove the markers, then run \`${command('init')}\` again.`,
  );
};

/** The file with the block in it, written in the line endings the file has. */
const applyBlock = (
  file: string,
  current: string | undefined,
  block: string,
  command: CommandFormat,
) => {
  if (current === undefined) return `${block}\n`;

  assertMarkers(file, current, command);

  const eol = eolOf(current);
  const text = withEol(block, eol);

  if (BLOCK.test(current)) return current.replace(BLOCK, () => text);

  return `${current.replace(/\s*$/, '')}${eol}${eol}${text}${eol}`;
};

/** The file without its block, for a file that hands its guidance to AGENTS.md. */
const removeBlock = (file: string, current: string, command: CommandFormat) => {
  assertMarkers(file, current, command);

  const found = current.match(BLOCK);

  if (!found || found.index === undefined) return current;

  const eol = eolOf(current);
  const before = current.slice(0, found.index).replace(/\s*$/, '');
  const after = current
    .slice(found.index + found[0].length)
    .replace(/^\s*/, '');

  if (before && after) return `${before}${eol}${eol}${after}`;

  return before ? `${before}${eol}` : after;
};

/** An `@AGENTS.md` import, which Claude Code follows by itself. */
const IMPORTS_AGENTS = /@(\.\.?\/)?AGENTS\.md/;
/** Any mention of AGENTS.md: an import, a link, or a sentence that sends the reader there. */
const MENTIONS_AGENTS = /(^|[^\w.-])AGENTS\.md\b/;

const AGENTS_FILE = 'AGENTS.md';
/** Where Claude Code reads project instructions, the one it prefers first. */
const CLAUDE_FILES = ['CLAUDE.md', '.claude/CLAUDE.md'];
const REPOSITORY_MARKERS = ['.git', '.hg', '.sl'];
const MARKER = /<!-- MONTAGE:(START|END)/;

const realPath = (target: string) => {
  try {
    return fs.realpathSync(target);
  } catch {
    return path.resolve(target);
  }
};

/** Agents read the files of the home folder in every project, so no block goes there. */
const isHomeFolder = (directory: string) => {
  try {
    return realPath(directory) === realPath(os.homedir());
  } catch {
    return false;
  }
};

/**
 * `cwd` and the folders above it that belong to the same project: up to the
 * repository root. Where no repository root is found, `cwd` is all there is
 * to go by, so a block in an unrelated folder above is never picked up.
 */
const projectFolders = (cwd: string) => {
  const folders: Array<string> = [];

  for (const directory of ancestors(cwd)) {
    if (isHomeFolder(directory)) break;

    folders.push(directory);

    if (
      REPOSITORY_MARKERS.some((marker) =>
        fs.existsSync(path.join(directory, marker)),
      )
    ) {
      return folders;
    }
  }

  return [path.resolve(cwd)];
};

const hasBlock = (directory: string) =>
  [AGENTS_FILE, ...CLAUDE_FILES].some((file) => {
    const filePath = path.join(directory, file);

    return (
      fs.existsSync(filePath) && MARKER.test(fs.readFileSync(filePath, 'utf-8'))
    );
  });

const declaresMontage = (directory: string) =>
  declaredDependencies(directory).some((name) =>
    name.startsWith('@montage-ui/'),
  );

/**
 * The folder the block lives in. A folder that already holds one, in `cwd` or
 * above, keeps it, so a run from a workspace package refreshes the block the
 * project has instead of adding a second one. Otherwise it is the nearest
 * folder whose package.json depends on a Montage package, and `cwd` when
 * there is none.
 */
const agentDocsFolder = (cwd: string) => {
  const folders = projectFolders(cwd);

  return (
    folders.find(hasBlock) ?? folders.find(declaresMontage) ?? path.resolve(cwd)
  );
};

export type AgentDocsEntry = {
  /** Relative to `cwd`. */
  file: string;
  filePath: string;
  /** `block` keeps the block current in the file, `strip` takes a copy out of it. */
  action: 'block' | 'strip';
};

/**
 * What `init` does to which file, the one definition `init`, `init --check`
 * and `doctor` share.
 *
 * AGENTS.md holds the block. Claude Code skips AGENTS.md wherever the project
 * has a CLAUDE.md, so the Claude file the project already has holds a copy:
 * CLAUDE.md, else .claude/CLAUDE.md. It holds none when it mentions AGENTS.md,
 * since it has then handed its guidance over, and a copy an earlier run left
 * there is taken out. A CLAUDE.md that is a link to AGENTS.md is the same
 * file and is written once. No Claude file is created.
 */
export const planAgentDocs = (cwd: string) => {
  const home = agentDocsFolder(cwd);
  const entry = (file: string, action: AgentDocsEntry['action']) => ({
    file: path.relative(path.resolve(cwd), path.join(home, file)),
    filePath: path.join(home, file),
    action,
  });
  const entries: Array<AgentDocsEntry> = [entry(AGENTS_FILE, 'block')];
  const agentsPath = realPath(path.join(home, AGENTS_FILE));
  const present = CLAUDE_FILES.filter((file) =>
    fs.existsSync(path.join(home, file)),
  );
  const [claudeFile] = present;
  let note: string | undefined;

  if (!claudeFile) {
    // Claude Code skips AGENTS.md wherever a CLAUDE.md exists, also one of a
    // folder above. No Claude file is created, so the user is told instead.
    const above = projectFolders(home)
      .slice(1)
      .flatMap((directory) =>
        CLAUDE_FILES.map((file) => path.join(directory, file)),
      )
      .find((filePath) => fs.existsSync(filePath));

    if (above) {
      const shown = (filePath: string) =>
        path.relative(path.resolve(cwd), filePath) || '.';

      note = `Claude Code does not read ${shown(path.join(home, AGENTS_FILE))} by itself, because ${shown(above)} exists above it. Put a CLAUDE.md beside it that links to it (\`ln -s AGENTS.md CLAUDE.md\`) or holds the line \`@AGENTS.md\`.`;
    }

    return { home, entries, note };
  }

  // CLAUDE.md under AGENTS.md's name already holds the block.
  if (realPath(path.join(home, claudeFile)) === agentsPath) {
    return { home, entries, note };
  }

  for (const file of present) {
    const content = fs.readFileSync(path.join(home, file), 'utf-8');
    const handsOver = MENTIONS_AGENTS.test(content);

    if (file === claudeFile && !handsOver) {
      entries.push(entry(file, 'block'));
    } else if (MARKER.test(content)) {
      entries.push(entry(file, 'strip'));
    }

    // A sentence or a link depends on the agent following it. Only an import is loaded for sure.
    if (file === claudeFile && handsOver && !IMPORTS_AGENTS.test(content)) {
      note = `${entry(file, 'strip').file} mentions AGENTS.md without importing it, so it was left as it is. Claude Code loads AGENTS.md by itself only through an \`@AGENTS.md\` line there.`;
    }
  }

  return { home, entries, note };
};

/** Whether a Montage block is in reach of `cwd`, current or not. */
export const hasAgentDocs = (cwd: string) =>
  planAgentDocs(cwd).entries.some(({ filePath, action }) => {
    if (action !== 'block') return false;

    try {
      const content = fs.readFileSync(filePath, 'utf-8');

      return hasBrokenMarkers(content) || Boolean(findAgentDocsBlock(content));
    } catch {
      return false;
    }
  });

export type AgentDocsState = {
  filePath: string;
  state: 'current' | 'missing' | 'stale' | 'broken' | 'duplicate';
};

/**
 * How each file of the plan stands, without the block to compare with: the
 * caller says whether a block it found is current.
 */
export const inspectAgentDocs = (
  cwd: string,
  isCurrent: (block: string) => boolean,
): Array<AgentDocsState> =>
  planAgentDocs(cwd).entries.map(({ filePath, action }) => {
    const content = fs.existsSync(filePath)
      ? fs.readFileSync(filePath, 'utf-8')
      : undefined;

    if (content !== undefined && hasBrokenMarkers(content)) {
      return { filePath, state: 'broken' };
    }

    const found =
      content === undefined ? undefined : findAgentDocsBlock(content);

    if (action === 'strip') {
      return { filePath, state: found ? 'duplicate' : 'current' };
    }

    if (!found) return { filePath, state: 'missing' };

    return {
      filePath,
      state: isCurrent(withEol(found, '\n')) ? 'current' : 'stale',
    };
  });

export const init = (
  manifest: Manifest,
  cwd: string,
  options: { files?: Array<string>; check?: boolean; invocation?: string },
): Array<InitResult> => {
  const invocation = options.invocation ?? DEFAULT_INVOCATION;
  const command = commandFormat(invocation);
  const block = renderAgentDocs(manifest, invocation);
  const plan = options.files?.length ? undefined : planAgentDocs(cwd);
  const entries: Array<AgentDocsEntry> =
    plan?.entries ??
    (options.files ?? []).map((file) => ({
      file,
      filePath: path.resolve(cwd, file),
      action: 'block',
    }));

  if (plan && isHomeFolder(plan.home)) {
    throw new CliError(
      'ERR_USAGE',
      'Agent docs are not written into the home folder: agents read the files there in every project. Run init inside a project folder.',
    );
  }

  // Every file is computed before any is written, so a file that cannot be
  // updated stops the command with all of them untouched.
  const changes = entries.map(({ file, filePath, action }) => {
    const current = fs.existsSync(filePath)
      ? fs.readFileSync(filePath, 'utf-8')
      : undefined;

    return {
      file,
      filePath,
      current,
      next:
        action === 'strip'
          ? removeBlock(file, current ?? '', command)
          : applyBlock(file, current, block, command),
    };
  });

  const results = changes.map(
    ({ file, filePath, current, next }): InitResult => {
      if (current === next) return { file, status: 'unchanged' };
      if (options.check) return { file, status: 'stale' };

      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, next);

      return { file, status: current === undefined ? 'created' : 'updated' };
    },
  );

  const stale = results.filter((result) => result.status === 'stale');

  if (stale.length > 0) {
    throw new CliError(
      'ERR_AGENT_DOCS_STALE',
      `Montage guidance is missing or out of date in ${stale.map((result) => result.file).join(', ')}. Run \`${command('init')}\`.`,
    );
  }

  const [first, ...rest] = results;

  // A check runs every session, and the note is advice for whoever sets the project up.
  return first && plan?.note && !options.check
    ? [{ ...first, note: plan.note }, ...rest]
    : results;
};
