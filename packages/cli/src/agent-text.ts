/**
 * The commands and rules a coding agent is told about Montage. `montage init`
 * writes them into a project's agent docs, and the `montage` plugin skill
 * carries the same text, so both are rendered from here and cannot drift.
 */
import { withCommandFormat } from './runner';

import type { CommandFormat } from './runner';

/** What to type after the CLI, and what it prints. */
const COMMANDS: Array<[rest: string, summary: string]> = [
  [
    'search "<what you need>"',
    'a component, hook, utility, token or icon, by need',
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
  ['docs layout', 'page skeleton, layout components, spacing, responsive'],
  ['docs styling', 'sx and style files, colors, opacity, shadows, typography'],
  ['docs figma', 'rules for implementing a Figma design'],
  ['docs getting-started', 'install and setup steps for a new project'],
];

/** The command list as a shell block, comments aligned. */
export const renderAgentCommands = (command: CommandFormat) => {
  const lines = COMMANDS.map(([rest, summary]) => [command(rest), summary]);
  const width = Math.max(...lines.map(([line]) => line!.length));

  return lines
    .map(([line, summary]) => `${line!.padEnd(width)}  # ${summary}`)
    .join('\n');
};

/** The name of the guide that holds the rules, among the manifest's docs. */
export const RULES_DOC = 'rules';

/**
 * The rules as a list, from the `rules` guide: its bullet lines, with each
 * command written for the reader. The guide is the one place the rules are
 * written, so `init`, the skill and the MCP server all read it.
 */
export const renderAgentRules = (rulesDoc: string, command: CommandFormat) =>
  withCommandFormat(
    rulesDoc
      .split('\n')
      .filter((line) => line.startsWith('- '))
      .join('\n'),
    command,
  );

const GENERATED = (name: string) =>
  new RegExp(
    `(<!-- GENERATED:${name}[^>]*-->\\n)[\\s\\S]*?(<!-- /GENERATED:${name} -->)`,
  );

/**
 * A skill's text with its generated parts rewritten. The skill names the CLI
 * as `<run>`, since it is read before the project's own form is known.
 */
export const syncSkill = (source: string, rulesDoc: string) => {
  const command: CommandFormat = (rest) => `<run> ${rest}`;
  const parts: Record<string, string> = {
    commands: `\`\`\`bash\n${renderAgentCommands(command)}\n\`\`\``,
    rules: renderAgentRules(rulesDoc, command),
  };

  return Object.entries(parts).reduce((text, [name, content]) => {
    if (!GENERATED(name).test(text)) {
      throw new Error(`The skill has no GENERATED:${name} part.`);
    }

    return text.replace(
      GENERATED(name),
      (_, open: string, close: string) => `${open}\n${content}\n\n${close}`,
    );
  }, source);
};
