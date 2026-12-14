/**
 * The commands and rules a coding agent is told about Montage. `montage init`
 * writes them into a project's agent docs. The `montage` plugin skill points to
 * that block and carries neither.
 */
import { withCommandFormat } from './runner';

import type { ManifestDocEntry } from './manifest/types';
import type { CommandFormat } from './runner';

/** What to type after the CLI, and what it prints. */
const COMMANDS: Array<[rest: string, summary: string]> = [
  [
    'search "<what you need>"',
    'a component, hook, utility, token, icon or guide, by need',
  ],
  ['component --list', 'every component, grouped by category'],
  ['component <Name>', 'props, section titles, one example'],
  [
    'component <Name> --section "<title>"',
    'one guide section with its examples',
  ],
  [
    'component <Name> --detail full',
    'every sub-component, section and example',
  ],
  [
    'utility --list',
    'hooks and style utilities (theme control, media queries, …)',
  ],
  ['utility <name>', 'one hook or utility'],
  ['token', 'how to use tokens, and the semantic color roles'],
  ['token <path>', 'values under a path, e.g. foreground.neutral'],
  ['token <hex>', 'the tokens to write in place of a color, e.g. 0066FF'],
  [
    'icon <words>',
    'an icon by meaning, Korean or English, with its import line',
  ],
  ['brand', 'the Wanted logo, with the rules for using it'],
  [
    'dummy',
    'placeholder NavBar, Footer and BottomTabBar for demos and previews',
  ],
  ['docs', 'guides by topic'],
];

/** The name of the guide that holds the rules, among the manifest's docs. */
export const RULES_DOC = 'rules';

const lowerFirst = (text: string) =>
  text.charAt(0).toLowerCase() + text.slice(1);

/**
 * The command list as a shell block, comments aligned. The guides are the
 * installed core's own, so a topic added later is listed without a change
 * here. The rules guide is left out: the block quotes it in full.
 */
export const renderAgentCommands = (
  command: CommandFormat,
  docs: Array<ManifestDocEntry> = [],
) => {
  const lines = [
    ...COMMANDS,
    ...docs
      .filter((doc) => doc.name !== RULES_DOC)
      .map((doc) => [`docs ${doc.name}`, lowerFirst(doc.description)]),
  ].map(([rest, summary]) => [command(rest!), summary]);
  const width = Math.max(...lines.map(([line]) => line!.length));

  return lines
    .map(([line, summary]) => `${line!.padEnd(width)}  # ${summary}`)
    .join('\n');
};

/**
 * The rules as a list, from the `rules` guide: its bullet lines, with each
 * command written for the reader. The guide is the one place the rules are
 * written, so `init` and the MCP server both read it.
 */
export const renderAgentRules = (rulesDoc: string, command: CommandFormat) =>
  withCommandFormat(
    rulesDoc
      .split('\n')
      .filter((line) => line.startsWith('- '))
      .join('\n'),
    command,
  );
