import fs from 'node:fs';
import path from 'node:path';

import { name as CLI_PACKAGE } from '../../package.json';
import {
  RULES_DOC,
  renderAgentCommands,
  renderAgentRules,
} from '../agent-text';
import { CliError } from '../errors';
import { ancestors, commandFormat } from '../runner';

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
${renderAgentCommands(command)}
\`\`\`

Add \`--json\` to any command for structured output. When a command fails in a way its message does not explain, run \`${invocation} doctor\`.

The CLI needs a signed-in company account. If a command fails with \`ERR_LOGIN_REQUIRED\`, stop and ask the user to run \`${invocation} login\`, then continue once they have.

${rules ? `Rules\n\n${rules}\n` : ''}${END}`;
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

const applyBlock = (
  file: string,
  current: string | undefined,
  block: string,
  command: CommandFormat,
) => {
  if (current === undefined) return `${block}\n`;

  if (hasBrokenMarkers(current)) {
    throw new CliError(
      'ERR_USAGE',
      `${file} has an incomplete or repeated Montage block. Keep exactly one \`<!-- MONTAGE:START … -->\` … \`${END}\` pair, or remove the markers, then run \`${command('init')}\` again.`,
    );
  }

  if (BLOCK.test(current)) return current.replace(BLOCK, () => block);

  return `${current.replace(/\s*$/, '')}\n\n${block}\n`;
};

/** An `@AGENTS.md` import, which Claude Code follows by itself. */
const IMPORTS_AGENTS = /@(\.\/)?AGENTS\.md/;
/** Any mention of AGENTS.md: an import, a link, or a sentence that sends the reader there. */
const MENTIONS_AGENTS = /(^|[^\w.-])AGENTS\.md\b/;

/** Whether a CLAUDE.md sits above `cwd`, no further up than the repository root. */
const hasClaudeFileAbove = (cwd: string) => {
  const [here, ...above] = ancestors(cwd);

  // The repository root has nothing of the project above it.
  if (here && fs.existsSync(path.join(here, '.git'))) return false;

  for (const directory of above) {
    if (fs.existsSync(path.join(directory, 'CLAUDE.md'))) return true;
    if (fs.existsSync(path.join(directory, '.git'))) return false;
  }

  return false;
};

const AGENT_FILES = ['AGENTS.md', 'CLAUDE.md'];
const MARKER = /<!-- MONTAGE:(START|END)/;

/**
 * The folder whose agent files already hold a Montage block: `cwd`, or the
 * nearest one above it, no further up than the repository root. A monorepo
 * set up at its root keeps one block there, and a package below it has none
 * of its own.
 */
const findBlockDirectory = (cwd: string) => {
  for (const directory of ancestors(cwd)) {
    const hasBlock = AGENT_FILES.some((file) => {
      const filePath = path.join(directory, file);

      return (
        fs.existsSync(filePath) &&
        MARKER.test(fs.readFileSync(filePath, 'utf-8'))
      );
    });

    if (hasBlock) return directory;
    if (fs.existsSync(path.join(directory, '.git'))) return undefined;
  }

  return undefined;
};

/**
 * The files `init` keeps its block in. Where a block already exists, in `cwd`
 * or above, that folder's files are the target, so a run from a workspace
 * package refreshes the block the project has instead of adding a second one.
 * Otherwise the block starts in `cwd`.
 *
 * AGENTS.md is always a target. Claude Code reads AGENTS.md only where no
 * CLAUDE.md exists in the folder or above it, so CLAUDE.md gets its own copy
 * when one exists above, or when one exists there and does not send the reader
 * to AGENTS.md. A CLAUDE.md that is a link to AGENTS.md is the same file, and
 * is written once. A CLAUDE.md that mentions AGENTS.md has handed its guidance
 * over, and stays untouched unless it already holds a block to keep current.
 */
const defaultTargets = (cwd: string) => {
  const home = findBlockDirectory(cwd) ?? cwd;
  const claudePath = path.join(home, 'CLAUDE.md');
  const relative = (file: string) => path.relative(cwd, path.join(home, file));

  if (!fs.existsSync(claudePath)) {
    return {
      files: (hasClaudeFileAbove(home) ? AGENT_FILES : ['AGENTS.md']).map(
        relative,
      ),
    };
  }

  const agentsPath = path.join(home, 'AGENTS.md');

  // One file under two names, as when CLAUDE.md is a link to AGENTS.md.
  if (
    fs.existsSync(agentsPath) &&
    fs.realpathSync(claudePath) === fs.realpathSync(agentsPath)
  ) {
    return { files: [relative('AGENTS.md')] };
  }

  const claude = fs.readFileSync(claudePath, 'utf-8');

  if (MARKER.test(claude) || !MENTIONS_AGENTS.test(claude)) {
    return { files: AGENT_FILES.map(relative) };
  }

  return {
    files: [relative('AGENTS.md')],
    // A sentence or a link depends on the agent following it. Only an import is loaded for sure.
    note: IMPORTS_AGENTS.test(claude)
      ? undefined
      : `${relative('CLAUDE.md')} mentions AGENTS.md without importing it, so it was left as it is. Claude Code loads AGENTS.md by itself only through an \`@AGENTS.md\` line in CLAUDE.md.`,
  };
};

export const init = (
  manifest: Manifest,
  cwd: string,
  options: { files?: Array<string>; check?: boolean; invocation?: string },
): Array<InitResult> => {
  const invocation = options.invocation ?? DEFAULT_INVOCATION;
  const command = commandFormat(invocation);
  const block = renderAgentDocs(manifest, invocation);
  const defaults = options.files?.length ? undefined : defaultTargets(cwd);
  const targets = defaults?.files ?? options.files ?? [];

  // Every target is computed before any is written, so a file that cannot be
  // updated stops the command with all of them untouched.
  const plans = targets.map((file) => {
    const filePath = path.resolve(cwd, file);
    const current = fs.existsSync(filePath)
      ? fs.readFileSync(filePath, 'utf-8')
      : undefined;

    return {
      file,
      filePath,
      current,
      next: applyBlock(file, current, block, command),
    };
  });

  const results = plans.map(({ file, filePath, current, next }): InitResult => {
    if (current === next) return { file, status: 'unchanged' };
    if (options.check) return { file, status: 'stale' };

    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, next);

    return { file, status: current === undefined ? 'created' : 'updated' };
  });

  const stale = results.filter((result) => result.status === 'stale');

  if (stale.length > 0) {
    throw new CliError(
      'ERR_AGENT_DOCS_STALE',
      `Montage guidance is missing or out of date in ${stale.map((result) => result.file).join(', ')}. Run \`${command('init')}\`.`,
    );
  }

  const [first, ...rest] = results;

  return first && defaults?.note
    ? [{ ...first, note: defaults.note }, ...rest]
    : results;
};
