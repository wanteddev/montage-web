import fs from 'node:fs';
import path from 'node:path';

import { name as CLI_PACKAGE } from '../../package.json';
import { CliError } from '../errors';
import { cliCommand } from '../runner';

import type { Manifest } from '../manifest/load';

const START = /<!-- MONTAGE:START[^>]*-->/;
const END = '<!-- MONTAGE:END -->';
const BLOCK = new RegExp(`${START.source}[\\s\\S]*?${END}`);

/**
 * The guidance block `montage init` keeps in a project's agent files. It is
 * regenerated from the installed core, so re-running init after an upgrade
 * refreshes it.
 */
export const renderAgentDocs = (
  manifest: Manifest,
  invocation = `npx ${CLI_PACKAGE}`,
) => {
  const { version, components } = manifest.index;

  return `<!-- MONTAGE:START ${version} — managed by \`montage init\`, edits inside are overwritten -->
## Montage (@montage-ui/core ${version})

UI in this project is built with Montage, ${components.length} components. Look a component up with the CLI before you use it. Never guess a prop.

\`\`\`bash
${invocation} component --list              # every component, grouped by category
${invocation} search "<what you need>"      # find a component, hook, utility, token or icon by need
${invocation} component <Name>              # props, section titles, one example
${invocation} component <Name> --section "<title>"  # one guide section with its examples
${invocation} utility --list                # hooks and style utilities (theme control, media queries, …)
${invocation} utility <name>
${invocation} token                         # how to use design tokens, and the semantic color roles
${invocation} token <path>                  # values under a path, e.g. foreground.neutral
${invocation} icon <words>                  # find an icon by meaning, e.g. delete or 삭제, with its import line
${invocation} brand                         # the Wanted logo, and the rules for using it
\`\`\`

Add \`--json\` to any command for structured output. When a command fails in a way its message does not explain, run \`${invocation} doctor\`.

The CLI needs a signed-in company account. If a command fails with \`ERR_LOGIN_REQUIRED\`, stop and ask the user to run \`${invocation} login\`, then continue once they have.

Rules

- Use a Montage component before a raw element: \`Button\` not \`<button>\`, \`Typography\` not \`<p>\`/\`<h1>\`, \`FlexBox\`/\`Grid\` for layout, \`TextField\` not \`<input>\`.
- Look up the parent component (\`Modal\`, \`Card\`, \`Tab\`); its answer lists the sub-components it is composed from.
- Props first (\`size\`, \`color\`, \`variant\`), \`sx\` only when no prop covers it.
- Colors are semantic tokens: \`theme.semantic.*\` inside an \`sx\` callback, or the CSS variable where there is no theme object. No raw hex values. \`${invocation} token\` lists the roles.
- Icons come from \`@montage-ui/icon\`. Find one with \`${invocation} icon <words>\` before you draw or import another.
- The Wanted logo comes from \`${invocation} brand\`, and the symbol mark alone from \`${invocation} icon symbol\`. Use them as they are.
- Self-check before you finish: every component and prop you used appears in \`${invocation} component <Name>\` output for this version.
${END}`;
};

export type InitResult = {
  file: string;
  status: 'created' | 'updated' | 'unchanged' | 'stale';
};

/**
 * A file may hold one complete block or none. Anything else (a marker without
 * its pair, a second block, END before START) would make the replacement span
 * text the project wrote, so the file is left alone.
 */
const hasBrokenMarkers = (current: string) => {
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
) => {
  if (current === undefined) return `${block}\n`;

  if (hasBrokenMarkers(current)) {
    throw new CliError(
      'ERR_USAGE',
      `${file} has an incomplete or repeated Montage block. Keep exactly one \`<!-- MONTAGE:START … -->\` … \`${END}\` pair, or remove the markers, then run \`${cliCommand('init')}\` again.`,
    );
  }

  if (BLOCK.test(current)) return current.replace(BLOCK, () => block);

  return `${current.replace(/\s*$/, '')}\n\n${block}\n`;
};

/**
 * AGENTS.md is the default target. CLAUDE.md gets its own copy when it exists
 * and does not already import AGENTS.md, because Claude Code reads CLAUDE.md.
 */
const defaultTargets = (cwd: string) => {
  const targets = ['AGENTS.md'];
  const claudePath = path.join(cwd, 'CLAUDE.md');

  if (
    fs.existsSync(claudePath) &&
    !/@(\.\/)?AGENTS\.md/.test(fs.readFileSync(claudePath, 'utf-8'))
  ) {
    targets.push('CLAUDE.md');
  }

  return targets;
};

export const init = (
  manifest: Manifest,
  cwd: string,
  options: { files?: Array<string>; check?: boolean; invocation?: string },
): Array<InitResult> => {
  const block = renderAgentDocs(manifest, options.invocation);
  const targets = options.files?.length ? options.files : defaultTargets(cwd);

  // Every target is computed before any is written, so a file that cannot be
  // updated stops the command with all of them untouched.
  const plans = targets.map((file) => {
    const filePath = path.resolve(cwd, file);
    const current = fs.existsSync(filePath)
      ? fs.readFileSync(filePath, 'utf-8')
      : undefined;

    return { file, filePath, current, next: applyBlock(file, current, block) };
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
      `Montage guidance is missing or out of date in ${stale.map((result) => result.file).join(', ')}. Run \`${cliCommand('init')}\`.`,
    );
  }

  return results;
};
