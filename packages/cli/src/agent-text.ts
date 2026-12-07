/**
 * The commands and rules a coding agent is told about Montage. `montage init`
 * writes them into a project's agent docs, and the `montage` plugin skill
 * carries the same text, so both are rendered from here and cannot drift.
 */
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

/** Each rule, given how a command is written for the reader. */
const RULES: Array<(command: CommandFormat) => string> = [
  () =>
    'Use a Montage component before a raw element: `Button` not `<button>`, `Typography` not `<p>`/`<h1>`, `FlexBox`/`Grid` for layout, `TextField` not `<input>`.',
  () =>
    'Look up the parent component (`Modal`, `Card`, `Tab`). Its answer lists the sub-components it is composed from.',
  () =>
    'Props first (`size`, `color`, `variant`), `sx` only when no prop covers it.',
  (command) =>
    `Colors are semantic tokens: \`theme.semantic.*\` inside an \`sx\` callback, or the CSS variable where there is no theme object. No raw hex values. \`${command('token')}\` lists the roles.`,
  () => 'Spacing is written in px.',
  (command) =>
    `Icons come from \`@montage-ui/icon\`. Find one with \`${command('icon <words>')}\` before you draw or import another. It matches every word you give, so search with one or two.`,
  (command) =>
    `The Wanted logo comes from \`${command('brand')}\`, and the symbol mark alone from \`${command('icon symbol')}\`. Use them as they are: no recoloring, redrawing or cropping.`,
  (command) =>
    `\`${command('dummy')}\` components are for demos and previews only, never for production code.`,
  (command) =>
    `Read \`${command('docs layout')}\` before you lay out a page, and \`${command('docs figma')}\` before you implement a Figma design.`,
  (command) =>
    `Before you finish, re-read each file you wrote. Every component and prop you used appears in \`${command('component <Name>')}\` output for this project, and no raw element or hex value stands where a component or token exists.`,
];

/** The command list as a shell block, comments aligned. */
export const renderAgentCommands = (command: CommandFormat) => {
  const lines = COMMANDS.map(([rest, summary]) => [command(rest), summary]);
  const width = Math.max(...lines.map(([line]) => line!.length));

  return lines
    .map(([line, summary]) => `${line!.padEnd(width)}  # ${summary}`)
    .join('\n');
};

export const renderAgentRules = (command: CommandFormat) =>
  RULES.map((rule) => `- ${rule(command)}`).join('\n');

const GENERATED = (name: string) =>
  new RegExp(
    `(<!-- GENERATED:${name}[^>]*-->\\n)[\\s\\S]*?(<!-- /GENERATED:${name} -->)`,
  );

/**
 * A skill's text with its generated parts rewritten. The skill names the CLI
 * as `<run>`, since it is read before the project's own form is known.
 */
export const syncSkill = (source: string) => {
  const command: CommandFormat = (rest) => `<run> ${rest}`;
  const parts: Record<string, string> = {
    commands: `\`\`\`bash\n${renderAgentCommands(command)}\n\`\`\``,
    rules: renderAgentRules(command),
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
